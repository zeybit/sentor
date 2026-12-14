// Eşin olası burçları ve isminin baş harfleri, tek ve tutarlı bir yöntemle (Batı/tropikal astroloji):
//  Burç: 7. ev başlangıcının burcu (3), 7. ev yöneticisinin burcu (2), 7. evdeki kişisel gezegenler (2),
//   Venüs (1), kadın haritasında Mars / erkek haritasında Ay (1), Juno (1).
//  Harf: en güçlü iki burcun elementinin ebced harfleri (ebced sırası ateş, hava, su, toprak diye döner; İbn Haldun).
//  Kesinlik iddiası yoktur; eğilim gösterir.
import type { BodyId, Chart } from '../engine/astro';
import { SIGN_RULERS } from '../engine/astro';
import { BODIES } from './base';

type L = { tr: string; en: string };
const l = (tr: string, en: string): L => ({ tr, en });
const nm = (b: BodyId) => BODIES[b].name;
const SEVEN: BodyId[] = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];

// Ebced sırası: elif be cim dal he vav ze ha tı ye kef lam mim nun sin ayn fe sad kaf re şın te se hı zel dad zı gayn.
// Sırayla ateş, hava, su, toprak unsurlarına düşer. Türkçe baş harf karşılıkları:
// Ateş: elif (sesli harfler), he, tı, mim, fe, şın, zel  → A E İ I O U Ö Ü, H, T, M, F, Ş, Z
// Hava: be, vav, ye, nun, sad, te, dad                   → B P, V, Y, N, S, T, D
// Su: cim, ze, kef, sin, kaf, se, zı                     → C Ç, Z, K G, S
// Toprak: dal, ha, lam, ayn, re, hı, gayn                → D, H, L, R, G Ğ ve ayn ile başlayan sesliler
// Dizi sırası burç elementi sırasıyla aynı: 0 ateş, 1 toprak, 2 hava, 3 su (burç % 4)
const EL_LETTERS: { tr: string[]; ar: string }[] = [
  { tr: ['A', 'E', 'İ', 'O', 'U', 'H', 'T', 'M', 'F', 'Ş', 'Z'], ar: 'ا ه ط م ف ش ذ' },
  { tr: ['D', 'H', 'L', 'R', 'G', 'Ö', 'Ü'], ar: 'د ح ل ع ر خ غ' },
  { tr: ['B', 'P', 'V', 'Y', 'N', 'S', 'T', 'D'], ar: 'ب و ي ن ص ت ض' },
  { tr: ['C', 'Ç', 'Z', 'K', 'G', 'S'], ar: 'ج ز ك س ق ث ظ' },
];
// Türkiye'de isimlerin baş harfi yaygınlığı (TÜİK en yaygın ad listelerinden kabaca): harfleri bu sırayla dizip ilk ikisini ana sonuç veriyoruz
const COMMON_M = 'MAEYHBKSÖOİCGTDFZNRLUVPÇŞÜ';
const COMMON_F = 'EZAMSBDYKHFNGTCİÖÜLRŞOUPVÇ';
export function topLetters(letters: string[], spouseGender: 'f' | 'm' | null): string[] {
  const order = spouseGender === 'f' ? COMMON_F : spouseGender === 'm' ? COMMON_M : COMMON_M + COMMON_F;
  return [...letters].sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
}
export const EL_NAME = [{ tr: 'ateş', en: 'fire' }, { tr: 'toprak', en: 'earth' }, { tr: 'hava', en: 'air' }, { tr: 'su', en: 'water' }];

export interface SpouseSignsResult {
  signs: { sign: number; score: number; why: L[] }[];
  letters: { element: number; letters: string[]; arabic: string; sign: number }[];
}

export function spouseSigns(ch: Chart, gender?: 'f' | 'm' | null): SpouseSignsResult {
  const sc = new Map<number, { score: number; why: L[] }>();
  const add = (s: number, w: number, why: L) => { const e = sc.get(s) ?? { score: 0, why: [] }; e.score += w; e.why.push(why); sc.set(s, e); };
  const P = ch.positions;
  const timed = ch.asc !== null && ch.cusps.length > 0;

  // Batı
  if (timed) {
    const s7 = Math.floor(ch.cusps[6] / 30), r = SIGN_RULERS[s7];
    add(s7, 3, l('7. evinin burcu', 'your 7th house sign'));
    add(P[r].sign, 2, l(`7. ev yöneticisi ${nm(r).tr} bu burçta`, `7th ruler ${nm(r).en} is here`));
    for (const id of SEVEN) if (P[id].house === 7 && id !== r) add(P[id].sign, 2, l(`${nm(id).tr} 7. evinde`, `${nm(id).en} in your 7th house`));
  }
  add(P.venus.sign, 1, l('Venüs’ün burcu', 'your Venus sign'));
  if (gender === 'f') add(P.mars.sign, 1, l('Mars’ın burcu (kadın haritasında erkek imgesi)', 'your Mars sign (male image in a woman’s chart)'));
  if (gender === 'm') add(P.moon.sign, 1, l('Ay’ın burcu (erkek haritasında eş imgesi)', 'your Moon sign (wife image in a man’s chart)'));
  if (P.juno) add(P.juno.sign, 1, l('Juno’nun burcu', 'your Juno sign'));

  const signs = [...sc.entries()].map(([sign, v]) => ({ sign, ...v })).sort((a, b) => b.score - a.score).slice(0, 4);

  // İsim harfleri: ebced harflerinin dört unsura dağılımı (İbn Haldun: ebced sırasıyla ateş, hava, su, toprak).
  // Eşin en güçlü iki burcunun elementinin harfleri verilir; böylece burç ve isim aynı göstergeden çıkar.
  const letters: SpouseSignsResult['letters'] = [];
  const els = [...new Set(signs.slice(0, 2).map(x => x.sign % 4))];
  for (const e of els) {
    const from = signs.find(x => x.sign % 4 === e)!;
    letters.push({ element: e, letters: EL_LETTERS[e].tr, arabic: EL_LETTERS[e].ar, sign: from.sign });
  }
  return { signs, letters };
}
