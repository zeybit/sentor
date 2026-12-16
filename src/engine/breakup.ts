// Ayrılık anı haritası yorumu: ayrılığın yaşandığı anın haritasında "kesin ayrılık", "barışma" ve "üçüncü kişi"
// göstergelerini tek tek kontrol eder. Kurallar geleneksel (horary) astrolojiden derlenmiş bir kontrol listesidir;
// 1. ev = ayrılan kişi, 7. ev = ayrılığı yaşayan kişi. Sayılar bir olasılık değil, bir "işaret yoğunluğu"dur.
import type { BodyId, Chart } from './astro';
import { angleDiff, bodyLon, localToUtc, norm, SIGN_RULERS } from './astro';
import type { BirthInput } from './astro';
import { castHorary, nextAspect, SEVEN, signExit, strength } from './horary';
import type { Hit } from './horary';
import { BODIES, SIGNS, type L } from '../content/base';

const l = (tr: string, en: string): L => ({ tr, en });
const DAY = 86400000;

export type Kind = 'breakup' | 'reconcile' | 'third';
export interface Ind { id: string; kind: Kind; natal?: boolean; text: L }

const MALEFIC: BodyId[] = ['mars', 'saturn', 'uranus', 'neptune', 'pluto'];
const OUTER: BodyId[] = ['uranus', 'neptune', 'pluto'];
const ALLP: BodyId[] = [...SEVEN, ...OUTER];
const ANG = [{ type: 'conjunction', a: 0 }, { type: 'sextile', a: 60 }, { type: 'square', a: 90 }, { type: 'trine', a: 120 }, { type: 'opposition', a: 180 }] as const;
type AType = (typeof ANG)[number]['type'];
const HARD: AType[] = ['conjunction', 'square', 'opposition'];

const nm = (id: BodyId): L => BODIES[id].name;
const sg = (n: number): L => SIGNS[n];
const cat = (...p: (L | string)[]): L => ({ tr: p.map(x => (typeof x === 'string' ? x : x.tr)).join(''), en: p.map(x => (typeof x === 'string' ? x : x.en)).join('') });

/** İki gezegen arasındaki Batlamyus açısı (varsa), orb ve uygulayan/ayrılan bilgisiyle */
function asp(ch: Chart, x: BodyId, y: BodyId, orb = 7) {
  const d = angleDiff(ch.positions[x].lon, ch.positions[y].lon);
  for (const A of ANG) {
    const o = Math.abs(d - A.a);
    if (o <= orb) {
      const dt = x === 'moon' || y === 'moon' ? 0.03 : 0.1;
      const t = new Date(ch.utc.getTime() + dt * DAY);
      const o2 = Math.abs(angleDiff(bodyLon(x, t), bodyLon(y, t)) - A.a);
      return { type: A.type as AType, orb: o, applying: o2 < o };
    }
  }
  return null;
}
const conj = (ch: Chart, x: BodyId, y: BodyId, orb: number) => angleDiff(ch.positions[x].lon, ch.positions[y].lon) <= orb;
const onAxis = (ch: Chart, id: BodyId, orb = 8) => angleDiff(ch.positions[id].lon, ch.asc!) <= orb || angleDiff(ch.positions[id].lon, ch.asc! + 180) <= orb;
const ess = (ch: Chart, id: BodyId) => strength(ch, id).ess;
const antis = (lon: number) => norm(180 - lon);
const contra = (lon: number) => norm(-lon);
const hasAntis = (ch: Chart, a: BodyId, lonB: number, orb = 2) => angleDiff(antis(ch.positions[a].lon), lonB) <= orb || angleDiff(contra(ch.positions[a].lon), lonB) <= orb;

const DOM: Partial<Record<BodyId, number[]>> = { sun: [4], moon: [3], mercury: [2, 5], venus: [1, 6], mars: [0, 7], jupiter: [8, 11], saturn: [9, 10] };
const EXA: Partial<Record<BodyId, number>> = { sun: 0, moon: 1, mercury: 5, venus: 11, mars: 9, jupiter: 3, saturn: 6 };
const receives = (ch: Chart, host: BodyId, guest: BodyId) => { const s = ch.positions[guest].sign; return !!(DOM[host]?.includes(s) || EXA[host] === s); };
const mutual = (ch: Chart, a: BodyId, b: BodyId) => receives(ch, a, b) && receives(ch, b, a);

function besieged(ch: Chart, id: BodyId) {
  const p = ch.positions[id];
  let prev: { x: BodyId; d: number } | null = null, next: { x: BodyId; d: number } | null = null;
  for (const x of SEVEN) {
    if (x === id) continue;
    const dn = norm(ch.positions[x].lon - p.lon), dp = norm(p.lon - ch.positions[x].lon);
    if (!next || dn < next.d) next = { x, d: dn };
    if (!prev || dp < prev.d) prev = { x, d: dp };
  }
  const bad = (o: { x: BodyId } | null) => !!o && (o.x === 'mars' || o.x === 'saturn') && ch.positions[o.x].house === p.house;
  return bad(prev) && bad(next);
}

/** Konumdan hızı (derece/gün) */
function speedOf(id: BodyId, d: Date) { let v = bodyLon(id, new Date(d.getTime() + DAY / 2)) - bodyLon(id, new Date(d.getTime() - DAY / 2)); if (v > 180) v -= 360; if (v < -180) v += 360; return v; }
const STATION: Partial<Record<BodyId, number>> = { mercury: 0.25, venus: 0.2, mars: 0.12, jupiter: 0.05, saturn: 0.03 };

/** Sabit yıldızlar (J2000 boylamı + yıllık presesyon); kötücül sayılan klasik yıldızlar */
const STARS: { name: L; base: number }[] = [
  { name: l('Algol', 'Algol'), base: 56.17 }, { name: l('Ülker (Alcyone)', 'Pleiades (Alcyone)'), base: 60.0 },
  { name: l('Antares', 'Antares'), base: 249.79 }, { name: l('Scheat', 'Scheat'), base: 329.28 },
];
const starLon = (base: number, utc: Date) => norm(base + 0.013972 * (utc.getUTCFullYear() + utc.getUTCMonth() / 12 - 2000));

export interface BreakupInput { year: number; month: number; day: number; hour: number; minute: number; lat: number; lon: number; tz: string }
export interface BreakupResult {
  chart: Chart; r1: BodyId; r7: BodyId; r12: BodyId; sameRuler: boolean;
  found: Ind[];
  total: Record<Kind, number>;
  count: Record<Kind, number>;
  level: { breakup: 'few' | 'some' | 'many'; reconcile: 'few' | 'some' | 'many' };
  notes: L[];
  natal: boolean;
}

export interface NatalRef { name: string; chart: Chart }

export function analyzeBreakup(inp: BreakupInput, natals: NatalRef[] = []): BreakupResult {
  const birth: BirthInput = { ...inp, timeKnown: true };
  const date = localToUtc(birth);
  const h = castHorary(date, inp.lat, inp.lon, 7);
  const ch = h.chart, P = ch.positions;
  const r1 = SIGN_RULERS[Math.floor(ch.asc! / 30)], r7 = SIGN_RULERS[Math.floor(ch.cusps[6] / 30)], r12 = SIGN_RULERS[Math.floor(ch.cusps[11] / 30)];
  const sameRuler = r1 === r7;
  const found: Ind[] = [];
  const total: Record<Kind, number> = { breakup: 0, reconcile: 0, third: 0 };
  const add = (id: string, kind: Kind, ok: boolean | null | undefined, text: L, natalOnly = false) => {
    total[kind]++;
    if (ok) found.push({ id, kind, text, natal: natalOnly || undefined });
  };
  const R1 = nm(r1), R7 = nm(r7);
  const hs = (id: BodyId) => `${P[id].house}. ev`;
  const moonExit = signExit('moon', date, 3);

  // Ay'ın ilerideki açıları (modern gezegenler dahil), sırayla
  const moonAsp: Hit[] = [...h.moonNext];
  for (const u of OUTER) { const x = nextAspect('moon', u, date, moonExit); if (x) moonAsp.push(x); }
  moonAsp.sort((a, b) => a.date.getTime() - b.date.getTime());

  const notes: L[] = [];
  // ---------- AYRILIK ----------
  const a17 = sameRuler ? null : asp(ch, r1, r7, 7);
  add('b-noasp', 'breakup', !sameRuler && !a17, cat('1. ev yöneticisi (', R1, ') ile 7. ev yöneticisi (', R7, ') arasında açı yok'));
  add('b-r1-612', 'breakup', [6, 12].includes(P[r1].house), cat('Ayrılan kişinin göstergesi ', R1, ' ', hs(r1), 'de'));
  add('b-r1-weak', 'breakup', ess(ch, r1) < 0, cat('Ayrılan kişinin göstergesi ', R1, ' ', sg(P[r1].sign), ' burcunda: zararda/düşüşte'));
  add('b-moon-void', 'breakup', h.moonVoid, l('Ay boşlukta: burcundan çıkana dek hiçbir gezegene açı yapmıyor', 'Moon is void of course'));
  add('b-moon-weak', 'breakup', ess(ch, 'moon') < 0, cat('Ay ', sg(P.moon.sign), ' burcunda: zararda/düşüşte'));
  add('b-sn-axis', 'breakup', onAxis(ch, 'southNode'), l('Güney ay düğümü 1–7. ev aksında (yükselen/alçalan noktada)', 'South Node on the 1st–7th house axis'));
  add('b-sn-1', 'breakup', P.southNode.house === 1, l('Güney ay düğümü 1. evde', 'South Node in the 1st house'));
  const axisMal = MALEFIC.filter(x => onAxis(ch, x));
  add('b-axis-mal', 'breakup', axisMal.length > 0, { tr: `Aks noktalarında kötücül gezegen: ${axisMal.map(x => nm(x).tr).join(', ')}`, en: `Malefic on the angles: ${axisMal.map(x => nm(x).en).join(', ')}` });
  if (!sameRuler) {
    add('b-siege', 'breakup', besieged(ch, r1) || besieged(ch, r7), cat('Yöneticilerden biri kötücül kuşatmada (', besieged(ch, r1) ? R1 : R7, ': iki yanında Mars ve Satürn)'));
  } else add('b-siege', 'breakup', besieged(ch, r1), cat('Ayrılan kişinin göstergesi ', R1, ' kötücül kuşatmada (iki yanında Mars ve Satürn)'));
  const m1 = moonAsp[0];
  add('b-moon-first', 'breakup', !!m1 && MALEFIC.includes(m1.b), m1 ? cat('Ay’ın ilk açısı ', nm(m1.b), ' ile (kötücül)') : l('', ''));

  // 1. ve 7. yöneticinin ilk açıları: birbirleriyle değil, zorlu şekilde kötücüllerle
  const firstAsp = (id: BodyId) => {
    const until = new Date(Math.min(signExit(id, date, 120).getTime(), date.getTime() + 120 * DAY));
    let best: Hit | null = null;
    for (const p of ALLP) { if (p === id) continue; const x = nextAspect(id, p, date, until); if (x && (!best || x.date < best.date)) best = x; }
    return best;
  };
  if (!sameRuler) {
    const f1 = firstAsp(r1), f7 = firstAsp(r7);
    const ok = !a17 && !!f1 && !!f7 && MALEFIC.includes(f1.b) && MALEFIC.includes(f7.b) && HARD.includes(f1.type as AType) && HARD.includes(f7.type as AType);
    add('b-first-mal', 'breakup', ok, f1 && f7 ? cat('İki yönetici birbirine açı kurmuyor, ilk açıları zorlu ve kötücüllerle: ', R1, '–', nm(f1.b), ', ', R7, '–', nm(f7.b)) : l('', ''));
  } else add('b-first-mal', 'breakup', false, l('', ''));

  const hardTo = (['saturn', 'mars', 'jupiter', 'neptune', 'uranus'] as BodyId[]).map(x => ({ x, a: x === r1 ? null : asp(ch, r1, x, 6) })).filter(o => o.a && (o.a.type === 'square' || o.a.type === 'opposition'));
  add('b-r1-hard', 'breakup', hardTo.length > 0, hardTo.length ? cat('Ayrılan kişinin göstergesi ', R1, ' ile ', nm(hardTo[0].x), ' arasında ', hardTo[0].a!.type === 'square' ? 'kare' : 'karşıt', ' açı') : l('', ''));
  const sunHard = (['jupiter', 'mars', 'saturn', 'neptune', 'uranus'] as BodyId[]).map(x => ({ x, a: asp(ch, 'sun', x, 6) })).filter(o => o.a && o.a.type === 'square');
  add('b-sun-sq', 'breakup', sunHard.length > 0, sunHard.length ? cat('Güneş ile ', nm(sunHard[0].x), ' arasında kare (ortak ayrılık kararlarında görülür)') : l('', ''));
  const stat = (id: BodyId) => STATION[id] !== undefined && Math.abs(speedOf(id, date)) < STATION[id]!;
  add('b-station', 'breakup', stat(r1) || stat(r7), cat('Yöneticilerden biri durağan: ', stat(r1) ? R1 : R7, ' yön değiştirmek üzere (sıkışmış, çözümsüz hissi)'));
  // Ay, 1. ev yöneticisine ışık taşırken engele uğruyor
  const iTo1 = moonAsp.findIndex(x => x.b === r1);
  const block = iTo1 > 0 ? moonAsp.slice(0, iTo1).find(x => (x.b === 'mars' || x.b === 'saturn') && HARD.includes(x.type as AType)) : null;
  add('b-moon-block', 'breakup', !!block, block ? cat('Ay, ', R1, '’a ışık taşırken önce ', nm(block.b), ' ile karşılaşıyor (engel)') : l('', ''));
  const third: BodyId[] = (['venus'] as BodyId[]).filter(x => x !== r1 && x !== r7);
  const thirdLons = [...third.map(x => ({ n: nm(x), lon: P[x].lon })), { n: l('Lilith', 'Lilith'), lon: P.lilith.lon }];
  const antT = thirdLons.find(t => (hasAntis(ch, r1, t.lon) || (!sameRuler && hasAntis(ch, r7, t.lon))));
  add('b-antis-third', 'breakup', !!antT, antT ? cat('1. ya da 7. ev yöneticisi, üçüncü kişiyi temsil eden ', antT.n, ' ile antisya bağında') : l('', ''));
  add('b-fire-water', 'breakup', SEVEN.filter(x => [0, 4, 8, 3, 7, 11].includes(P[x].sign)).length <= 2, l('Haritada ateş ve su etkisi az (yedi gezegenden en çok ikisi)', 'Little fire and water in the chart (at most two of the seven planets)'));
  add('b-fixed', 'breakup', SEVEN.filter(x => [1, 4, 7, 10].includes(P[x].sign)).length >= 4, l('Haritada sabit nitelik ağır basıyor (yedi gezegenden en az dördü sabit burçta)', 'Fixed quality dominates (four or more of the seven planets in fixed signs)'));
  add('b-combust', 'breakup', strength(ch, r1).combust || strength(ch, r7).combust, cat('Yöneticilerden biri yanık (Güneş’e çok yakın): ', strength(ch, r1).combust ? R1 : R7));
  const f29 = (lon: number, sign: number) => [1, 4, 7, 10].includes(sign) && lon % 30 >= 29;
  const f29list = [['Yükselen', ch.asc!], ['Ay', P.moon.lon], [R1.tr, P[r1].lon], [R7.tr, P[r7].lon]].filter(([, lon]) => f29(lon as number, Math.floor((lon as number) / 30)));
  add('b-29', 'breakup', f29list.length > 0, { tr: `Sabit burçta 29. derecede: ${f29list.map(x => x[0]).join(', ')}`, en: `At 29° of a fixed sign: ${f29list.map(x => (x[0] === 'Yükselen' ? 'Ascendant' : x[0] === 'Ay' ? 'Moon' : x[0])).join(', ')}` });
  add('b-1-12', 'breakup', r1 !== r12 && !!asp(ch, r1, r12, 7), cat('1. ev yöneticisi (', R1, ') ile 12. ev yöneticisi (', nm(r12), ') arasında açı'));
  const so = asp(ch, 'sun', 'moon', 8);
  add('b-sun-moon', 'breakup', !!so && so.type === 'opposition', l('Güneş–Ay karşıtlığı: iki tarafın ilişkiden istekleri ayrışıyor', 'Sun–Moon opposition: the two want different things'));
  const n12 = ALLP.filter(x => P[x].house === 12);
  add('b-12st', 'breakup', n12.length >= 3 && n12.some(x => x === 'mars' || x === 'saturn' || OUTER.includes(x)), l('12. evde kötücül gezegenli stelyum', 'A stellium with malefics in the 12th house'));
  const stars = STARS.map(s => ({ s, lon: starLon(s.base, date) }));
  const starHit = stars.find(({ lon }) => [r1, r7, 'moon' as BodyId].some(x => angleDiff(P[x].lon, lon) <= 1.5) || angleDiff(ch.asc!, lon) <= 1.5);
  add('b-star', 'breakup', !!starHit, starHit ? cat('Kötücül sabit yıldız etkisi: ', starHit.s.name, ' bir göstergeyle kavuşumda') : l('', ''));
  const antM = [r1, r7].flatMap(x => (['mars', 'saturn'] as BodyId[]).filter(m => m !== x && hasAntis(ch, x, P[m].lon)).map(m => ({ x, m })))[0];
  add('b-antis', 'breakup', !!antM, antM ? cat('Antisya enerjisi: ', nm(antM.x), ' ile ', nm(antM.m), ' antisya/karşı antisya bağında') : l('', ''));
  // Geri hareket
  const retro = (['mercury', 'venus', 'mars'] as BodyId[]).filter(x => P[x].retro);
  add('b-retro', 'breakup', retro.length > 0, { tr: `Ayrılık anında retro: ${retro.map(x => nm(x).tr).join(', ')} (o gezegenin konusu çözülmeden kalır)`, en: `Retrograde at the breakup: ${retro.map(x => nm(x).en).join(', ')} (what it rules stays unresolved)` });

  for (const { name, chart: nat } of natals) {
    const N = nat.positions;
    const pre = (x: L): L => ({ tr: `${name}: ${x.tr}`, en: `${name}: ${x.en}` });
    add('n-sat-exalt-' + name, 'breakup', N.saturn.sign === 6, pre(l('natal Satürn yücelimde (Terazi); ayrılıkta soğukkanlı ve sağlam durur', 'natal Saturn is exalted (Libra)')), true);
    const sq = ([r1, r7, 'moon'] as BodyId[]).find(x => { const d = angleDiff(N.saturn.lon, P[x].lon); return Math.abs(d - 90) <= 5 || Math.abs(d - 180) <= 5; });
    add('n-sat-hard-' + name, 'breakup', !!sq, sq ? pre(cat('natal Satürn’ün, ayrılık anındaki ', nm(sq), ' göstergesine kare/karşıt açısı var')) : l('', ''), true);
    const sn = (['sun', 'moon', 'mercury', 'venus', 'mars'] as BodyId[]).find(x => angleDiff(N[x].lon, N.southNode.lon) <= 6);
    add('n-sn-pers-' + name, 'breakup', !!sn, sn ? pre(cat('natal ', nm(sn), ' güney ay düğümüyle kavuşumda')) : l('', ''), true);
    if (angleDiff(N.saturn.lon, ch.asc!) <= 8 || angleDiff(N.saturn.lon, ch.asc! + 180) <= 8)
      notes.push(pre(l('natal Satürn, ayrılık anında yükselen/alçalan noktada: geleneksel yorumda bu ayrılık hem karmik hem de bir ders; yaşanması gerekiyordu, öğrettiği şey asıl kazanım.', 'natal Saturn sits on the Ascendant/Descendant of the breakup chart: traditionally a karmic separation and a lesson.')));
    for (const x of retro) if (!N[x].retro) notes.push(pre(cat('natal ', nm(x), ' retro değil, ama ayrılık anında retro: bu konuda (', x === 'mercury' ? 'iletişim' : x === 'venus' ? 'sevgi ve değer' : 'eylem ve öfke', ') çözüm üretmek zorlaşır, sorunu kabul etmemek de kolaylaşır.')));
  }
  if (!natals.length && retro.length) notes.push(l('Natal haritanla karşılaştırmak için profilini ekle: retro bir gezegen senin haritanda da retroysa etkisi daha az sert olur.', 'Add your birth profile to compare: a planet retrograde in your own chart too is less harsh.'));

  // ---------- BARIŞMA ----------
  if (!sameRuler) {
    const ts = a17 && (a17.type === 'trine' || a17.type === 'sextile') && a17.applying;
    add('r-ts', 'reconcile', !!ts, cat('1. ve 7. ev yöneticisi (', R1, ', ', R7, ') arasında uygulayan ', a17?.type === 'trine' ? 'üçgen' : 'sekstil'));
    const cj = a17 && a17.type === 'conjunction' && a17.applying;
    add('r-conj', 'reconcile', !!cj && (ess(ch, r1) > 0 || ess(ch, r7) > 0), l('1. ve 7. ev yöneticileri uygulayan kavuşuma ilerliyor ve en az biri güçlü', 'The two rulers apply to conjunction and at least one is dignified'));
    const clear = !!h.perfection && !h.prohibition && !h.refranation;
    add('r-perf', 'reconcile', clear, h.perfection ? cat('1. ev yöneticisi 7. ev yöneticisine ilerliyor ve açı engellenmeden tamamlanıyor (', h.perfection.type === 'conjunction' ? 'kavuşum' : h.perfection.type === 'sextile' ? 'sekstil' : h.perfection.type === 'trine' ? 'üçgen' : h.perfection.type === 'square' ? 'kare' : 'karşıt', ')') : l('', ''));
    add('r-recep', 'reconcile', h.reception.mutual, l('1. ve 7. ev yöneticileri arasında karşılıklı ağırlama (yöneticilik/yücelim): iki taraf birbirinin evinde', 'Mutual reception between the two rulers'));
    add('r-dig1', 'reconcile', ess(ch, r1) >= 4, cat('1. ev yöneticisi ', R1, ' asil: kendi burcunda/yüceliminde'));
    add('r-dig7', 'reconcile', ess(ch, r7) >= 4, cat('7. ev yöneticisi ', R7, ' asil: kendi burcunda/yüceliminde'));
    add('r-samehouse', 'reconcile', !!a17 && a17.applying && P[r1].house === P[r7].house && !h.prohibition && !h.refranation, l('İki yönetici aynı evde, birbirine yaklaşıyor ve araya engel girmiyor', 'Both rulers in one house, approaching with nothing in between'));
    add('r-nosiege', 'reconcile', !besieged(ch, r1) && !besieged(ch, r7) && found.filter(x => x.kind === 'reconcile').length >= 2, l('Yöneticilerden hiçbiri kötücül kuşatmada değil (diğer barışma işaretleri destekleniyor)', 'Neither ruler is besieged by malefics'));
    add('r-collect', 'reconcile', !!h.collection, h.collection ? cat('İki yöneticinin ışığı daha yavaş bir gezegende (', nm(h.collection.by), ') toplanıyor') : l('', ''));
    add('r-moon-trans', 'reconcile', h.translation?.by === 'moon', l('Ay ışığı bir yöneticiden diğerine engellenmeden taşıyor', 'The Moon carries light between the two rulers'));
  } else {
    for (const k of ['r-ts', 'r-conj', 'r-perf', 'r-recep', 'r-dig7', 'r-samehouse', 'r-collect', 'r-moon-trans']) add(k, 'reconcile', false, l('', ''));
    add('r-dig1', 'reconcile', ess(ch, r1) >= 4, cat('Tek yönetici ', R1, ' asil: kendi burcunda/yüceliminde'));
    add('r-nosiege', 'reconcile', false, l('', ''));
  }
  add('r-moon-exalt', 'reconcile', P.moon.sign === 1, l('Ay yücelimde (Boğa)', 'Moon exalted (Taurus)'));
  add('r-moon-dom', 'reconcile', P.moon.sign === 3, l('Ay kendi burcunda (Yengeç)', 'Moon in its own sign (Cancer)'));
  const mfav = ([r1, r7] as BodyId[]).find(x => { const a = asp(ch, 'moon', x, 7); return x !== 'moon' && a && a.applying && (a.type === 'trine' || a.type === 'sextile'); });
  add('r-moon-asp', 'reconcile', !!mfav, mfav ? cat('Ay, ', nm(mfav), ' göstergesine uygulayan üçgen/sekstil yapıyor') : l('', ''));
  add('r-venus-sign', 'reconcile', [1, 6, 11].includes(P.venus.sign), cat('Venüs ', sg(P.venus.sign), ' burcunda (kendi evi/yücelimi)'));
  const axisBen = (['venus', 'jupiter'] as BodyId[]).filter(x => onAxis(ch, x));
  const supp = axisBen.filter(x => [r1, r7].some(r => r !== x && asp(ch, x, r, 6) && ['conjunction', 'trine', 'sextile'].includes(asp(ch, x, r, 6)!.type)));
  add('r-axis-ben', 'reconcile', supp.length > 0, supp.length ? cat('Aks noktasında ', nm(supp[0]), ' ve göstergeleri destekliyor') : l('', ''));
  add('r-axis-dig', 'reconcile', axisBen.some(x => ess(ch, x) > 0), l('Aks noktasındaki Venüs/Jüpiter aynı zamanda kendi burcunda/yüceliminde', 'The Venus/Jupiter on the angles is also dignified'));
  const sm = asp(ch, 'sun', 'moon', 8);
  add('r-sun-moon', 'reconcile', !!sm && sm.applying && (sm.type === 'trine' || sm.type === 'sextile'), l('Güneş–Ay uygulayan üçgen/sekstil', 'Sun–Moon applying trine/sextile'));
  const vj = asp(ch, 'venus', 'jupiter', 7);
  const conn = (x: BodyId) => ([r1, r7] as BodyId[]).some(r => r !== x && !!asp(ch, x, r, 6));
  add('r-venus-jup', 'reconcile', !!vj && vj.applying && (vj.type === 'trine' || vj.type === 'sextile') && (conn('venus') || conn('jupiter')), l('Venüs–Jüpiter uygulayan üçgen/sekstil ve göstergelerle bağlantılı', 'Venus–Jupiter applying trine/sextile, linked to the rulers'));
  const mj = asp(ch, 'moon', 'jupiter', 7);
  add('r-moon-jup', 'reconcile', !!mj && mj.applying && (mj.type === 'trine' || mj.type === 'sextile') && (conn('jupiter') || conn('moon')), l('Ay–Jüpiter uygulayan üçgen/sekstil ve göstergelerle bağlantılı', 'Moon–Jupiter applying trine/sextile, linked to the rulers'));

  // ---------- ÜÇÜNCÜ KİŞİ ----------
  const others = ALLP.filter(x => x !== r1 && x !== r7 && x !== 'sun' || x === 'sun' && r1 !== 'sun' && r7 !== 'sun');
  const c1 = others.find(x => P[x].house === P[r1].house && angleDiff(P[x].lon, P[r1].lon) <= 3);
  add('t-conj', 'third', !!c1, c1 ? cat('Ayrılan kişinin göstergesi ', R1, ', ', nm(c1), ' ile çok yakın kavuşumda (aynı evde)') : l('', ''));
  add('t-lil-house', 'third', [1, 7, 5, 4, 10].includes(P.lilith.house), cat('Lilith ', hs('lilith'), 'de'));
  add('t-lil-r1', 'third', angleDiff(P.lilith.lon, P[r1].lon) <= 3 && P.lilith.house === P[r1].house, cat('Ayrılan kişinin göstergesi ', R1, ' ile Lilith tam/çok yakın kavuşumda'));
  add('t-venus-retro', 'third', P.venus.retro, l('Venüs retro', 'Venus retrograde'));
  add('t-moon-lil', 'third', angleDiff(P.moon.lon, P.lilith.lon) <= 4, l('Ay, Lilith ile kavuşumda (olayların gidişatı)', 'Moon conjunct Lilith'));
  const g = (h2: number) => ALLP.filter(x => P[x].house === h2).length;
  const sc = ALLP.filter(x => P[x].sign === 7).length >= 3 || ALLP.filter(x => P[x].sign === 1).length >= 3;
  add('t-stell', 'third', g(12) >= 3 || g(2) >= 3 || g(8) >= 3 || sc, l('Stelyum (12. ev, 2–8. ev ekseni ya da Akrep/Boğa): ilişkideki doyumsuzluk başka birine yönelmeye zemin hazırlayabilir', 'A stellium (12th, 2nd/8th axis, or Scorpio/Taurus)'));
  const o1 = asp(ch, r1, 'neptune', 6);
  add('t-neptune-opp', 'third', r1 !== 'neptune' && !!o1 && o1.type === 'opposition', cat('Ayrılan kişinin göstergesi ', R1, ' Neptün ile karşıt: belirsizlikler, bilinmeyenler'));
  const hardN = r1 !== 'neptune' && ((asp(ch, r1, 'neptune', 6) && ['square', 'opposition'].includes(asp(ch, r1, 'neptune', 6)!.type)) || (r1 !== r12 && !!asp(ch, r1, r12, 6) && ['square', 'opposition'].includes(asp(ch, r1, r12, 6)!.type)));
  add('t-sign-hard', 'third', [7, 4, 6, 11].includes(P[r1].sign) && hardN, cat('Ayrılan kişinin göstergesi ', R1, ' ', sg(P[r1].sign), ' burcunda ve Neptün/12. ev yöneticisiyle olumsuz açıda'));
  add('t-neptune-axis', 'third', onAxis(ch, 'neptune'), l('Neptün aks noktasında', 'Neptune on the angles'));
  const alg = starLon(56.17, date);
  add('t-algol', 'third', angleDiff(P[r1].lon, alg) <= 1.5, cat('Ayrılan kişinin göstergesi ', R1, ' Algol ile kavuşumda'));
  const rec = ALLP.find(x => x !== r1 && x !== r7 && ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'].includes(x) && mutual(ch, r1, x));
  add('t-recep', 'third', !!rec, rec ? cat('Ayrılan kişinin göstergesi ', R1, ', ', nm(rec), ' ile karşılıklı ağırlamada (farklı bir gezegen)') : l('', ''));
  const vDeg = P.venus.lon % 30;
  add('t-venus-05', 'third', r1 !== 'venus' && r7 !== 'venus' && vDeg <= 5, cat('Venüs, yöneticilerden biri olmadığı halde burcun ilk 5 derecesinde', [5, 11].includes(P.venus.house) ? ' ve 5./11. evde' : ''));
  const vn = (['venus', 'neptune'] as BodyId[]).find(x => (x !== 'venus' || vDeg <= 5) && x !== r1 && hasAntis(ch, r1, P[x].lon));
  add('t-antis-r1', 'third', !!vn, vn ? cat('1. ev yöneticisinin antisyası ', nm(vn), ' ile kavuşumda') : l('', ''));
  const crowd = ALLP.filter(x => x !== r1 && P[x].house === P[r1].house);
  add('t-crowd', 'third', crowd.length >= 2, cat('Ayrılan kişinin göstergesi ', R1, ' ', hs(r1), 'de, yanında ', { tr: crowd.map(x => nm(x).tr).join(', '), en: crowd.map(x => nm(x).en).join(', ') }, ' var'));
  add('t-asc', 'third', [7, 6, 11, 4, 3].includes(Math.floor(ch.asc! / 30)), cat('Yükselen ', sg(Math.floor(ch.asc! / 30)), ': bu yükselenlerde üçüncü kişi ihtimali daha sık görülür'));

  const count: Record<Kind, number> = { breakup: 0, reconcile: 0, third: 0 };
  for (const f of found) count[f.kind]++;
  const level = {
    breakup: count.breakup >= 8 ? 'many' : count.breakup >= 4 ? 'some' : 'few',
    reconcile: count.reconcile >= 5 ? 'many' : count.reconcile >= 2 ? 'some' : 'few',
  } as BreakupResult['level'];
  if (sameRuler) notes.push(l('1. ve 7. ev aynı gezegen tarafından yönetiliyor; iki yöneticiyi karşılaştıran işaretler bu haritada uygulanamadı.', 'The 1st and 7th houses share a ruler, so the ruler-to-ruler checks do not apply.'));
  return { chart: ch, r1, r7, r12, sameRuler, found, total, count, level, notes, natal: natals.length > 0 };
}

