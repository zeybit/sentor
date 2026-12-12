import React, { useCallback, useMemo, useState } from 'react';
import { ShareToggle, safeName } from '../ui/ShareImage';
import { styleSvg } from '../content/shareCards';
import { Linking, Text, View } from 'react-native';
import { useStore } from '../store';
import { STYLE, buildStyleReport } from '../content/style';
import { SIGNS } from '../content/base';
import { Btn, Chips, H2, P, Row, Section, Sub, useLayout } from '../ui/kit';
import { HAIR, MAKEUP, OUTFIT, OUTFIT_PINS, OUTFIT_Q, MAKEUP_PINS, HAIR_PINS, PIECE_NAME, pinterest } from '../content/looks';
import { PieceArt } from '../ui/LookArt';
import { GROOM_NAME, GROOM_PINS_M, GROOM_Q, HAIR_M, HAIR_PINS_M, OUTFIT_M, OUTFIT_PINS_M, OUTFIT_Q_M, STYLE_M } from '../content/looksMale';
import { PinStrip } from '../ui/PinStrip';
import { C, serif } from '../theme';
import { styleFormula } from '../content/styleUnify';
import { buildPortfolio } from '../content/portfolio';
import StyleTwins from '../ui/StyleTwins';

export default function StyleScreen() {
  const { chart, s, lang, profile } = useStore();
  const male = profile?.gender === 'm';
  const narrow = useLayout().inner(1180) < 560;
  const r = useMemo(() => chart && buildStyleReport(chart), [chart]);
  const pf = useMemo(() => chart && buildPortfolio(chart), [chart]);
  const buildStyle = useCallback(() => {
    if (!r) return '';
    const aes = styleFormula(r.venus, r.asc).title[lang];
    const signs = lang === 'tr' ? `Venüs ${SIGNS[r.venus].tr}${r.asc !== null ? ` · Yükselen ${SIGNS[r.asc].tr}` : ''}` : `Venus ${SIGNS[r.venus].en}${r.asc !== null ? ` · ${SIGNS[r.asc].en} Rising` : ''}`;
    return styleSvg(profile?.name ?? '', aes, STYLE[r.venus].colors.map(p => ({ hex: p.hex, name: p.name[lang] })), styleFormula(r.venus, r.asc).bridge[lang], signs, lang);
  }, [r, lang, profile]);
  if (!chart || !r || !pf) return null;
  const tr = lang === 'tr';
  const T = (a: string, b: string) => (tr ? a : b);
  const v = r.venus;
  const cut = r.asc ?? r.venus;               // kesim, siluet, saç
  const f = styleFormula(r.venus, r.asc);
  const SV = male ? STYLE_M : STYLE;
  const pal = STYLE[v].colors;
  const { aura, beauty } = pf;
  const lab = (t: string) => <Text style={{ fontSize: 12, color: C.sub, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 }}>{t}</Text>;
  const LookRow = ({ k, label, val, sw, pins, q }: { k: string; label: string; val: string; sw: string[]; pins: string[]; q: string }) => (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        {lab(label)}
        <Text style={{ fontSize: 16, color: C.ink, fontWeight: '600' }}>{val}</Text>
        {sw.map(c => <View key={c} style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: c, borderWidth: 1, borderColor: C.line }} />)}
        <View style={{ flex: 1 }} />
        <Btn small kind="ghost" title={T('Daha fazla', 'More')} onPress={() => Linking.openURL(pinterest(q))} />
      </View>
      <PinStrip key={k} pins={pins.map(id => ({ id, t: val }))} lang={lang} />
    </View>
  );

  return (
    <View>
      <H2 style={{ fontSize: 28, lineHeight: 34 }}>{f.title[lang]}</H2>
      <Sub style={{ marginBottom: 8 }}>{f.signs[lang]}</Sub>
      <P style={{ marginBottom: 12 }}>{f.bridge[lang]}</P>
      <ShareToggle label={T('Stil kartın', 'Your style card')} build={buildStyle} filename={`stil-karti-${safeName(profile?.name ?? 'ben')}.png`} lang={lang} />

      <Section title={T('Stil ikizlerin', 'Your style twins')} sub={T('Venüs’ü ve yükseleni seninle aynı ya da en yakın olan ünlüler; her kartta neyin ortak olduğu yazıyor. Kıyafetlerine ve makyajlarına Pinterest’ten bak; sana en yakın gerçek örnekler onlar.', 'Celebrities who share your Venus and Rising. Look up their outfits and makeup on Pinterest; they are your closest real-life references.')}>
        <StyleTwins venus={r.venus} asc={r.asc} male={male} lang={lang} />
      </Section>

      <Section title={T('Renklerin', 'Your colours')} sub={T(`Venüs ${SIGNS[v].tr}: kıyafette, makyajda ve aksesuarda bu dört renk dönüyor.`, `Venus in ${SIGNS[v].en}: these four colours run through clothes, makeup and accessories.`)}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {pal.map((c, i) => (
            <View key={i} style={{ width: 92 }}>
              <View style={{ height: 64, borderRadius: 14, backgroundColor: c.hex, borderWidth: 1, borderColor: C.line }} />
              <Text style={{ fontSize: 13, color: C.ink, marginTop: 4, fontWeight: '600' }}>{c.name[lang]}</Text>
            </View>
          ))}
        </View>
        {aura.classicColours ? <Sub style={{ marginTop: 10 }}>{aura.classicColours[lang]}</Sub> : null}
      </Section>

      <Section title={T('Kombin panon', 'Your outfit board')} sub={T('Parçalar yükseleninin kesiminden, renkleri Venüs’ünün paletinden.', 'Pieces follow your Rising’s cut, colours come from your Venus palette.')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(male ? OUTFIT_M : OUTFIT)[cut].map(({ piece, c }) => {
            const col = typeof c === 'number' ? (pal[c % pal.length]?.hex ?? '#999') : c;
            return (
              <View key={piece} style={{ width: narrow ? '30%' : 100, alignItems: 'center', backgroundColor: C.bg, borderWidth: 1, borderColor: C.line, borderRadius: 12, paddingVertical: 10 }}>
                <PieceArt piece={piece} color={col} ink={C.ink} size={60} />
                <Text style={{ fontSize: 12, color: C.ink, marginTop: 4, textAlign: 'center' }}>{male && piece === 'trousers' ? T('Kumaş pantolon', 'Trousers') : PIECE_NAME[piece][lang]}</Text>
              </View>
            );
          })}
        </View>
        <Text style={{ fontFamily: serif, fontSize: 19, color: C.ink, marginTop: 18, marginBottom: 2 }}>{T('Kesim örnekleri', 'Cut examples')}</Text>
        <Sub style={{ marginBottom: 10 }}>{SV[cut].clothes[lang]}</Sub>
        <PinStrip key={`o${cut}${male}`} pins={male ? OUTFIT_PINS_M[cut].map(id => ({ id, t: STYLE[cut].aesthetic[lang] })) : OUTFIT_PINS[cut]} lang={lang} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          <Btn small kind="outline" title={T("Pinterest'te daha fazlası", 'More on Pinterest')} onPress={() => Linking.openURL(pinterest(male ? OUTFIT_Q_M[cut] : OUTFIT_Q[cut]))} />
        </View>
      </Section>

      <Section title={male ? T('Bakım ve saç', 'Grooming and hair') : T('Makyaj ve saç', 'Makeup and hair')} sub={male ? T('Bakım Venüs’ten, saç kesimi yükselenden.', 'Grooming from Venus, haircut from Rising.') : T('Makyaj Venüs’ten, saç kesimi yükselenden: ikisi aynı yüzde buluşacak şekilde seçildi.', 'Makeup from Venus, haircut from Rising, chosen to meet on one face.')}>
        {male ? <>
          <LookRow k={`m${v}`} label={T('Bakım', 'Grooming')} val={GROOM_NAME[v][lang]} sw={[]} pins={GROOM_PINS_M[v % 4]} q={GROOM_Q[v % 4]} />
          <LookRow k={`h${cut}`} label={T('Saç', 'Hair')} val={HAIR_M[cut].name[lang]} sw={[HAIR_M[cut].color]} pins={HAIR_PINS_M[cut]} q={HAIR_M[cut].q} />
          <Row label={T('Bakım rutini', 'Routine')}>{STYLE_M[v].grooming[lang]}</Row>
          <Row label={T('Saç', 'Hair')}>{STYLE_M[cut].hair[lang]}</Row>
        </> : <>
          <LookRow k={`m${v}`} label={T('Makyaj', 'Makeup')} val={MAKEUP[v].name[lang]} sw={[MAKEUP[v].shadow, MAKEUP[v].lip, MAKEUP[v].blush]} pins={MAKEUP_PINS[v]} q={MAKEUP[v].q} />
          <LookRow k={`h${cut}`} label={T('Saç', 'Hair')} val={HAIR[cut].name[lang]} sw={[]} pins={HAIR_PINS[cut]} q={HAIR[cut].q} />
          <Row label={T('Makyaj', 'Makeup')}>{`${beauty.trend[lang]}. ${STYLE[v].makeup[lang]}`}</Row>
          <Row label={T('Ten bitişi', 'Skin finish')}>{beauty.finish[lang]}</Row>
          {beauty.feature ? <Row label={T('Öne çıkar', 'Highlight')}>{beauty.feature[lang]}</Row> : null}
          <Row label={T('Dudak ve allık', 'Lips and blush')}>{[...beauty.lip, ...beauty.blush].map(x => x.name[lang]).join(', ')}</Row>
          <Row label={T('Saç kesimi', 'Haircut')}>{STYLE[cut].hair[lang]}</Row>
          <Row label={T('Saç rengi', 'Hair colour')}>{beauty.hairColor[lang]}</Row>
          {beauty.venusMods.length ? <Row label={T('Venüs açıların', 'Venus aspects')}>{beauty.venusMods.map(x => x[lang]).join('\n\n')}</Row> : null}
        </>}
      </Section>

      <Section title={T('Stil formülün', 'Your style formula')}>
        <Row label={T('Kesim ve parçalar', 'Cuts and pieces')}>{SV[cut].clothes[lang]}</Row>
        <Row label={T('Aksesuar', 'Accessories')}>{SV[v].accessories[lang]}</Row>
        <Row label={T('Koku', 'Scent')}>{STYLE[v].scent[lang]}</Row>
        <Row label={T('Kaçın', 'Avoid')}>{STYLE[v].avoid[lang]}</Row>
        <Row label={T('Duruş ve beden', 'Posture and body')}>{aura.body[lang]}</Row>
        {aura.lilly.length ? <Row label={T('Klasik astrolojiye göre görünüm', 'Classical look')}>{aura.lilly.map(x => x[lang]).join('\n\n')}</Row> : null}
        {r.firstHouse.length ? <Row label={T('1. evdeki gezegenler', '1st-house planets')}>{r.firstHouse.map(x => x[lang]).join('\n\n')}</Row> : null}
      </Section>

      <Section title={T('Duruma göre', 'By occasion')}>
        <Row label={T('Rahat günler (Ay ' + SIGNS[r.moon].tr + ')', 'Easy days (Moon in ' + SIGNS[r.moon].en + ')')}>{STYLE[r.moon].comfort[lang]}</Row>
        <Row label={T('Spor ve güç (Mars ' + SIGNS[r.mars].tr + ')', 'Sport and power (Mars in ' + SIGNS[r.mars].en + ')')}>{STYLE[r.mars].power[lang]}</Row>
        {r.mc !== null ? <Row label={T('İş (MC ' + SIGNS[r.mc].tr + ')', 'Work (MC in ' + SIGNS[r.mc].en + ')')}>{STYLE[r.mc].work[lang]}</Row> : null}
      </Section>
    </View>
  );
}
