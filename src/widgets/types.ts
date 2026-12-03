// Widget'a uygulamadan gönderilen veriler (her iki platform için ortak).
export type DailyWidgetProps = {
  dateLabel: string; moon: string; highlight: string;
  love: number; career: number; energy: number; mood: number;
  /** puan etiketleri, dile göre: [aşk, iş, enerji] */
  labels: string[];
};
