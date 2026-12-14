import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle, G, Line, Polygon, Text as SvgText } from 'react-native-svg';
import { useStore } from '../store';
import { AGE_EVENTS, EVENT_TAG, TAG_AGE, EventTag } from '../content/matrixEvents';
import { destinyMatrix, compatMatrix, healthMap, ageMap, Matrix } from '../engine/matrix';
import { COUPLE, COUPLE_INTRO, COUPLE_POS, buildCouple } from '../content/coupleArcana';
import { ARCANA, POS, CHAKRA, MxPos, mxStory, SECTION_INTRO, ADVICE, EXPLAIN } from '../content/arcana';
import { DEEP, deepMain, COUPLE_DEEP } from '../content/deep';
import { TRUTH, matrixInsights } from '../content/matrixInsights';
import { COUPLE_TRUTH, coupleInsights } from '../content/coupleInsights';
import { HubItem, TodayHub } from '../ui/Cosmic';
import { LOVE_EX } from '../content/loveExamples';
import { genderReading } from '../content/coupleGender';
import { RelType, typeReading } from '../content/relTypes';
import { sideReading } from '../content/friendReading';
import { CAREER } from '../content/careers';
import { sameAs, CelebKey } from '../content/celebrities';
import { scrollTop } from '../nav';
import { Chips, Expand, H1, H3, P, Section, Segmented, Sub, st, useLayout, InfoTitle } from '../ui/kit';
import { C, F } from '../theme';
import { TarotCard, TAROT_CREDIT } from '../ui/TarotCard';
import { ShareToggle, safeName } from '../ui/ShareImage';
import { matrixSvg, matrixSummarySvg } from '../content/shareCards';
import { CHAKRA_INFO, chakraArc } from '../content/chakra';

type Lang = 'tr' | 'en';
const tx = (tr: string, en: string, lang: Lang) => (lang === 'tr' ? tr : en);
const lowFirstTr = (s: string) => (s[0] === 'İ' ? 'i' : s[0] === 'I' ? 'ı' : s[0].toLocaleLowerCase('tr')) + s.slice(1);

// ---------------- Diyagram ----------------
function MatrixChart({ m, size, lang }: { m: Matrix; size: number; lang: Lang }) {
  const k = size / 400;
  const P_ = (x: number, y: number) => [x * k, y * k] as const;
  const corners: [number, number][] = [[40, 200], [87, 87], [200, 40], [313, 87], [360, 200], [313, 313], [200, 360], [87, 313]];
  const ages = ageMap(m);
  type Dot = { x: number; y: number; n: number; r: number; fill: string; ink: string; stroke?: string; label?: string };
  const dot = (x: number, y: number, n: number, r: number, fill: string, ink: string, stroke?: string): Dot => ({ x, y, n, r, fill, ink, stroke });
  const dots: Dot[] = [
    // ata karesi
    dot(87, 87, m.F, 17, C.card, C.ink, C.ink), dot(313, 87, m.G, 17, C.card, C.ink, C.ink), dot(313, 313, m.H, 17, C.card, C.ink, C.ink), dot(87, 313, m.I, 17, C.card, C.ink, C.ink),
    dot(113, 113, m.F1, 11, C.bg, C.ink, C.line), dot(287, 113, m.G1, 11, C.bg, C.ink, C.line), dot(287, 287, m.H1, 11, C.bg, C.ink, C.line), dot(113, 287, m.I1, 11, C.bg, C.ink, C.line),
    dot(140, 140, m.F2, 11, C.bg, C.ink, C.line), dot(260, 140, m.G2, 11, C.bg, C.ink, C.line), dot(260, 260, m.H2, 11, C.bg, C.ink, C.line), dot(140, 260, m.I2, 11, C.bg, C.ink, C.line),
    // kişisel kare kolları
    dot(84, 200, m.A2, 13, C.bg, C.ink, C.rose), dot(122, 200, m.A1, 13, C.bg, C.ink, C.rose), dot(160, 200, m.AH, 11, C.bg, C.ink, C.line),
    dot(200, 84, m.B2, 13, C.bg, C.ink, C.rose), dot(200, 122, m.B1, 13, C.bg, C.ink, C.rose), dot(200, 160, m.BH, 11, C.bg, C.ink, C.line),
    dot(316, 200, m.C2, 13, C.bg, C.ink, C.rose), dot(278, 200, m.C1, 13, C.bg, C.ink, C.rose),
    dot(200, 316, m.D2, 13, C.bg, C.danger, C.danger), dot(200, 278, m.D1, 13, C.bg, C.danger, C.danger),
    // aşk – para
    dot(239, 239, m.X, 12, C.bg, C.ink, C.gold), dot(259, 219, m.money, 12, C.earth, C.bg), dot(219, 259, m.love, 12, C.second, C.bg),
    // köşeler
    dot(40, 200, m.A, 21, C.rose, C.onAccent), dot(200, 40, m.B, 21, C.rose, C.onAccent), dot(360, 200, m.C, 21, C.rose, C.onAccent), dot(200, 360, m.D, 21, C.danger, C.bg),
    dot(200, 200, m.E, 25, C.gold, C.bg),
  ];
  // yaş noktaları: köşeler arasında 7 ara nokta
  const ageDots: { x: number; y: number; n: number; age: number }[] = [];
  for (let e = 0; e < 8; e++) {
    const [x1, y1] = corners[e], [x2, y2] = corners[(e + 1) % 8];
    for (let j = 1; j < 8; j++) {
      const t = j / 8; const px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t;
      const dx = px - 200, dy = py - 200, d = Math.hypot(dx, dy);
      ageDots.push({ x: px + (dx / d) * 13, y: py + (dy / d) * 13, n: ages[e * 8 + j].arcana, age: ages[e * 8 + j].age });
    }
  }
  const cornerAges = corners.map(([x, y], i) => { const dx = x - 200, dy = y - 200, d = Math.hypot(dx, dy); return { x: x + (dx / d) * 34, y: y + (dy / d) * 34, label: `${i * 10}` }; });
  return (
    <Svg width={size} height={size} viewBox={`-30 -30 460 460`} accessibilityLabel={tx('Kader matrisi diyagramı', 'Destiny matrix diagram', lang)}>
      <G>
        <Polygon points="87,87 313,87 313,313 87,313" fill="none" stroke={C.line} strokeWidth={1.5} />
        <Polygon points="40,200 200,40 360,200 200,360" fill="none" stroke={C.sub} strokeWidth={1.5} />
        <Circle cx={200} cy={200} r={160} fill="none" stroke={C.line} strokeWidth={1} strokeDasharray="2 5" />
        <Line x1={40} y1={200} x2={360} y2={200} stroke={C.line} strokeWidth={1} />
        <Line x1={200} y1={40} x2={200} y2={360} stroke={C.line} strokeWidth={1} />
        <Line x1={87} y1={87} x2={313} y2={313} stroke={C.line} strokeWidth={1} />
        <Line x1={313} y1={87} x2={87} y2={313} stroke={C.line} strokeWidth={1} />
        <Line x1={278} y1={200} x2={200} y2={278} stroke={C.gold} strokeWidth={1.5} />
        {ageDots.map((a, i) => <SvgText key={i} x={a.x} y={a.y + 3} fontSize={9} fill={C.sub} textAnchor="middle">{a.n}</SvgText>)}
        {cornerAges.map((a, i) => <SvgText key={'c' + i} x={a.x} y={a.y + 4} fontSize={10} fill={C.gold} fontWeight="700" textAnchor="middle">{a.label}</SvgText>)}
        {dots.map((d, i) => (
          <G key={i}>
            <Circle cx={d.x} cy={d.y} r={d.r} fill={d.fill} stroke={d.stroke ?? 'none'} strokeWidth={1.5} />
            <SvgText x={d.x} y={d.y + (d.r > 18 ? 6 : 4)} fontSize={d.r > 18 ? 17 : d.r > 12 ? 12 : 11} fontWeight="700" fill={d.ink} textAnchor="middle">{d.n}</SvgText>
          </G>
        ))}
        <SvgText x={259} y={196} fontSize={10} fill={C.earth} textAnchor="middle">$</SvgText>
        <SvgText x={196} y={262} fontSize={11} fill={C.second} textAnchor="end">♥</SvgText>
      </G>
    </Svg>
  );
}

// ---------------- Ekran ----------------
type View_ = 'reading' | 'health' | 'ages';
export default function MatrixScreen() {
  const { lang, people, profile } = useStore();
  const { inner, twoCol } = useLayout();
  const [pid, setPid] = useState(profile?.id ?? '');
  const [pair, setPair] = useState<string>('none');
  const [view, setView] = useState<View_>('reading');
  const [topic, setTopic] = useState<string | null>(null);
  const [relType, setRelType] = useState<RelType>('love');
  const [openCh, setOpenCh] = useState<string | null>(null);
  const person = people.find(p => p.id === pid) ?? profile!;
  const partner = people.find(p => p.id === pair) ?? null;
  const m = useMemo(() => {
    const a = destinyMatrix(person.birth.day, person.birth.month, person.birth.year);
    if (!partner) return a;
    return compatMatrix(a, destinyMatrix(partner.birth.day, partner.birth.month, partner.birth.year));
  }, [person, partner]);
  const hm = useMemo(() => healthMap(m), [m]);
  const buildMx = useCallback(() => matrixSvg(m, person.name, lang), [m, person, lang]);
  const buildSum = useCallback(() => matrixSummarySvg(m as any, person.name, lang, partner?.name), [m, person, partner, lang]);
  const ages = useMemo(() => ageMap(m), [m]);
  const now = new Date();
  const age = (now.getTime() - Date.UTC(person.birth.year, person.birth.month - 1, person.birth.day)) / (365.2425 * 864e5);
  const curIdx = Math.max(0, Math.min(ages.length - 1, ages.findIndex((a, i) => age >= a.age && (i === ages.length - 1 || age < ages[i + 1].age))));
  const an = (n: number) => `${n} ${ARCANA[n].name[lang]}`;
  const date = `${String(person.birth.day).padStart(2, '0')}.${String(person.birth.month).padStart(2, '0')}.${person.birth.year}`;

  const narrowCard = inner(760) < 520;
  /** Kart görseli + metin satırı */
  const CardRow = ({ n, label, title, children }: { n: number; label: string; title: React.ReactNode; children: React.ReactNode }) => (
    <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24, alignItems: 'flex-start' }}>
      <TarotCard n={n} w={narrowCard ? 58 : 76} name={ARCANA[n].name[lang]} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold, marginBottom: 2 }}>{label}</Text>
        <H3 style={{ fontSize: 22, lineHeight: 28 }}>{title}</H3>
        <P lines={5} style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 6, maxWidth: 620 }}>{children}</P>
      </View>
    </View>
  );
  /** Madde etiketleri (artı / eksi) */
  const Tags = ({ items, color, title }: { items: { tr: string; en: string }[]; color: string; title: string }) => (
    <View style={{ marginTop: 10 }}>
      <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, color, marginBottom: 6 }}>{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {items.map((x, i) => (
          <View key={i} style={{ borderWidth: 1, borderColor: color, borderRadius: 999, paddingVertical: 4, paddingHorizontal: 10 }}>
            <Text style={{ fontFamily: F.sans, fontSize: 13.5, color: C.ink }}>{x[lang]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
  /** Numaralı somut adımlar */
  const Steps = ({ items, title }: { items: { tr: string; en: string }[]; title: string }) => (
    <View style={{ marginTop: 12 }}>
      <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, color: C.gold, marginBottom: 4 }}>{title}</Text>
      {items.map((x, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
          <Text style={{ fontFamily: F.serifBold, fontWeight: '700', fontSize: 15, color: C.gold, width: 16 }}>{i + 1}</Text>
          <Text style={{ flex: 1, fontFamily: F.sans, fontSize: 15.5, lineHeight: 23, color: C.ink }}>{x[lang].replace(/\.$/, '')}</Text>
        </View>
      ))}
    </View>
  );
  /** Ayrıntılı konum kartı: ne anlatır, sendeki anlamı, artı/eksi, adımlar, enerjinin özü */
  const DeepItem = ({ pos, n, label, explain }: { pos: MxPos; n: number; label?: string; explain?: boolean }) => {
    const [more, setMore] = useState(false);
    const d = DEEP[n], main = deepMain(pos, n), a = ARCANA[n];
    if (!d || !main) return <CardRow n={n} label={label ?? POS[pos].title[lang]} title={an(n)}>{mxStory(pos, n, { explain })[lang]}</CardRow>;
    const intro = explain === false ? null : (EXPLAIN[pos] ?? POS[pos]?.what);
    return (
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 30, alignItems: 'flex-start' }}>
        <TarotCard n={n} w={narrowCard ? 58 : 76} name={a.name[lang]} />
        <View style={{ flex: 1, maxWidth: 640 }}>
          <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold, marginBottom: 2 }}>{label ?? POS[pos].title[lang]}</Text>
          <H3 style={{ fontSize: 22, lineHeight: 28 }}>{an(n)} <Text style={{ fontFamily: F.sans, fontSize: 14, color: C.sub }}>· {a.key[lang]}</Text></H3>
          {intro ? <Text style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 22, color: C.sub, marginTop: 6 }}>{intro[lang]}</Text> : null}
          {(() => {
            const t = TRUTH[n]; if (!t) return null;
            const body = pos === 'A' ? [t.truthA] : pos === 'E' ? [t.truthE] : pos === 'D' || pos === 'tail' ? [t.truthTask] : pos === 'love' ? [t.truthLove, t.patternLove] : pos === 'money' ? [t.truthMoney] : null;
            if (!body) return null;
            return (
              <View style={{ marginTop: 10, paddingVertical: 10, paddingHorizontal: 14, borderLeftWidth: 3, borderLeftColor: C.danger, backgroundColor: 'rgba(242,138,138,0.07)', borderRadius: 10 }}>
                <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, color: C.danger, marginBottom: 4 }}>{tx('Acı gerçek', 'Hard truth', lang)}</Text>
                {body.map((b, i) => <Text key={i} style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 26, color: C.ink, marginTop: i ? 6 : 0 }}>{b[lang]}</Text>)}
                {pos === 'love' || pos === 'E' ? <Text style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 15, color: C.sub, marginTop: 6 }}>{tx('İç sesin', 'Your inner voice', lang)}: “{t.voice[lang]}”</Text> : null}
              </View>
            );
          })()}
          <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 8 }}>{main[lang]}</Text>
          <Tags items={d.plusList} color={C.earth} title={tx('Dengede olduğunda', 'When in balance', lang)} />
          <Tags items={d.minusList} color={C.danger} title={tx('Dengesizlikte', 'Out of balance', lang)} />
          <Steps items={d.steps} title={tx('Ne yapabilirsin?', 'What can you do?', lang)} />
          <Pressable onPress={() => setMore(v => !v)} accessibilityRole="button" accessibilityState={{ expanded: more }} style={{ marginTop: 12, alignSelf: 'flex-start' }}>
            <Text style={{ fontFamily: F.sansMed, fontSize: 14, color: C.gold }}>{more ? tx('▴ Daha az', '▴ Less', lang) : tx(`▾ ${a.name.tr} enerjisi hakkında`, `▾ About the ${a.name.en} energy`, lang)}</Text>
          </Pressable>
          {more ? (
            <View style={{ marginTop: 6 }}>
              <Text style={{ fontFamily: F.sans, fontSize: 15.5, lineHeight: 25, color: C.ink }}>{d.essence[lang]}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 21, color: C.sub, marginTop: 8 }}>{d.body[lang]}</Text>
            </View>
          ) : null}
        </View>
      </View>
    );
  };
  const Item = DeepItem;
  /** Uyum kartı: mevcut metin + gündelik hayat, tipik çatışma, onarma ve ortak adımlar (enerji ilk kez çıktığında) */
  const CoupleItem = ({ n, label, title, text, repeat, truth }: { n: number; label: string; title: React.ReactNode; text: string; repeat?: boolean; truth?: { tr: string; en: string } }) => {
    const cd = repeat ? null : COUPLE_DEEP[n];
    const Sec = ({ h, body, color }: { h: string; body: string; color: string }) => (
      <View style={{ marginTop: 12 }}>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13.5, color }}>{h}</Text>
        <Text style={{ fontFamily: F.sans, fontSize: 15.5, lineHeight: 24, color: C.ink, marginTop: 2 }}>{body}</Text>
      </View>
    );
    return (
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 30, alignItems: 'flex-start' }}>
        <TarotCard n={n} w={narrowCard ? 58 : 76} name={ARCANA[n].name[lang]} />
        <View style={{ flex: 1, maxWidth: 640 }}>
          <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold, marginBottom: 2 }}>{label}</Text>
          <H3 style={{ fontSize: 22, lineHeight: 28 }}>{title}</H3>
          {truth ? (
            <View style={{ marginTop: 10, paddingVertical: 10, paddingHorizontal: 14, borderLeftWidth: 3, borderLeftColor: C.danger, backgroundColor: 'rgba(242,138,138,0.07)', borderRadius: 10 }}>
              <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, color: C.danger, marginBottom: 4 }}>{tx('Acı gerçek', 'Hard truth', lang)}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 26, color: C.ink }}>{truth[lang]}</Text>
            </View>
          ) : null}
          <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 6 }}>{text}</Text>
          {cd ? (
            <>
              <Sec h={tx('Gündelik hayatta', 'In everyday life', lang)} body={cd.daily[lang]} color={C.gold} />
              <Sec h={tx('Tipik çatışma', 'Typical conflict', lang)} body={cd.conflict[lang]} color={C.danger} />
              <Sec h={tx('Onarmak için', 'To repair it', lang)} body={cd.repair[lang]} color={C.earth} />
              <Steps items={cd.steps} title={tx('Birlikte ne yapabilirsiniz?', 'What can you do together?', lang)} />
            </>
          ) : null}
        </View>
      </View>
    );
  };
  /** Bir konumun bu kişiye ne verebileceği: konum ne anlatır, ne verebilir, örnek, dikkat */
  type Tip = { label: string; n: number; pos: MxPos; what?: string };
  const tipRows = (t: Tip) => {
    const a = ARCANA[t.n]; if (!a) return null;
    const lx = t.pos === 'love' ? LOVE_EX[t.n] : null;
    const rows: [string, string, string?][] = lx ? [
      [tx('Nasıl bir partner', 'What kind of partner', lang), lx.partner[lang]],
      [tx('Nerede, nasıl tanışabilirsin', 'Where and how you may meet', lang), lx.meet[lang]],
      [tx('Sık görülen senaryo', 'A common scenario', lang), lx.pattern[lang]],
      [tx('Dikkat', 'Watch', lang), lx.watch[lang], C.rose],
    ] : [
      [tx('Sana ne verebilir', 'What it can give you', lang), (t.pos === 'money' ? a.money : t.pos === 'tail' || t.pos === 'D' || t.pos === 'ancestry' ? a.karma : a.plus)[lang].replace(/^(Ders|The lesson): /, '')],
      ...(t.pos === 'X' ? [[tx('Aşkta karşılığı', 'In love', lang), a.love[lang]] as [string, string]] : []),
      [tx('Öneri', 'Tip', lang), ADVICE[t.n][lang]],
      [tx('Dikkat', 'Watch', lang), a.minus[lang], C.rose],
    ];
    return (
      <View key={t.label} style={{ marginBottom: 14 }}>
        <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold }}>{t.label} · {t.n} {a.name[lang]}</Text>
        {t.what ?? POS[t.pos]?.what ? <Text style={{ fontFamily: F.sans, fontSize: 13.5, lineHeight: 20, color: C.sub, marginTop: 2 }}>{t.what ?? POS[t.pos].what[lang]}</Text> : null}
        {rows.map(([k, v, c]) => (
          <Text key={k} style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 22, color: c ?? C.ink, marginTop: 4 }}><Text style={{ fontFamily: F.sansMed, color: c ?? C.ink }}>{k}: </Text>{v}</Text>
        ))}
      </View>
    );
  };
  const PosTips = ({ items }: { items: Tip[] }) => (
    <View style={{ marginTop: -8, marginBottom: 18, position: 'relative', zIndex: 50 }}>
      <InfoTitle title={tx('Bu konumlar sana ne verebilir?', 'What can these positions give you?', lang)} info={items.map(t => `${t.label}: ${t.n}`).join(', ')} width={520}
        style={{ fontFamily: F.sansMed, fontSize: 15, color: C.rose, marginTop: 2 }}
        node={<View>{items.map(tipRows)}<Text style={{ fontFamily: F.sans, fontSize: 12, lineHeight: 18, color: C.sub }}>{tx('Kader Matrisi yorumcularının bu enerjiler için ortaklaştığı anlamlar; kesin olay değil, eğilim.', 'Meanings Destiny Matrix readers agree on: tendencies, not certain events.', lang)}</Text></View>} />
    </View>
  );
  /** Ana enerjiler kişinin portresi gibi: tepe, sol, merkez, sağ, alt */
  const Spread = () => {
    const w = narrowCard ? 62 : 92;
    const cell = (n: number, cap: string) => <TarotCard n={n} w={w} name={`${n} ${ARCANA[n].name[lang]}`} caption={cap} />;
    const blank = <View style={{ width: w }} />;
    const gap = narrowCard ? 18 : 30;
    return (
      <View style={{ alignItems: 'center', marginBottom: 26 }}>
        <View style={{ flexDirection: 'row', gap }}>{blank}{cell(m.B, tx('Ruhsal yanın', 'Your spirit', lang))}{blank}</View>
        <View style={{ flexDirection: 'row', gap, marginTop: 8 }}>{cell(m.A, tx('Kişiliğin', 'Personality', lang))}{cell(m.E, tx('Özün', 'Your core', lang))}{cell(m.C, tx('Yeteneğin', 'Your talent', lang))}</View>
        <View style={{ flexDirection: 'row', gap, marginTop: 8 }}>{blank}{cell(m.D, tx('Görevin', 'Your task', lang))}{blank}</View>
        <Sub style={{ marginTop: 10, textAlign: 'center', maxWidth: 520 }}>{tx('Doğum tarihinden çıkan beş ana kart, seni bir tarot açılımı gibi anlatır: üstte ruhsal yanın, solda kişiliğin, ortada özün, sağda yeteneğin, altta bu hayattaki görevin.', 'The five main cards from your birth date describe you like a tarot spread: spirit on top, personality on the left, your core in the centre, talent on the right and your life task below.', lang)}</Sub>
      </View>
    );
  };
  const Intro = ({ k }: { k: keyof typeof SECTION_INTRO }) => (
    <Text style={{ fontFamily: F.serifItalic, fontStyle: 'italic', fontSize: 18, lineHeight: 27, color: C.sub, marginBottom: 18, maxWidth: 640 }}>{SECTION_INTRO[k][lang]}</Text>
  );

  const diagramSize = twoCol ? 480 : Math.min(inner(760), 520);
  const diagram = (
    <View style={{ alignItems: 'center', marginBottom: 20 }}>
      <MatrixChart m={m} size={diagramSize} lang={lang} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 4 }}>
        {[[C.rose, tx('Kişisel kare', 'Personal square', lang)], [C.gold, tx('Merkez', 'Centre', lang)], [C.danger, tx('Karmik kuyruk', 'Karmic tail', lang)], [C.second, tx('Aşk', 'Love', lang)], [C.earth, tx('Para', 'Money', lang)]].map(([c, t]) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: c }} /><Text style={{ fontFamily: F.sans, fontSize: 12, color: C.sub }}>{t}</Text>
          </View>
        ))}
      </View>
      {partner ? null : <Sub style={{ marginTop: 6, textAlign: 'center' }}>{tx('Dış çemberdeki küçük sayılar yaş haritasıdır; altın sayılar yaşı gösterir.', 'Small numbers on the outer ring are the age map; gold numbers mark the age.', lang)}</Sub>}
      <View style={{ alignItems: 'center' }}>
        <ShareToggle label={partner ? tx('Uyum özeti kartınız (hikâye boyutu)', 'Your compatibility summary card (story size)', lang) : tx('Matris özeti kartın (hikâye boyutu)', 'Your matrix summary card (story size)', lang)} build={buildSum} filename={`${partner ? 'uyum-matrisi' : 'matris-ozeti'}-${safeName(person.name)}.png`} lang={lang} />
      </View>
    </View>
  );

  const rs = {
    core: (
        <Section>
        <Spread />
        <ShareToggle label={tx('Matris açılım kartın', 'Your matrix spread card', lang)} build={buildMx} filename={`kader-matrisi-${safeName(person.name)}.png`} lang={lang} />
        <Intro k="core" />
        <PosTips items={[{ label: POS.A.title[lang], n: m.A, pos: 'A' }, { label: POS.B.title[lang], n: m.B, pos: 'B' }, { label: POS.C.title[lang], n: m.C, pos: 'C' }, { label: tx('Bu hayattaki görevin', 'Your task in this life', lang), n: m.D, pos: 'D' }, { label: POS.E.title[lang], n: m.E, pos: 'E' }]} />
        <Item pos="A" n={m.A} /><Item pos="B" n={m.B} /><Item pos="C" n={m.C} /><Item pos="D" n={m.D} label={tx('Bu hayattaki görevin', 'Your task in this life', lang)} /><Item pos="E" n={m.E} />
      </Section>
    ),
    tail: (
        <Section>
        <Intro k="tail" />
        <PosTips items={[{ label: tx('Geçmişten getirdiğin tema', 'The theme you carry from the past', lang), n: m.D1, pos: 'tail' }, { label: tx('Bugün nasıl yaşıyorsun', 'How you live it today', lang), n: m.D2, pos: 'tail', what: tx('Geçmişten gelen temanın bugünkü hayatında nasıl göründüğü.', 'How the old theme shows up in your life today.', lang) }, { label: tx('Çözüldüğünde varacağın yer', 'Where you arrive once resolved', lang), n: m.D, pos: 'D' }]} />
        <Text style={{ fontFamily: F.serif, fontSize: 34, color: C.danger, marginBottom: 8 }}>{m.tail[2]}-{m.tail[1]}-{m.tail[0]}</Text>
        <P style={{ marginBottom: 18, maxWidth: 640 }}>{lang === 'tr'
          ? `Kuyruk üç sayıdan oluşur ve merkezden dışa doğru okunur: ${m.tail[2]} geçmişten getirdiğin temayı, ${m.tail[1]} bu temayı bugün nasıl yaşadığını, ${m.tail[0]} ise dersi çözdüğünde varacağın yeri anlatır.`
          : `The tail has three numbers read from the centre outward: ${m.tail[2]} is the theme you carry from the past, ${m.tail[1]} how you live it today, and ${m.tail[0]} where you arrive once the lesson is resolved.`}</P>
        <Item pos="tail" n={m.D1} explain={false} label={tx('Geçmişten getirdiğin tema', 'The theme you carry from the past', lang)} />
        <Item pos="tail" n={m.D2} explain={false} label={tx('Bugün nasıl yaşıyorsun', 'How you live it today', lang)} />
        <Item pos="D" n={m.D} explain={false} label={tx('Çözüldüğünde varacağın yer', 'Where you arrive once resolved', lang)} />
      </Section>
    ),
    talent: (
        <Section>
        <Intro k="talent" />
        <PosTips items={[{ label: tx('Doğuştan getirdiğin yetenek', 'The gift you were born with', lang), n: m.B2, pos: 'talent' }, { label: tx('Geliştirdikçe açılan yetenek', 'The gift that opens as you develop it', lang), n: m.B1, pos: 'talent', what: tx('Emek verdikçe ortaya çıkan, zamanla güçlenen yetenek.', 'The gift that appears and grows as you put in effort.', lang) }]} />
        <Item pos="talent" n={m.B2} explain={false} label={tx('Doğuştan getirdiğin yetenek', 'The gift you were born with', lang)} />
        <Item pos="talent" n={m.B1} explain={false} label={tx('Geliştirdikçe açılan yetenek', 'The gift that opens as you develop it', lang)} />
      </Section>
    ),
    lovemoney: (
        <Section>
        <Intro k="lovemoney" />
        <PosTips items={[{ label: POS.love.title[lang], n: m.love, pos: 'love' }, { label: POS.money.title[lang], n: m.money, pos: 'money' }, { label: POS.X.title[lang], n: m.X, pos: 'X' }]} />
        <Item pos="love" n={m.love} /><Item pos="money" n={m.money} /><Item pos="X" n={m.X} />
      </Section>
    ),
    purpose: (
        <Section>
        <Intro k="purpose" />
        <PosTips items={(['personal', 'social', 'spiritual', 'planetary'] as MxPos[]).map(k => ({ label: POS[k].title[lang], n: (m as any)[k] as number, pos: k }))} />
        {(['personal', 'social', 'spiritual', 'planetary'] as MxPos[]).map(k => <Item key={k} pos={k} n={(m as any)[k] as number} />)}
        <Sub style={{ maxWidth: 640 }}>{lang === 'tr'
          ? `Kişisel amacın iki çizgiden doğar: gök çizgisi (${an(m.sky)}) ruhsal değerlerini, yer çizgisi (${an(m.earth)}) ise maddi becerilerini anlatır.`
          : `Your personal purpose comes from two lines: the sky line (${an(m.sky)}) for spiritual values and the earth line (${an(m.earth)}) for practical skills.`}</Sub>
      </Section>
    ),
    family: (
        <Section>
        <Intro k="ancestry" />
        <PosTips items={[{ label: tx('Baba tarafı', 'Father’s side', lang), n: m.F, pos: 'ancestry' }, { label: tx('Baba tarafı (2)', 'Father’s side (2)', lang), n: m.H, pos: 'ancestry' }, { label: tx('Anne tarafı', 'Mother’s side', lang), n: m.G, pos: 'ancestry' }, { label: tx('Anne tarafı (2)', 'Mother’s side (2)', lang), n: m.I, pos: 'ancestry' }]} />
        {([[m.F, m.H, tx('Baba tarafın', 'Your father’s side', lang), m.male], [m.G, m.I, tx('Anne tarafın', 'Your mother’s side', lang), m.female]] as [number, number, string, number][]).map(([x, y, label, line]) => (
          <View key={label} style={{ marginBottom: 22 }}>
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 8 }}>
              <TarotCard n={x} w={narrowCard ? 50 : 64} name={ARCANA[x].name[lang]} /><TarotCard n={y} w={narrowCard ? 50 : 64} name={ARCANA[y].name[lang]} />
            </View>
            <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold, marginBottom: 2 }}>{label}</Text>
            <H3 style={{ fontSize: 22, lineHeight: 28 }}>{an(x)} {lang === 'tr' ? 've' : 'and'} {an(y)}</H3>
            <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 6, maxWidth: 660 }}>
              {lang === 'tr'
                ? `Bu taraftan sana iki enerji geçmiş. ${ARCANA[x].name.tr}: ${DEEP[x] ? DEEP[x].family.tr : lowFirstTr(ARCANA[x].plus.tr)} ${ARCANA[y].name.tr}: ${DEEP[y] ? DEEP[y].family.tr : lowFirstTr(ARCANA[y].plus.tr)} Bu soyun sana bıraktığı ders ise ${ARCANA[line].name.tr} enerjisiyle ilgili: ${lowFirstTr(ARCANA[line].karma.tr.replace(/^Ders: /, ''))}`
                : `Two energies come to you from this side. ${ARCANA[x].name.en}: ${DEEP[x] ? DEEP[x].family.en : ARCANA[x].plus.en} ${ARCANA[y].name.en}: ${DEEP[y] ? DEEP[y].family.en : ARCANA[y].plus.en} The lesson this line leaves you relates to ${ARCANA[line].name.en}: ${ARCANA[line].karma.en.replace(/^The lesson: /, '')}`}
            </Text>
          </View>
        ))}
      </Section>
    ),
  };
  const reading = <View>{rs.core}{rs.tail}{rs.talent}{rs.lovemoney}{rs.purpose}{rs.family}</View>;

  const cr = partner ? buildCouple(m as any) : null;
  const gr = partner ? genderReading(
    { name: person.name || tx('Sen', 'You', lang), gender: person.gender, love: destinyMatrix(person.birth.day, person.birth.month, person.birth.year).love },
    { name: partner.name || tx('Partner', 'Partner', lang), gender: partner.gender, love: destinyMatrix(partner.birth.day, partner.birth.month, partner.birth.year).love },
    { A: m.A, E: m.E, D: m.D }) : null;
  const older = partner ? (Date.UTC(person.birth.year, person.birth.month - 1, person.birth.day) <= Date.UTC(partner.birth.year, partner.birth.month - 1, partner.birth.day) ? person : partner) : null;
  const younger = partner && older ? (older === person ? partner : person) : null;
  const tr2 = partner && relType !== 'love' ? typeReading(relType, { E: m.E, A: m.A, D: m.D, money: m.money }, older?.name, younger?.name) : null;
  const fr = partner && relType !== 'love' ? (() => {
    const mp = destinyMatrix(person.birth.day, person.birth.month, person.birth.year), mq = destinyMatrix(partner.birth.day, partner.birth.month, partner.birth.year);
    const pick = (mm: Matrix) => (relType === 'business' ? mm.C : mm.A);
    const P1 = { name: person.name || tx('Sen', 'You', lang), n: pick(mp) }, P2 = { name: partner.name || tx('Diğer kişi', 'The other person', lang), n: pick(mq) };
    const [x, y] = relType === 'family' && older === partner ? [P2, P1] : [P1, P2];
    return sideReading(relType, x, y, { A: m.A, E: m.E, D: m.D });
  })() : null;
  const capF = (x: string) => x.charAt(0).toLocaleUpperCase(lang) + x.slice(1);
  const friendView = fr ? (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 16 }}>{fr.intro[lang]}</P>
      {fr.sides.map((sd, i) => (
        <View key={i} style={[st.panel, { marginBottom: 14, borderLeftWidth: 3, borderLeftColor: i === 0 ? C.gold : C.second }]}>
          <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{sd.labels.tag[lang]} {sd.n} {ARCANA[sd.n].name[lang]}</Text>
          <Text style={{ fontFamily: F.serif, fontSize: 24, color: C.ink, marginTop: 4, marginBottom: 6 }}>{sd.name}</Text>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.ink, marginTop: 4 }}>{sd.labels.role[lang]}</Text>
          <P full style={{ marginTop: 2 }}>{sd.role[lang]}</P>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.ink, marginTop: 10 }}>{sd.labels.expect[lang]}</Text>
          <P full style={{ marginTop: 2 }}>{capF(sd.expect[lang])}.</P>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.earth, marginTop: 10 }}>{sd.labels.gift[lang]}</Text>
          <P full style={{ marginTop: 2 }}>{capF(sd.gift[lang])}.</P>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.danger, marginTop: 10 }}>{tx('Yaşatabileceği sorun', 'Trouble they may cause', lang)}</Text>
          <P full style={{ marginTop: 2 }}>{sd.name} {sd.problem[lang]}.</P>
        </View>
      ))}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 10, marginBottom: 6 }}>{tx('Aranızda neler yaşanır?', 'What happens between you?', lang)}</Text>
      <P full style={{ maxWidth: 660 }}>{fr.between[lang]}</P>
      {fr.same ? <P full style={{ maxWidth: 660, marginTop: 8 }}>{fr.same[lang]}</P> : null}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 16, marginBottom: 6 }}>{fr.coolTitle[lang]}</Text>
      <P full style={{ maxWidth: 660 }}>{fr.cooling[lang]}</P>
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 16, marginBottom: 6 }}>{fr.flowTitle[lang]}</Text>
      <P full style={{ maxWidth: 660 }}>{fr.flow[lang]}</P>
      <Sub style={{ marginTop: 12 }}>{tx('Kural tabanlı bir yorumdur; kesin olay değil, eğilim olarak okuyun.', 'A rule-based reading; read it as a tendency, not a certain event.', lang)}</Sub>
    </View>
  ) : null;
  const typeView = tr2 ? (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 16 }}>{tr2.intro[lang]}</P>
      {tr2.items.map((it, i) => <CoupleItem key={i} n={it.n} label={it.label[lang]} title={an(it.n)} text={it.text[lang]} repeat={tr2.items.slice(0, i).some(x => x.n === it.n)} />)}
      <Sub style={{ marginTop: 4 }}>{tx('Kural tabanlı bir yorumdur; kesin olay değil, eğilim olarak okuyun.', 'A rule-based reading; read it as a tendency, not a certain event.', lang)}</Sub>
    </View>
  ) : null;
  const cm = CAREER[m.money], ct = CAREER[m.B2];
  const careerView = (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 16 }}>{tx('Para noktan, hangi işlerde daha kolay kazandığını ve paranın nerede tıkandığını gösterir. Yetenek noktan da doğal olarak iyi olduğun alanları ekler.', 'Your money point shows where you earn more easily and where money gets blocked. Your talent point adds the fields you are naturally good at.', lang)}</P>
      <CardRow n={m.money} label={tx('Para noktan', 'Your money point', lang)} title={an(m.money)}>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.ink }}>{tx('Uygun alanlar: ', 'Fitting fields: ', lang)}</Text>{cm.fields[lang]}.
      </CardRow>
      {m.B2 !== m.money ? (
        <CardRow n={m.B2} label={tx('Yetenek noktan', 'Your talent point', lang)} title={an(m.B2)}>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.ink }}>{tx('Yeteneğinden gelen alanlar: ', 'Fields from your talent: ', lang)}</Text>{ct.fields[lang]}.
        </CardRow>
      ) : null}
      <View style={[st.panel, { marginTop: 4, borderLeftWidth: 3, borderLeftColor: C.danger }]}>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.danger }}>{tx('Parayı tıkayan', 'What blocks money', lang)}</Text>
        <P full style={{ marginTop: 4 }}>{cm.block[lang]}</P>
      </View>
      <View style={[st.panel, { marginTop: 12, borderLeftWidth: 3, borderLeftColor: C.earth }]}>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.earth }}>{tx('Parayı açan', 'What opens money', lang)}</Text>
        <P full style={{ marginTop: 4 }}>{cm.open[lang]}</P>
      </View>
      <Sub style={{ marginTop: 12 }}>{tx('Kader Matrisi yorumcularının para kanalı için ortaklaştığı anlamlardan derlenmiştir; bir yön gösterir, meslek seçiminde tek ölçüt olmamalıdır.', 'Compiled from the meanings Destiny Matrix readers share for the money channel; a direction, not the only criterion for choosing a career.', lang)}</Sub>
    </View>
  );
  const celebGroups: { key: CelebKey; n: number; label: string }[] = [
    { key: 'E', n: m.E, label: tx('Öz enerjin aynı olanlar', 'Same core energy', lang) },
    { key: 'love', n: m.love, label: tx('Aşk noktan aynı olanlar', 'Same love point', lang) },
    { key: 'money', n: m.money, label: tx('Para noktan aynı olanlar', 'Same money point', lang) },
  ];
  const celebCount = celebGroups.reduce((a, g) => a + sameAs(g.key, g.n).length, 0);
  const celebView = (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 16 }}>{tx('Doğum tarihi herkesçe bilinen ünlülerin matrisleri aynı yöntemle hesaplandı. Aşağıda seninle aynı enerjiyi taşıyanlar var. Aynı sayı aynı kader demek değil; o enerjiyi herkes kendi hayatında farklı ifade eder.', 'The matrices of celebrities with well-known birth dates were calculated the same way. Below are those who share your energies. The same number does not mean the same fate; everyone expresses it differently.', lang)}</P>
      {celebGroups.map(g => {
        const list = sameAs(g.key, g.n);
        return (
          <View key={g.key} style={[st.panel, { marginBottom: 14 }]}>
            <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{g.label}</Text>
            <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 4, marginBottom: 8 }}>{an(g.n)}</Text>
            {list.length ? list.map((x, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, paddingVertical: 6, borderTopWidth: i ? 1 : 0, borderTopColor: C.line, flexWrap: 'wrap' }}>
                <Text style={{ fontFamily: F.sansMed, fontSize: 15.5, color: C.ink }}>{x.name}</Text>
                <Text style={{ fontFamily: F.sans, fontSize: 13.5, color: C.sub, flex: 1 }}>{x.what[lang]}</Text>
                <Text style={{ fontFamily: F.mono, fontSize: 12, color: C.sub }}>{String(x.d).padStart(2, '0')}.{String(x.m).padStart(2, '0')}.{x.y}</Text>
              </View>
            )) : <Sub>{tx('Listemizde bu enerjiyi taşıyan bir ünlü yok; bu sayı nadir görülür.', 'No one on our list carries this energy; it is a rare number.', lang)}</Sub>}
          </View>
        );
      })}
      <Sub>{tx('Doğum tarihleri kamuya açık kaynaklardan alınmıştır.', 'Birth dates are taken from public sources.', lang)}</Sub>
    </View>
  );
  const ins = matrixInsights(m as any, { age: ages[curIdx].age, arcana: ages[curIdx].arcana, next: ages[curIdx + 1] });
  const TB = ({ label, n, texts, voice }: { label: string; n: number; texts: { tr: string; en: string }[]; voice?: boolean }) => {
    const t = TRUTH[n];
    return (
      <View style={[st.panel, { marginBottom: 14, borderLeftWidth: 3, borderLeftColor: C.danger }]}>
        <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{label} · {an(n)}</Text>
        {texts.map((x, i) => <Text key={i} style={{ fontFamily: F.sans, fontSize: 16.5, lineHeight: 27, color: C.ink, marginTop: i ? 8 : 6 }}>{x[lang]}</Text>)}
        {voice && t ? <Text style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 15.5, color: C.sub, marginTop: 8 }}>{tx('İç sesin', 'Your inner voice', lang)}: “{t.voice[lang]}”</Text> : null}
      </View>
    );
  };
  const truthsView = (TRUTH[m.A] && TRUTH[m.E] && TRUTH[m.love] && TRUTH[m.money] && TRUTH[m.D]) ? (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 6 }}>{tx('Burada yumuşatılmış yorumlar yok. Önce sayılarının birbirine göre durumundan çıkan, sadece sana ait okumalar geliyor; sonra her ana noktanın kimsenin yüzüne söylemediği tarafı.', 'No softened readings here. First, readings that come from how your own numbers relate to each other; then the side of each main point nobody says out loud.', lang)}</P>
      {ins.length ? <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 14, marginBottom: 10 }}>{tx('Sana özel: sayılarının birbirine göre durumu', 'Just for you: how your numbers relate', lang)}</Text> : null}
      {ins.map((x, i) => (
        <View key={i} style={[st.panel, { marginBottom: 14 }]}>
          <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.gold, textTransform: 'uppercase' }}>{x.tech[lang]}</Text>
          <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink, marginTop: 4, marginBottom: 6 }}>{x.title[lang]}</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 16.5, lineHeight: 27, color: C.ink }}>{x.text[lang]}</Text>
        </View>
      ))}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 14, marginBottom: 10 }}>{tx('Ana noktalarının acı gerçekleri', 'The hard truths of your main points', lang)}</Text>
      <TB label={tx('İnsanların sana söylemediği', 'What people don’t tell you', lang)} n={m.A} texts={[TRUTH[m.A].truthA]} />
      <TB label={tx('Konfor alanının tuzağı', 'The trap in your comfort zone', lang)} n={m.E} texts={[TRUTH[m.E].truthE]} voice />
      <TB label={tx('Aşkta tekrar eden kalıbın', 'Your recurring love pattern', lang)} n={m.love} texts={[TRUTH[m.love].truthLove, TRUTH[m.love].patternLove]} voice />
      <TB label={tx('Paranın kaçtığı yer', 'Where your money leaks', lang)} n={m.money} texts={[TRUTH[m.money].truthMoney]} />
      <TB label={tx('Karmik görevin gerçek yüzü', 'The real face of your karmic task', lang)} n={m.D} texts={[TRUTH[m.D].truthTask]} />
      <Sub style={{ marginTop: 6 }}>{tx('Bunlar kader değil, eğilim. Bir kalıbı adıyla görmek, onu değiştirmenin ilk adımıdır.', 'These are tendencies, not fate. Seeing a pattern by name is the first step to changing it.', lang)}</Sub>
    </View>
  ) : null;
  const ma = partner ? destinyMatrix(person.birth.day, person.birth.month, person.birth.year) : null;
  const mb = partner ? destinyMatrix(partner.birth.day, partner.birth.month, partner.birth.year) : null;
  const pn = person.name || tx('Sen', 'You', lang), qn = partner?.name || tx('Partner', 'Partner', lang);
  const cins = ma && mb ? coupleInsights(ma as any, mb as any, m as any, pn, qn) : [];
  const cte = COUPLE_TRUTH[m.E], ctl = COUPLE_TRUTH[m.love], ctd = COUPLE_TRUTH[m.D];
  const coupleTruthsView = partner && cte && ctl && ctd ? (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 6 }}>{tx('Burada ilişkinizi güzelleyen yorumlar yok. Önce ikinizin kendi matrislerinin birbirine göre durumundan çıkan, sadece size ait okumalar geliyor; sonra ilişkinizin kimsenin yüzünüze söylemediği tarafı.', 'No flattering readings here. First, readings that come from how your two personal matrices relate; then the side of your relationship nobody says out loud.', lang)}</P>
      {cins.length ? <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 14, marginBottom: 10 }}>{tx('Sadece size özel', 'Only about you two', lang)}</Text> : null}
      {cins.map((x, i) => (
        <View key={i} style={[st.panel, { marginBottom: 14 }]}>
          <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.gold, textTransform: 'uppercase' }}>{x.tech[lang]}</Text>
          <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink, marginTop: 4, marginBottom: 6 }}>{x.title[lang]}</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 16.5, lineHeight: 27, color: C.ink }}>{x.text[lang]}</Text>
        </View>
      ))}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 14, marginBottom: 10 }}>{tx('İlişkinizin acı gerçekleri', 'The hard truths of your relationship', lang)}</Text>
      {([
        [tx('Kimsenin söylemediği', 'What nobody says', lang), m.E, [cte.truth], true],
        [tx('İlişkinizin seyri', 'How your relationship unfolds', lang), m.E, [cte.pattern], false],
        [tx('Güç dengesi', 'The balance of power', lang), m.E, [cte.power], false],
        ...(m.love !== m.E ? [[tx('Aşkınızın acı gerçeği', 'The hard truth of your love', lang), m.love, [ctl.truth], false]] : []),
        [tx('Biterse neden biter', 'If it ends, why', lang), m.D, [ctd.end], false],
      ] as [string, number, { tr: string; en: string }[], boolean][]).map(([label, n, texts, voice], i) => (
        <View key={i} style={[st.panel, { marginBottom: 14, borderLeftWidth: 3, borderLeftColor: C.danger }]}>
          <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{label} · {an(n)}</Text>
          {texts.map((x, j) => <Text key={j} style={{ fontFamily: F.sans, fontSize: 16.5, lineHeight: 27, color: C.ink, marginTop: 6 }}>{x[lang]}</Text>)}
          {voice ? <Text style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 15.5, color: C.sub, marginTop: 8 }}>{tx('İlişkinizin söylenmeyen cümlesi', 'Your relationship’s unspoken sentence', lang)}: “{COUPLE_TRUTH[n].voice[lang]}”</Text> : null}
        </View>
      ))}
      <Sub style={{ marginTop: 6 }}>{tx('Bunlar kader değil, eğilim. Bir kalıbı birlikte adıyla görmek, onu değiştirmenin ilk adımıdır.', 'These are tendencies, not fate. Naming a pattern together is the first step to changing it.', lang)}</Sub>
    </View>
  ) : null;
  const genderView = gr ? (
    <View>
      <P full style={{ maxWidth: 660, marginBottom: 16 }}>{tx('Aynı ilişki iki taraf için farklı yaşanır. Burada her kişinin kendi matrisindeki aşk noktası okunur: ilişkide nasıl biri olduğu, partnerinden ne beklediği ve hangi sorunu yaşatabileceği. Ardından bu ikisinin birleştiği yerde neler yaşanabileceği anlatılır.', 'The same relationship is lived differently by each side. Here each person’s own love point is read: who they are in a relationship, what they expect, and what trouble they may cause. Then what can happen where the two meet.', lang)}</P>
      {gr.sides.map((sd, i) => (
        <View key={i} style={[st.panel, { marginBottom: 14, borderLeftWidth: 3, borderLeftColor: sd.gender === 'm' ? C.second : C.rose }]}>
          <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{sd.gender === 'f' ? tx('Kadın', 'Woman', lang) : sd.gender === 'm' ? tx('Erkek', 'Man', lang) : tx('Taraf', 'Side', lang)} · {tx('aşk noktası', 'love point', lang)} {sd.n} {ARCANA[sd.n].name[lang]}</Text>
          <Text style={{ fontFamily: F.serif, fontSize: 24, color: C.ink, marginTop: 4, marginBottom: 6 }}>{sd.name}</Text>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.ink, marginTop: 4 }}>{tx('İlişkide nasıl biri?', 'Who is she/he in love?', lang)}</Text>
          <P full style={{ marginTop: 2 }}>{sd.role[lang]}</P>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.ink, marginTop: 10 }}>{tx('Partnerinden beklediği', 'What she/he expects', lang)}</Text>
          <P full style={{ marginTop: 2 }}>{sd.expect[lang].charAt(0).toLocaleUpperCase(lang) + sd.expect[lang].slice(1)}.</P>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.danger, marginTop: 10 }}>{tx('Yaşatabileceği sorun', 'Trouble she/he may cause', lang)}</Text>
          <P full style={{ marginTop: 2 }}>{sd.name} {sd.problem[lang]}.</P>
        </View>
      ))}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 10, marginBottom: 6 }}>{tx('Aranızda neler yaşanır?', 'What happens between you?', lang)}</Text>
      <P full style={{ maxWidth: 660 }}>{gr.between[lang]}</P>
      {gr.same ? <P full style={{ maxWidth: 660, marginTop: 8 }}>{gr.same[lang]}</P> : null}
      <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginTop: 16, marginBottom: 6 }}>{tx('İlişki nasıl ilerler?', 'How does it unfold?', lang)}</Text>
      <P full style={{ maxWidth: 660 }}>{gr.flow[lang]}</P>
      <Sub style={{ marginTop: 12 }}>{tx('Kader Matrisi yorumcularının aşk noktası için ortaklaştığı anlamlardan derlenmiştir; kesin olay değil, eğilim olarak okuyun.', 'Compiled from the meanings Destiny Matrix readers share for the love point; read it as a tendency, not a certain event.', lang)}</Sub>
    </View>
  ) : null;
  const coupleReading = cr ? (
    <View>
      <Text style={{ fontFamily: F.serifItalic, fontStyle: 'italic', fontSize: 18, lineHeight: 27, color: C.sub, marginBottom: 18, maxWidth: 640 }}>{COUPLE_INTRO[lang]}</Text>
      {cr.summary ? (
        <View style={[st.panel, { marginBottom: 24, backgroundColor: C.goldSoft, borderColor: C.goldSoft }]}>
          <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginBottom: 6 }}>{tx('İlişkinizin ana teması', 'The main theme of your relationship', lang)}</Text>
          <P lines={5} style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, maxWidth: 660 }}>{cr.summary[lang]}</P>
        </View>
      ) : null}
      {cr.sections.map(sec => (
        <Section key={sec.title.tr} title={sec.title[lang]}>
          {sec.title.tr === 'İlişkinin karmik düğümü' ? <Text style={{ fontFamily: F.serif, fontSize: 34, color: C.danger, marginBottom: 8 }}>{m.tail[2]}-{m.tail[1]}-{m.tail[0]}</Text> : null}
          {sec.items.map(it => (
            <CoupleItem key={it.pos} n={it.n} label={COUPLE_POS[it.pos].title[lang]} title={<>{an(it.n)}{it.repeat ? <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub }}>{tx('  · tekrar eden enerji', '  · repeated energy', lang)}</Text> : null}</>} text={it.text[lang]} repeat={it.repeat} truth={relType === 'love' && !it.repeat && (it.pos === 'E' || it.pos === 'love') ? COUPLE_TRUTH[it.n]?.truth : undefined} />
          ))}
        </Section>
      ))}
      <Section title={tx('Ailelerinizin ilişkiye etkisi', 'Your families’ influence on the relationship', lang)}>
        <P lines={5} style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, maxWidth: 660 }}>{cr.families[lang]}</P>
      </Section>
    </View>
  ) : null;

  const health = (
    <Section>
      <Intro k="health" />
      <View style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.ink }}>
        <Text style={[st.sub, { flex: 1 }]}>{tx('Çakra', 'Chakra', lang)}</Text>
        {[tx('Fizik', 'Body', lang), tx('Enerji', 'Energy', lang), tx('Duygu', 'Emotion', lang)].map(h => <Text key={h} style={[st.sub, { width: 64, textAlign: 'center' }]}>{h}</Text>)}
      </View>
      <Text style={{ fontFamily: F.sans, fontSize: 13.5, color: C.sub, marginTop: 8 }}>{tx('Yorumunu okumak için bir merkeze dokun.', 'Tap a centre to read its interpretation.', lang)}</Text>
      {hm.rows.map(r => {
        const open = openCh === r.chakra, info = CHAKRA_INFO[r.chakra];
        const parts: [string, number, 'phys' | 'mind' | 'feel'][] = [[tx('Fizik', 'Body', lang), r.physics, 'phys'], [tx('Enerji', 'Energy', lang), r.energy, 'mind'], [tx('Duygu', 'Emotion', lang), r.emotions, 'feel']];
        const lbl = { fontFamily: F.sansBold, fontWeight: '700' as const, fontSize: 13, color: C.gold, letterSpacing: 0.3, marginTop: 12 };
        const txt = { fontFamily: F.sans, fontSize: 15.5, lineHeight: 24, color: C.ink, marginTop: 3 };
        return (
          <View key={r.chakra} style={{ borderBottomWidth: 1, borderBottomColor: C.line }}>
            <Pressable onPress={() => setOpenCh(open ? null : r.chakra)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={{ flexDirection: 'row', paddingVertical: 10, alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.sansMed, fontSize: 15, color: C.ink }}>{CHAKRA[r.chakra].name[lang]} <Text style={{ color: C.sub, fontSize: 13 }}>{open ? '▴' : '▾'}</Text></Text>
                <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.sub }}>{CHAKRA[r.chakra].area[lang]}</Text>
              </View>
              {[r.physics, r.energy, r.emotions].map((n, i) => <Text key={i} style={{ width: 64, textAlign: 'center', fontFamily: F.serifBold, fontWeight: '700', fontSize: 18, color: C.ink }}>{n}</Text>)}
            </Pressable>
            {open && info ? (
              <View style={{ paddingBottom: 16, paddingHorizontal: 2, maxWidth: 660 }}>
                <Text style={txt}>{partner ? info.couple[lang] : info.role[lang]}</Text>
                {!partner ? <Text style={{ fontFamily: F.sans, fontSize: 13.5, lineHeight: 20, color: C.sub, marginTop: 4 }}>{info.body[lang]}</Text> : null}
                {parts.map(([h, n, f]) => {
                  const a = chakraArc(r.chakra, n);
                  if (!a) return null;
                  return (
                    <View key={f}>
                      <Text style={lbl}>{h.toLocaleUpperCase(lang === 'tr' ? 'tr' : 'en')} · {an(n)}</Text>
                      <Text style={txt}>{partner ? a.feel[lang] : a[f][lang]}</Text>
                    </View>
                  );
                })}
                {!partner ? (() => {
                  const a = chakraArc(r.chakra, r.emotions);
                  return a ? (
                    <View style={{ marginTop: 14, padding: 12, borderRadius: 10, backgroundColor: C.goldSoft }}>
                      <Text style={{ ...lbl, marginTop: 0, color: C.fire }}>{tx('TIKANDIĞINDA', 'WHEN IT’S BLOCKED', lang)}</Text>
                      <Text style={txt}>{a.block[lang]} {info.imbalance[lang]}</Text>
                      <Text style={{ ...lbl, color: C.ink }}>{tx('DENE', 'TRY', lang)}</Text>
                      <Text style={txt}>{a.fix[lang]}</Text>
                    </View>
                  ) : null;
                })() : null}
              </View>
            ) : null}
          </View>
        );
      })}
      <View style={{ flexDirection: 'row', paddingVertical: 10, alignItems: 'center' }}>
        <Text style={{ flex: 1, fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink }}>{tx('Toplam', 'Total', lang)}</Text>
        {[hm.total.physics, hm.total.energy, hm.total.emotions].map((n, i) => <Text key={i} style={{ width: 64, textAlign: 'center', fontFamily: F.serifBold, fontWeight: '700', fontSize: 18, color: C.gold }}>{n}</Text>)}
      </View>
      <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 14, maxWidth: 660 }}>{lang === 'tr'
        ? (partner ? `En alttaki toplam satırı ilişkinizin genel duygusal dengesini gösterir: ${an(hm.total.emotions)}. ${COUPLE[hm.total.emotions].bond.tr} ${COUPLE[hm.total.emotions].tip.tr}` : `En alttaki toplam satırı, bütün enerji merkezlerinin ortak dengesini gösterir. Senin duygu toplamın ${an(hm.total.emotions)}. ${ARCANA[hm.total.emotions].plus.tr} ${ADVICE[hm.total.emotions].tr}`)
        : (partner ? `The total row shows the overall emotional balance of your relationship: ${an(hm.total.emotions)}. ${COUPLE[hm.total.emotions].bond.en} ${COUPLE[hm.total.emotions].tip.en}` : `The total row at the bottom shows the overall balance of all energy centres. Your emotion total is ${an(hm.total.emotions)}. ${ARCANA[hm.total.emotions].plus.en} ${ADVICE[hm.total.emotions].en}`)}</Text>
    </Section>
  );

  const fmtAge = (a: number) => (Number.isInteger(a) ? `${a}` : a.toFixed(a % 1 === 0.5 ? 1 : 2).replace('.', lang === 'tr' ? ',' : '.'));
  const agesView = (
    <Section>
      <Intro k="ages" />
      <View style={[st.panel, { marginBottom: 16, backgroundColor: C.goldSoft, borderColor: C.goldSoft }]}>
        <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.ink }}>{tx(`Şu an (${Math.floor(age)} yaş)`, `Now (age ${Math.floor(age)})`, lang)}</Text>
        <H3>{an(ages[curIdx].arcana)}</H3>
        <P>{lang === 'tr' ? `Hayatının bu döneminde ${ARCANA[ages[curIdx].arcana].name.tr} enerjisi öne çıkıyor: ${ARCANA[ages[curIdx].arcana].key.tr}.` : `In this period of your life the energy of ${ARCANA[ages[curIdx].arcana].name.en} stands out: ${ARCANA[ages[curIdx].arcana].key.en}.`} {ARCANA[ages[curIdx].arcana].plus[lang]} {ADVICE[ages[curIdx].arcana][lang]}</P>
        {ages[curIdx + 1] ? <Sub style={{ marginTop: 6 }}>{tx(`Sonraki dönem ${fmtAge(ages[curIdx + 1].age)} yaşında: ${an(ages[curIdx + 1].arcana)}`, `Next period at age ${fmtAge(ages[curIdx + 1].age)}: ${an(ages[curIdx + 1].arcana)}`, lang)}</Sub> : null}
      </View>
      {(() => {
        const TAGS: EventTag[] = ['marriage', 'love', 'career', 'money', 'move', 'child', 'study', 'ending'];
        const end = (i: number) => ages[i + 1]?.age ?? 80;
        return (
          <View style={[st.panel, { marginBottom: 16 }]}>
            <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink, marginBottom: 4 }}>{tx('Önemli olayların yaşları', 'Ages of key events', lang)}</Text>
            <Sub style={{ marginBottom: 8 }}>{tx('Her yaş dilimindeki enerjiye göre evlilik, terfi, taşınma gibi konuların en çok gündeme geldiği dönemler. Altı çizili olanlar senin aşk ya da para noktanla aynı enerjiyi taşıyor, yani o konu için daha güçlü. Kesin tarih değil, kapıların daha açık olduğu yıllar.', 'Periods when marriage, promotion, moving and similar topics are most likely to come up, based on the energy of each age band. Underlined ones carry the same energy as your love or money point, so they are stronger for that topic. Not exact dates, just years when doors are more open.', lang)}</Sub>
            {TAGS.map(tag => {
              const [lo, hi] = TAG_AGE[tag];
              const raw = ages.map((a, i) => ({ a, i })).filter(({ a, i }) => AGE_EVENTS[a.arcana]?.tags.includes(tag) && end(i) > lo && a.age < hi);
              if (!raw.length) return null;
              const strong = (n: number) => (tag === 'marriage' || tag === 'love' ? n === m.love : tag === 'money' || tag === 'career' ? n === m.money : false);
              // bitişik dilimleri birleştir, yaşları takvim yılına çevir
              const by = person.birth.year;
              const spans: { s: number; e: number; strong: boolean; cur: boolean }[] = [];
              for (const { a, i } of raw) {
                const st0 = Math.max(a.age, lo), en0 = Math.min(end(i), hi);
                const last = spans[spans.length - 1];
                if (last && Math.abs(last.e - st0) < 1e-6) { last.e = en0; last.strong ||= strong(a.arcana); last.cur ||= i === curIdx; }
                else spans.push({ s: st0, e: en0, strong: strong(a.arcana), cur: i === curIdx });
              }
              const yr = (x: number) => Math.floor(by + x);
              for (let q = spans.length - 1; q >= 0; q--) if (spans[q].e - spans[q].s < 0.9) spans.splice(q, 1);
              if (!spans.length) return null;
              return (
                <View key={tag} style={{ paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }}>
                  <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14.5, color: C.ink, marginBottom: 3 }}>{EVENT_TAG[tag][lang]}</Text>
                  <Text style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 22, color: C.ink }}>
                    {spans.map((x, k) => {
                      const past = x.e <= age;
                      return (
                        <Text key={k} style={{ color: past ? C.sub : C.ink, fontWeight: x.cur ? '700' : '400', textDecorationLine: x.strong ? 'underline' : 'none' }}>
                          {k ? ' · ' : ''}{yr(x.s)}–{yr(x.e)}{tx(` (${Math.floor(x.s)}–${Math.floor(x.e)} yaş)`, ` (age ${Math.floor(x.s)}–${Math.floor(x.e)})`, lang)}{x.cur ? tx(' şimdi', ' now', lang) : ''}
                        </Text>
                      );
                    })}
                  </Text>
                </View>
              );
            })}
          </View>
        );
      })()}
      <Expand more={tx('Tüm yaşları göster', 'Show all ages', lang)} less={tx('Daha az', 'Less', lang)} initial={16} items={ages.map((a, i) => {
        const CORN = ['A', 'F', 'B', 'G', 'C', 'H', 'D', 'I', 'A'];
        const k = Math.floor(i / 8), j = i % 8;
        const pos = j === 0 ? tx(`${CORN[k]} noktası`, `point ${CORN[k]}`, lang) : tx(`${CORN[k]}→${CORN[k + 1]} hattı, ${j}. ara nokta`, `${CORN[k]}→${CORN[k + 1]} line, step ${j}`, lang);
        const ev = AGE_EVENTS[a.arcana];
        return (
          <View key={i} style={{ paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: C.line, backgroundColor: i === curIdx ? C.goldSoft : 'transparent' }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
              <Text style={{ width: 82, fontFamily: F.sans, fontSize: 14, color: C.sub, fontVariant: ['tabular-nums'] }}>{fmtAge(a.age)}–{fmtAge(ages[i + 1]?.age ?? 80)}</Text>
              <Text style={{ flex: 1, fontFamily: F.sansMed, fontSize: 15, color: C.ink }}>{an(a.arcana)}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 12, color: C.sub }}>{pos}</Text>
            </View>
            {ev ? <Text style={{ fontFamily: F.sans, fontSize: 13.5, lineHeight: 20, color: C.ink, marginTop: 3, marginLeft: 90 }}>{ev.text[lang]}{a.arcana === m.love ? tx(' Bu enerji aşk noktanla aynı: ilişki konuları bu dönemde daha belirgin.', ' This matches your love point: relationship matters are stronger now.', lang) : ''}{a.arcana === m.money ? tx(' Bu enerji para noktanla aynı: iş ve kazanç konuları bu dönemde daha belirgin.', ' This matches your money point: work and income matters are stronger now.', lang) : ''}</Text> : null}
          </View>
        );
      })} />
    </Section>
  );

  const info = (
      <View style={[st.panel, { marginBottom: 8 }]}>
        <Text style={{ fontFamily: F.serif, fontSize: 22, color: C.ink, marginBottom: 6 }}>{tx('Kader matrisi nedir?', 'What is a destiny matrix?', lang)}</Text>
        <P style={{ maxWidth: 640 }}>{tx(
          'Kader matrisi, doğum tarihindeki sayılardan kurulan bir kendini tanıma haritasıdır. Gün, ay ve yıl toplanarak 1 ile 22 arasında sayılara indirgenir. Her sayı, tarot destesindeki 22 Büyük Arkana kartından birine karşılık gelir ve bir enerjiyi, bir karakter özelliğini anlatır. Astrolojiden farklı olarak doğum saati veya yeri gerekmez.',
          'The destiny matrix is a self-discovery map built from the numbers in your birth date. The day, month and year are reduced to numbers between 1 and 22. Each number matches one of the 22 Major Arcana cards of the tarot and describes an energy or character trait. Unlike astrology, it needs no birth time or place.', lang)}</P>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink, marginTop: 12, marginBottom: 4 }}>{tx('Nasıl okunur?', 'How to read it', lang)}</Text>
        {[
          tx('Diyagramdaki her daire bir sayıdır. Köşeler kişiliğinin temelini, ortadaki altın daire ise özünü gösterir.', 'Each circle in the diagram is a number. The corners show the base of your personality; the gold circle in the middle is your core.', lang),
          tx('Aşağıdaki “Yorum” bölümü her sayıyı sırayla, sade bir dille açıklar. Önce noktanın ne anlama geldiğini, sonra sendeki sayının ne söylediğini okursun.', 'The “Reading” section below explains each number in turn, in plain words: first what the point means, then what your number says.', lang),
          tx('“Enerji” ve “Yaşlar” sekmeleri aynı sayıları beden enerjisine ve hayatının yıllarına yerleştirir.', 'The “Energy” and “Ages” tabs place the same numbers on your body’s energy and the years of your life.', lang),
        ].map((t, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
            <Text style={{ fontFamily: F.serifBold, fontWeight: '700', fontSize: 16, color: C.gold, width: 16 }}>{i + 1}</Text>
            <P style={{ flex: 1 }}>{t}</P>
          </View>
        ))}
        <Sub style={{ marginTop: 10 }}>{tx('Matris bilimsel bir yöntem değildir; kendini düşünmek için bir araç olarak kullan.', 'The matrix is not a scientific method; use it as a tool for reflection.', lang)}</Sub>
      </View>
  );
  const others = people.filter(p => p.id !== person.id);
  return (
    <View>
      <H1>{tx('Kader matrisi', 'Destiny matrix', lang)}</H1>
      <Sub style={{ marginBottom: 16, maxWidth: 620 }}>{partner
        ? tx(`${person.name || 'Sen'} ve ${partner.name || 'partner'} için uyum matrisi: iki matrisin her noktası toplanır.`, `Compatibility matrix for ${person.name || 'you'} and ${partner.name || 'partner'}: each point of the two matrices is added.`, lang)
        : tx(`${person.name || 'Sen'}, ${date}. Doğum tarihindeki sayılar 22 Büyük Arkana’ya indirgenir; saat ve yer gerekmez.`, `${person.name || 'You'}, ${date}. Your birth date is reduced to the 22 Major Arcana; no time or place needed.`, lang)}</Sub>
      {people.length > 1 ? (
        <>
          <Text style={st.label}>{tx('Kimin matrisi?', 'Whose matrix?', lang)}</Text>
          <Chips items={people.map(p => ({ key: p.id, label: p.name || p.place }))} value={person.id} onChange={v => { setPid(v); if (v === pair) setPair('none'); }} />
          <Text style={st.label}>{tx('Uyum için ikinci kişi', 'Second person for compatibility', lang)}</Text>
          <Chips items={[{ key: 'none', label: tx('Yok', 'None', lang) }, ...others.map(p => ({ key: p.id, label: p.name || p.place }))]} value={pair} onChange={v => { setPair(v); setTopic(null); }} />
          {partner ? (
            <>
              <Text style={st.label}>{tx('İlişki türü', 'Type of relationship', lang)}</Text>
              <Chips items={[{ key: 'love', label: tx('Aşk', 'Love', lang) }, { key: 'friend', label: tx('Arkadaşlık', 'Friendship', lang) }, { key: 'business', label: tx('İş ortaklığı', 'Business', lang) }, { key: 'family', label: tx('Ebeveyn–çocuk', 'Parent–child', lang) }]} value={relType} onChange={v => { setRelType(v as RelType); setTopic(null); }} />
            </>
          ) : null}
        </>
      ) : null}
      {(() => {
        const items: HubItem[] = partner && cr ? [
          ...(coupleTruthsView ? [{ key: 'ctruths', glyph: '⚑', title: tx('Acı gerçekler', 'Hard truths', lang), teaser: tx('İlişkinizin söylenmeyen tarafı', 'The unspoken side of your bond', lang), body: coupleTruthsView }] : []),
          ...(cr.summary ? [{ key: 'theme', glyph: '✦', title: tx('İlişkinizin ana teması', 'Your main theme', lang), teaser: tx('İkinizin ortak enerjisi', 'Your shared energy', lang), body: <P full style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, maxWidth: 660 }}>{cr.summary[lang]}</P> }] : []),
          ...(gr ? [{ key: 'gender', glyph: '⚤', title: gr.title[lang], teaser: tx('İlişki nasıl olur, ne sorun yaşanır', 'How it goes, what goes wrong', lang), body: genderView }] : []),
          ...cr.sections.map((sec, k) => ({ key: 'c' + k, glyph: ['◇', '♡', '◎', '⟡', '☊', '✧'][k % 6], title: sec.title[lang], teaser: sec.items.map(it => an(it.n)).slice(0, 2).join(' · '),
            body: <View>{sec.title.tr === 'İlişkinin karmik düğümü' ? <Text style={{ fontFamily: F.serif, fontSize: 34, color: C.danger, marginBottom: 8 }}>{m.tail[2]}-{m.tail[1]}-{m.tail[0]}</Text> : null}{sec.items.map(it => <CoupleItem key={it.pos} n={it.n} label={COUPLE_POS[it.pos].title[lang]} title={<>{an(it.n)}{it.repeat ? <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub }}>{tx('  · tekrar eden enerji', '  · repeated energy', lang)}</Text> : null}</>} text={it.text[lang]} repeat={it.repeat} truth={relType === 'love' && !it.repeat && (it.pos === 'E' || it.pos === 'love') ? COUPLE_TRUTH[it.n]?.truth : undefined} />)}</View> })),
          { key: 'families', glyph: '⌂', title: tx('Ailelerinizin etkisi', 'Your families’ influence', lang), teaser: tx('Soyların ilişkiye kattıkları', 'What your lineages bring', lang), body: <P full style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, maxWidth: 660 }}>{cr.families[lang]}</P> },
          { key: 'health', glyph: '⚘', title: tx('Enerji haritası', 'Energy map', lang), teaser: tx('İlişkinin duygusal dengesi', 'The emotional balance of the bond', lang), body: health },
          { key: 'info', glyph: 'i', title: tx('Matris nedir?', 'What is the matrix?', lang), teaser: tx('Nasıl okunur, ne anlatır', 'How to read it', lang), body: info },
        ] : [
          ...(truthsView ? [{ key: 'truths', glyph: '⚑', title: tx('Acı gerçekler', 'Hard truths', lang), teaser: tx('Kimsenin yüzüne söylemediği', 'What nobody says out loud', lang), body: truthsView }] : []),
          { key: 'core', glyph: '✦', title: tx('Ana enerjilerin', 'Your core energies', lang), teaser: tx(`Özün: ${an(m.E)}`, `Core: ${an(m.E)}`, lang), body: rs.core },
          { key: 'tail', glyph: '∞', title: tx('Karmik kuyruğun', 'Your karmic tail', lang), teaser: `${m.tail[2]}-${m.tail[1]}-${m.tail[0]}`, body: rs.tail },
          { key: 'talent', glyph: '✧', title: tx('Yeteneklerin', 'Your talents', lang), teaser: an(m.B2), body: rs.talent },
          { key: 'lovemoney', glyph: '♡', title: tx('Aşk ve para', 'Love and money', lang), teaser: tx(`Aşk ${m.love} · Para ${m.money}`, `Love ${m.love} · Money ${m.money}`, lang), body: rs.lovemoney },
          { key: 'career', glyph: '◈', title: tx('Meslek önerileri', 'Career suggestions', lang), teaser: cm.fields[lang].split(', ').slice(0, 3).join(', '), body: careerView },
          { key: 'celebs', glyph: '★', title: tx('Seninle aynı enerjide ünlüler', 'Celebrities who share your energy', lang), teaser: (() => { const f = sameAs('E', m.E, 2).map(x => x.name); return f.length ? f.join(', ') : tx(`${celebCount} eşleşme`, `${celebCount} matches`, lang); })(), body: celebView },
          { key: 'purpose', glyph: '◎', title: tx('Hayat amaçların', 'Your life purposes', lang), teaser: an(m.personal), body: rs.purpose },
          { key: 'family', glyph: '⌂', title: tx('Ailenden gelenler', 'From your family', lang), teaser: tx('Anne ve baba tarafın', 'Mother’s and father’s side', lang), body: rs.family },
          { key: 'health', glyph: '⚘', title: tx('Enerji haritası', 'Energy map', lang), teaser: tx('Bedenindeki enerji merkezleri', 'The energy centres of your body', lang), body: health },
          { key: 'ages', glyph: '◷', title: tx('Yaş haritası', 'Age map', lang), teaser: tx(`Şu an: ${an(ages[curIdx].arcana)}`, `Now: ${an(ages[curIdx].arcana)}`, lang), body: agesView },
          { key: 'info', glyph: 'i', title: tx('Matris nedir?', 'What is the matrix?', lang), teaser: tx('Nasıl okunur, ne anlatır', 'How to read it', lang), body: info },
        ];
        if (partner && relType !== 'love' && tr2) {
          const keep = ['families', 'health', 'info'];
          const RT = { friend: tx('Dostluğunuz', 'Your friendship', lang), business: tx('Ortaklığınız', 'Your partnership', lang), family: tx('Ebeveyn ve çocuk bağınız', 'Your parent–child bond', lang) } as const;
          const extra = cr ? cr.sections.filter(sec => sec.title.tr === 'İlişkinin karmik düğümü' || sec.title.tr === 'Bu ilişkinin amacı') : [];
          items.splice(0, items.length,
            { key: 'type', glyph: relType === 'friend' ? '✧' : relType === 'business' ? '◈' : '⌂', title: RT[relType], teaser: tr2.items.map(it => an(it.n)).slice(0, 2).join(' · '), body: typeView },
            ...(fr && friendView ? [{ key: 'fside', glyph: '⚭', title: fr.title[lang], teaser: relType === 'friend' ? tx('Kim nasıl bir arkadaş, nerede kırılırsınız', 'Who is what kind of friend, where you clash', lang) : relType === 'business' ? tx('Kim nasıl bir ortak, nerede bozuşursunuz', 'Who is what kind of partner, where you clash', lang) : tx('Ebeveyn ve evlat gözünden, nerede uzaklaşırsınız', 'Through parent’s and child’s eyes, where you drift', lang), body: friendView }] : []),
            ...extra.map((sec, k) => ({ key: 'x' + k, glyph: ['☊', '◎'][k % 2], title: sec.title[lang].replace('İlişkinin', 'Bağın').replace('Bu ilişkinin', 'Bu bağın'), teaser: sec.items.map(it => an(it.n)).slice(0, 2).join(' · '),
              body: <View>{sec.items.map(it => <CoupleItem key={it.pos} n={it.n} label={COUPLE_POS[it.pos].title[lang]} title={an(it.n)} text={it.text[lang]} repeat={it.repeat} />)}</View> })),
            ...items.filter(x => keep.includes(x.key)));
        }
        const hub = <>
          <TodayHub lang={lang} heading={topic ? undefined : ''} cols={2} open={topic} onOpen={k => { setTopic(k); scrollTop(); }} back={tx('Matrise dön', 'Back to the matrix', lang)} items={items} />
          {topic && topic !== 'info' && topic !== 'health' && topic !== 'ages' ? <Sub style={{ marginBottom: 20 }}>{TAROT_CREDIT[lang]}</Sub> : null}
        </>;
        return twoCol ? (
          <View style={{ flexDirection: 'row', gap: 48, alignItems: 'flex-start' }}>
            <View style={{ width: 480 }}>{diagram}</View>
            <View style={{ flex: 1, maxWidth: 640 }}>{hub}</View>
          </View>
        ) : <>{topic ? null : diagram}{hub}</>;
      })()}
    </View>
  );
}
