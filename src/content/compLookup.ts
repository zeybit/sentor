// Kompozit/Davison haritası için elle yazılmış yerleşim ve açı metinlerine erişim
import type { AspectType } from '../engine/astro';
import { COMP_HOUSE_A } from './compHouseA';
import { COMP_HOUSE_B } from './compHouseB';
import { COMP_SIGN_A } from './compSignA';
import { COMP_SIGN_B, COMP_ASC } from './compSignB';
import { COMP_ASP_A } from './compAspA';
import { COMP_ASP_B } from './compAspB';
import { COMP_ASP_C } from './compAspC';

type L = { tr: string; en: string };
const HOUSE: Record<string, Record<number, L>> = { ...COMP_HOUSE_A, ...COMP_HOUSE_B };
const SIGN: Record<string, Record<number, L>> = { ...COMP_SIGN_A, ...COMP_SIGN_B };
const ASP: Record<string, { conj: L; soft: L; hard: L }> = { ...COMP_ASP_A, ...COMP_ASP_B, ...COMP_ASP_C };
const ORDER = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'asc'];

export function compPlacement(id: string, sign: number, house: number): L | null {
  const s = SIGN[id]?.[sign]; const h = house ? HOUSE[id]?.[house] : undefined;
  if (!s && !h) return null;
  return { tr: [s?.tr, h?.tr].filter(Boolean).join(' '), en: [s?.en, h?.en].filter(Boolean).join(' ') };
}

export function compAsc(sign: number): L | null { return COMP_ASC[sign] ?? null; }

export function compAspect(a: string, b: string, type: AspectType): L | null {
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
  if (ia < 0 || ib < 0) return null;
  const key = ia < ib ? `${a}|${b}` : `${b}|${a}`;
  const e = ASP[key]; if (!e) return null;
  const fam = type === 'conjunction' ? 'conj' : (type === 'trine' || type === 'sextile') ? 'soft' : 'hard';
  return e[fam];
}
