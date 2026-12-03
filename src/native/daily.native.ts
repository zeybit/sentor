// Telefon uygulaması: sabah özeti bildirimlerini planlar ve ana ekran widget'ını günceller.
// Uygulama her açıldığında önümüzdeki günler yeniden hesaplanır; hesap tamamen cihazda yapılır, sunucu yok.
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import type { Chart } from '../engine/astro';
import type { Lang } from '../content/base';
import { morningSummary } from '../content/morning';
import DailyWidget from '../widgets/DailyWidget';

export interface DailySettings { on: boolean; h: number; m: number }
export const DAILY_SUPPORTED = true;
const DAYS = 30; // iOS en fazla 64 bekleyen bildirim tutar
const CHANNEL = 'daily';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

const dayAt = (base: Date, add: number, h: number, m: number) => { const d = new Date(base); d.setDate(d.getDate() + add); d.setHours(h, m, 0, 0); return d; };

function updateWidget(ch: Chart, lang: Lang) {
  const labels = lang === 'tr' ? ['Aşk', 'İş', 'Enerji'] : ['Love', 'Work', 'Energy'];
  const props = (d: Date) => { const s = morningSummary(ch, d, lang); return { dateLabel: s.dateLabel, moon: s.moon, highlight: s.highlight, love: s.love, career: s.career, energy: s.energy, mood: s.mood, labels }; };
  const now = new Date();
  try {
    if (Platform.OS === 'ios') {
      // her gece yarısı yeni gün; günün ortasındaki konumlar kullanılır
      DailyWidget.updateTimeline([{ date: now, props: props(dayAt(now, 0, 12, 0)) }, ...Array.from({ length: 13 }, (_, i) => ({ date: dayAt(now, i + 1, 0, 0), props: props(dayAt(now, i + 1, 12, 0)) }))]);
    } else {
      DailyWidget.updateSnapshot(props(dayAt(now, 0, 12, 0)));
    }
  } catch { /* widget eklenmemiş ya da desteklenmiyor */ }
}

async function run(ch: Chart | null, lang: Lang, name: string | undefined, s: DailySettings): Promise<'ok' | 'denied' | 'off'> {
  if (!ch) return 'off';
  updateWidget(ch, lang);
  await Notifications.cancelAllScheduledNotificationsAsync().catch(() => {});
  if (!s.on) return 'off';
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, { name: lang === 'tr' ? 'Sabah özeti' : 'Morning summary', importance: Notifications.AndroidImportance.DEFAULT });
  }
  const perm = await Notifications.getPermissionsAsync();
  const granted = perm.granted || (await Notifications.requestPermissionsAsync()).granted;
  if (!granted) return 'denied';
  const now = new Date();
  for (let i = 0; i < DAYS; i++) {
    const at = dayAt(now, i, s.h, s.m);
    if (at <= now) continue;
    const sum = morningSummary(ch, at, lang, name);
    await Notifications.scheduleNotificationAsync({
      content: { title: sum.title, body: sum.body },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: CHANNEL },
    });
  }
  return 'ok';
}

// Ayarlardan ve uygulama açılışından aynı anda çağrılabilir; çakışıp çift bildirim kurmasın diye sırayla çalışır
let queue: Promise<unknown> = Promise.resolve();
export function syncDaily(ch: Chart | null, lang: Lang, name: string | undefined, s: DailySettings): Promise<'ok' | 'denied' | 'off'> {
  const p = queue.then(() => run(ch, lang, name, s));
  queue = p.catch(() => {});
  return p;
}
