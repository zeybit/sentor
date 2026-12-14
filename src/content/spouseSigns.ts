// Eşin olası burçları ve isminin ilk sesi.
// Burçlar iki gelenekten ayrı ayrı toplanır:
//  Batı (tropikal, Placidus): 7. ev başlangıcının burcu, 7. ev yöneticisinin burcu, 7. evdeki kişisel gezegenler,
//    Venüs; kadın haritasında Mars, erkek haritasında Ay; Juno.
//  Vedik (sidereal Lahiri, tam burç evleri): 7. burç, 7. yöneticinin burcu, Navamsa'da (D9) 7. burç ve 7. yöneticinin D9 burcu,
//    Darakaraka'nın burcu.
// İsim: Vedik Avakahada hece tablosu (27 nakşatra × 4 pada). Kaynaklardaki yöntem: sidereal haritada 7. ev yöneticisinin
//  nakşatrası, onun bulunduğu burcun yöneticisinin (depositor) nakşatrası ve 7. yöneticinin nakşatra efendisinin nakşatrası;
//  ayrıca Jaimini'nin eş göstergesi Darakaraka. Halk geleneğidir; kesinlik iddiası yoktur.
import type { BodyId, Chart } from '../engine/astro';
import { SIGN_RULERS } from '../engine/astro';
import { BODIES } from './base';
import { sid } from './spouseDeep';

type L = { tr: string; en: string };
const l = (tr: string, en: string): L => ({ tr, en });
const nm = (b: BodyId) => BODIES[b].name;

// Avakahada tablosu (Wikipedia "Nakshatra" tablosu ile karşılaştırıldı). Türkçe okunuşla: Ch→Ç, Sh→Ş, J→C, Bh→B, Dh→D, Th→T, Gh→G, Kh→H/K, Ph→F
const SYL: string[][] = [
  ['Çu', 'Çe', 'Ço', 'La'], ['Li', 'Lu', 'Le', 'Lo'], ['A', 'İ', 'U', 'E'], ['O', 'Va/Ba', 'Vi/Bi', 'Vu/Bu'], ['Ve/Be', 'Vo/Bo', 'Ka', 'Ki/Ke'],
  ['Ku', 'Ga', 'Na', 'Ça'], ['Ke', 'Ko', 'Ha', 'Hi'], ['Hu', 'He', 'Ho', 'Da'], ['Di', 'Du', 'De', 'Do'], ['Ma', 'Mi', 'Mu', 'Me'],
  ['Mo', 'Ta', 'Ti', 'Tu'], ['Te', 'To', 'Pa', 'Pi'], ['Pu', 'Şa', 'Na', 'Ta'], ['Pe', 'Po', 'Ra', 'Ri'], ['Ru', 'Re', 'Ro', 'Ta'],
  ['Ti', 'Tu', 'Te', 'To'], ['Na', 'Ni', 'Nu', 'Ne'], ['No', 'Ya', 'Yi', 'Yu'], ['Ye', 'Yo', 'Ba', 'Bi'], ['Bu', 'Da', 'Ba/Fa', 'Da'],
  ['Be', 'Bo', 'Ca', 'Ci'], ['Cu/Hi', 'Ce/Hu', 'Co/He', 'Ga/Ho'], ['Ga', 'Gi', 'Gu', 'Ge'], ['Go', 'Sa', 'Si', 'Su'], ['Se', 'So', 'Da', 'Di'],
  ['Du', 'Ta', 'Ca', 'Da/Tra'], ['De', 'Do', 'Ça', 'Çi'],
];
const NAK = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
// Vimshottari sırası: nakşatra efendileri
const NAK_LORD: BodyId[] = ['node', 'venus', 'sun', 'moon', 'mars', 'node', 'jupiter', 'saturn', 'mercury'].map(x => x as BodyId);
const lordOfNak = (n: number): BodyId | 'ketu' => (n % 9 === 0 ? 'ketu' : NAK_LORD[n % 9]);
const SEVEN: BodyId[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];

function nakOf(sidLon: number) {
  const n = Math.floor(sidLon / (360 / 27)), p = Math.floor((sidLon % (360 / 27)) / (360 / 108));
  return { n, p, syl: SYL[n][p] };
}
const navamsa = (sidLon: number) => Math.floor((sidLon * 9) / 30) % 12;

export interface SpouseSignsResult {
  signs: { sign: number; score: number; why: L[] }[];
  letters: { letters: string[]; syl: string; from: L; nak: string }[];
}

export function spouseSigns(ch: Chart, gender?: 'f' | 'm' | null): SpouseSignsResult {
  const sc = new Map<number, { score: number; why: L[] }>();
  const add = (s: number, w: number, why: L) => { const e = sc.get(s) ?? { score: 0, why: [] }; e.score += w; e.why.push(why); sc.set(s, e); };
  const P = ch.positions;
  const timed = ch.asc !== null && ch.cusps.length > 0;
  const S = (b: BodyId) => sid(ch, P[b].lon);

  // Batı
  if (timed) {
    const s7 = Math.floor(ch.cusps[6] / 30), r = SIGN_RULERS[s7];
    add(s7, 3, l('Batı: 7. evinin burcu', 'Western: your 7th house sign'));
    add(P[r].sign, 2, l(`Batı: 7. ev yöneticisi ${nm(r).tr} bu burçta`, `Western: 7th ruler ${nm(r).en} is here`));
    for (const id of SEVEN) if (P[id].house === 7 && id !== r) add(P[id].sign, 2, l(`Batı: ${nm(id).tr} 7. evinde`, `Western: ${nm(id).en} in your 7th house`));
  }
  add(P.venus.sign, 1, l('Batı: Venüs’ün burcu', 'Western: your Venus sign'));
  if (gender === 'f') add(P.mars.sign, 1, l('Batı: Mars’ın burcu (kadın haritasında erkek imgesi)', 'Western: your Mars sign (male image in a woman’s chart)'));
  if (gender === 'm') add(P.moon.sign, 1, l('Batı: Ay’ın burcu (erkek haritasında eş imgesi)', 'Western: your Moon sign (wife image in a man’s chart)'));
  if (P.juno) add(P.juno.sign, 1, l('Batı: Juno’nun burcu', 'Western: your Juno sign'));

  // Vedik
  const dk = SEVEN.map(b => ({ b, d: S(b) % 30 })).sort((a, b) => a.d - b.d)[0].b;
  add(Math.floor(S(dk) / 30), 2, l(`Vedik: Darakaraka (eş göstergesi) ${nm(dk).tr} bu burçta`, `Vedic: Darakaraka ${nm(dk).en} is here`));
  let lord7: BodyId | null = null;
  if (timed) {
    const lag = Math.floor(sid(ch, ch.asc!) / 30), v7 = (lag + 6) % 12; lord7 = SIGN_RULERS[v7];
    add(v7, 2, l('Vedik: 7. burç (sidereal)', 'Vedic: 7th sign (sidereal)'));
    add(Math.floor(S(lord7) / 30), 2, l(`Vedik: 7. ev yöneticisi ${nm(lord7).tr} bu burçta`, `Vedic: 7th lord ${nm(lord7).en} is here`));
    const d9_7 = (navamsa(sid(ch, ch.asc!)) + 6) % 12;
    add(d9_7, 2, l('Vedik: Navamsa (evlilik haritası) 7. burcu', 'Vedic: Navamsa 7th sign'));
    add(navamsa(S(lord7)), 1, l(`Vedik: 7. ev yöneticisinin Navamsa burcu`, `Vedic: 7th lord’s Navamsa sign`));
  }
  const signs = [...sc.entries()].map(([sign, v]) => ({ sign, ...v })).sort((a, b) => b.score - a.score).slice(0, 4);

  // İsim heceleri
  const letters: SpouseSignsResult['letters'] = [];
  const push = (b: BodyId, from: L) => {
    const k = nakOf(S(b)); if (letters.some(x => x.syl === k.syl)) return;
    letters.push({ syl: k.syl, letters: [...new Set(k.syl.split('/').map(x => x[0]))], from, nak: NAK[k.n] });
  };
  if (lord7) {
    push(lord7, l(`7. ev yöneticisi ${nm(lord7).tr}`, `7th lord ${nm(lord7).en}`));
    const dep = SIGN_RULERS[Math.floor(S(lord7) / 30)];
    if (dep !== lord7) push(dep, l(`7. ev yöneticisinin bulunduğu burcun yöneticisi ${nm(dep).tr}`, `7th lord’s dispositor ${nm(dep).en}`));
    const nl = lordOfNak(nakOf(S(lord7)).n);
    if (nl === 'ketu') { if (P.southNode) push('southNode', l('7. ev yöneticisinin nakşatra efendisi Ketu (Güney Ay Düğümü)', '7th lord’s nakshatra lord Ketu (South Node)')); }
    else if (nl !== lord7) push(nl, l(`7. ev yöneticisinin nakşatra efendisi ${nm(nl).tr}`, `7th lord’s nakshatra lord ${nm(nl).en}`));
  }
  push(dk, l(`Darakaraka ${nm(dk).tr}`, `Darakaraka ${nm(dk).en}`));
  return { signs, letters };
}
