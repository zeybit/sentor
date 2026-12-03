// Web sürümü: bildirim ve widget yalnız telefon uygulamasında var; burada hiçbir şey yapılmaz.
import type { Chart } from '../engine/astro';
import type { Lang } from '../content/base';

export interface DailySettings { on: boolean; h: number; m: number }
export const DAILY_SUPPORTED = false;
export async function syncDaily(_ch: Chart | null, _lang: Lang, _name: string | undefined, _s: DailySettings): Promise<'ok' | 'denied' | 'off'> { return 'off'; }
