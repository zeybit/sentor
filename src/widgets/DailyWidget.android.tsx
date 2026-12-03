// Android ana ekran widget'ı: günün kısa kişisel özeti. Yalnız telefon uygulamasında derlenir.
import { Column, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import { background, cornerRadius, fillMaxSize, fillMaxWidth, paddingAll } from '@expo/ui/jetpack-compose/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { DailyWidgetProps } from './types';

const DailyWidget = (p: DailyWidgetProps, env: WidgetEnvironment) => {
  'widget';
  const dark = env.colorScheme !== 'light';
  const bg = dark ? '#14122B' : '#F6F0E4', ink = dark ? '#F3EEDF' : '#1E1B2E', sub = dark ? '#A9A3C2' : '#6B6478', gold = dark ? '#E3C27A' : '#9A7330';
  const dots = (n: number) => '●'.repeat(n) + '○'.repeat(5 - n);
  return (
    <Column verticalArrangement={{ spacedBy: 4 }} modifiers={[fillMaxSize(), cornerRadius(20), background(bg), paddingAll(14)]}>
      <Row modifiers={[fillMaxWidth()]} horizontalArrangement="spaceBetween">
        <Text color={gold} style={{ fontSize: 11, fontWeight: '700', letterSpacing: 1 }}>SENTOR</Text>
        <Text color={sub} style={{ fontSize: 11 }}>{p.dateLabel}</Text>
      </Row>
      <Text color={ink} style={{ fontSize: 17, fontWeight: '600', fontFamily: 'serif' }}>{p.moon}</Text>
      <Text color={ink} maxLines={3} overflow="ellipsis" style={{ fontSize: 13 }}>{p.highlight}</Text>
      <Spacer />
      <Text color={sub} maxLines={1} style={{ fontSize: 11 }}>{p.labels[0]} {dots(p.love)}   {p.labels[1]} {dots(p.career)}   {p.labels[2]} {dots(p.energy)}</Text>
    </Column>
  );
};

export default createWidget('DailyWidget', DailyWidget, {
  dateLabel: '', moon: 'Gökyüzü Haritam', highlight: 'Günün özeti için uygulamayı bir kez aç.', love: 3, career: 3, energy: 3, mood: 3, labels: ['Aşk', 'İş', 'Enerji'],
});
