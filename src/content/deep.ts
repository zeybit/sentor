// Kader matrisi: ayrıntılı yorumların birleştirilmesi ve konuma göre ana metnin seçilmesi.
import { L } from './base';
import { ARCANA, MxPos } from './arcana';
import type { Deep } from './deepTypes';
import { DEEP_A } from './deepA';
import { DEEP_B } from './deepB';
export { COUPLE_DEEP } from './coupleDeep';

export const DEEP: Record<number, Deep> = { ...DEEP_A, ...DEEP_B };

/** Konumun anlamına göre o enerjinin en ilgili ayrıntılı anlatımı */
export function deepMain(pos: MxPos, n: number): L | null {
  const d = DEEP[n], a = ARCANA[n];
  if (!d || !a) return null;
  const join = (...xs: L[]): L => ({ tr: xs.map(x => x.tr).join(' '), en: xs.map(x => x.en).join(' ') });
  switch (pos) {
    case 'A': return d.look;
    case 'B': case 'talent': case 'sky': return d.gift;
    case 'C': case 'earth': return d.world;
    case 'D': return d.task;
    case 'tail': return join(d.task, a.karma);
    case 'E': return d.rest;
    case 'love': return d.love;
    case 'money': return join(a.money, d.world);
    case 'X': return join({ tr: `İçten içe en çok istediğin şey ${a.key.tr} ile ilgili.`, en: `What you want most deep down has to do with ${a.key.en}.` }, d.essence);
    case 'personal': case 'social': case 'spiritual': case 'planetary': return d.purpose;
    case 'male': case 'female': case 'ancestry': return d.family;
    default: return d.essence;
  }
}
