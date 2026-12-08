// Sinastri metin tablolarının tipleri (açılar ve ev bindirmeleri). Kural tabanlı, elle yazılmış metinler.
import { L } from './base';

/**
 * Sinastri açısı: anahtar 'x|y' (gezegen kimlikleri). Okuyan kişi her zaman "sen", diğer kişi {O} yer tutucularıyla.
 * x: okuyan kişi x gezegeninin sahibi (diğer kişinin y'si ona temas ediyor)
 * y: okuyan kişi y gezegeninin sahibi (diğer kişinin x'i ona temas ediyor)
 */
export interface SynSide { x: L; y: L }
export interface SynEntry { conj: SynSide; soft: SynSide; hard: SynSide }

/** Ev bindirmesi: in = diğer kişinin gezegeni SENİN evinde; out = SENİN gezegenin diğer kişinin evinde */
export interface OvText { in: L; out: L }

/** Türkçe yer tutucular: {O} yalın, {Onun} ilgi, {Onu} belirtme, {Ona} yönelme, {Ondan} ayrılma, {Onda} bulunma, {Oyla} birliktelik. İngilizce: {O}, {Onun}=possessive */
export function fillName(text: string, name: string, lang: 'tr' | 'en'): string {
  const n = name.trim() || (lang === 'tr' ? 'o' : 'they');
  if (!name.trim() && lang === 'tr') {
    // isim yoksa zamirle: o, onun, onu, ona, ondan, onda, onunla; cümle başları büyük harf
    const t = text.replace(/\{Onun\}/g, 'onun').replace(/\{Onunla\}|\{Oyla\}/g, 'onunla').replace(/\{Onu\}/g, 'onu').replace(/\{Ona\}/g, 'ona').replace(/\{Ondan\}/g, 'ondan').replace(/\{Onda\}/g, 'onda').replace(/\{O\}/g, 'o');
    return t.replace(/(^|[.!?]\s+)([a-zçğıöşü])/g, (_, a: string, b: string) => a + b.toLocaleUpperCase('tr'));
  }
  if (lang === 'en') return text.replace(/\{Onun\}/g, name.trim() ? `${n}’s` : 'their').replace(/\{O[a-zçğıöşü]*\}/g, n);
  const V = 'aıoueiöüâîû';
  const hasV = new RegExp(`[${V}]`, 'i').test(n);
  const lastV = hasV ? [...n.toLocaleLowerCase('tr')].reverse().find(ch => V.includes(ch))! : 'e';
  const endV = hasV && V.includes(n[n.length - 1].toLocaleLowerCase('tr'));
  const hard = !hasV ? false : 'fstkçşhp'.includes(n[n.length - 1].toLocaleLowerCase('tr'));
  const back = 'aıouâû'.includes(lastV);
  const h4 = ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü', â: 'ı', î: 'i', û: 'u' } as Record<string, string>)[lastV] ?? 'i';
  const a2 = back ? 'a' : 'e';
  const vEnd = endV || !hasV; // sesli harfsiz kısaltmalar harf adlarıyla okunur (zz → "zeze")
  const d = hard ? 't' : 'd';
  const f = {
    Onun: `${n}’${vEnd ? 'n' : ''}${hasV ? h4 : 'i'}n`,
    Onu: `${n}’${vEnd ? 'y' : ''}${hasV ? h4 : 'i'}`,
    Ona: `${n}’${vEnd ? 'y' : ''}${hasV ? a2 : 'e'}`,
    Ondan: `${n}’${d}${hasV ? a2 : 'e'}n`,
    Onda: `${n}’${d}${hasV ? a2 : 'e'}`,
    Oyla: `${n}’${vEnd ? 'y' : ''}l${hasV ? a2 : 'e'}`,
  };
  return text.replace(/\{Onun\}/g, f.Onun).replace(/\{Onu\}/g, f.Onu).replace(/\{Ona\}/g, f.Ona).replace(/\{Ondan\}/g, f.Ondan).replace(/\{Onda\}/g, f.Onda).replace(/\{Oyla\}/g, f.Oyla).replace(/\{Onunla\}/g, f.Oyla).replace(/\{O\}/g, n);
}
