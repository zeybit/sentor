// Keşfet ek bölümleri: geçmiş yaşam okuması, burç tier listesi, geleceğe not
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStore } from '../store';
import { bodyLon } from '../engine/astro';
import { tierList, TIER_ORDER, goodReason, badReason } from '../engine/tier';
import { SIGNS } from '../content/base';
import { SN_SIGN, NN_SIGN, SN_HOUSE, SN_TITLE } from '../content/pastLife';
import { testSvg, tierSvg } from '../content/shareCards';
import { ShareToggle, safeName } from '../ui/ShareImage';
import { Btn, Chips, Field, P, Sub, st } from '../ui/kit';
import { C, F, serif } from '../theme';
import { birthdayInfo } from './ExploreScreen';

type Lang = 'tr' | 'en';
const tx = (tr: string, en: string, lang: Lang) => (lang === 'tr' ? tr : en);

function Panel({ kicker, title, children }: { kicker?: string; title?: string; children?: React.ReactNode }) {
  return (
    <View style={[st.panel, { borderLeftWidth: 3, borderLeftColor: C.gold, marginBottom: 12 }]}>
      {kicker ? <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: C.gold }}>{kicker}</Text> : null}
      {title ? <Text style={{ fontFamily: serif, fontSize: 24, lineHeight: 30, color: C.ink, marginTop: 2 }}>{title}</Text> : null}
      {children}
    </View>
  );
}
const Lbl = ({ children }: { children: string }) => <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 13, letterSpacing: 1, color: C.sub, marginTop: 12, marginBottom: 2 }}>{children}</Text>;

// ===================== Geçmiş yaşam =====================
export function PastLife() {
  const { chart, profile, lang } = useStore();
  const L: Lang = lang === 'en' ? 'en' : 'tr';
  const d = useMemo(() => {
    if (!chart) return null;
    const sn = chart.positions.southNode, nn = chart.positions.node;
    const house = chart.asc !== null && chart.asc !== undefined && sn.house >= 1 && sn.house <= 12 ? sn.house : null;
    return { sn: sn.sign, nn: nn.sign, house };
  }, [chart]);
  const build = useCallback(() => d && profile ? testSvg(tx('GEÇMİŞ YAŞAMIM', 'MY PAST LIFE', L), profile.name || '', SN_TITLE[d.sn][L], SN_SIGN[d.sn].role[L], [], L) : '', [d, L, profile]);
  if (!d || !chart) return null;
  const h = d.house ? SN_HOUSE[d.house - 1] : null;
  return (
    <View>
      <Panel kicker={tx(`Güney ay düğümün ${SIGNS[d.sn].tr} burcunda${d.house ? `, ${d.house}. evde` : ''}`, `South Node in ${SIGNS[d.sn].en}${d.house ? `, ${d.house}th house` : ''}`, L)} title={`☾ ${SN_TITLE[d.sn][L]}`}>
        <Lbl>{tx('GEÇMİŞTE KİMDİN', 'WHO YOU WERE', L)}</Lbl>
        <P>{SN_SIGN[d.sn].role[L]}</P>
        <Lbl>{tx('BU YAŞAMA TAŞIDIĞIN REFLEKS', 'THE REFLEX YOU BROUGHT', L)}</Lbl>
        <P>{SN_SIGN[d.sn].habit[L]}</P>
        {h ? (<><Lbl>{tx('EN ÇOK NEREDE DÖNER', 'WHERE IT RETURNS MOST', L)}</Lbl>
          <P>{tx(`Eski refleks en çok ${h.area.tr} alanında geri gelir. `, `The old reflex returns most in ${h.area.en}. `, L)}{h.trap[L]}</P></>) : null}
        <Lbl>{tx(`BU YAŞAMDA ÖĞRENDİĞİN (KUZEY DÜĞÜM ${SIGNS[d.nn].tr.toLocaleUpperCase('tr')})`, `WHAT YOU ARE HERE TO LEARN (NORTH NODE ${SIGNS[d.nn].en.toUpperCase()})`, L)}</Lbl>
        <P>{NN_SIGN[d.nn][L]}</P>
        <ShareToggle label={tx('Geçmiş yaşam kartın', 'Your past-life card', L)} build={build} filename={`gecmis-yasam-${safeName(profile?.name || '')}.png`} lang={L} />
      </Panel>
      {!d.house ? <Sub>{tx('Doğum saatin bilinmediği için düğümün evi okunamadı; yalnızca burç okundu.', 'Birth time is unknown, so the house was skipped; only the sign was read.', L)}</Sub> : null}
      <Sub style={{ marginTop: 6 }}>{tx('Astrolojide güney düğüm “kolay gelen ve tanıdık olan”, kuzey düğüm “zor gelen ama büyüten” yön olarak okunur. Geçmiş yaşam anlatısı eğlence ve düşünme amaçlıdır; bir kanıt ya da hüküm değildir.', 'In astrology the South Node reads as what feels easy and familiar, the North Node as what feels hard but helps you grow. The past-life story is for fun and reflection, not evidence or a verdict.', L)}</Sub>
    </View>
  );
}

// ===================== Burç tier listesi =====================
const TIER_COL: Record<string, string> = { S: '#F2B84B', A: '#9BC26B', B: '#6CC0F0', C: '#F28A5B', D: '#E26D6D' };
const TIER_NAME: Record<string, { tr: string; en: string }> = {
  S: { tr: 'Kader', en: 'Destiny' }, A: { tr: 'Çok iyi', en: 'Great' }, B: { tr: 'Çalışılır', en: 'Workable' }, C: { tr: 'Zor', en: 'Hard' }, D: { tr: 'Kaç', en: 'Run' },
};
export function TierView() {
  const { chart, profile, lang } = useStore();
  const L: Lang = lang === 'en' ? 'en' : 'tr';
  const list = useMemo(() => (chart ? tierList(chart) : []), [chart]);
  const name = profile?.name || '';
  const build = useCallback(() => {
    const rows = TIER_ORDER.map(t => ({ tier: t, signs: list.filter(x => x.tier === t).map(x => SIGNS[x.sign][L]), col: TIER_COL[t] }));
    const last = list[list.length - 1];
    return tierSvg(name, rows, last ? tx(`Kırmızı bayrak burcum: ${SIGNS[last.sign].tr}`, `My red-flag sign: ${SIGNS[last.sign].en}`, L) : '', L);
  }, [list, L, name]);
  if (!chart || !list.length) return null;
  const top = list[0], flag = list[list.length - 1];
  return (
    <View>
      {TIER_ORDER.map(t => {
        const row = list.filter(x => x.tier === t);
        return (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8, borderWidth: 1, borderColor: C.line, borderRadius: 10, overflow: 'hidden' }}>
            <View style={{ width: 64, alignSelf: 'stretch', backgroundColor: TIER_COL[t], alignItems: 'center', justifyContent: 'center', paddingVertical: 10 }}>
              <Text style={{ fontFamily: serif, fontSize: 30, color: '#06080A' }}>{t}</Text>
              <Text style={{ fontFamily: F.sansMed, fontSize: 10, color: '#06080A' }}>{TIER_NAME[t][L]}</Text>
            </View>
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 6, padding: 10 }}>
              {row.map(x => <Text key={x.sign} style={{ fontFamily: F.sansMed, fontSize: 15, color: C.ink, borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingVertical: 3, paddingHorizontal: 10 }}>{SIGNS[x.sign][L]}</Text>)}
            </View>
          </View>
        );
      })}
      <Panel kicker={tx('En iyi eşleşmen', 'Your best match', L)} title={SIGNS[top.sign][L]}>
        {top.best ? <P style={{ marginTop: 4 }}>{goodReason(top.best)[L]}</P> : null}
      </Panel>
      <Panel kicker={tx('Kırmızı bayrak burcun', 'Your red-flag sign', L)} title={SIGNS[flag.sign][L]}>
        {flag.worst ? <P style={{ marginTop: 4 }}>{badReason(flag.worst)[L]}</P> : <P style={{ marginTop: 4 }}>{tx('Belirgin bir sürtüşme açısı yok; bu sıralama alttakiler arasında en az uyumlu çıkan.', 'No clear friction angle; this just ranked lowest.', L)}</P>}
      </Panel>
      <ShareToggle label={tx('Tier listesi kartın', 'Your tier list card', L)} build={build} filename={`burc-tier-${safeName(name || '')}.png`} lang={L} />
      <Sub style={{ marginTop: 6 }}>{tx('Venüs, Ay, Güneş, Mars ve yükselen burcunun 12 burçla yaptığı açılardan hesaplanır. Burç düzeyinde hafif bir ölçüdür: aynı burçtan iki kişi çok farklı çıkabilir. Gerçek uyum iki haritanın karşılaştırılmasıdır (Aşk → Uyum analizi).', 'Computed from the angles your Venus, Moon, Sun, Mars and Rising make to each of the 12 signs. It is a light, sign-level measure: two people of one sign can differ a lot. Real compatibility compares two charts (Love → Compatibility).', L)}</Sub>
    </View>
  );
}

// ===================== Geleceğe not =====================
interface Note { id: string; text: string; made: number; open: number }
const DAY = 864e5;
export function FutureNote() {
  const { profile, lang } = useStore();
  const L: Lang = lang === 'en' ? 'en' : 'tr';
  const key = `futurenote.v1.${profile?.id ?? 'me'}`;
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState('');
  const [when, setWhen] = useState<'30' | '90' | '180' | '365' | 'bd'>('90');
  useEffect(() => { AsyncStorage.getItem(key).then(v => { try { setNotes(v ? JSON.parse(v) : []); } catch { setNotes([]); } }).catch(() => setNotes([])); }, [key]);
  const save = (n: Note[]) => { setNotes(n); AsyncStorage.setItem(key, JSON.stringify(n)).catch(() => {}); };
  const seal = () => {
    if (!text.trim()) return;
    const now = Date.now();
    let open = now + (when === 'bd' ? 0 : +when) * DAY;
    if (when === 'bd' && profile) open = birthdayInfo(profile.birth).target.getTime();
    save([...notes, { id: String(now), text: text.trim(), made: now, open }].sort((a, b) => a.open - b.open));
    setText('');
  };
  const skyAt = (t: number) => { const d = new Date(t); return { sun: Math.floor(bodyLon('sun', d) / 30), moon: Math.floor(bodyLon('moon', d) / 30) }; };
  const fmt = (t: number) => new Date(t).toLocaleDateString(L === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const now = Date.now();
  return (
    <View>
      <Field label={tx('Gelecekteki sana yaz', 'Write to your future self', L)} value={text} onChangeText={setText} multiline placeholder={tx('Şu an ne hissediyorsun, neyi bekliyorsun, neyden korkuyorsun?', 'What are you feeling, waiting for, afraid of?', L)} style={{ minHeight: 110, textAlignVertical: 'top' }} />
      <Text style={st.label}>{tx('Ne zaman açılsın?', 'When should it open?', L)}</Text>
      <Chips items={[{ key: '30', label: tx('1 ay', '1 month', L) }, { key: '90', label: tx('3 ay', '3 months', L) }, { key: '180', label: tx('6 ay', '6 months', L) }, { key: '365', label: tx('1 yıl', '1 year', L) }, { key: 'bd', label: tx('Doğum günümde', 'On my birthday', L) }]} value={when} onChange={setWhen} />
      <View style={{ marginTop: 10, marginBottom: 14 }}><Btn title={tx('Mühürle', 'Seal it', L)} onPress={seal} disabled={!text.trim()} /></View>
      {notes.map(n => {
        const opened = n.open <= now;
        const then = skyAt(n.made), cur = skyAt(now);
        return (
          <View key={n.id} style={[st.panel, { marginBottom: 10 }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontFamily: F.sansMed, fontSize: 13, color: opened ? C.gold : C.sub }}>{opened ? tx('Açıldı', 'Opened', L) : tx(`🔒 ${Math.ceil((n.open - now) / DAY)} gün sonra açılır`, `🔒 opens in ${Math.ceil((n.open - now) / DAY)} days`, L)}</Text>
              <Pressable onPress={() => save(notes.filter(x => x.id !== n.id))} accessibilityRole="button" accessibilityLabel={tx('Notu sil', 'Delete note', L)} hitSlop={8}><Text style={{ color: C.sub, fontSize: 18 }}>×</Text></Pressable>
            </View>
            <Sub>{tx(`Yazıldı: ${fmt(n.made)} · Açılış: ${fmt(n.open)}`, `Written ${fmt(n.made)} · Opens ${fmt(n.open)}`, L)}</Sub>
            {opened ? (<>
              <Text style={{ fontFamily: serif, fontSize: 20, lineHeight: 28, color: C.ink, marginTop: 8 }}>{n.text}</Text>
              <Sub style={{ marginTop: 8 }}>{tx(`Yazdığın gün Güneş ${SIGNS[then.sun].tr}, Ay ${SIGNS[then.moon].tr} burcundaydı. Bugün Güneş ${SIGNS[cur.sun].tr}, Ay ${SIGNS[cur.moon].tr} burcunda.`, `When you wrote it the Sun was in ${SIGNS[then.sun].en} and the Moon in ${SIGNS[then.moon].en}. Today the Sun is in ${SIGNS[cur.sun].en} and the Moon in ${SIGNS[cur.moon].en}.`, L)}</Sub>
            </>) : <Text style={{ fontFamily: F.sans, fontSize: 15, color: C.sub, marginTop: 8 }}>{tx('Not mühürlü; açılış gününe kadar görünmez.', 'Sealed; hidden until the opening day.', L)}</Text>}
          </View>
        );
      })}
      <Sub>{tx('Notlar yalnızca bu cihazda saklanır, başka kimseyle paylaşılmaz.', 'Notes are stored only on this device and are never shared.', L)}</Sub>
    </View>
  );
}
