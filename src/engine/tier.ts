// Burç tier listesi: kendi Güneş, Ay, Venüs, Mars ve yükselen burcunun, 12 burçla (tam burç açısıyla) uyumundan bir sıralama.
// Burç düzeyinde hafif bir ölçüdür; kişiye özel uyum, iki haritanın karşılaştırılmasıdır.
import type { BodyId, Chart } from './astro';

export type AspKey = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition' | 'quincunx' | 'none';
const ASP_BY_DIST: AspKey[] = ['conjunction', 'none', 'sextile', 'square', 'trine', 'quincunx', 'opposition', 'quincunx', 'trine', 'square', 'sextile', 'none'];

type Who = 'venus' | 'moon' | 'sun' | 'mars' | 'asc';
const WEIGHT: Record<Who, number> = { venus: 3, moon: 3, sun: 2, mars: 2, asc: 1 };
// Her açı için puan (uyum yönünde artı, sürtüşme yönünde eksi); Venüs ve Mars'ta karşıtlık çekim sayılır
const VAL: Record<Who, Record<AspKey, number>> = {
  venus: { conjunction: 2, sextile: 2, trine: 3, square: -2, opposition: 0.5, quincunx: -2.5, none: 0 },
  moon: { conjunction: 2, sextile: 2, trine: 3, square: -2, opposition: -1, quincunx: -2.5, none: 0 },
  sun: { conjunction: 2, sextile: 2, trine: 3, square: -2, opposition: -1, quincunx: -2.5, none: 0 },
  mars: { conjunction: 1.5, sextile: 1.5, trine: 2, square: -1.5, opposition: 0.5, quincunx: -2, none: 0 },
  asc: { conjunction: 2, sextile: 2, trine: 3, square: -2, opposition: -0.5, quincunx: -2, none: 0 },
};

export interface TierSign { sign: number; score: number; tier: 'S' | 'A' | 'B' | 'C' | 'D'; best: { who: Who; asp: AspKey; v: number } | null; worst: { who: Who; asp: AspKey; v: number } | null }
export const TIER_ORDER: TierSign['tier'][] = ['S', 'A', 'B', 'C', 'D'];

export function tierList(ch: Chart): TierSign[] {
  const mine: { who: Who; sign: number }[] = [
    { who: 'venus', sign: ch.positions.venus.sign }, { who: 'moon', sign: ch.positions.moon.sign },
    { who: 'sun', sign: ch.positions.sun.sign }, { who: 'mars', sign: ch.positions.mars.sign },
  ];
  if (ch.asc !== null && ch.asc !== undefined) mine.push({ who: 'asc', sign: Math.floor(ch.asc / 30) });
  const rows = Array.from({ length: 12 }, (_, t) => {
    let score = 0; let best: TierSign['best'] = null, worst: TierSign['worst'] = null;
    for (const m of mine) {
      const asp = ASP_BY_DIST[(t - m.sign + 12) % 12];
      const v = VAL[m.who][asp] * WEIGHT[m.who];
      score += v;
      if (v > 0 && (!best || v > best.v)) best = { who: m.who, asp, v };
      if (v < 0 && (!worst || v < worst.v)) worst = { who: m.who, asp, v };
    }
    return { sign: t, score, best, worst };
  }).sort((a, b) => b.score - a.score || a.sign - b.sign);
  const tiers: TierSign['tier'][] = ['S', 'S', 'A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'D', 'D'];
  return rows.map((r, i) => ({ ...r, tier: tiers[i] }));
}

type L = { tr: string; en: string };
const ASP_NAME: Record<AspKey, L> = {
  conjunction: { tr: 'aynı burçta', en: 'in the same sign' }, sextile: { tr: 'sekstil', en: 'sextile' }, trine: { tr: 'üçgen', en: 'trine' },
  square: { tr: 'kare', en: 'square' }, opposition: { tr: 'karşıt', en: 'opposite' }, quincunx: { tr: '150° (kinoks)', en: '150° (quincunx)' }, none: { tr: '', en: '' },
};
const GOOD: Record<Who, (a: string, e: string) => L> = {
  venus: (a, e) => ({ tr: `Venüs’ün (aşkta ne istediğin) bu burçla ${a}: sevgiyi aynı dilde konuşursunuz.`, en: `Your Venus (what you want in love) is ${e} to this sign: you speak love in the same language.` }),
  moon: (a, e) => ({ tr: `Ay’ın (duygusal ihtiyacın) bu burçla ${a}: birbirinizin ihtiyacını az konuşarak anlarsınız.`, en: `Your Moon (emotional need) is ${e} to this sign: you read each other’s needs without much talking.` }),
  sun: (a, e) => ({ tr: `Güneş’in bu burçla ${a}: birbirinizi ezmeden büyütürsünüz.`, en: `Your Sun is ${e} to this sign: you help each other grow without crushing each other.` }),
  mars: (a, e) => ({ tr: `Mars’ın bu burçla ${a}: istek ve tempo birbirini tutar.`, en: `Your Mars is ${e} to this sign: desire and pace match.` }),
  asc: (a, e) => ({ tr: `Yükselenin bu burçla ${a}: ilk izlenimde rahat anlaşırsınız.`, en: `Your Rising is ${e} to this sign: first impressions click.` }),
};
const BAD: Record<Who, (a: string, e: string) => L> = {
  venus: (a, e) => ({ tr: `Venüs’ün bu burçla ${a}: sevgiyi farklı dillerde konuşursunuz, aynı cümleyi farklı anlarsınız.`, en: `Your Venus is ${e} to this sign: you speak love in different languages and hear the same sentence differently.` }),
  moon: (a, e) => ({ tr: `Ay’ın bu burçla ${a}: ihtiyaçlarınız farklı saatte çalışır; biri yakınlık isterken öteki alan ister.`, en: `Your Moon is ${e} to this sign: your needs run on different clocks; one wants closeness while the other wants space.` }),
  sun: (a, e) => ({ tr: `Güneş’in bu burçla ${a}: birbirinizi sürekli düzeltmeye çalışırsınız.`, en: `Your Sun is ${e} to this sign: you keep trying to correct each other.` }),
  mars: (a, e) => ({ tr: `Mars’ın bu burçla ${a}: tartışma ve istek tarzınız çakışır.`, en: `Your Mars is ${e} to this sign: your styles of arguing and wanting collide.` }),
  asc: (a, e) => ({ tr: `Yükselenin bu burçla ${a}: ilk izlenim sürtüşmeli başlar.`, en: `Your Rising is ${e} to this sign: first impressions start with friction.` }),
};
export const goodReason = (b: NonNullable<TierSign['best']>): L => GOOD[b.who](ASP_NAME[b.asp].tr, ASP_NAME[b.asp].en);
export const badReason = (b: NonNullable<TierSign['worst']>): L => BAD[b.who](ASP_NAME[b.asp].tr, ASP_NAME[b.asp].en);
export type { BodyId };
