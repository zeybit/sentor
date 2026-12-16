import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useStore } from '../store';
import { analyzeBreakup, BreakupResult, Ind } from '../engine/breakup';
import { computeChart } from '../engine/astro';
import { searchPlaces, Place } from '../ui/BirthForm';
import Wheel from '../ui/Wheel';
import { Btn, Field, H1, P, Section, Sub, st, useLayout } from '../ui/kit';
import { dateProblem, maskDate, maskTime, timeProblem } from '../util';
import { C } from '../theme';

type Lang = 'tr' | 'en';

function levelText(r: BreakupResult, lang: Lang) {
  const b = r.count.breakup, c = r.count.reconcile;
  const bt = r.level.breakup === 'many' ? (lang === 'tr' ? `Ayrılığın kalıcı olduğuna işaret eden çok sayıda gösterge var (${b}/${r.total.breakup}).` : `Many signs point to a lasting separation (${b} of ${r.total.breakup}).`)
    : r.level.breakup === 'some' ? (lang === 'tr' ? `Ayrılığı destekleyen birkaç gösterge var (${b}/${r.total.breakup}).` : `A few signs support the separation (${b} of ${r.total.breakup}).`)
    : (lang === 'tr' ? `Ayrılığın kalıcı olduğuna işaret eden gösterge az (${b}/${r.total.breakup}).` : `Few signs point to a lasting separation (${b} of ${r.total.breakup}).`);
  const rt = r.level.reconcile === 'many' ? (lang === 'tr' ? `Barışma göstergeleri de güçlü (${c}/${r.total.reconcile}).` : `Reconciliation signs are strong too (${c} of ${r.total.reconcile}).`)
    : r.level.reconcile === 'some' ? (lang === 'tr' ? `Barışmaya açık kapı bırakan göstergeler var (${c}/${r.total.reconcile}).` : `Some signs leave the door open to reconciling (${c} of ${r.total.reconcile}).`)
    : (lang === 'tr' ? `Barışma göstergesi yok ya da çok az (${c}/${r.total.reconcile}).` : `No or very few reconciliation signs (${c} of ${r.total.reconcile}).`);
  return `${bt} ${rt}`;
}


/** Ayrılık anı sonucunun gövdesi: özet ve üç gösterge listesi (Soru sor ve İlişki hikâyesi'nde ortak) */
export function BreakupBody({ r, L }: { r: BreakupResult; L: Lang }) {
  const br = r.found.filter(f => f.kind === 'breakup'), rc = r.found.filter(f => f.kind === 'reconcile'), th = r.found.filter(f => f.kind === 'third');
  const line = (f: Ind, i: number) => <View key={f.id + i} style={st.row}><P>{f.natal ? '◆ ' : ''}{f.text[L]}</P></View>;
  return (
    <View>
        <Section>
        <P>{levelText(r, L)}</P>
        <P style={{ marginTop: 6 }}>{L === 'tr' ? 'Bu sayılar bir olasılık değil, haritadaki işaret yoğunluğudur: tek bir madde karar vermez, birbirini destekleyen maddeler anlam taşır.' : 'These counts are not a probability, just how dense the signs are: no single item decides; items that support each other matter.'}</P>
      </Section>
      <Section title={(L === 'tr' ? 'Ayrılığa işaret edenler' : 'Signs of separation') + ` (${br.length})`}>
        {br.length ? br.map(line) : <P>{L === 'tr' ? 'Bu haritada ayrılığın kalıcı olduğunu gösteren işaret bulunmadı.' : 'No signs of a lasting separation were found.'}</P>}
      </Section>
      <Section title={(L === 'tr' ? 'Barışmaya işaret edenler' : 'Signs of reconciling') + ` (${rc.length})`}>
        {rc.length ? rc.map(line) : <P>{L === 'tr' ? 'Barışma göstergesi bulunmadı.' : 'No reconciliation signs found.'}</P>}
      </Section>
      <Section title={(L === 'tr' ? 'Üçüncü kişi işaretleri' : 'Third-party signs') + ` (${th.length})`}>
        {th.length ? th.map(line) : <P>{L === 'tr' ? 'Belirgin bir üçüncü kişi işareti bulunmadı.' : 'No clear third-party signs.'}</P>}
        {th.length ? <Sub style={{ marginTop: 6 }}>{L === 'tr' ? 'İki üç işaretin olması üçüncü bir kişinin olacağı anlamına gelmez; bu bölüm yalnızca ihtimale dair ipucudur.' : 'Two or three signs do not mean there is a third person; this section only hints at the possibility.'}</Sub> : null}
      </Section>
      {r.notes.length ? (
        <Section title={L === 'tr' ? 'Doğum haritalarınla' : 'With the birth charts'}>
          {r.notes.map((n, i) => <View key={i} style={st.row}><P>{n[L]}</P></View>)}
        </Section>
      ) : null}
      {!r.natal ? <Sub style={{ marginBottom: 10 }}>{L === 'tr' ? 'Doğum bilgisi olmadığı için natal Satürn, güney ay düğümü ve retro karşılaştırmaları yapılamadı.' : 'No birth profile saved, so natal Saturn, South Node and retrograde comparisons were skipped.'}</Sub> : (
        <Sub style={{ marginBottom: 10 }}>{L === 'tr' ? '◆ ile işaretli maddeler doğum haritalarıyla karşılaştırmadan geliyor.' : 'Items marked ◆ come from comparing with your birth chart.'}</Sub>
      )}
    </View>
  );
}

export default function BreakupView() {
  const { lang, profile } = useStore();
  const L: Lang = lang === 'en' ? 'en' : 'tr';
  const { inner } = useLayout();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState<Place | null>(profile ? { label: profile.place, lat: profile.birth.lat, lon: profile.birth.lon, tz: profile.birth.tz } : null);
  const [editPlace, setEditPlace] = useState(!profile);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [err, setErr] = useState('');
  const [res, setRes] = useState<{ r: BreakupResult; label: string } | null>(null);
  const timer = useRef<any>(null);
  useEffect(() => {
    if (!editPlace || q.trim().length < 2) { setResults([]); return; }
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => setResults(await searchPlaces(q.trim(), lang)), 400);
    return () => clearTimeout(timer.current);
  }, [q, editPlace]);

  const run = () => {
    setErr('');
    const dm = date.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
    const tm = time.trim().match(/^(\d{1,2})[:.](\d{2})$/);
    if (!dm || dateProblem(date, L, true)) return setErr(dateProblem(date, L, true) || (L === 'tr' ? 'Tarihi 14.03.2025 biçiminde yaz.' : 'Enter the date as 14.03.2025.'));
    if (!tm || timeProblem(time, L, true)) return setErr(timeProblem(time, L, true) || (L === 'tr' ? 'Saati 21:30 biçiminde yaz.' : 'Enter the time as 21:30.'));
    if (!place) return setErr(L === 'tr' ? 'Ayrılığın yaşandığı yeri seç.' : 'Pick where it happened.');
    try {
      const natal = profile ? [{ name: profile.name || (L === 'tr' ? 'Sen' : 'You'), chart: computeChart(profile.birth) }] : [];
      const r = analyzeBreakup({ year: +dm[3], month: +dm[2], day: +dm[1], hour: +tm[1], minute: +tm[2], lat: place.lat, lon: place.lon, tz: place.tz }, natal);
      setRes({ r, label: `${date}, ${time} — ${place.label}` });
    } catch { setErr(L === 'tr' ? 'Harita kurulamadı; tarih, saat ve yeri kontrol et.' : 'Could not cast the chart; check date, time and place.'); }
  };

  const line = (f: Ind, i: number) => (
    <View key={f.id + i} style={st.row}><P>{f.natal ? '◆ ' : ''}{f.text[L]}</P></View>
  );

  if (res) {
    const { r } = res;
    return (
      <View>
        <Sub>{res.label}</Sub>
        <H1>{L === 'tr' ? 'Ayrılık anı haritası' : 'Breakup-moment chart'}</H1>
        <BreakupBody r={r} L={L} />
        <Section title={L === 'tr' ? 'Ayrılık anının haritası' : 'The chart of that moment'}>
          <View style={{ alignItems: 'center' }}><Wheel chart={r.chart} size={Math.min(inner(760), 440)} /></View>
          <Sub style={{ marginTop: 8 }}>Regiomontanus · {L === 'tr' ? '1. ev ayrılan kişi, 7. ev ayrılığı yaşayan kişi' : '1st house: the one who left; 7th: the one left'}</Sub>
        </Section>
        <Sub style={{ marginBottom: 10 }}>{L === 'tr' ? 'Geleneksel (horary) kurallara dayanan bir kontrol listesidir; eğlence ve kişisel keşif amaçlıdır, kesin bir gelecek bilgisi değildir.' : 'A checklist based on traditional (horary) rules, for fun and self-discovery, not a certain forecast.'}</Sub>
        <Btn title={L === 'tr' ? 'Başka bir ayrılık' : 'Another breakup'} onPress={() => setRes(null)} />
      </View>
    );
  }

  return (
    <View>
      <H1>{L === 'tr' ? 'Ayrılık anı yorumu' : 'Breakup-moment reading'}</H1>
      <Sub style={{ marginBottom: 12 }}>{L === 'tr' ? 'Ayrılığın yaşandığı dakikanın haritası kurulur; kalıcı ayrılık, barışma ve üçüncü kişi göstergeleri tek tek kontrol edilir. Ayrılık anı, ilişkiyi bitiren konuşmanın ya da mesajın yaşandığı andır.' : 'A chart is cast for the minute the breakup happened, and the signs of a lasting split, of reconciling and of a third person are checked one by one. The moment is the conversation or message that ended it.'}</Sub>
      <Section>
        <Field label={L === 'tr' ? 'Ayrılık tarihi' : 'Date'} value={date} onChangeText={v => setDate(maskDate(v, date))} maxLength={10} error={dateProblem(date, L)} placeholder="14.03.2025" keyboardType="numbers-and-punctuation" />
        <Field label={L === 'tr' ? 'Ayrılık saati (yaklaşık da olur)' : 'Time (approximate is fine)'} value={time} onChangeText={v => setTime(maskTime(v, time))} maxLength={5} error={timeProblem(time, L)} placeholder="21:30" keyboardType="numbers-and-punctuation" />
        <Text style={st.label}>{L === 'tr' ? 'Ayrılığın yaşandığı yer' : 'Where it happened'}</Text>
        {!editPlace && place ? (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <P>{place.label}</P>
            <Btn kind="ghost" title={L === 'tr' ? 'Değiştir' : 'Change'} onPress={() => { setEditPlace(true); setQ(''); }} />
          </View>
        ) : (
          <View>
            <Field label="" value={q} onChangeText={setQ} placeholder={L === 'tr' ? 'Şehir ara' : 'Search a city'} />
            {results.map((p, i) => (
              <Pressable key={i} onPress={() => { setPlace(p); setEditPlace(false); setResults([]); }} style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line }}>
                <Text style={st.p}>{p.label}</Text>
                <Text style={st.sub}>{p.tz}</Text>
              </Pressable>
            ))}
          </View>
        )}
        {err ? <Text style={{ color: C.rose, marginBottom: 6 }}>{err}</Text> : null}
        <Btn title={L === 'tr' ? 'Haritayı kur ve yorumla' : 'Cast and read'} onPress={run} />
        <Sub style={{ marginTop: 8 }}>{L === 'tr' ? 'Saat ne kadar doğruysa yorum o kadar güvenilir olur; yükselen ve evler birkaç dakikada değişir.' : 'The more exact the time, the more reliable the reading; the Ascendant and houses shift within minutes.'}</Sub>
      </Section>
    </View>
  );
}
