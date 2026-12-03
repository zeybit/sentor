// iOS ana ekran widget'ı: günün kısa kişisel özeti. Yalnız telefon uygulamasında derlenir.
import { HStack, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, lineLimit, padding } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { DailyWidgetProps } from './types';

const DailyWidget = (p: DailyWidgetProps, env: WidgetEnvironment) => {
  'widget';
  const dark = env.colorScheme !== 'light';
  const bg = dark ? '#14122B' : '#F6F0E4', ink = dark ? '#F3EEDF' : '#1E1B2E', sub = dark ? '#A9A3C2' : '#6B6478', gold = dark ? '#E3C27A' : '#9A7330';
  const dots = (n: number) => '●'.repeat(n) + '○'.repeat(5 - n);
  const small = env.widgetFamily === 'systemSmall';
  return (
    <VStack alignment="leading" spacing={small ? 4 : 6} modifiers={[containerBackground(bg, 'widget'), padding({ all: small ? 2 : 4 })]}>
      <HStack>
        <Text modifiers={[font({ size: 11, weight: 'semibold' }), foregroundStyle(gold)]}>SENTOR</Text>
        <Spacer />
        <Text modifiers={[font({ size: 11 }), foregroundStyle(sub)]}>{p.dateLabel}</Text>
      </HStack>
      <Text modifiers={[font({ size: small ? 15 : 17, weight: 'semibold', design: 'serif' }), foregroundStyle(ink)]}>{p.moon}</Text>
      <Text modifiers={[font({ size: small ? 12 : 13 }), foregroundStyle(ink), lineLimit(small ? 4 : 3)]}>{p.highlight}</Text>
      {small ? null : (
        <HStack spacing={10}>
          <Text modifiers={[font({ size: 11 }), foregroundStyle(sub)]}>{p.labels[0]} {dots(p.love)}</Text>
          <Text modifiers={[font({ size: 11 }), foregroundStyle(sub)]}>{p.labels[1]} {dots(p.career)}</Text>
          <Text modifiers={[font({ size: 11 }), foregroundStyle(sub)]}>{p.labels[2]} {dots(p.energy)}</Text>
        </HStack>
      )}
    </VStack>
  );
};

export default createWidget('DailyWidget', DailyWidget, {
  dateLabel: '', moon: 'Gökyüzü Haritam', highlight: 'Günün özeti için uygulamayı bir kez aç.', love: 3, career: 3, energy: 3, mood: 3, labels: ['Aşk', 'İş', 'Enerji'],
});
