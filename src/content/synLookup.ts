// Sinastri açısı ve ev bindirmesi için elle yazılmış metinleri bulur; okuyan kişiye "sen", diğerine adıyla.
import type { L } from './base';
import type { AspectType } from '../engine/astro';
import { fillName, type SynEntry, type OvText } from './synTypes';
import { SYN_A } from './synTextsA';
import { SYN_B } from './synTextsB';
import { SYN_C } from './synTextsC';
import { SYN_D } from './synTextsD';
import { SYN_E } from './synTextsE';
import { SYN_F } from './synTextsF';
import { SYN_G } from './synTextsG';
import { withRoles } from './synRoles';
import { OVT_A } from './ovTextsA';
import { OVT_B } from './ovTextsB';
import { OVT_C } from './ovTextsC';

const SYN: Record<string, SynEntry> = { ...SYN_A, ...SYN_B, ...SYN_C, ...SYN_D, ...SYN_E, ...withRoles({ ...SYN_F, ...SYN_G }) };
const OVT: Record<string, Record<number, OvText>> = { ...OVT_A, ...OVT_B, ...OVT_C };

const fam = (t: AspectType): 'conj' | 'soft' | 'hard' | null =>
  t === 'conjunction' ? 'conj' : t === 'trine' || t === 'sextile' ? 'soft' : t === 'square' || t === 'opposition' ? 'hard' : null;

/** mine: okuyanın noktası, theirs: diğer kişinin noktası */
export function synText(mine: string, theirs: string, type: AspectType, otherName: string): L | null {
  const f = fam(type);
  if (!f) return null;
  let side: 'x' | 'y', e = SYN[`${mine}|${theirs}`];
  if (e) side = 'x'; else { e = SYN[`${theirs}|${mine}`]; side = 'y'; }
  if (!e) return null;
  const t = e[f][side];
  return { tr: fillName(t.tr, otherName, 'tr'), en: fillName(t.en, otherName, 'en') };
}
export const hasSynText = (a: string, b: string) => !!(SYN[`${a}|${b}`] || SYN[`${b}|${a}`]);

/** dir 'in': diğer kişinin gezegeni okuyanın evinde; 'out': okuyanın gezegeni diğer kişinin evinde */
export function ovText(planet: string, house: number, dir: 'in' | 'out', otherName: string): L | null {
  const t = OVT[planet]?.[house]?.[dir];
  return t ? { tr: fillName(t.tr, otherName, 'tr'), en: fillName(t.en, otherName, 'en') } : null;
}
