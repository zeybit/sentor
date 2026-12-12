import React, { useMemo } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { TWINS, Twin } from '../content/styleTwins';
import { SIGNS } from '../content/base';
import { pinterest } from '../content/looks';
import { C, F } from '../theme';

const el = (s: number) => s % 4;

/** Venüs ve yükseleni aynı ünlüler; yoksa en yakınları, kaç benzerlik olduğu açıkça yazılır */
export default function StyleTwins({ venus, asc, male, lang }: { venus: number; asc: number | null; male: boolean; lang: 'tr' | 'en' }) {
  const T = (a: string, b: string) => (lang === 'tr' ? a : b);
  const list = useMemo(() => {
    const score = (t: Twin) => {
      if (asc === null) return t.v === venus ? 3 : 0;
      if (t.v === venus && t.a === asc) return 4;
      if (t.a === asc && el(t.v) === el(venus)) return 3;
      if (t.v === venus && el(t.a) === el(asc)) return 2;
      if (t.a === asc) return 1.2;
      if (t.v === venus) return 1;
      return 0;
    };
    return TWINS.map(t => ({ t, s: score(t) + (t.g === (male ? 'm' : 'f') ? 0.5 : 0) }))
      .filter(x => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, 8);
  }, [venus, asc, male]);
  if (!list.length) return <Text style={{ fontFamily: F.sans, fontSize: 15, color: C.sub }}>{T('Bu kombinasyonda doğum saati güvenilir bir ünlü bulamadık.', 'No celebrity with a reliable birth time matches this combination yet.')}</Text>;
  const tag = (t: Twin) => {
    const sv = t.v === venus, sa = asc !== null && t.a === asc;
    if (sv && sa) return T('Tam ikiz', 'Exact twin');
    if (sa) return el(t.v) === el(venus) ? T('Aynı yükselen, Venüs aynı elementte', 'Same Rising, Venus same element') : T('Aynı yükselen', 'Same Rising');
    if (sv) return asc !== null && el(t.a) === el(asc) ? T('Aynı Venüs, yükselen aynı elementte', 'Same Venus, Rising same element') : T('Aynı Venüs', 'Same Venus');
    return T('Benzer', 'Similar');
  };
  return (
    <View style={{ gap: 10 }}>
      {list.map(({ t, s }) => {
        const sc = Math.floor(s);
        return (
          <View key={t.n} style={{ borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 12, backgroundColor: C.glass }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Text style={{ fontFamily: F.serif, fontSize: 19, color: C.ink }}>{t.n}</Text>
              <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 11, color: sc >= 4 ? C.bg : C.rose, backgroundColor: sc >= 4 ? C.rose : C.roseSoft, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, overflow: 'hidden' }}>{tag(t)}</Text>
            </View>
            <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub, marginTop: 2 }}>{T(`Venüs ${SIGNS[t.v].tr} · Yükselen ${SIGNS[t.a].tr}`, `Venus in ${SIGNS[t.v].en} · ${SIGNS[t.a].en} Rising`)}</Text>
            <View style={{ flexDirection: 'row', gap: 16, marginTop: 8, flexWrap: 'wrap' }}>
              <Pressable onPress={() => Linking.openURL(pinterest(`${t.n} outfit`))} accessibilityRole="link"><Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.rose, fontSize: 14 }}>{T('Kıyafetleri ↗', 'Outfits ↗')}</Text></Pressable>
              <Pressable onPress={() => Linking.openURL(pinterest(`${t.n} ${t.g === 'f' ? 'makeup' : 'hair'}`))} accessibilityRole="link"><Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.rose, fontSize: 14 }}>{t.g === 'f' ? T('Makyajı ↗', 'Makeup ↗') : T('Saçı ↗', 'Hair ↗')}</Text></Pressable>
            </View>
          </View>
        );
      })}
      <Text style={{ fontFamily: F.sans, fontSize: 11.5, color: C.sub }}>{T('Doğum verileri: astrotheme.com, yalnızca doğum belgesi ya da kaydıyla doğrulanmış saatler.', 'Birth data: astrotheme.com, only times verified by a birth certificate or record.')}</Text>
    </View>
  );
}
