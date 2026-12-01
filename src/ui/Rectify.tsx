// Doğum saati düzeltme ekranı
import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { rectify, EventType, LifeEvent, Candidate, parseDate, RectifyResult } from '../engine/rectify';
import { SIGNS } from '../content/base';
import { Btn, Chips, P, Section, Sub, st, Toast } from './kit';
import { C, F, serif } from '../theme';
import { maskDate, dateProblem } from '../util';

type Lang = 'tr' | 'en';
const tx = (tr: string, en: string, lang: Lang) => (lang === 'tr' ? tr : en);
const TYPES: { key: EventType; tr: string; en: string }[] = [
  { key: 'love', tr: 'Evlilik / ciddi ilişki başlangıcı', en: 'Marriage / serious relationship' },
  { key: 'breakup', tr: 'Ayrılık / boşanma', en: 'Breakup / divorce' },
  { key: 'career', tr: 'İşe başlama / terfi / mezuniyet', en: 'New job / promotion / graduation' },
  { key: 'move', tr: 'Taşınma / ev alma', en: 'Moving / buying a home' },
  { key: 'child', tr: 'Çocuk doğumu', en: 'Birth of a child' },
  { key: 'loss', tr: 'Kayıp / yas', en: 'Loss / bereavement' },
  { key: 'health', tr: 'Kaza / ameliyat', en: 'Accident / surgery' },
  { key: 'school', tr: 'Okula / üniversiteye başlama', en: 'Starting school / university' },
  { key: 'sibling', tr: 'Kardeş doğumu', en: 'Birth of a sibling' },
  { key: 'parents', tr: 'Anne-baba ayrılığı / ev düzeni değişimi', en: 'Parents separating / home life change' },
];
const pad = (n: number) => String(n).padStart(2, '0');

export default function Rectify() {
  const { profile, setProfile, opts, lang } = useStore();
  const [events, setEvents] = useState<LifeEvent[]>(() => profile?.events ?? [{ date: '', type: 'love' }, { date: '', type: 'career' }, { date: '', type: 'move' }]);
  const [busy, setBusy] = useState<number | null>(null);
  const [res, setRes] = useState<RectifyResult | null>(null);
  const [err, setErr] = useState('');
  const [applied, setApplied] = useState('');
  const [showLow, setShowLow] = useState(false);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [part, setPart] = useState<string>('none');
  const [asc, setAsc] = useState<string>('none');
  if (!profile) return null;
  const b = profile.birth;
  const upd = (i: number, patch: Partial<LifeEvent>) => setEvents(es => es.map((e, k) => (k === i ? { ...e, ...patch } : e)));
  const valid = events.filter(e => parseDate(e.date));
  const run = async () => {
    setErr(''); setApplied('');
    if (valid.length < 3) { setErr(tx('En az üç olayın tarihini GG.AA.YYYY biçiminde gir.', 'Enter at least three event dates as DD.MM.YYYY.', lang)); return; }
    setBusy(0); setRes(null); setShowLow(false);
    setProfile({ ...profile, events: valid });
    const hint = { ...(!b.timeKnown && part !== 'none' ? { from: Number(part) * 360, to: Number(part) * 360 + 360 } : {}), ...(asc !== 'none' ? { ascSign: Number(asc) } : {}) };
    const r = await rectify(b, valid, opts, lang, p => setBusy(p), hint);
    setBusy(null); setRes(r);
  };
  const apply = (c: Candidate) => {
    setProfile({ ...profile, birth: { ...b, hour: c.hour, minute: c.minute, timeKnown: true }, events: valid });
    setApplied(`${pad(c.hour)}:${pad(c.minute)}`);
    setToast({ key: Date.now(), text: tx(`Doğum saatin ${pad(c.hour)}:${pad(c.minute)} olarak değiştirildi. Bütün yorumlar yeni saate göre güncellendi.`, `Birth time changed to ${pad(c.hour)}:${pad(c.minute)}. All readings were updated.`, lang) });
  };
  const best = Math.max(0.01, res?.list[0]?.z ?? 1);
  const eff = res ? Math.max(1, res.eff ?? res.used) : 0;
  const effTxt = (lang === 'tr' ? String(eff).replace('.', ',') : String(eff));
  const low = !!res && res.list.length > 0 && eff < 3;
  const near = (() => {
    const ds = events.map(e => parseDate(e.date)?.getTime() ?? null);
    const out: number[][] = [];
    ds.forEach((t, k) => { if (t === null || out.some(g => g.includes(k + 1))) return; const g = ds.map((u, j) => (u !== null && Math.abs(u - t) < 270 * 864e5 ? j + 1 : 0)).filter(Boolean); if (g.length > 1) out.push(g); });
    return out;
  })();
  const fmtM = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  /** Uygulama içi testlerde ölçülen isabet (doğru dakikaya ±8 dk; her sette bir yanlış hatırlanmış olayla) */
  const estAcc = (n: number, apxShare: number) => {
    const mode = b.timeKnown ? 0 : part !== 'none' ? 1 : 2;
    const T = [[40, 60, 70], [35, 60, 70], [10, 40, 65]][mode];
    const base = n <= 4 ? T[0] : n <= 7 ? T[0] + (T[1] - T[0]) * Math.min(1, (n - 4) / 2) : T[1] + (T[2] - T[1]) * Math.min(1, (n - 7) / 3);
    return Math.max(5, Math.round((base - 10 * apxShare) / 5) * 5);
  };

  return (
    <View>
      <Section title={tx('Doğum saatini olaylarınla düzelt', 'Rectify your birth time with life events', lang)}
        sub={b.timeKnown ? tx(`Kayıtlı saatin ${pad(b.hour)}:${pad(b.minute)}. Uygulama bu saatin iki saat öncesi ve sonrasını tarar.`, `Your saved time is ${pad(b.hour)}:${pad(b.minute)}. The app scans two hours either side.`, lang)
          : tx('Doğum saatin bilinmiyor; uygulama günün 24 saatini ya da seçtiğin gün bölümünü tarar.', 'Your birth time is unknown; the app scans the whole day or the day part you choose.', lang)}>
        <P style={{ marginBottom: 12 }}>{tx('Hayatındaki önemli olayların tarihlerini gir. Her olay belirli bir köşeyle ilgilidir: evlilik partner noktasıyla, iş kariyer noktasıyla, taşınma yuva noktasıyla. Uygulama, olayların tarihinde gökyüzünün bu noktalara en çok dokunduğu doğum saatini bulur. Sonuç tek bir dakika değil, en olası aralık olarak verilir. İsabeti en çok olay sayısı belirler: 4 olayla testlerde doğru saat ancak üç denemeden birinde bulunurken, 6 ve üzeri olayla çoğu denemede bulunur. Tarihini tam bilmediğin olayları “yaklaşık” diye işaretle.', 'Enter the dates of important events. Each relates to a chart angle: marriage to the partner point, career to the career point, moving to the home point. The app finds the birth time at which the sky touched those points most on your event dates. The result is a most-likely range, not a single minute. The number of events matters most: with 4 events the right time is found in about one in three tests, with 6 or more in most. Mark events whose exact date you don’t know as “approximate”.', lang)}</P>
        {!b.timeKnown ? (
          <View style={{ marginBottom: 14 }}>
            <Text style={st.label}>{tx('Günün hangi bölümünde doğduğunu biliyor musun?', 'Do you know which part of the day you were born?', lang)}</Text>
            <Chips items={[{ key: 'none', label: tx('Bilmiyorum', 'No idea', lang) }, { key: '0', label: tx('Gece (00–06)', 'Night (00–06)', lang) }, { key: '1', label: tx('Sabah (06–12)', 'Morning (06–12)', lang) }, { key: '2', label: tx('Öğleden sonra (12–18)', 'Afternoon (12–18)', lang) }, { key: '3', label: tx('Akşam (18–24)', 'Evening (18–24)', lang) }]} value={part} onChange={setPart} />
            <Sub style={{ marginTop: 4 }}>{tx('Bunu bilmek isabeti belirgin şekilde artırır; ailene sormaya değer.', 'Knowing this clearly improves accuracy; worth asking your family.', lang)}</Sub>
          </View>
        ) : null}
        <View style={{ marginBottom: 14 }}>
          <Text style={st.label}>{tx('Yükselen burcunu kesin biliyor musun?', 'Do you know your rising sign for sure?', lang)}</Text>
          <Chips items={[{ key: 'none', label: tx('Bilmiyorum', 'Not sure', lang) }, ...SIGNS.map((x, i) => ({ key: String(i), label: x[lang] }))]} value={asc} onChange={setAsc} />
          <Sub style={{ marginTop: 4 }}>{tx('Seçersen yalnızca o Yükselen burcunu veren saatler taranır. Emin değilsen boş bırak; yanlış seçim doğru saati eler.', 'If you choose, only times giving that rising sign are scanned. Leave it if unsure; a wrong choice rules out the right time.', lang)}</Sub>
        </View>
        {events.map((e, i) => (
          <View key={i} style={[st.panel, { marginBottom: 10 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <Text style={{ fontFamily: F.sansBold, fontWeight: '700', color: C.gold }}>{i + 1}.</Text>
              <TextInput value={e.date} onChangeText={v => upd(i, { date: maskDate(v, e.date) })} maxLength={10} placeholder={tx('GG.AA.YYYY', 'DD.MM.YYYY', lang)} placeholderTextColor={C.sub} keyboardType="numbers-and-punctuation"
                accessibilityLabel={tx(`${i + 1}. olayın tarihi`, `Date of event ${i + 1}`, lang)}
                style={{ flex: 1, borderWidth: 1, borderColor: e.date && !parseDate(e.date) ? C.fire : C.line, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, fontSize: 16, color: C.ink, backgroundColor: C.bg }} />
              {events.length > 3 ? <Pressable accessibilityRole="button" accessibilityLabel={tx('Olayı sil', 'Remove event', lang)} onPress={() => setEvents(es => es.filter((_, k) => k !== i))}><Text style={{ color: C.fire, fontSize: 18, paddingHorizontal: 6 }}>×</Text></Pressable> : null}
            </View>
            {dateProblem(e.date, lang) ? <Text accessibilityRole="alert" style={{ color: C.fire, fontSize: 13, marginBottom: 6, fontFamily: F.sansMed }}>{dateProblem(e.date, lang)}</Text> : null}
            <Chips items={TYPES.map(t => ({ key: t.key, label: t[lang] }))} value={e.type} onChange={v => upd(i, { type: v as EventType })} />
            <Pressable onPress={() => upd(i, { approx: !e.approx })} accessibilityRole="checkbox" accessibilityState={{ checked: !!e.approx }} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8, alignSelf: 'flex-start' }}>
              <View style={{ width: 18, height: 18, borderRadius: 4, borderWidth: 1.5, borderColor: e.approx ? C.gold : C.sub, backgroundColor: e.approx ? C.gold : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                {e.approx ? <Text style={{ color: C.bg, fontSize: 12, fontWeight: '700' }}>✓</Text> : null}
              </View>
              <Text style={{ fontFamily: F.sans, fontSize: 14, color: C.ink }}>{tx('Tarih yaklaşık (±1 ay)', 'Date is approximate (±1 month)', lang)}</Text>
            </Pressable>
          </View>
        ))}
        {near.length ? (
          <View style={[st.panel, { marginBottom: 10, borderLeftWidth: 3, borderLeftColor: C.fire }]}>
            <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14, color: C.fire }}>{tx('Bu olaylar aynı döneme düşüyor', 'These events fall in the same period', lang)}</Text>
            <Text style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 21, color: C.ink, marginTop: 4 }}>
              {tx(`${near.map(g => g.join(', ')).join(' ve ')}. olaylar birbirine 9 aydan yakın. Aynı dönemdeki olaylar aynı göstergeyi paylaştığı için ayrı kanıt sayılmaz; motor bunları tek olay gibi tartar. İsabeti artırmak için farklı yıllardan olay ekle.`,
                `Events ${near.map(g => g.join(', ')).join(' and ')} are less than 9 months apart. Events in the same period share the same indicators, so they count as one; add events from different years.`, lang)}
            </Text>
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
          {events.length < 12 ? <Btn kind="ghost" title={tx('+ Olay ekle', '+ Add event', lang)} onPress={() => setEvents(es => [...es, { date: '', type: 'career' }])} /> : null}
          <Btn title={busy !== null ? tx(`Hesaplanıyor… %${Math.round(busy * 100)}`, `Calculating… ${Math.round(busy * 100)}%`, lang) : tx('Doğum saatimi bul', 'Find my birth time', lang)} onPress={busy !== null ? () => {} : run} />
        </View>
        {err ? <Sub style={{ color: C.fire, marginTop: 8 }}>{err}</Sub> : null}
      </Section>

      {res ? (
        <Section title={tx('En olası doğum saatlerin', 'Your most likely birth times', lang)} sub={tx(`${res.used} olaya göre hesaplandı.`, `Based on ${res.used} events.`, lang)}>
          {low ? (
            <View style={[st.panel, { marginBottom: 12, borderLeftWidth: 3, borderLeftColor: C.fire }]}>
              <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 17, color: C.ink }}>{b.timeKnown ? tx(`Kayıtlı saatini (${pad(b.hour)}:${pad(b.minute)}) koru`, `Keep your saved time (${pad(b.hour)}:${pad(b.minute)})`, lang) : tx('Saat önermek için bilgi yetersiz', 'Not enough information to suggest a time', lang)}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 15.5, lineHeight: 23, color: C.ink, marginTop: 8 }}>
                {tx(`${res.used} olay girdin ama birbirine çok yakın tarihlerde oldukları için bağımsız sayılan olay yalnızca ${effTxt}. Doğum saatini bulan teknikler yılda yaklaşık 1 derece ilerler; aynı birkaç yıla düşen olaylar haritada hep aynı noktaya bakar ve tek bir kanıt gibi davranır. Bu kadar az kanıtla saatini değiştirirsen, doğruya yaklaşmaktan çok tesadüfi bir eşleşmenin peşine düşmüş olursun.`,
                  `You entered ${res.used} events, but they are so close in time that only ${effTxt} count as independent. Rectification techniques move about 1 degree per year, so events within the same few years all point to the same spot and act as one piece of evidence. With this little evidence, changing your time is more likely to follow a coincidence than the truth.`, lang)}
              </Text>
              <Text style={{ fontFamily: F.sansBold, fontWeight: '700', fontSize: 14.5, color: C.ink, marginTop: 12 }}>{tx('Ne eklemelisin?', 'What should you add?', lang)}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 22, color: C.ink, marginTop: 4 }}>
                {tx('Farklı yıllara yayılmış en az 3–4 olay daha ekle; en iyisi çocukluk ve gençlikten olanlar: okula ya da üniversiteye başlama, kardeşinin doğumu, anne-babanın ayrılması ya da ev düzeninin değişmesi, çocukken taşınma, kaza ya da ameliyat, bir yakının kaybı. Tam gününü bilmiyorsan "Tarih yaklaşık" kutusunu işaretle.',
                  'Add at least 3–4 more events spread over different years, ideally from childhood and youth: starting school or university, a sibling’s birth, parents separating or home life changing, moving as a child, an accident or surgery, losing someone close. Tick "Date is approximate" if you don’t know the exact day.', lang)}
              </Text>
              {asc === 'none' ? <Text style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 22, color: C.sub, marginTop: 8 }}>{tx('Yükselen burcunu biliyorsan yukarıdan seç; bu tek seçim aramayı büyük ölçüde daraltır.', 'If you know your rising sign, choose it above; that alone narrows the search a lot.', lang)}</Text> : null}
              <Pressable onPress={() => setShowLow(v => !v)} style={{ marginTop: 12, alignSelf: 'flex-start' }} accessibilityRole="button">
                <Text style={{ fontFamily: F.sansMed, fontSize: 14, color: C.sub, textDecorationLine: 'underline' }}>{showLow ? tx('Adayları gizle', 'Hide candidates', lang) : tx('Yine de adayları göster', 'Show candidates anyway', lang)}</Text>
              </Pressable>
            </View>
          ) : null}
          {low && !showLow ? null : !res.list.length ? <P>{res.noSign ? tx('Seçtiğin Yükselen burcu, taranan saat aralığında hiç çıkmıyor. Burç seçimini ya da kayıtlı saatini kontrol et.', 'The rising sign you chose never occurs in the scanned time range. Check your sign choice or saved time.', lang) : tx('Geçerli bir olay tarihi bulunamadı. Tarihlerin doğum tarihinden sonra olduğundan emin ol.', 'No valid event dates were found. Make sure they are after your birth date.', lang)}</P> : (
            <View style={[st.panel, { marginBottom: 12, borderLeftWidth: 3, borderLeftColor: (res.diag?.bestZ ?? 1) <= 0 || res.p > 0.4 ? C.fire : C.gold }]}>
              {res.range ? <Text style={{ fontFamily: serif, fontSize: 30, color: C.ink }}>{fmtM(res.range[0])}–{fmtM(res.range[1])}</Text> : null}
              <Text style={{ fontFamily: F.sansMed, fontSize: 14, color: C.sub, marginTop: 2 }}>{tx('En olası doğum saati aralığın', 'Your most likely birth-time range', lang)}</Text>
              <Text style={{ fontFamily: F.sans, fontSize: 15.5, lineHeight: 23, color: C.ink, marginTop: 10 }}>
                {tx(`Bu koşullarda (${res.used} olay${eff < res.used ? `, bağımsız sayılan ${effTxt}` : ''}${valid.some(e => e.approx) ? `, ${valid.filter(e => e.approx).length} tanesi yaklaşık tarihli` : ''}${b.timeKnown ? ', kayıtlı saat çevresinde' : part !== 'none' ? ', gün bölümü biliniyor' : ', saat hiç bilinmiyor'}) uygulama içi testlerde doğru saat yaklaşık %${estAcc(eff, valid.filter(e => e.approx).length / Math.max(1, valid.length))} oranında bulundu.`,
                  `Under these conditions (${res.used} events${eff < res.used ? `, ${effTxt} independent` : ''}${valid.some(e => e.approx) ? `, ${valid.filter(e => e.approx).length} approximate` : ''}${b.timeKnown ? ', around your saved time' : part !== 'none' ? ', day part known' : ', time unknown'}) the right time was found in about ${estAcc(eff, valid.filter(e => e.approx).length / Math.max(1, valid.length))}% of in-app tests.`, lang)}
              </Text>
              {estAcc(eff, 0) < 70 || valid.some(e => e.approx) || (!b.timeKnown && part === 'none') ? (
                <Text style={{ fontFamily: F.sans, fontSize: 14.5, lineHeight: 21, color: C.sub, marginTop: 6 }}>
                  {tx('İsabeti artırmak için: ', 'To improve accuracy: ', lang)}{[
                    eff < 6 ? tx('farklı yıllardan en az 6 olay gir', 'enter at least 6 events from different years', lang) : eff < 9 ? tx('olay sayısını 9–10’a çıkar', 'raise the number of events to 9–10', lang) : null,
                    valid.some(e => e.approx) ? tx('yaklaşık tarihleri belgelerden kesinleştir', 'pin down approximate dates from records', lang) : null,
                    !b.timeKnown && part === 'none' ? tx('günün hangi bölümünde doğduğunu öğren', 'find out which part of the day you were born', lang) : null,
                  ].filter(Boolean).join(', ')}.
                </Text>
              ) : null}
              {(res.diag?.bestZ ?? 1) <= 0 || res.p > 0.4 ? <Text style={{ fontFamily: F.sansMed, fontSize: 14.5, color: C.fire, marginTop: 8 }}>{tx('Dikkat: bu olaylar rastgele tarihlerden belirgin biçimde ayrışan bir saate işaret etmiyor. Saatini değiştirmeden önce olayları ve tarihleri kontrol et.', 'Note: these events don’t point to a time that stands out from random dates. Check your events and dates before changing your time.', lang)}</Text> : null}
            </View>
          )}
          {(low && !showLow ? [] : res.list).map((c, i) => (
            <View key={i} style={[st.panel, { marginBottom: 12, borderLeftWidth: 3, borderLeftColor: i === 0 ? C.gold : C.line }]}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <Text style={{ fontFamily: serif, fontSize: 34, color: C.ink }}>{pad(c.hour)}:{pad(c.minute)}</Text>
                <Text style={st.sub}>{tx('Yükselen', 'Rising', lang)} {SIGNS[Math.floor(c.asc / 30)][lang]} · MC {SIGNS[Math.floor(c.mc / 30)][lang]}</Text>
              </View>
              <View style={{ height: 8, borderRadius: 4, backgroundColor: C.line, marginTop: 6 }}>
                <View style={{ width: `${Math.max(4, Math.round((Math.max(0, c.z) / best) * 100))}%`, height: 8, borderRadius: 4, backgroundColor: i === 0 ? C.gold : C.sub }} />
              </View>
              <Sub style={{ marginTop: 6 }}>{tx('Eşleşen göstergeler', 'Matching indicators', lang)}: {[...new Set(c.hits.map(h => `${h.event + 1}. ${h.text}`))].slice(0, 5).join('; ') || '—'}</Sub>
              <View style={{ marginTop: 8, alignSelf: 'flex-start' }}>
                <Btn small kind={i === 0 ? 'primary' : 'ghost'} title={tx('Bu saati kullan', 'Use this time', lang)} onPress={() => apply(c)} />
              </View>
            </View>
          ))}
          {applied ? <P style={{ color: C.earth, fontWeight: '700' }}>{tx(`Doğum saatin ${applied} olarak güncellendi; bütün yorumlar yeni saate göre yeniden hesaplandı.`, `Your birth time is now ${applied}; all readings were recalculated.`, lang)}</P> : null}
          <Sub style={{ marginTop: 6 }}>{tx('Bu bir tahmindir. Kesin saati hastane kaydı ya da nüfus belgesi verir; onlara ulaşabiliyorsan önce onları kullan.', 'This is an estimate. A hospital record or birth certificate gives the exact time; use those first if you can.', lang)}</Sub>
        </Section>
      ) : null}
      <Toast msg={toast} onHide={() => setToast(null)} />
    </View>
  );
}
