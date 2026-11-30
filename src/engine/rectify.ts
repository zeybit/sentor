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

export type EventType = 'love' | 'breakup' | 'career' | 'move' | 'child' | 'loss' | 'health';
export interface LifeEvent { date: string; type: EventType } // date: GG.AA.YYYY
type Ang = 'asc' | 'mc' | 'dsc' | 'ic';
// Ana köşe 1; ikincil köşe düşük tutulur, yoksa Yükselen/Alçalan ekseni ters çevrilmiş saat (≈12 saat sonrası) da aynı puanı alır
const TARGET: Record<EventType, Partial<Record<Ang, number>>> = {
  love: { dsc: 1, asc: 0.3 }, breakup: { dsc: 1, asc: 0.3 }, career: { mc: 1, asc: 0.3 }, move: { ic: 1, asc: 0.3 },
  child: { ic: 0.8, asc: 0.8 }, loss: { ic: 0.8, asc: 0.8 }, health: { asc: 1, dsc: 0.25 },
};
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
export interface RectifyResult { list: Candidate[]; used: number; confident: boolean; p: number }

/** Bir tarihe ait, olay türünden bağımsız gökyüzü verisi (temel haritaya göre) */
interface DateData { transits: [BodyId, number][]; arc: number; pMoon: number; ecl: number[] }
function dateData(baseUtc: Date, baseSun: number, ay: number, t: Date): DateData {
  const transits = SLOW.map(b => [b, norm(bodyLon(b, t) - ay)] as [BodyId, number]);
  const age = (t.getTime() - baseUtc.getTime()) / YEAR;
  const pd = new Date(baseUtc.getTime() + age * DAY);
  const pSun = norm(bodyLon('sun', pd) - ay), pMoon = norm(bodyLon('moon', pd) - ay);
  const ecl: number[] = [];
  try {
    let s = A.SearchGlobalSolarEclipse(new Date(t.getTime() - 70 * DAY));
    while (s.peak.date.getTime() < t.getTime() + 20 * DAY) { ecl.push(norm(bodyLon('sun', s.peak.date) - ay)); s = A.NextGlobalSolarEclipse(s.peak); }
    let l = A.SearchLunarEclipse(new Date(t.getTime() - 70 * DAY));
    while (l.peak.date.getTime() < t.getTime() + 20 * DAY) { if (l.kind !== 'penumbral') ecl.push(norm(bodyLon('moon', l.peak.date) - ay)); l = A.NextLunarEclipse(l.peak); }
  } catch { /* tutulma katmanı atlanır */ }
  return { transits, arc: norm(pSun - baseSun), pMoon, ecl };
}

const ANG_TR: Record<Ang, string> = { asc: 'Yükselen', mc: 'kariyer (MC)', dsc: 'partner (Alçalan)', ic: 'yuva (IC)' };
const ANG_EN: Record<Ang, string> = { asc: 'Ascendant', mc: 'MC', dsc: 'Descendant', ic: 'IC' };
const PN_TR: Partial<Record<BodyId, string>> = { sun: 'Güneş', moon: 'Ay', mercury: 'Merkür', venus: 'Venüs', mars: 'Mars', jupiter: 'Jüpiter', saturn: 'Satürn', uranus: 'Uranüs', neptune: 'Neptün', pluto: 'Plüton', node: 'Ay Düğümü' };
const PN_EN: Partial<Record<BodyId, string>> = { sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto', node: 'Node' };

/** Aday saatin köşeleri ve doğum gezegenleri */
interface Cand { m: number; asc: number; mc: number; natal: Record<string, number>; moonShift: number }

/** Bir olayın bir aday saat için puanı; `hits` verilirse açıklama satırları da toplanır */
function eventScore(c: Cand, type: EventType, d: DateData, hits?: string[], lang: 'tr' | 'en' = 'tr') {
  const angles: Record<Ang, number> = { asc: c.asc, mc: c.mc, dsc: norm(c.asc + 180), ic: norm(c.mc + 180) };
  const AN = lang === 'tr' ? ANG_TR : ANG_EN, PN = lang === 'tr' ? PN_TR : PN_EN;
  let v = 0;
  for (const [ak, w] of Object.entries(TARGET[type]) as [Ang, number][]) {
    const A_ = angles[ak];
    for (const [b, lon] of d.transits) {
      const orb = conjOrb(lon, A_);
      if (orb <= 1.5) { v += w * (1 - orb / 1.5) * (TW[b] ?? 0.5); hits?.push(lang === 'tr' ? `${PN[b]} geçişi ${AN[ak]} noktasında` : `transit ${PN[b]} on the ${AN[ak]}`); }
    }
    for (const p of PLANETS) {
      const pl = c.natal[p];
      const o1 = conjOrb(norm(pl + d.arc), A_), o2 = conjOrb(norm(A_ + d.arc), pl);
      if (o1 <= 1) { v += w * (1 - o1) * 0.9; hits?.push(lang === 'tr' ? `ilerletilmiş ${PN[p]}, ${AN[ak]} noktasına ulaşıyor` : `solar arc ${PN[p]} reaches the ${AN[ak]}`); }
      if (o2 <= 1) { v += w * (1 - o2) * 0.9; hits?.push(lang === 'tr' ? `ilerletilmiş ${AN[ak]} noktası, ${PN[p]} üzerine geliyor` : `solar arc ${AN[ak]} reaches ${PN[p]}`); }
    }
    // İlerletilmiş Ay, aday saatin kendi Ay konumuna göre kaydırılır
    const pm = conjOrb(norm(d.pMoon + c.moonShift), A_);
    if (pm <= 1.5) { v += w * (1 - pm / 1.5) * 0.8; hits?.push(lang === 'tr' ? `ilerletilmiş Ay ${AN[ak]} noktasında` : `progressed Moon on the ${AN[ak]}`); }
    for (const el of d.ecl) {
      const o = axisOrb(el, A_);
      if (o <= 2) { v += w * (1 - o / 2) * 0.6; hits?.push(lang === 'tr' ? `tutulma ${AN[ak]} eksenine düşüyor` : `an eclipse on the ${AN[ak]} axis`); }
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
export async function rectify(birth: BirthInput, events: LifeEvent[], opts: ChartOptions, lang: 'tr' | 'en', onProgress?: (p: number) => void): Promise<RectifyResult> {
  const base = computeChart({ ...birth, hour: birth.timeKnown ? birth.hour : 12, minute: birth.timeKnown ? birth.minute : 0, timeKnown: true }, opts);
  const ay = base.ayanamsa, baseSun = base.positions.sun.lon, baseMoon = base.positions.moon.lon;
  const evs = events.map(e => ({ e, t: parseDate(e.date) })).filter(x => x.t && x.t > base.utc) as { e: LifeEvent; t: Date }[];
  const empty: RectifyResult = { list: [], used: evs.length, confident: false, p: 1 };
  if (!evs.length) return empty;
  const real = evs.map(x => dateData(base.utc, baseSun, ay, x.t));
  const types = evs.map(x => x.e.type);

  // 1) Aday saatler
  const center = birth.timeKnown ? birth.hour * 60 + birth.minute : 12 * 60;
  const span = birth.timeKnown ? 120 : 720, step = birth.timeKnown ? 2 : 4;
  const mins: number[] = [];
  for (let m = center - span; m < center + span; m += step) if (m >= 0 && m < 1440) mins.push(m);
  const cands: Cand[] = [];
  for (let i = 0; i < mins.length; i++) {
    const m = mins[i];
    const c = computeChart({ ...birth, hour: Math.floor(m / 60), minute: m % 60, timeKnown: true }, opts);
    if (c.asc === null || c.mc === null) continue;
    const natal: Record<string, number> = {};
    for (const p of PLANETS) natal[p] = c.positions[p].lon;
    cands.push({ m, asc: c.asc, mc: c.mc, natal, moonShift: angleDiff(c.positions.moon.lon, baseMoon) });
    if (i % 30 === 29) { onProgress?.((i / mins.length) * 0.6); await pause(); }
  }
  if (!cands.length) return empty;

  // 2) Kontrol grubu: aynı olay türleri, gerçek olayların yaşandığı dönemden rastgele tarihler
  const ts = evs.map(x => x.t.getTime());
  const lo = Math.max(base.utc.getTime() + YEAR, Math.min(...ts) - 6 * YEAR), hi = Math.max(lo + YEAR, Math.max(...ts) + 6 * YEAR);
  const rnd = seeded(ts.reduce((a, t, k) => (a * 31 + Math.floor(t / DAY) + k * 7 + types[k].length) | 0, 7) ^ mins[0]);
  const mkPool = async (from: number) => {
    const out: DateData[] = [];
    for (let k = 0; k < POOL; k++) {
      out.push(dateData(base.utc, baseSun, ay, new Date(lo + rnd() * (hi - lo))));
      if (k % 15 === 14) { onProgress?.(from + (k / POOL) * 0.15); await pause(); }
    }
    return out;
  };
  const poolA = await mkPool(0.6), poolB = await mkPool(0.75);
  const sets = [...Array(NULL_SETS)].map(() => types.map(() => poolA[Math.floor(rnd() * POOL)]));
  const tests = [...Array(TEST_SETS)].map(() => types.map(() => poolB[Math.floor(rnd() * POOL)]));

  // 3) Puanlar: gerçek olaylar ve her kontrol grubu için, her aday saatte
  const score = (c: Cand, ds: DateData[]) => ds.reduce((s, d, k) => s + eventScore(c, types[k], d), 0);
  const realS = cands.map(c => score(c, real));
  const nullS = cands.map(c => sets.map(ds => score(c, ds)));
  const mu = nullS.map(r => r.reduce((a, b) => a + b, 0) / r.length);
  // Sapmaya taban: kontrol puanları çoğunlukla sıfır olduğundan, tek bir tesadüfi eşleşme dev bir z üretmesin
  const sd = nullS.map((r, i) => Math.max(0.8, Math.sqrt(r.reduce((a, b) => a + (b - mu[i]) ** 2, 0) / r.length)));
  const z = realS.map((s, i) => (s - mu[i]) / sd[i]);
  onProgress?.(0.95);

  // 4) Anlamlılık: rastgele tarihlerle elde edilen "en iyi aday" puanlarının dağılımı
  const bestZ = Math.max(...z);
  // Ortalamayı hesaplarken kullanılmamış tarihlerle: gerçek olaylarla aynı koşulda karşılaştırılır
  const nullBest = tests.map(ds => Math.max(...cands.map((c, i) => (score(c, ds) - mu[i]) / sd[i])));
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
  onProgress?.(1);
  const margin = list.length > 1 ? (z[pick[0]] - z[pick[1]]) / Math.max(0.01, Math.abs(z[pick[0]])) : 1;
  return { list, used: evs.length, confident: p <= P_OK && bestZ > 0 && margin >= MARGIN, p };
}
