// Sabah özeti: bildirim ve ana ekran widget'ı için günün kısa, kişisel yorumu (kural tabanlı).
import type { Chart } from '../engine/astro';
import type { Lang } from './base';
import { BODIES, ASPECT_INFO } from './base';
import { computeDaily, MOON_SIGN_DAY, TRANSIT_THEME } from './forecast';

export interface Morning {
  title: string; body: string;
  /** widget için */
  dateLabel: string; moon: string; highlight: string;
  love: number; career: number; energy: number; mood: number;
}

const DAT: Record<string, string> = { sun: 'Güneş’e', moon: 'Ay’a', mercury: 'Merkür’e', venus: 'Venüs’e', mars: 'Mars’a', jupiter: 'Jüpiter’e', saturn: 'Satürn’e', uranus: 'Uranüs’e', neptune: 'Neptün’e', pluto: 'Plüton’a', lilith: 'Lilith’e', asc: 'Yükselene', mc: 'MC’ye' };
const VERB_TR: Record<string, string> = { conjunction: 'kavuşuyor', sextile: 'altmışlık açı yapıyor', square: 'kare açı yapıyor', trine: 'üçgen açı yapıyor', opposition: 'karşıt açı yapıyor' };

export function morningSummary(ch: Chart, date: Date, lang: Lang, name?: string): Morning {
  const d = computeDaily(ch, date);
  const tr = lang === 'tr';
  const ms = MOON_SIGN_DAY[d.moonSign][lang];
  const [moonHead, moonTail = ''] = ms.split(': ');
  // Her gün değişen hızlı gezegenler önce; yavaş transitler aylarca sürdüğü için yalnızca başka bir şey yoksa
  const FAST = ['venus', 'mars', 'mercury', 'sun', 'moon'];
  const hit = [...d.hits].sort((a, b) => (FAST.indexOf(a.transit) + 1 || 9) - (FAST.indexOf(b.transit) + 1 || 9) || a.orb - b.orb)[0];
  let highlight: string;
  if (hit) {
    const tp = BODIES[hit.transit].name[lang], asp = ASPECT_INFO[hit.type].name[lang];
    const nm = hit.natal as string;
    const np = tr ? `doğum haritandaki ${DAT[nm] ?? BODIES[nm as 'sun'].name.tr}` : nm === 'asc' ? 'your Ascendant' : nm === 'mc' ? 'your Midheaven' : `your natal ${BODIES[nm as 'sun'].name.en}`;
    const theme = TRANSIT_THEME[hit.transit][lang];
    highlight = tr
      ? `Bugün ${tp}, ${np} ${VERB_TR[hit.type] ?? 'açı yapıyor'}: ${theme} öne çıkıyor.`
      : `Today ${tp} makes a ${asp.toLowerCase()} to ${np}: ${theme} in focus.`;
  } else highlight = tr ? 'Haritanda bugün güçlü bir transit yok; sakin, kendi ritminde bir gün.' : 'No strong transits to your chart today; a calm day at your own pace.';
  const areas: [string, number][] = [[tr ? 'aşk' : 'love', d.scores.love], [tr ? 'iş' : 'work', d.scores.career], [tr ? 'enerji' : 'energy', d.scores.energy], [tr ? 'ruh hâli' : 'mood', d.scores.mood]];
  const best = [...areas].sort((a, b) => b[1] - a[1])[0];
  const scoreLine = best[1] >= 4 ? (tr ? ` Günün en güçlü alanı ${best[0]}.` : ` Strongest area today: ${best[0]}.`) : '';
  const dateLabel = date.toLocaleDateString(tr ? 'tr-TR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const hello = tr ? (name ? `Günaydın ${name}` : 'Günaydın') : (name ? `Good morning, ${name}` : 'Good morning');
  return {
    title: `${hello} · ${moonHead}`,
    body: `${highlight}${scoreLine} ${moonTail.charAt(0).toLocaleUpperCase(lang) + moonTail.slice(1)}`.trim(),
    dateLabel, moon: moonHead, highlight,
    love: d.scores.love, career: d.scores.career, energy: d.scores.energy, mood: d.scores.mood,
  };
}
