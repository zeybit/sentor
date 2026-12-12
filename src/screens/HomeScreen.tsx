import React from 'react';
import { Image, Pressable, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useStore } from '../store';
import { useNav } from '../nav';
import { ZODIAC_ART, ZODIAC_ART_CREDIT } from '../content/zodiacArt';
import { BODIES, SIGNS, SIGN_GLYPHS } from '../content/base';
import { C, F } from '../theme';

type Tile = { to: string; glyph: string; tr: string; en: string };
type Group = { tr: string; en: string; tiles: Tile[] };

const GROUPS: Group[] = [
  { tr: 'Haritan', en: 'Your chart', tiles: [
    { to: 'chart:natal', glyph: '☉', tr: 'Doğum Haritası', en: 'Birth Chart' },
    { to: 'today', glyph: '☀', tr: 'Bugün', en: 'Today' },
    { to: 'chart:transit', glyph: '⊕', tr: 'Transit Harita', en: 'Transits' },
    { to: 'chart:progressed', glyph: '✺', tr: 'Progres Harita', en: 'Progressions' },
    { to: 'chart:solarArc', glyph: '◔', tr: 'Solar Ark', en: 'Solar Arc' },
    { to: 'chart:timeline', glyph: '⌛', tr: 'Hayat Takvimi', en: 'Life Calendar' },
    { to: 'chart:solarReturn', glyph: '☼', tr: 'Solar Return', en: 'Solar Return' },
    { to: 'chart:lunarReturn', glyph: '☾', tr: 'Lunar Return', en: 'Lunar Return' },
    { to: 'chart:draconic', glyph: '☊', tr: 'Drakonik Harita', en: 'Draconic' },
    { to: 'chart:now', glyph: '◷', tr: 'Şu Anki Gökyüzü', en: 'Sky Now' },
    { to: 'chart:rectify', glyph: '⌕', tr: 'Rektifikasyon', en: 'Rectification' },
    { to: 'chart:cartography', glyph: '⌖', tr: 'Astrokartografi', en: 'Astrocartography' },
    { to: 'chart:finder', glyph: '✧', tr: 'Finder', en: 'Finder' },
    { to: 'matrix', glyph: '◇', tr: 'Kader Matrisi', en: 'Destiny Matrix' },
    { to: 'ask', glyph: '?', tr: 'Soru Sor', en: 'Ask a Question' },
  ] },
  { tr: 'Aşk ve ilişkiler', en: 'Love and relationships', tiles: [
    { to: 'love:compat', glyph: '⚭', tr: 'Sinastri Haritası', en: 'Synastry' },
    { to: 'love:composite', glyph: '✶', tr: 'Kompozit Harita', en: 'Composite' },
    { to: 'love:davison', glyph: '∞', tr: 'Davison Harita', en: 'Davison' },
    { to: 'love:story', glyph: '♡', tr: 'İlişki Hikâyesi', en: 'Relationship Story' },
    { to: 'love:spouse', glyph: '♀', tr: 'Gelecekteki Eşin', en: 'Future Partner' },
    { to: 'love:group', glyph: '⁂', tr: 'Grup Uyumu', en: 'Group Harmony' },
  ] },
  { tr: 'Stil ve görünüm', en: 'Style and looks', tiles: [
    { to: 'portfolio:style', glyph: '✂', tr: 'Stil Formülün', en: 'Style Formula' },
    { to: 'portfolio:twins', glyph: '☆', tr: 'Stil İkizlerin', en: 'Style Twins' },
    { to: 'portfolio:trends', glyph: '↗', tr: 'Burç Trendleri', en: 'Zodiac Trends' },
  ] },
  { tr: 'Kariyer ve para', en: 'Career and money', tiles: [
    { to: 'portfolio:s4', glyph: '♄', tr: 'Kariyer ve Para', en: 'Career and Money' },
    { to: 'portfolio:advice', glyph: '✦', tr: 'Usta Tavsiyesi', en: 'Master Advice' },
  ] },
  { tr: 'Keşfet', en: 'Discover', tiles: [
    { to: 'explore:mirror', glyph: '◐', tr: 'Kendini Bul', en: 'Find Yourself' },
    { to: 'explore:year', glyph: '✦', tr: 'Yeni Yaşın', en: 'Your New Year' },
    { to: 'explore:twin', glyph: '♊', tr: 'Ünlü İkizin', en: 'Celebrity Twin' },
    { to: 'explore:tests', glyph: '✓', tr: 'Testler', en: 'Tests' },
    { to: 'explore:cities', glyph: '⌂', tr: 'Şehirlerin', en: 'Your Cities' },
    { to: 'explore:sky', glyph: '✹', tr: 'Gökyüzü Yaşın', en: 'Sky Age' },
    { to: 'help', glyph: 'Ａ', tr: 'Terimler', en: 'Glossary' },
  ] },
];

/** Yaldızlı madalyon: iki halka, on iki nokta, ortada sembol */
function Medallion({ glyph, size = 76 }: { glyph: string; size?: number }) {
  const r = size / 2;
  const dots = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 - 90) * Math.PI / 180, rr = r - 8.5;
    return <Circle key={i} cx={r + rr * Math.cos(a)} cy={r + rr * Math.sin(a)} r={1.6} fill={C.gold} />;
  });
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={r} cy={r} r={r - 1.5} stroke={C.gold} strokeWidth={2} fill={C.goldSoft} />
        <Circle cx={r} cy={r} r={r - 5} stroke={C.gold} strokeWidth={0.8} fill="none" opacity={0.7} />
        {dots}
        <Circle cx={r} cy={r} r={r - 13} stroke={C.gold} strokeWidth={0.8} fill="none" opacity={0.7} />
      </Svg>
      <Text style={{ fontSize: size * 0.36, color: C.gold, fontFamily: F.serif, lineHeight: size * 0.46, textAlign: 'center' }}>{glyph}</Text>
    </View>
  );
}

function TileBtn({ t, lang, w, onPress }: { t: Tile; lang: 'tr' | 'en'; w: number; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={t[lang]}
      style={({ pressed }: any) => ({ width: w, alignItems: 'center', paddingTop: 16, paddingBottom: 14, paddingHorizontal: 6, borderRadius: 16, backgroundColor: C.glass, borderWidth: 1, borderColor: C.line, opacity: pressed ? 0.75 : 1, transform: [{ scale: pressed ? 0.98 : 1 }], shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 })}>
      <Medallion glyph={t.glyph} />
      <Text numberOfLines={2} style={{ marginTop: 10, fontFamily: F.sansMed, fontSize: 15.5, color: C.ink, textAlign: 'center' }}>{t[lang]}</Text>
    </Pressable>
  );
}

const fmt = (lon: number) => { const d = lon % 30; const deg = Math.floor(d); const min = Math.floor((d - deg) * 60); return `${deg}°${String(min).padStart(2, '0')}′`; };

export default function HomeScreen() {
  const { chart, profile, lang } = useStore();
  const nav = useNav();
  const { width } = useWindowDimensions();
  if (!chart || !profile) return null;
  const inner = Math.min(width, 760) - 32;
  const cols = inner > 640 ? 4 : inner > 460 ? 3 : 2;
  const gap = 12;
  const tw = Math.floor((inner - gap * (cols - 1)) / cols);
  const P = chart.positions;
  const row = (glyph: string, label: string, lon: number) => (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 8 }}>
      <Text style={{ width: 22, fontSize: 16, color: C.gold, lineHeight: 20 }}>{glyph}</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.sub, lineHeight: 15 }}>{label}</Text>
        <Text numberOfLines={1} style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink, lineHeight: 20 }}>{SIGN_GLYPHS[Math.floor(lon / 30) % 12]} {SIGNS[Math.floor(lon / 30) % 12][lang]} {fmt(lon)}</Text>
      </View>
    </View>
  );
  const wheel = Math.min(176, inner * 0.44);
  return (
    <View>
      <Pressable onPress={() => nav('chart:natal')} accessibilityRole="button" accessibilityLabel={lang === 'tr' ? 'Doğum haritanı aç' : 'Open your birth chart'}
        style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.glass, borderRadius: 20, borderWidth: 1, borderColor: C.line, padding: 14, marginBottom: 4, overflow: 'hidden' }}>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text numberOfLines={1} style={{ fontFamily: F.serif, fontSize: 24, color: C.ink }}>{profile.name || (lang === 'tr' ? 'Haritan' : 'Your chart')}</Text>
          <Text numberOfLines={1} style={{ fontFamily: F.sans, fontSize: 13, color: C.sub, marginTop: 2 }}>{profile.place}</Text>
          {row(BODIES.sun.glyph, lang === 'tr' ? 'Güneş' : 'Sun', P.sun.lon)}
          {row(BODIES.moon.glyph, lang === 'tr' ? 'Ay' : 'Moon', P.moon.lon)}
          {chart.asc !== null && profile.birth.timeKnown ? row('↑', lang === 'tr' ? 'Yükselen' : 'Rising', chart.asc) : null}
        </View>
        <Image source={{ uri: ZODIAC_ART[P.sun.sign] }} accessibilityLabel={SIGNS[P.sun.sign][lang]} style={{ width: wheel, height: wheel, borderRadius: wheel / 2 }} />
      </Pressable>
      <Text style={{ fontFamily: F.sans, fontSize: 10.5, color: C.sub, textAlign: 'right', marginBottom: 16, opacity: 0.8 }}>{ZODIAC_ART_CREDIT[lang]}</Text>
      {GROUPS.map(g => (
        <View key={g.tr} style={{ marginBottom: 22 }}>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, letterSpacing: 1.2, color: C.sub, marginBottom: 10 }}>{g[lang].toLocaleUpperCase(lang === 'tr' ? 'tr' : 'en')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            {g.tiles.map(t => <TileBtn key={t.to} t={t} lang={lang} w={tw} onPress={() => nav(t.to)} />)}
          </View>
        </View>
      ))}
    </View>
  );
}
