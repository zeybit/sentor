// Doğum saati düzeltme: kullanıcının hayat olaylarına göre aday saatleri puanlar.
// Doğum saatine en çok bağlı olan şey köşelerdir (Yükselen, MC, Alçalan, IC). Her aday saat için
// olay tarihlerinde yavaş gezegen transitlerinin, solar arc direksiyonlarının, ilerletilmiş Ay'ın ve
// tutulmaların olayla ilgili köşeye ne kadar yakın düştüğü puanlanır.
//
// Ham puan tek başına yanıltıcıdır: bazı saatler (doğum gezegenleri köşelere yakın düşenler) hangi tarih
// girilirse girilsin çok eşleşme toplar. Bu yüzden her aday saat, aynı olay türleriyle ama rastgele
// tarihlerle (kontrol grubu) yeniden puanlanır; aday, kontrol grubuna göre ne kadar sıra dışıysa (z puanı)
// o kadar öne çıkar. Ayrıca en iyi adayın, rastgele tarihlerle elde edilebilecek en iyi sonuçtan anlamlı
// biçimde ayrışıp ayrışmadığına bakılır; ayrışmıyorsa sonuç "belirgin değil" olarak bildirilir.
import * as A from 'astronomy-engine';
import type { BirthInput, BodyId, ChartOptions } from './astro';
import { angleDiff, bodyLon, computeChart, norm, PLANETS } from './astro';

export type EventType = 'love' | 'breakup' | 'career' | 'move' | 'child' | 'loss' | 'health' | 'school' | 'sibling' | 'parents';
export interface LifeEvent { date: string; type: EventType; approx?: boolean } // date: GG.AA.YYYY; approx: tarih ±1 ay belirsiz
/** Hedef noktalar: 1 = Yükselen, 4 = IC, 5/6/8 = ara ev başlangıçları, 7 = Alçalan, 10 = MC. Hepsi doğum saatine bağlıdır. */
type Pt = 1 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
// Ana nokta 1; ikincil düşük tutulur (Yükselen/Alçalan ekseni ters çevrilmiş saat aynı puanı almasın)
const TARGET: Record<EventType, Partial<Record<Pt, number>>> = {
  love: { 7: 1, 1: 0.3 }, breakup: { 7: 1, 1: 0.3 }, career: { 10: 1, 1: 0.3 }, move: { 4: 1, 1: 0.3 },
  child: { 5: 1, 4: 0.5, 1: 0.25 }, loss: { 8: 1, 4: 0.5, 1: 0.25 }, health: { 1: 1, 6: 0.6 },
  // çocukluk / gençlik olayları: farklı yaşlara yayıldıkları için ilerletme kanıtını bağımsızlaştırır
  school: { 10: 1, 9: 0.5, 3: 0.4, 1: 0.25 }, sibling: { 3: 1, 1: 0.3 }, parents: { 4: 1, 10: 0.7, 1: 0.25 },
};
/** Olay türüne anlamca uyan gezegenler: bunların temasları tam, diğerleri düşük ağırlık alır (gürültüyü keser) */
const SIG: Record<EventType, BodyId[]> = {
  love: ['venus', 'jupiter', 'sun', 'moon'], breakup: ['saturn', 'uranus', 'pluto', 'venus'], career: ['saturn', 'jupiter', 'sun', 'mars'],
  move: ['moon', 'uranus', 'saturn', 'jupiter'], child: ['jupiter', 'moon', 'venus', 'sun'], loss: ['saturn', 'pluto', 'neptune', 'moon'], health: ['mars', 'saturn', 'neptune', 'sun'],
  school: ['mercury', 'jupiter', 'saturn', 'sun'], sibling: ['mercury', 'jupiter', 'moon', 'venus'], parents: ['saturn', 'uranus', 'pluto', 'moon'],
};
const OFF = 0.3;
const TW: Partial<Record<BodyId, number>> = { pluto: 1, uranus: 1, saturn: 1, neptune: 0.8, jupiter: 0.7, node: 0.6 };
const SLOW: BodyId[] = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'node'];
const YEAR = 365.2422 * 864e5, DAY = 864e5;
/** Kavuşum ya da karşıtlık sapması (kare sayılmaz: kareler gürültüyü katlıyordu) */
const axisOrb = (a: number, b: number) => { const d = Math.abs(angleDiff(a, b)); return Math.min(d, Math.abs(d - 180)); };
const conjOrb = (a: number, b: number) => Math.abs(angleDiff(a, b));
const EVENT_CAP = 1;      // her olay en fazla 1 puan: saat, tek bir olayda çok eşleşme toplayarak değil, olayların çoğunu açıklayarak kazanmalı
const NULL_SETS = 60;     // ortalama/sapma için kontrol grubu sayısı
const TEST_SETS = 60;     // anlamlılık için ayrı, bağımsız kontrol grubu
const POOL = 90;          // her iki grubun kendi tarih havuzu
const P_OK = 0.02;        // en iyi aday, rastgele tarihlerle bulunan en iyi sonuçların neredeyse tamamını geçmeli
const MARGIN = 0.15;      // ve 2. adaydan en az %15 önde olmalı (eksen ters çevrilmiş saatler gibi belirsizliklerde güven verilmez)

export const parseDate = (s: string): Date | null => {
  const m = s.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1], 12));
  return d.getUTCMonth() === +m[2] - 1 ? d : null;
};

export interface Candidate { hour: number; minute: number; score: number; z: number; asc: number; mc: number; hits: { event: number; text: string }[] }
export interface RectifyResult { list: Candidate[]; used: number; confident: boolean; p: number; /** seçilen Yükselen burcu taranan aralıkta hiç yok */ noSign?: boolean; /** birbirine 9 aydan yakın olay grupları (olay numaraları, 1'den) */ clusters?: number[][]; diag?: { p: number; margin: number; margin30: number; explained: number; n: number; bestZ: number }; /** en olası aralık (dakika, 0–1439) */ range?: [number, number]; /** bağımsız sayılan olay sayısı (yakın olaylar ağırlığı bölüşür) */ eff?: number }

/** Bir tarihe ait, olay türünden bağımsız gökyüzü verisi (temel haritaya göre) */
interface DateData { transits: [BodyId, number][][]; arc: number; pMoon: number[]; ecl: number[]; approx: boolean }
/** Yaklaşık tarihlerde ±20 günlük pencere 5 noktada örneklenir; temas, penceredeki en yakın an üzerinden ölçülür */
const WINDOW = [-20, -10, 0, 10, 20];
function dateData(baseUtc: Date, baseSun: number, ay: number, t: Date, approx = false): DateData {
  const offs = approx ? WINDOW : [0];
  const transits = offs.map(o => { const tt = new Date(t.getTime() + o * DAY); return SLOW.map(b => [b, norm(bodyLon(b, tt) - ay)] as [BodyId, number]); });
  const age = (t.getTime() - baseUtc.getTime()) / YEAR;
  const pd = new Date(baseUtc.getTime() + age * DAY);
  const pSun = norm(bodyLon('sun', pd) - ay);
  const pMoon = offs.map(o => norm(bodyLon('moon', new Date(pd.getTime() + (o / 365.2422) * DAY)) - ay));
  const ecl: number[] = [];
  try {
    const w = approx ? 20 : 0;
    let s = A.SearchGlobalSolarEclipse(new Date(t.getTime() - (70 + w) * DAY));
    while (s.peak.date.getTime() < t.getTime() + (20 + w) * DAY) { ecl.push(norm(bodyLon('sun', s.peak.date) - ay)); s = A.NextGlobalSolarEclipse(s.peak); }
    let l = A.SearchLunarEclipse(new Date(t.getTime() - (70 + w) * DAY));
    while (l.peak.date.getTime() < t.getTime() + (20 + w) * DAY) { if (l.kind !== 'penumbral') ecl.push(norm(bodyLon('moon', l.peak.date) - ay)); l = A.NextLunarEclipse(l.peak); }
  } catch { /* tutulma katmanı atlanır */ }
  return { transits, arc: norm(pSun - baseSun), pMoon, ecl, approx };
}

const PT_TR: Record<Pt, string> = { 1: 'Yükselen', 3: '3. ev başlangıcı', 9: '9. ev başlangıcı', 4: 'yuva noktası (IC)', 5: '5. ev başlangıcı', 6: '6. ev başlangıcı', 7: 'partner noktası (Alçalan)', 8: '8. ev başlangıcı', 10: 'kariyer noktası (MC)' };
const PT_EN: Record<Pt, string> = { 1: 'Ascendant', 3: '3rd house cusp', 9: '9th house cusp', 4: 'IC', 5: '5th house cusp', 6: '6th house cusp', 7: 'Descendant', 8: '8th house cusp', 10: 'MC' };
const PN_TR: Partial<Record<BodyId, string>> = { sun: 'Güneş', moon: 'Ay', mercury: 'Merkür', venus: 'Venüs', mars: 'Mars', jupiter: 'Jüpiter', saturn: 'Satürn', uranus: 'Uranüs', neptune: 'Neptün', pluto: 'Plüton', node: 'Ay Düğümü' };
const PN_EN: Partial<Record<BodyId, string>> = { sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto', node: 'Node' };

/** Aday saatin hedef noktaları ve doğum gezegenleri */
interface Cand { m: number; asc: number; mc: number; pts: Record<Pt, number>; natal: Record<string, number>; moonShift: number }

/** Bir olayın bir aday saat için puanı; `hits` verilirse açıklama satırları da toplanır.
 *  Solar arc en ağır tekniktir: yılda ~1° ilerlediği için olay tarihi birkaç hafta kaysa bile bozulmaz. */
function eventScore(c: Cand, type: EventType, d: DateData, hits?: string[], lang: 'tr' | 'en' = 'tr') {
  const PTN = lang === 'tr' ? PT_TR : PT_EN, PN = lang === 'tr' ? PN_TR : PN_EN;
  const sig = SIG[type];
  const sw = (b: BodyId) => (sig.includes(b) ? 1 : OFF);
  const fast = 1;
  let v = 0;
  for (const [k, w] of Object.entries(TARGET[type]) as [string, number][]) {
    const pt = Number(k) as Pt, X = c.pts[pt];
    for (let bi = 0; bi < d.transits[0].length; bi++) {
      const b = d.transits[0][bi][0];
      const orb = Math.min(...d.transits.map(tr => conjOrb(tr[bi][1], X)));
      if (orb <= 1.2) { v += w * (1 - orb / 1.2) * (TW[b] ?? 0.5) * sw(b) * 0.8 * fast; hits?.push(lang === 'tr' ? `${PN[b]} geçişi ${PTN[pt]} üzerinde` : `transit ${PN[b]} on the ${PTN[pt]}`); }
    }
    for (const p of PLANETS) {
      const pl = c.natal[p];
      const o1 = conjOrb(norm(pl + d.arc), X), o2 = conjOrb(norm(X + d.arc), pl);
      if (o1 <= 0.8) { v += w * (1 - o1 / 0.8) * sw(p); hits?.push(lang === 'tr' ? `ilerletilmiş ${PN[p]}, ${PTN[pt]} ile buluşuyor` : `solar arc ${PN[p]} meets the ${PTN[pt]}`); }
      if (o2 <= 0.8) { v += w * (1 - o2 / 0.8) * sw(p); hits?.push(lang === 'tr' ? `ilerletilmiş ${PTN[pt]}, doğum ${PN[p]} üzerine geliyor` : `solar arc ${PTN[pt]} reaches natal ${PN[p]}`); }
    }
    // İlerletilmiş Ay, aday saatin kendi Ay konumuna göre kaydırılır
    const pm = Math.min(...d.pMoon.map(pmn => conjOrb(norm(pmn + c.moonShift), X)));
    if (pm <= 1.2) { v += w * (1 - pm / 1.2) * 0.6 * fast; hits?.push(lang === 'tr' ? `ilerletilmiş Ay ${PTN[pt]} üzerinde` : `progressed Moon on the ${PTN[pt]}`); }
    if (pt === 1 || pt === 4 || pt === 7 || pt === 10) for (const el of d.ecl) {
      const o = axisOrb(el, X);
      if (o <= 1.5) { v += w * (1 - o / 1.5) * 0.4; hits?.push(lang === 'tr' ? `tutulma ${PTN[pt]} eksenine düşüyor` : `an eclipse on the ${PTN[pt]} axis`); }
    }
  }
  return Math.min(v, EVENT_CAP);
}

/** Girdiye bağlı, tekrarlanabilir rastgele sayı üreteci */
function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

const pause = () => new Promise(r => setTimeout(r, 0));

/** Adımlar arasında ekrana nefes aldırmak için parça parça hesaplar */
export async function rectify(birth: BirthInput, events: LifeEvent[], opts: ChartOptions, lang: 'tr' | 'en', onProgress?: (p: number) => void, hint?: { from?: number; to?: number; ascSign?: number }): Promise<RectifyResult> {
  const base = computeChart({ ...birth, hour: birth.timeKnown ? birth.hour : 12, minute: birth.timeKnown ? birth.minute : 0, timeKnown: true }, opts);
  const ay = base.ayanamsa, baseSun = base.positions.sun.lon, baseMoon = base.positions.moon.lon;
  const evs = events.map(e => ({ e, t: parseDate(e.date) })).filter(x => x.t && x.t > base.utc) as { e: LifeEvent; t: Date }[];
  const empty: RectifyResult = { list: [], used: evs.length, confident: false, p: 1 };
  if (!evs.length) return empty;
  const real = evs.map(x => dateData(base.utc, baseSun, ay, x.t, !!x.e.approx));
  const apx = evs.map(x => !!x.e.approx);
  const types = evs.map(x => x.e.type);
  // Birbirine 9 aydan yakın olaylar aynı ilerletme temasını paylaşır; bağımsız kanıt sayılmasınlar diye ağırlığı bölüşürler
  const NEAR = 270 * DAY;
  const wts = evs.map(x => 1 / evs.filter(y => Math.abs(y.t.getTime() - x.t.getTime()) < NEAR).length);
  const eff = Math.round(wts.reduce((a, b) => a + b, 0) * 10) / 10;
  const clusters: number[][] = [];
  evs.forEach((x, k) => { const g = evs.map((y, j) => j).filter(j => Math.abs(evs[j].t.getTime() - x.t.getTime()) < NEAR); if (g.length > 1 && !clusters.some(c => c.includes(k))) clusters.push(g.map(j => j + 1)); });

  // 1) Aday saatler
  // Saat biliniyorsa ±2 saat; bilinmiyorsa kullanıcının seçtiği gün bölümü ya da bütün gün
  const win = birth.timeKnown || hint?.from === undefined || hint?.to === undefined ? null : { from: hint.from, to: hint.to };
  const ascSign = hint?.ascSign;
  const center = birth.timeKnown ? birth.hour * 60 + birth.minute : win ? Math.round((win.from + win.to) / 2) : 12 * 60;
  const span = birth.timeKnown ? 120 : win ? Math.ceil((win.to - win.from) / 2) : 720;
  const step = birth.timeKnown ? 3 : win ? 3 : 5;
  const mins: number[] = [];
  for (let m = center - span; m < center + span; m += step) if (m >= 0 && m < 1440) mins.push(m);
  const mkCand = (m: number): Cand | null => {
    const c = computeChart({ ...birth, hour: Math.floor(m / 60), minute: m % 60, timeKnown: true }, opts);
    if (c.asc === null || c.mc === null || c.cusps.length < 12) return null;
    if (ascSign !== undefined && Math.floor(c.asc / 30) !== ascSign) return null;
    const natal: Record<string, number> = {};
    for (const p of PLANETS) natal[p] = c.positions[p].lon;
    const cu = c.cusps;
    return { m, asc: c.asc, mc: c.mc, pts: { 1: cu[0], 3: cu[2], 4: cu[3], 5: cu[4], 6: cu[5], 7: cu[6], 8: cu[7], 9: cu[8], 10: cu[9] }, natal, moonShift: angleDiff(c.positions.moon.lon, baseMoon) };
  };
  const cands: Cand[] = [];
  for (let i = 0; i < mins.length; i++) {
    const c = mkCand(mins[i]); if (c) cands.push(c);
    if (i % 30 === 29) { onProgress?.((i / mins.length) * 0.5); await pause(); }
  }
  if (!cands.length) return { ...empty, noSign: ascSign !== undefined, clusters, eff };

  // 2) Kontrol grubu: aynı olay türleri, gerçek olayların yaşandığı dönemden rastgele tarihler
  const ts = evs.map(x => x.t.getTime());
  const lo = Math.max(base.utc.getTime() + YEAR, Math.min(...ts) - 6 * YEAR), hi = Math.max(lo + YEAR, Math.max(...ts) + 6 * YEAR);
  const rnd = seeded(ts.reduce((a, t, k) => (a * 31 + Math.floor(t / DAY) + k * 7 + types[k].length) | 0, 7) ^ mins[0]);
  const anyApx = apx.some(Boolean), anyExact = apx.some(x => !x);
  const mkPool = async (from: number, approx: boolean) => {
    const out: DateData[] = [];
    for (let k = 0; k < POOL; k++) {
      out.push(dateData(base.utc, baseSun, ay, new Date(lo + rnd() * (hi - lo)), approx));
      if (k % 15 === 14) { onProgress?.(from + (k / POOL) * 0.1); await pause(); }
    }
    return out;
  };
  // Kontrol grupları, gerçek olaylarla aynı tarih belirsizliğiyle kurulur (adil karşılaştırma)
  const poolA = anyExact ? await mkPool(0.5, false) : [], poolB = anyExact ? await mkPool(0.6, false) : [];
  const poolAx = anyApx ? await mkPool(0.7, true) : [], poolBx = anyApx ? await mkPool(0.8, true) : [];
  const pickFrom = (k: number, ex: DateData[], ax: DateData[]) => (apx[k] ? ax : ex)[Math.floor(rnd() * POOL)];
  const sets = [...Array(NULL_SETS)].map(() => types.map((_, k) => pickFrom(k, poolA, poolAx)));
  const tests = [...Array(TEST_SETS)].map(() => types.map((_, k) => pickFrom(k, poolB, poolBx)));

  // 3) Puanlar: gerçek olaylar ve her kontrol grubu için, her aday saatte
  const score = (c: Cand, ds: DateData[]) => ds.reduce((s, d, k) => s + wts[k] * eventScore(c, types[k], d), 0);
  let realS = cands.map(c => score(c, real));
  let nullS = cands.map(c => sets.map(ds => score(c, ds)));
  const stats = (r: number[]) => { const mu = r.reduce((a, b) => a + b, 0) / r.length; return { mu, sd: Math.max(0.8, Math.sqrt(r.reduce((a, b) => a + (b - mu) ** 2, 0) / r.length)) }; };
  let st = nullS.map(stats);
  let z = realS.map((s, i) => (s - st[i].mu) / st[i].sd);

  // 3b) İnce tarama: en iyi bölgelerin çevresi dakika dakika
  const top0 = cands.map((c, i) => i).sort((a, b) => z[b] - z[a]);
  const seeds: number[] = [];
  for (const i of top0) { if (seeds.every(m => Math.abs(m - cands[i].m) >= 12)) seeds.push(cands[i].m); if (seeds.length === 6) break; }
  const have = new Set(cands.map(c => c.m));
  for (const s0 of seeds) for (let m = s0 - step + 1; m < s0 + step; m++) {
    if (m < 0 || m >= 1440 || have.has(m) || ((birth.timeKnown || win) && Math.abs(m - center) > span)) continue;
    const c = mkCand(m); if (!c) continue;
    have.add(m); cands.push(c);
    const rs = score(c, real), ns = sets.map(ds => score(c, ds)), stt = stats(ns);
    realS.push(rs); nullS.push(ns); st.push(stt); z.push((rs - stt.mu) / stt.sd);
  }
  const mu = st.map(x => x.mu), sd = st.map(x => x.sd);
  // Kayıtlı saat çoğu zaman 15–30 dakika içinde doğrudur: ±15 dk cezasız, ötesinde yumuşak artan ceza (60 dk'da 0,3; 100 dk'da ~1 sapma).
  // Zayıf bir tesadüf saati kaydıramaz, güçlü kanıt yine de kaydırabilir.
  const pen = (m: number) => (birth.timeKnown ? 0.3 * Math.max(0, (Math.abs(m - center) - 15) / 45) ** 2 : 0);
  z = z.map((v, i) => v - pen(cands[i].m));
  onProgress?.(0.95);

  // 4) Anlamlılık: rastgele tarihlerle elde edilen "en iyi aday" puanlarının dağılımı
  const bestZ = Math.max(...z);
  // Ortalamayı hesaplarken kullanılmamış tarihlerle: gerçek olaylarla aynı koşulda karşılaştırılır
  const nullBest = tests.map(ds => Math.max(...cands.map((c, i) => (score(c, ds) - mu[i]) / sd[i] - pen(c.m))));
  const p = (nullBest.filter(x => x >= bestZ).length + 1) / (TEST_SETS + 1);

  // 5) Birbirine 12 dakikadan yakın olmayan en iyi üç aday
  const order = cands.map((c, i) => i).sort((a, b) => z[b] - z[a]);
  const pick: number[] = [];
  for (const i of order) { if (pick.every(j => Math.abs(cands[j].m - cands[i].m) >= 12)) pick.push(i); if (pick.length === 3) break; }
  const list: Candidate[] = pick.map(i => {
    const c = cands[i];
    const hits: { event: number; text: string }[] = [];
    real.forEach((d, k) => { const h: string[] = []; eventScore(c, types[k], d, h, lang); h.forEach(text => hits.push({ event: k, text })); });
    return { hour: Math.floor(c.m / 60), minute: c.m % 60, score: realS[i], z: z[i], asc: c.asc, mc: c.mc, hits };
  });
  // 6) Olası aralık: en iyi adayın çevresinde, puanı en iyiye yakın kalan kesintisiz dakikalar
  const byM = cands.map((c, i) => ({ m: c.m, z: z[i] })).sort((a, b) => a.m - b.m);
  const bi = byM.findIndex(x => x.m === cands[pick[0]].m);
  const thr = bestZ - Math.max(0.5, Math.abs(bestZ) * 0.15);
  const b0 = cands[pick[0]].m;
  let l = bi, r = bi;
  while (l > 0 && byM[l - 1].z >= thr && b0 - byM[l - 1].m <= 20) l--;
  while (r < byM.length - 1 && byM[r + 1].z >= thr && byM[r + 1].m - b0 <= 20) r++;
  // Komşu dakikalar arasında puan dalgalanabilir: aralık en az ±4 dakika
  const rLo = Math.max(0, Math.min(byM[l].m, b0 - 4)), rHi = Math.min(1439, Math.max(byM[r].m, b0 + 4));
  onProgress?.(1);
  const margin = list.length > 1 ? (z[pick[0]] - z[pick[1]]) / Math.max(0.01, Math.abs(z[pick[0]])) : 1;
  // En iyi saat olayların en az yarısını açıklamalı: tek bir güçlü eşleşmeyle güven verilmez
  const explained = real.filter((d, k) => eventScore(cands[pick[0]], types[k], d) >= 0.3).length;
  const far = cands.map((c, i) => ({ m: c.m, z: z[i] })).filter(x => Math.abs(x.m - cands[pick[0]].m) >= 30).reduce((a, x) => Math.max(a, x.z), -Infinity);
  const margin30 = (bestZ - far) / Math.max(0.01, Math.abs(bestZ));
  const diag = { p, margin, margin30, explained, n: real.length, bestZ };
  return { clusters, eff, diag, list, used: evs.length, confident: p <= P_OK && bestZ > 0 && margin >= (apx.some(Boolean) ? 0.3 : MARGIN) && explained >= Math.ceil(real.length / 2), p, range: [rLo, rHi] };
}
