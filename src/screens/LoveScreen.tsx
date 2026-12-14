import React, { useMemo, useState } from 'react';
import { Text, useWindowDimensions, View } from 'react-native';
import { useStore } from '../store';
import type { BodyId } from '../engine/astro';
import { PLANETS } from '../engine/astro';
import { crossAspects, compositeChart, davisonChart, harmonyBand } from '../engine/techniques';
import { VENUS } from '../content/placements';
import { spouseSigns, EL_NAME, topLetters } from '../content/spouseSigns';
import { SIGNS as SIGN_NAMES } from '../content/base';
import { MARS_DESIRE, PARTNER, DATING, VENUS_HOUSE_MEET, PLANET_IN_7, signOfCusp, houseRulerText } from '../content/life';
import { synastry, SYN_LABEL } from '../content/forecast';
import { concord } from '../content/lillyNatal';
import { SIGNS } from '../content/base';
import { HARMONY } from '../content/techniqueTexts';
import { deepSpouse, darakarakaOf, marriageSummary } from '../content/spouseDeep';
import { spouseProfile, marriageWindows, spouseArchetypeParts, spouseSummary, spouseJob, fateSections } from '../content/spouse';
import { personCtx } from '../engine/person';
import { lifeTimeline } from '../engine/timeline';
import { derivedSpouse, junoRules, VENUS_ADMIRED, attractionText } from '../content/loveExtras';
import { WindowCard } from './FutureScreen';
import { useNav, takePendingKind, scrollTop } from '../nav';
import GroupCompat from '../ui/GroupCompat';
import { BestDays } from '../ui/ExtrasUI';
import { TodayHub } from '../ui/Cosmic';
import RelStory from '../ui/RelStory';
import { myLovePatterns } from '../engine/relstory';
import { LoveBack, LoveHub, LoveItem, LovePart, LoveRail } from '../ui/LoveNav';
import { inviteLink, shareLink } from '../invite';
import { F } from '../theme';
import { ActivityIndicator, Pressable } from 'react-native';
import { useEffect } from 'react';
import type { Window } from '../engine/timeline';
import type { Chart } from '../engine/astro';
import type { Profile } from '../store';
import { EVENTS } from '../content/lifeEvents';
import { SynastryReport, SynastryTables, RelChartReport, synAspects } from '../ui/RelationshipViews';
import { RadarChart, RadarOverride } from '../ui/RelViz';
import { areas, score } from '../content/synastryAreas';
import { T2S } from '../i18n2';
import BirthForm from '../ui/BirthForm';
import Wheel from '../ui/Wheel';
import Tables from '../ui/Tables';
import { Bar, Btn, Chips, H1, P, Row, Section, Segmented, Sub, st, useLayout } from '../ui/kit';
import { Bond, Dims, DIM_LABEL, FRIEND_BAND, bondScore, famousMatch, whoIsWho } from '../content/famousPairs';
import { C, serif } from '../theme';

type Rel = 'synastry' | 'composite' | 'davison';

export default function LoveScreen() {
  const { chart, s, lang, opts, people, profile, addPerson, chartOf, showAsteroids } = useStore();
  const t = T2S[lang];
  const { inner, wide } = useLayout();
  const width = inner(1180) + 32 - (wide ? 282 : 0);
  const others = people.filter(p => p.id !== profile?.id);
  const [pend] = useState(() => takePendingKind());
  const [pid, setPid] = useState<string | null>(pend?.startsWith('compat:') ? pend.slice(7) : others[0]?.id ?? null);
  const [adding, setAdding] = useState(others.length === 0);
  const [rel, setRel] = useState<Rel>(pend === 'composite' || pend === 'davison' ? pend : 'synastry');
  const [compOpen, setCompOpen] = useState<null | 'composite' | 'davison'>(null);
  const [bond, setBond] = useState<Bond>('love');
  const [view, setView] = useState<'readings' | 'tables'>('readings');
  const [part, setPart] = useState<LovePart | null>(pend?.startsWith('compat') || pend === 'group' ? 'compat' : pend === 'story' ? 'story' : pend === 'spouse' ? 'spouse' : null);
  // Telefonda bölüm seçilmemişse kartlar görünür; webde ilk bölüm açık gelir
  const cur: LovePart | null = part ?? (wide ? 'spouse' : null);
  const [cmode, setCmode] = useState<'pair' | 'group'>(pend === 'group' ? 'group' : 'pair');
  const [inviteMsg, setInviteMsg] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  // Kişi ya da sekme değişince eski "paylaşıldı" mesajı kalmasın; başarı mesajı birkaç saniye sonra kaybolur
  useEffect(() => { setInviteMsg(''); }, [pid, part]);
  useEffect(() => {
    if (!inviteMsg || inviteMsg.includes('://')) return;
    const id = setTimeout(() => setInviteMsg(''), 4000);
    return () => clearTimeout(id);
  }, [inviteMsg]);
  const partner = others.find(p => p.id === pid) ?? null;
  const pc = useMemo(() => (partner ? chartOf(partner) : null), [partner, opts]);
  const data = useMemo(() => {
    if (!chart || !pc) return null;
    const sy = synastry(chart, pc);
    const cross = synAspects(crossAspects(pc, chart, 6, [...PLANETS, 'node', 'chiron', 'juno', 'ceres', 'pallas', 'vesta', 'lilith', 'fortune'] as BodyId[]));
    const part = (k: string) => sy.parts.find(p => p.key === k)?.score;
    const ov: RadarOverride = { attraction: part('attraction'), emotion: part('emotional'), comm: part('communication'), longevity: part('longterm') };
    const dims = (['attraction', 'emotional', 'communication', 'longterm'].map(k => part(k) ?? 50)) as Dims;
    return {
      sy, dims, friend: bondScore(dims, 'friend'), lilly: concord(chart, pc), cross, ar: areas(score(cross)), ov,
      wheelCross: crossAspects(pc, chart, 6, [...PLANETS, 'node'] as BodyId[]),
      comp: compositeChart(chart, pc, opts), dav: davisonChart(chart, pc, opts),
    };
  }, [chart, pc, opts]);
  if (!chart || !profile) return null;
  const P_ = chart.positions;
  const desc = signOfCusp(chart, 7), fifth = signOfCusp(chart, 5);
  const in7 = (Object.keys(PLANET_IN_7) as BodyId[]).filter(p => P_[p]?.house === 7);
  const me = lang === 'tr' ? 'Senin' : 'Your';
  const them = partner ? (lang === 'tr' ? `${partner.name || 'onun'}` : `${partner.name || 'their'}’s`) : '';

  const relChart = rel === 'composite' ? data?.comp : rel === 'davison' ? data?.dav : null;

  const L = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const items: LoveItem[] = [
    { key: 'spouse', title: L('Gelecekteki eşin', 'Your future partner'), desc: L('Nasıl biri, nereden çıkar, ne zaman?', 'Who, where you meet, when?'), teaser: desc != null ? L(`Alçalanın ${SIGNS[desc].tr}${in7.length ? ' · 7. evde ' + in7.length + ' gezegen' : ''}`, `Descendant in ${SIGNS[desc].en}`) : undefined },
    { key: 'compat', title: L('Uyum analizi', 'Compatibility'), desc: L('Bir kişiyle ya da bir grupla uyumun', 'With one person or a whole group'), teaser: partner && data ? L(`${partner.name || 'O'} ile %${data.sy.total} uyum`, `${data.sy.total}% with ${partner.name || 'them'}`) : others.length ? L('Bir kişi seç', 'Pick someone') : L('Henüz kimse eklenmedi', 'No one added yet') },
    { key: 'story', title: L('İlişki hikâyesi', 'Relationship story'), desc: L('Tanışma, ilk buluşma, ayrılık ve barışma anlarının haritaları', 'Charts of meeting, first date, breakup and reunion'), teaser: L('Dürüst okuma: acı gerçekler dahil', 'Honest reading, hard truths included') },
  ];
  const title = <><H1>{L('Aşk ve uyum', 'Love and compatibility')}</H1><Sub style={{ marginBottom: 16, maxWidth: 620 }}>{L('Haritana göre hayatına girecek partner, evlilik zamanı ve seçtiğin biriyle uyumun.', 'The partner your chart describes, marriage timing, and your compatibility with someone you choose.')}</Sub></>;

  const compSection = data && partner ? (bond === 'love' ? (
                <Section title={L('İlişkinizin kendi haritası', 'Your relationship’s own chart')}>
                  <Sub style={{ marginBottom: 6, maxWidth: 640 }}>{L('İki haritanın orta noktalarından çıkan kompozit harita ilişkiyi üçüncü bir kişi gibi okur: ikinizden bağımsız olarak bu bağın neye hizmet ettiği, nerede yaşadığı ve neyle sınandığı.', 'The composite chart, built from the midpoints of both charts, reads the relationship as a third person: what this bond is for, where it lives and what tests it, apart from either of you.')}</Sub>
                  <View style={{ flexDirection: 'row', gap: 18, flexWrap: 'wrap' }}>
                    {(['composite', 'davison'] as const).map(k => (
                      <Pressable key={k} onPress={() => setCompOpen(compOpen === k ? null : k)} accessibilityRole="button" style={{ paddingVertical: 6 }}>
                        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.rose, fontSize: 15, textDecorationLine: compOpen === k ? 'underline' : 'none' }}>{compOpen === k ? L('Kapat', 'Close') : k === 'composite' ? L('Kompozit haritayı aç', 'Open the composite chart') : L('Davison haritasını aç', 'Open the Davison chart')}</Text>
                      </Pressable>
                    ))}
                  </View>
                  {compOpen ? <View style={{ alignItems: 'center', marginVertical: 8 }}><Wheel chart={compOpen === 'composite' ? data.comp : data.dav} size={Math.min(width - 32, 460)} asteroids={showAsteroids} /></View> : null}
                  {compOpen ? <RelChartReport key={compOpen} chart={compOpen === 'composite' ? data.comp : data.dav} kind={compOpen} lang={lang} asteroids={showAsteroids} desc={compOpen === 'composite' ? t.compositeDesc : t.davisonDesc} /> : null}
                </Section>
              ) : null) : null;
  const picker = (
      <Section title={rel === 'synastry' ? s.compat : L('Kiminle?', 'With whom?')} sub={rel === 'synastry' ? s.compatSub : L('İlişki haritası iki kişinin doğum bilgisinden hesaplanır. Bir kişi seç ya da ekle.', 'The relationship chart is built from both people’s birth data. Pick or add a person.')}>
        {others.length ? (
          <>
            <Text style={st.label}>{t.choose}</Text>
            <Chips items={others.map(p => ({ key: p.id, label: p.name || p.place }))} value={pid ?? ''} onChange={v => { setPid(v); setAdding(false); }} />
          </>
        ) : null}
        {adding ? (
          <BirthForm nameLabel={s.partnerName} submitLabel={s.calcCompat} onSubmit={v => { const np = addPerson(v); setPid(np.id); setAdding(false); }} />
        ) : <Btn kind="ghost" title={t.addPerson} onPress={() => setAdding(true)} />}
        <View style={{ marginTop: 10 }}>
          <Btn kind="outline" small title={(inviteOpen ? '▴ ' : '▾ ') + (lang === 'tr' ? 'Doğum bilgisini bilmiyor musun? Davet gönder' : 'Don’t know their birth details? Send an invite')} onPress={() => setInviteOpen(o => !o)} />
        </View>
        {inviteOpen ? (
        <View style={[st.panel, { marginTop: 10, backgroundColor: C.goldSoft, borderColor: C.goldSoft }]}>
          <P>{lang === 'tr' ? 'Bağlantıyı açan kişi kendi doğum bilgisini girer ve ikinizin uyumunu görür. O da sana kendi bağlantısını gönderince sonucu sen de görürsün.' : 'Whoever opens the link enters their birth details and sees your compatibility. When they send you their own link back, you see it too.'}</P>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8, alignItems: 'center' }}>
            <Btn title={lang === 'tr' ? 'Uyum davetini paylaş' : 'Share compatibility invite'} onPress={async () => {
              const r = await shareLink(inviteLink(profile), lang === 'tr' ? `${profile.name || 'Ben'} seninle yıldız uyumumuza bakmak istiyor:` : `${profile.name || 'I'} want to check our star compatibility:`);
              setInviteMsg(r === 'copied' ? (lang === 'tr' ? 'Bağlantı kopyalandı; istediğin yere yapıştırabilirsin.' : 'Link copied; paste it anywhere.') : r === 'shared' ? (lang === 'tr' ? 'Paylaşıldı.' : 'Shared.') : (lang === 'tr' ? `Kopyalanamadı. Bağlantı: ${inviteLink(profile)}` : `Could not copy. Link: ${inviteLink(profile)}`));
            }} />
            {inviteMsg ? <Sub style={{ flex: 1 }}>{inviteMsg}</Sub> : null}
          </View>
          <Sub style={{ marginTop: 6 }}>{lang === 'tr' ? 'Bağlantı doğum tarihini, saatini ve yerini içerir; yalnızca güvendiğin kişilerle paylaş. Bilgiler hiçbir sunucuya gönderilmez, sadece bağlantının içindedir.' : 'The link contains your birth date, time and place; share it only with people you trust. Nothing is sent to a server; it lives only in the link.'}</Sub>
        </View>
        ) : null}
      </Section>
  );
  const body = cur === null ? null : (
    <>
      {cur === 'story' ? <RelStory /> : cur === 'spouse' ? <SpouseBlock /> : <>
      <Segmented items={[{ key: 'pair', label: L('İki kişi', 'Two people') }, { key: 'group', label: L('Grup', 'Group') }]} value={cmode} onChange={v => setCmode(v as 'pair' | 'group')} />
      {cmode === 'group' ? <GroupCompat onOpenPair={id => { setPid(id); setCmode('pair'); scrollTop(); }} /> : <>

      {picker}

      {data && partner ? (
        <>
          <Text style={st.label}>{L('Bu ilişki ne?', 'What kind of bond?')}</Text>
          <Segmented items={[{ key: 'love', label: L('Aşk', 'Love') }, { key: 'friend', label: L('Arkadaşlık', 'Friendship') }]} value={bond} onChange={v => setBond(v as Bond)} />
          <View style={{ alignItems: 'center', marginBottom: 10 }}>
            {rel === 'synastry' ? <Wheel chart={chart} outer={pc} cross={data.wheelCross} size={Math.min(width - 32, 460)} asteroids={showAsteroids} /> : <Wheel chart={relChart!} size={Math.min(width - 32, 460)} asteroids={showAsteroids} />}
            {rel === 'synastry' ? <Text style={[st.sub, { marginTop: 6 }]}><Text style={{ color: C.second }}>● {partner.name}</Text>   {profile.name}</Text> : null}
          </View>
          <Segmented items={[{ key: 'readings', label: t.views.readings }, { key: 'tables', label: t.views.tables }]} value={view} onChange={v => setView(v as any)} />

          {view === 'tables' ? (
            rel === 'synastry'
              ? <SynastryTables me={chart} them={pc!} cross={data.cross} myName={profile.name} theirName={partner.name} lang={lang} />
              : <Tables chart={relChart!} t={t} lang={lang} natal={false} asteroids={showAsteroids} showLots />
          ) : rel === 'synastry' ? (
            <>
              <Section title={bond === 'friend' ? L('Arkadaşlık uyumu', 'Friendship harmony') : t.harmony}>
                <View style={{ alignItems: 'center', marginVertical: 6 }}>
                  <Text style={{ fontFamily: serif, fontSize: 52, color: bond === 'friend' ? C.gold : C.rose }}>%{bond === 'friend' ? data.friend : data.sy.total}</Text>
                  <Sub>{bond === 'friend' ? FRIEND_BAND[harmonyBand(data.friend)][lang] : HARMONY[harmonyBand(data.sy.total)][lang]}</Sub>
                </View>
                <RadarChart ar={data.ar} ov={data.ov} lang={lang} size={Math.min(width - 210, 360)} friend={bond === 'friend'} />
                <Sub style={{ marginTop: 6, textAlign: 'center' }}>{lang === 'tr' ? 'Her köşe bir alandaki uyumu gösterir: 0–30 zayıf, 30–50 orta, 50–80 iyi, 80–100 mükemmel.' : 'Each corner shows harmony in one area: 0–30 weak, 30–50 average, 50–80 good, 80–100 perfect.'}</Sub>
              </Section>
              <FamousPairCard dims={data.dims} bond={bond} lang={lang} me={chart} them={pc!} myName={profile.name || L('Sen', 'You')} theirName={partner.name || L('O', 'They')} />
              {bond === 'love' ? <SharedWindows me={chart} them={pc!} meP={profile} themP={partner} lang={lang} /> : null}
              <SynastryReport me={chart} them={pc!} cross={data.cross} myName={profile.name} theirName={partner.name} lang={lang} asteroids={showAsteroids} ov={data.ov} total={data.sy.total} />
              {compSection}
              <Section title={data.lilly ? data.lilly.title[lang] : ''}>
                {data.lilly?.items.map((it, i) => <View key={i} style={st.row}><P>{it.text[lang]}</P></View>)}
              </Section>
            </>
          ) : relChart ? (
            <RelChartReport chart={relChart} kind={rel === 'composite' ? 'composite' : 'davison'} lang={lang} asteroids={showAsteroids} desc={rel === 'composite' ? t.compositeDesc : t.davisonDesc} />
          ) : null}
        </>
      ) : null}
      </>}
      </>}
    </>
  );

  if (rel !== 'synastry') {
    const isComp = rel === 'composite';
    return (
      <View>
        <H1>{isComp ? L('Kompozit Harita', 'Composite Chart') : L('Davison Harita', 'Davison Chart')}</H1>
        <Sub style={{ marginBottom: 12, maxWidth: 620 }}>{isComp ? t.compositeDesc : t.davisonDesc}</Sub>
        <Segmented items={[{ key: 'composite', label: L('Kompozit', 'Composite') }, { key: 'davison', label: 'Davison' }]} value={rel} onChange={v => setRel(v as Rel)} />
        {picker}
        {data && partner && relChart ? (
          <>
            <View style={{ alignItems: 'center', marginBottom: 10 }}>
              <Wheel chart={relChart} size={Math.min(width - 32, 460)} asteroids={showAsteroids} />
              <Text style={[st.sub, { marginTop: 6 }]}>{profile.name || L('Sen', 'You')} + {partner.name || L('O', 'They')}</Text>
            </View>
            <Segmented items={[{ key: 'readings', label: t.views.readings }, { key: 'tables', label: t.views.tables }]} value={view} onChange={v => setView(v as any)} />
            {view === 'tables'
              ? <Tables chart={relChart} t={t} lang={lang} natal={false} asteroids={showAsteroids} showLots />
              : <RelChartReport key={rel} chart={relChart} kind={rel} lang={lang} asteroids={showAsteroids} desc={isComp ? t.compositeDesc : t.davisonDesc} />}
          </>
        ) : null}
      </View>
    );
  }

  if (wide) return (
    <View>
      {title}
      <View style={{ flexDirection: 'row', gap: 32, alignItems: 'flex-start', marginTop: 4 }}>
        <LoveRail items={items} value={cur!} onChange={k => { setPart(k); scrollTop(); }} />
        <View style={{ flex: 1, minWidth: 0 }}>{body}</View>
      </View>
    </View>
  );
  if (cur === null) return <View>{title}<LoveHub items={items} onOpen={k => { setPart(k); scrollTop(); }} /></View>;
  return (
    <View>
      <LoveBack back={L('Aşk ve uyum', 'Love and compatibility')} onBack={() => { setPart(null); scrollTop(); }} />
      {body}
    </View>
  );
}

/** İki kişinin hayat takviminde aşk ve evlilik dönemlerinin çakıştığı aralıklar */
function SharedWindows({ me, them, meP, themP, lang }: { me: Chart; them: Chart; meP: Profile; themP: Profile; lang: 'tr' | 'en' }) {
  const [list, setList] = useState<{ s: Date; e: Date; a: Window; b: Window }[] | null>(null);
  useEffect(() => {
    setList(null);
    const id = setTimeout(() => {
      const now = Date.now(), horizon = now + 15 * 365.25 * 864e5;
      const pick = (c: Chart, p: Profile) => lifeTimeline(c, { fromAge: 16, toAge: 80, ...personCtx(p) }).filter(w => w.topic === 'love' && w.end.getTime() > now && w.start.getTime() < horizon);
      const A = pick(me, meP), B = pick(them, themP);
      const out: { s: Date; e: Date; a: Window; b: Window }[] = [];
      for (const a of A) for (const b of B) {
        const s0 = Math.max(a.start.getTime(), b.start.getTime(), now), e0 = Math.min(a.end.getTime(), b.end.getTime());
        if (e0 - s0 >= 25 * 864e5) out.push({ s: new Date(s0), e: new Date(e0), a, b });
      }
      setList(out.sort((x, y) => x.s.getTime() - y.s.getTime()).slice(0, 4));
    }, 60);
    return () => clearTimeout(id);
  }, [me, them, meP, themP]);
  const fmt = (d: Date) => new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { month: 'long', year: 'numeric' }).format(d);
  const L = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const head = (w: Window) => w.reasons.map(r => EVENTS[r.id]?.head?.[lang]).find(Boolean) ?? '';
  return (
    <Section title={L('Birlikte önemli dönemleriniz', 'Your shared key periods')} sub={L(`Önümüzdeki 15 yılda ikinizin hayat takviminde aşk ve evlilik dönemlerinin aynı aylara denk geldiği aralıklar. İki haritanın aynı anda tetiklendiği zamanlar, ilişkide adım atmak (birlikte yaşama, nişan, evlilik) için en güçlü zamanlardır.`, `Ranges in the next 15 years when love and marriage periods in both your life calendars fall in the same months. When both charts are triggered at once, it is the strongest time to take a step together (moving in, engagement, marriage).`)}>
      {list === null ? <ActivityIndicator color={C.rose} style={{ alignSelf: 'flex-start' }} />
        : list.length ? list.map((x, i) => {
          const a = fmt(x.s), b = fmt(new Date(x.e.getTime() - 15 * 864e5));
          return (
            <View key={i} style={{ borderLeftWidth: 3, borderLeftColor: C.second, paddingLeft: 12, marginBottom: 14 }}>
              <Text style={{ fontFamily: F.serif, fontSize: 20, lineHeight: 26, color: C.ink }}>{a === b ? a : `${a} – ${b}`}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 23, color: C.ink, marginTop: 2 }}>
                <Text style={{ fontFamily: F.sansBold, fontWeight: '700' }}>{meP.name || L('Sen', 'You')}: </Text>{head(x.a)}{'   '}
                <Text style={{ fontFamily: F.sansBold, fontWeight: '700' }}>{themP.name || L('O', 'Them')}: </Text>{head(x.b)}
              </Text>
              <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub, marginTop: 2 }}>{L(`${new Set([...x.a.techs, ...x.b.techs]).size} farklı teknik bu aralığa işaret ediyor`, `${new Set([...x.a.techs, ...x.b.techs]).size} different techniques point to this range`)}</Text>
            </View>
          );
        }) : <P>{L('Önümüzdeki 15 yılda iki takvimin çakıştığı belirgin bir aşk dönemi çıkmadı; bu, adım atmak için kendi uygun zamanınızı seçebileceğiniz anlamına gelir.', 'No clear overlapping love period in the next 15 years; you are free to pick your own moment.')}</P>}
    </Section>
  );
}

/** Gelecekteki eş tahmini ve evlilik zamanı */
function SpouseBlock() {
  const { chart, lang, s, profile, setProfile } = useStore();
  const nav = useNav();
  const gender = profile?.gender ?? null;
  const [wins, setWins] = useState<Window[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const { width } = useWindowDimensions();
  const wide = width >= 960;
  useEffect(() => {
    setWins(null);
    if (!chart) return;
    const id = setTimeout(() => setWins(marriageWindows(chart, new Date(), 3, undefined, personCtx(profile))), 30);
    return () => clearTimeout(id);
  }, [chart, profile]);
  if (!chart) return null;
  const base = spouseProfile(chart, lang) ?? [];
  const job = spouseJob(chart);
  const has = !!(chart.cusps.length || gender);
  const deep = deepSpouse(chart, gender);
  const sum = spouseSummary(chart, gender, darakarakaOf(chart));
  const msum = marriageSummary(chart, gender);
  const all = [...(sum ? [sum] : []), ...(msum ? [msum] : []), ...(gender ? spouseArchetypeParts(chart, gender) : []), ...base, ...(has ? fateSections(chart, gender) : []), ...(job ? [job] : []), ...deep];
  const pick = (ids: string[]) => ids.map(id => all.find(x => x.id === id)).filter(Boolean) as typeof all;
  const L = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const P_ = chart.positions;
  const juno = junoRules(chart), derived = derivedSpouse(chart);
  const card = (x: (typeof all)[number]) => (
    <View key={x.id} style={{ marginBottom: 20 }}>
      <Text style={{ fontFamily: F.serif, fontSize: 21, lineHeight: 27, color: C.ink }}>{x.title[lang]}</Text>
      <P style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 4, maxWidth: 660 }}>{x.text[lang]}</P>
      <Text style={{ fontFamily: F.sans, fontSize: 13, lineHeight: 20, color: C.sub, marginTop: 4 }}>{L('Neden: ', 'Why: ')}{x.why[lang]}</Text>
    </View>
  );
  const g1 = pick(['sum', 'who', 'arch', 'darakaraka', 'look', 'bound']);
  const g2 = pick(['job', 'archjob', 'dkjob', 'life']);
  const g3 = pick(['meet', 'archmeet', 'direction', 'vertex']);
  const g4 = pick(['msum', 'colour', 'lot', 'upapada', 'navamsa', 'ptolemy']);
  const noTime = !chart.cusps.length ? <Sub style={{ marginBottom: 12 }}>{s.needsTime}</Sub> : null;
  const items = [
    { key: 'who', glyph: '☉', title: L('Nasıl biri?', 'What are they like?'), teaser: L('Karakteri, görünüşü, gizli tarafı', 'Character, looks, hidden side'), body: <>{noTime}{g1.map(card)}{juno.length ? card({ id: 'juno', title: { tr: 'Juno’nun ipuçları', en: 'Clues from Juno' }, text: { tr: juno.map(x => x.tr).join(' '), en: juno.map(x => x.en).join(' ') }, why: { tr: 'Juno, evlilik ve bağlılığı anlatan asteroittir; yakın durduğu gezegenler ve bulunduğu ev eşin hakkında ek bilgi verir.', en: 'Juno is the asteroid of marriage and commitment; the planets it sits close to and its house add details about your spouse.' } } as any) : null}</> },
    { key: 'signs', glyph: '♎', title: L('Sana uyan burçlar', 'Signs that suit you'), teaser: L('Çekildiğin burç enerjileri', 'The sign energies you are drawn to'), body: (() => {
      const r = spouseSigns(chart, gender);
      const max = r.signs[0]?.score || 1;
      return (
        <View>
          {noTime}
          {r.signs[0] && lang === 'tr' ? (() => {
            const sg = gender === 'f' ? 'm' : gender === 'm' ? 'f' : null;
            const best = topLetters(r.letters[0]?.letters ?? [], sg).slice(0, 2);
            return (
              <View style={{ borderRadius: 18, borderWidth: 1.5, borderColor: C.gold, backgroundColor: C.goldSoft, padding: 16, marginBottom: 22 }}>
                <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 12, letterSpacing: 1, color: C.sub }}>HARİTANA GÖRE</Text>
                <Text style={{ fontFamily: F.serif, fontSize: 26, color: C.ink, marginTop: 4 }}>Sana en uyumlu burç: {SIGN_NAMES[r.signs[0].sign].tr}</Text>
                {r.signs[1] ? <Text style={{ fontFamily: F.sans, fontSize: 15, color: C.sub, marginTop: 2 }}>Ardından: {SIGN_NAMES[r.signs[1].sign].tr}</Text> : null}
                <Text style={{ fontFamily: F.serif, fontSize: 19, color: C.ink, marginTop: 12 }}>Eğlencesine harf: {best.join(' ya da ')}</Text>
                <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub, marginTop: 6 }}>Haritandaki partner göstergelerinin en çok toplandığı burç: bu enerjiyi taşıyan biri sana çekici gelir. Eşinin burcunu ya da adını kesin olarak söylemez; 97 gerçek evli çiftle yaptığımız testte burç ve harf tahminleri şans oranından iyi çıkmadı.</Text>
              </View>
            );
          })() : null}
          <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink }}>{L('Sana çekici gelen burçlar', 'Signs that attract you')}</Text>
          <Sub style={{ marginTop: 2, marginBottom: 10, maxWidth: 640 }}>{L('Haritanda eşi gösteren noktalar sayıldı: 7. evin burcu, 7. evin yöneticisi, 7. evdeki gezegenler, Venüs, kadınlarda Mars, erkeklerde Ay ve Juno. Çok gösterge aynı burçta toplanıyorsa o burcun enerjisi sana daha çekici gelir. Bu eşinin burcunu söylemez; ilişkide aradığın tonu anlatır.', 'Signs where the partner points of your chart fall. They often show up as your spouse’s Sun, Moon or Rising, or at least strong in their chart. A sign hit by several indicators is stronger.')}</Sub>
          {r.signs.map((x, i) => (
            <View key={x.sign} style={{ paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: C.line }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontFamily: F.serif, fontSize: 20, color: C.ink, width: 110 }}>{SIGN_NAMES[x.sign][lang]}</Text>
                <View style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: C.line, overflow: 'hidden' }}><View style={{ width: `${Math.round(x.score / max * 100)}%`, height: 8, backgroundColor: C.rose }} /></View>
              </View>
              <Text style={{ fontFamily: F.sans, fontSize: 13.5, lineHeight: 20, color: C.sub, marginTop: 4 }}>{x.why.map(w => w[lang]).join(' · ')}</Text>
            </View>
          ))}
          {lang === 'tr' ? (
            <View style={{ marginTop: 22 }}>
              <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink }}>Eğlencesine: isim harfleri</Text>
              <Sub style={{ marginTop: 2, marginBottom: 10, maxWidth: 640 }}>Eski Türk ve İslam geleneğindeki ebced ilminde 28 harf sırasıyla ateş, hava, su ve toprak unsurlarına dağıtılır. Eşinin en güçlü çıkan burçlarının elementi neyse, adının o elementin harflerinden biriyle başlaması beklenir. Böylece harf, yukarıdaki burçla aynı göstergeden çıkar. Bir oyun olarak bak; gerçek eşlerde tutma oranı şanstan farklı çıkmadı.</Sub>
              {r.letters.map((x, i) => (
                <View key={i} style={{ paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: C.line }}>
                  <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink, marginBottom: 8 }}>{SIGN_NAMES[x.sign].tr} burcundan: {EL_NAME[x.element].tr} harfleri</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {topLetters(x.letters, gender === 'f' ? 'm' : gender === 'm' ? 'f' : null).map(ch => (
                      <View key={ch} style={{ width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, borderColor: C.gold, alignItems: 'center', justifyContent: 'center', backgroundColor: C.goldSoft }}>
                        <Text style={{ fontFamily: F.serif, fontSize: 20, color: C.ink }}>{ch}</Text>
                      </View>
                    ))}
                  </View>
                  <Text style={{ fontFamily: F.sans, fontSize: 13, color: C.sub, marginTop: 6 }}>Ebced harfleri: {x.arabic}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      );
    })() },
    { key: 'life', glyph: '♄', title: L('Hayatı ve mesleği', 'Their life and work'), teaser: L('Mesleği, hayat tarzı, ailesi ve parası', 'Work, lifestyle, family, money'), body: <>{noTime}{g2.map(card)}{derived.length ? (
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontFamily: F.serif, fontSize: 21, lineHeight: 27, color: C.ink }}>{L('Eşinin hayatından ayrıntılar', 'Details of your spouse’s life')}</Text>
        <Sub style={{ marginTop: 2, marginBottom: 8, maxWidth: 640 }}>{L('Yedinci ev eşini temsil ettiği için, evleri yedinci evden başlayarak saydığında eşinin hayatının diğer alanlarını da okuyabilirsin. Buna türetilmiş evler denir.', 'Because the seventh house is your spouse, counting houses from it lets you read other parts of their life. This is called derived houses.')}</Sub>
        {derived.map((d, i) => (
          <View key={i} style={{ marginBottom: 12 }}>
            <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink }}>{d.title[lang]}</Text>
            <P style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 26, color: C.ink, maxWidth: 660 }}>{d.text[lang]}</P>
          </View>
        ))}
      </View>) : null}</> },
    { key: 'meet', glyph: '⌖', title: L('Nerede, nasıl tanışırsınız?', 'Where and how you meet'), teaser: L('Tanışma yeri, yönü, kader anı', 'Place, direction, fated moment'), body: <>{noTime}{g3.map(card)}</> },
    { key: 'marriage', glyph: '⚭', title: L('Evliliğin nasıl olur?', 'What your marriage is like'), teaser: L('İlişkinin rengi, evlilik noktası, eski teknikler', 'Tone, Lot of Marriage, classical methods'), body: <>{noTime}{g4.map(card)}{!gender ? <Sub style={{ maxWidth: 640 }}>{L('Batlamyus’un kuralı cinsiyete göre Ay’a ya da Güneş’e bakar; Ayarlar’dan cinsiyet eklersen o bölüm de açılır.', 'Ptolemy’s rule uses the Moon or Sun depending on gender; add gender in Settings to see it.')}</Sub> : null}</> },
    { key: 'when', glyph: '◷', title: L('Ne zaman?', 'When?'), teaser: wins === null ? L('Hesaplanıyor…', 'Calculating…') : wins.length ? L(`${wins.length} güçlü dönem bulundu`, `${wins.length} strong periods found`) : L('Belirgin dönem yok', 'No marked period'), body: <>
      {wins === null ? <ActivityIndicator color={C.rose} style={{ alignSelf: 'flex-start', marginVertical: 12 }} />
        : wins.length ? (
          <>
            <Sub style={{ marginBottom: 12, maxWidth: 640 }}>{L('Önümüzdeki yıllarda ciddi bir ilişki ya da evlilik için en güçlü görünen dönemler. Bunlar transit, progresyon, solar arc, yaşın teması, tutulmalar ve Güneş dönüşü birlikte taranarak bulunur; Venüs ve 7. evin yanında Juno, Vertex, Evlilik noktası ve klasik eş gezegenin de hesaba katılır. Ne kadar çok teknik aynı döneme işaret ederse dönem o kadar güvenilirdir.', 'The strongest-looking periods ahead for a serious relationship or marriage, found by scanning transits, progressions, solar arcs, annual profections, eclipses and solar returns together; beyond Venus and the 7th house, Juno, the Vertex, the Lot of Marriage and the classical spouse planet are included. The more techniques agree on a period, the more reliable it is.')}</Sub>
            {wins.map((w, i) => <WindowCard key={i} w={w} lang={lang} showTip={false} />)}
          </>
        ) : <P>{L('Önümüzdeki yıllarda belirgin bir dönem çıkmadı.', 'No marked period found for the coming years.')}</P>}
      {(profile?.events ?? []).some(e => e.type === 'love' && e.date) ? (
        <Sub style={{ marginTop: 4, maxWidth: 640 }}>{L('Geçmiş ilişki tarihlerin hesaba katıldı: o tarihlerde etkin olan işaretler senin haritanda daha güçlü sayılıyor.', 'Your past relationship dates are included: signs active on those dates count more in your chart.')}</Sub>
      ) : (
        <View style={[st.panel, { marginTop: 8, marginBottom: 8 }]}>
          <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, color: C.ink }}>{L('Tahminleri sana göre ayarla', 'Tune the forecast to you')}</Text>
          <Text style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 23, color: C.ink, marginTop: 4 }}>{L('Geçmişte ciddi bir ilişkinin başladığı, nişanlandığın ya da evlendiğin bir tarih varsa Saat düzeltme bölümüne “Aşk / evlilik” olayı olarak ekle. Uygulama o tarihlerde hangi işaretlerin tuttuğuna bakar ve gelecekteki dönemleri buna göre ağırlıklandırır. Aynı tarihler doğum saatini düzeltmek için de kullanılır.', 'If a serious relationship began, or you got engaged or married, on a past date, add it as a “Love / marriage” event under Rectification. The app checks which signs worked on those dates and weights future periods accordingly. The same dates also help correct your birth time.')}</Text>
          <Pressable onPress={() => nav('chart:rectify')} accessibilityRole="link" style={{ alignSelf: 'flex-start', paddingTop: 6 }}>
            <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.rose, fontSize: 15 }}>{L('Geçmiş tarih ekle', 'Add a past date')}</Text>
          </Pressable>
        </View>
      )}
      <Pressable onPress={() => nav('chart:timeline')} accessibilityRole="link" style={{ alignSelf: 'flex-start', paddingVertical: 6 }}>
        <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.rose, fontSize: 15 }}>{L('Bütün hayat takvimini aç', 'Open your full life calendar')}</Text>
      </Pressable>
      <BestDays chart={chart} kind="love" lang={lang} />
    </> },
    { key: 'you', glyph: '♀', title: L('Sen nasıl seversin?', 'How you love'), teaser: L(`Venüs ${SIGNS[P_.venus.sign].tr}, Mars ${SIGNS[P_.mars.sign].tr}`, `Venus in ${SIGNS[P_.venus.sign].en}, Mars in ${SIGNS[P_.mars.sign].en}`), body: (
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, maxWidth: 660 }}>
          {L(`Venüs’ün ${SIGNS[P_.venus.sign].tr} burcunda. ${VENUS[P_.venus.sign].tr} Mars’ın da ${SIGNS[P_.mars.sign].tr} burcunda. ${MARS_DESIRE[P_.mars.sign].tr}`,
            `Your Venus is in ${SIGNS[P_.venus.sign].en}: ${VENUS[P_.venus.sign].en} Your Mars is in ${SIGNS[P_.mars.sign].en}: ${MARS_DESIRE[P_.mars.sign].en}`)}
        </Text>
        {P_.venus.house ? <Text style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 28, color: C.ink, marginTop: 8, maxWidth: 660 }}>{L(`Venüs’ün ${P_.venus.house}. evinde, bu yüzden insanlar seni en çok şu yanınla beğenir: `, `Your Venus is in house ${P_.venus.house}, so people admire you most for this: `)}{(lang === 'tr' ? (x: string) => x.charAt(0).toLocaleLowerCase('tr') + x.slice(1) : (x: string) => x.charAt(0).toLowerCase() + x.slice(1))(VENUS_ADMIRED[P_.venus.house - 1][lang])}</Text> : null}
        {(() => {
          const pats = lang === 'tr' ? myLovePatterns({ name: profile?.name || 'Sen', chart }) : [];
          if (!pats.length) return null;
          return (
            <View style={{ marginTop: 18, maxWidth: 660 }}>
              <Text style={{ fontFamily: F.serif, fontSize: 21, color: C.ink, marginBottom: 6 }}>Aşkta tekrar eden kalıpların</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 21, color: C.sub, marginBottom: 8 }}>Doğum haritandaki sert açılardan ve yerleşimlerden çıkan, ilişkiden ilişkiye taşıdığın eğilimler.</Text>
              {pats.map((x, i) => (
                <View key={i} style={{ paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: C.line }}>
                  <Text style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 25, color: C.ink }}>{x.text}</Text>
                  {x.voice ? <Text style={{ fontFamily: F.serifItalic, fontStyle: 'italic', fontSize: 15, color: C.sub, marginTop: 4 }}>İç sesin: “{x.voice}”</Text> : null}
                  {x.truth ? <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 15, lineHeight: 23, color: C.rose, marginTop: 4 }}>Acı gerçek: {x.truth}</Text> : null}
                  <Text style={{ fontFamily: F.sans, fontSize: 12.5, color: C.sub, marginTop: 4 }}>{x.tech}</Text>
                </View>
              ))}
            </View>
          );
        })()}
      </View>) },
  ];
  return (
    <Section title={L('Gelecekteki eşin', 'Your future partner')}>
      {open ? null : <Text style={{ fontFamily: F.serifItalic, fontStyle: 'italic', fontSize: 17, lineHeight: 26, color: C.sub, marginBottom: 4, maxWidth: 640 }}>
        {L('Yedinci ev, onun gezegeni ve Venüs birlikte okunduğunda hayatına girecek ciddi partnerin portresi çıkar; klasik ve Vedik teknikler de bu portreye eklenir. Bir konuya dokun, ayrıntısı açılsın.',
          'Reading your seventh house, its planet and Venus together gives a portrait of your serious partner, with classical and Vedic techniques added. Tap a topic to open it.')}
      </Text>}
      {gender || open ? null : <Sub style={{ marginBottom: 4 }}>{L('Eşini anlatan gezegen cinsiyete göre değişir. Ayarlar’da cinsiyet eklersen bu bölüm daha ayrıntılı olur.', 'The planet describing your partner depends on gender. Add it in Settings for a more detailed reading.')}</Sub>}
      <TodayHub lang={lang} heading="" cols={wide ? 3 : 2} open={open} onOpen={k => { setOpen(k); scrollTop(); }} back={L('Eş konularına dön', 'Back to partner topics')} items={items} />
    </Section>
  );
}

/** İkilinin uyum dağılımına en çok benzeyen ünlü dizi/film çifti ya da ikilisi */
function FamousPairCard({ dims, bond, lang, me, them, myName, theirName }: { dims: Dims; bond: Bond; lang: 'tr' | 'en'; me: Chart; them: Chart; myName: string; theirName: string }) {
  const m = famousMatch(dims, bond, lang);
  const who = whoIsWho(m.pair, me, them, myName, theirName, lang);
  const tr = lang === 'tr';
  const LB = DIM_LABEL[bond];
  return (
    <Section title={bond === 'friend' ? (tr ? 'Size benzeyen ünlü ikili' : 'Famous duo most like you') : (tr ? 'Size benzeyen ünlü çift' : 'Famous couple most like you')}>
      <View style={[st.panel, { borderLeftWidth: 3, borderLeftColor: bond === 'friend' ? C.gold : C.rose }]}>
        <Text style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: 1.2, color: C.sub, textTransform: 'uppercase' }}>{m.pair.from[lang]}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
          <Text style={{ fontFamily: serif, fontSize: 30, color: C.ink }}>{m.pair.names}</Text>
          <Text style={{ fontFamily: F.mono, fontSize: 13, color: bond === 'friend' ? C.gold : C.rose }}>{tr ? `%${m.sim} benzerlik` : `${m.sim}% alike`}</Text>
        </View>
        <P style={{ marginTop: 8 }}>{m.pair.why[lang]}</P>
        {m.shared ? <P style={{ marginTop: 6 }}>{m.shared}</P> : null}
        {who ? (
          <View style={{ marginTop: 12, gap: 8 }}>
            <Text style={{ fontFamily: F.mono, fontSize: 10.5, letterSpacing: 1, color: C.sub, textTransform: 'uppercase' }}>{tr ? 'Kim hangi karakter?' : 'Who is who?'}</Text>
            {[{ n: myName, c: who.me, w: who.meWhy }, { n: theirName, c: who.them, w: who.themWhy }].map((r, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', padding: 12, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)' }}>
                <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: bond === 'friend' ? C.gold : C.rose }}>
                  <Text style={{ fontFamily: serif, fontSize: 18, color: C.ink }}>{(r.n || '?').charAt(0).toLocaleUpperCase(lang)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: F.sansMed, fontSize: 16, color: C.ink }}>{r.n} <Text style={{ color: C.sub }}>→</Text> <Text style={{ color: bond === 'friend' ? C.gold : C.rose }}>{r.c.name}</Text></Text>
                  <Text style={{ fontFamily: F.sans, fontSize: 13.5, color: C.sub, marginTop: 2 }}>{r.c.trait[lang]}</Text>
                  <Text style={{ fontFamily: F.sans, fontSize: 13.5, lineHeight: 19, color: C.ink, opacity: 0.85, marginTop: 4 }}>{r.w}</Text>
                </View>
              </View>
            ))}
            {who.close ? <Sub>{tr ? 'İkinizin element dağılımı birbirine yakın; roller kolayca yer değiştirebilir.' : 'Your element mixes are close; the roles could easily swap.'}</Sub> : null}
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 10 }}>
          {dims.map((v, i) => (
            <View key={i} style={{ minWidth: 120, flexGrow: 1, flexBasis: '40%' }}>
              <Text style={{ fontFamily: F.mono, fontSize: 10.5, letterSpacing: 1, color: C.sub, textTransform: 'uppercase' }}>{LB[i][lang]}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: C.line }}>
                  <View style={{ width: `${v}%`, height: 6, borderRadius: 3, backgroundColor: bond === 'friend' ? C.gold : C.rose }} />
                </View>
                <Text style={{ fontFamily: F.mono, fontSize: 12, color: C.ink, width: 30, textAlign: 'right' }}>{v}</Text>
              </View>
              <Text style={{ fontFamily: F.sans, fontSize: 12, marginTop: 3, color: m.rel[i] >= 0.6 ? C.earth : m.rel[i] <= -0.6 ? C.fire : C.sub }}>
                {m.rel[i] >= 0.6 ? (tr ? '▲ çoğu ikiliden güçlü' : '▲ stronger than most') : m.rel[i] <= -0.6 ? (tr ? '▼ çoğu ikiliden zayıf' : '▼ weaker than most') : (tr ? 'ortalama' : 'average')}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <Sub style={{ marginTop: 8 }}>{tr ? `Yakın ikinci: ${m.runner.names} · ${m.runner.from.tr}. Karakterler kurgusaldır. Eşleşme, dört alanın sıradan bir ikiliye göre hangisinde güçlü, hangisinde zayıf olduğunuza göre yapılır.` : `Close second: ${m.runner.names} · ${m.runner.from.en}. Characters are fictional. The match is based on which of the four areas are stronger or weaker for you than for a typical pair.`}</Sub>
    </Section>
  );
}
