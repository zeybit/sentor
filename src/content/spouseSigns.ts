// Eşin olası burçları ve isminin ilk sesi.
// Burçlar: 7. ev (alçalan) burcu, 7. ev yöneticisinin burcu, 7. evdeki gezegenler, Venüs (ve kadın haritasında Mars), Juno.
// İsim: Vedik gelenekteki nakşatra hece tablosu (her nakşatra çeyreğinin bir başlangıç hecesi vardır);
// 7. ev yöneticisinin, alçalanın ve Darakaraka'nın nakşatra çeyreği okunur. Halk geleneğidir; kesinlik iddiası yoktur.
import type { BodyId, Chart } from '../engine/astro';
import { SIGN_RULERS } from '../engine/astro';
import { SIGNS, BODIES } from './base';
import { darakarakaOf } from './spouseDeep';

type L = { tr: string; en: string };
const l = (tr: string, en: string): L => ({ tr, en });

// 27 nakşatra × 4 çeyrek başlangıç hecesi (geleneksel Avakahada tablosu)
const SYL: string[][] = [
  ['Çu', 'Çe', 'Ço', 'La'], ['Li', 'Lu', 'Le', 'Lo'], ['A', 'İ', 'U', 'E'], ['O', 'Va', 'Vi', 'Vu'], ['Ve', 'Vo', 'Ka', 'Ki'],
  ['Ku', 'Ga', 'Na', 'Ça'], ['Ke', 'Ko', 'Ha', 'Hi'], ['Hu', 'He', 'Ho', 'Da'], ['Di', 'Du', 'De', 'Do'], ['Ma', 'Mi', 'Mu', 'Me'],
  ['Mo', 'Ta', 'Ti', 'Tu'], ['Te', 'To', 'Pa', 'Pi'], ['Pu', 'Şa', 'Na', 'Ta'], ['Pe', 'Po', 'Ra', 'Ri'], ['Ru', 'Re', 'Ro', 'Ta'],
  ['Ti', 'Tu', 'Te', 'To'], ['Na', 'Ni', 'Nu', 'Ne'], ['No', 'Ya', 'Yi', 'Yu'], ['Ye', 'Yo', 'Ba', 'Bi'], ['Bu', 'Da', 'Fa', 'Da'],
  ['Be', 'Bo', 'Ca', 'Ci'], ['Cu', 'Ce', 'Co', 'Ga'], ['Ga', 'Gi', 'Gu', 'Ge'], ['Go', 'Sa', 'Si', 'Su'], ['Se', 'So', 'Da', 'Di'],
  ['Du', 'Ta', 'Ca', 'Da'], ['De', 'Do', 'Ça', 'Çi'],
];
const NAK = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];

function ayanamsa(ch: Chart): number {
  const i = ch.input as any; const T = (i.year + ((i.month - 1) + (i.day - 1) / 31) / 12 - 2000) / 100;
  return 23.857 + 1.39689 * T;
}
function pada(ch: Chart, tropLon: number) {
  const sid = ((tropLon - ayanamsa(ch)) % 360 + 360) % 360;
  const n = Math.floor(sid / (360 / 27)), p = Math.floor((sid % (360 / 27)) / (360 / 108));
  return { nak: n, pada: p, syl: SYL[n][p] };
}

export interface SpouseSignsResult { signs: { sign: number; score: number; why: L[] }[]; letters: { letter: string; syl: string; from: L; nak: string }[] }

export function spouseSigns(ch: Chart, gender?: 'f' | 'm' | null): SpouseSignsResult {
  const sc = new Map<number, { score: number; why: L[] }>();
  const add = (s: number, w: number, why: L) => { const e = sc.get(s) ?? { score: 0, why: [] }; e.score += w; e.why.push(why); sc.set(s, e); };
  const P = ch.positions;
  const timed = ch.cusps.length > 0 && ch.input.timeKnown !== false;
  if (timed) {
    const s7 = Math.floor(ch.cusps[6] / 30);
    add(s7, 3, l('7. evinin (alçalanın) burcu', 'your 7th house (Descendant) sign'));
    const r = SIGN_RULERS[s7] as BodyId;
    add(P[r].sign, 2, l(`7. ev yöneticisi ${BODIES[r].name.tr} bu burçta`, `7th ruler ${BODIES[r].name.en} is in this sign`));
    for (const id of ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'] as BodyId[]) if (P[id].house === 7) add(P[id].sign, 2, l(`${BODIES[id].name.tr} 7. evinde`, `${BODIES[id].name.en} in your 7th house`));
  }
  add(P.venus.sign, 2, l('Venüs’ün burcu: çekildiğin kişi tipi', 'your Venus sign: the type you are drawn to'));
  if (gender === 'f') add(P.mars.sign, 1, l('Mars’ın burcu: kadın haritasında erkek partner imgesi', 'your Mars sign: the male partner image in a woman’s chart'));
  if (gender === 'm') add(P.moon.sign, 1, l('Ay’ın burcu: erkek haritasında eş imgesi', 'your Moon sign: the wife image in a man’s chart'));
  if (P.juno) add(P.juno.sign, 1, l('Juno’nun burcu: evlilik ortağı', 'your Juno sign: the marriage partner'));
  const signs = [...sc.entries()].map(([sign, v]) => ({ sign, ...v })).sort((a, b) => b.score - a.score).slice(0, 4);

  const letters: SpouseSignsResult['letters'] = [];
  const push = (lon: number, from: L) => {
    const p = pada(ch, lon); const syl = p.syl; const letter = syl.startsWith('Ç') ? 'Ç' : syl.startsWith('Ş') ? 'Ş' : syl[0];
    if (!letters.some(x => x.syl === syl)) letters.push({ letter, syl, from, nak: NAK[p.nak] });
  };
  if (timed) {
    const s7 = Math.floor(ch.cusps[6] / 30); const r = SIGN_RULERS[s7] as BodyId;
    push(P[r].lon, l(`7. ev yöneticisi ${BODIES[r].name.tr}`, `7th ruler ${BODIES[r].name.en}`));
    push(ch.cusps[6], l('alçalan derecesi', 'Descendant degree'));
  }
  const dk = darakarakaOf(ch).planet;
  push(P[dk].lon, l(`Darakaraka (eş göstergesi) ${BODIES[dk].name.tr}`, `Darakaraka (spouse significator) ${BODIES[dk].name.en}`));
  return { signs, letters };
}

export const signName = (s: number, lang: 'tr' | 'en') => SIGNS[s][lang];
