import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { useStore } from '../store';
import { HOUSE_SYSTEMS, HouseSystem, Zodiac } from '../engine/astro';
import BirthForm, { searchPlaces, Place } from '../ui/BirthForm';
import { Btn, Chips, Field, H1, Notice, P, Section, Sub, st } from '../ui/kit';
import { C, ThemeMode } from '../theme';
import { T2S } from '../i18n2';
import { DAILY_SUPPORTED, syncDaily } from '../native/daily';

export default function SettingsScreen({ onDone }: { onDone: () => void }) {
  const { s, lang, setLang, hs, setHs, zodiac, setZodiac, theme, setTheme, showAsteroids, setShowAsteroids, here, setHere,
    people, activeId, setActiveId, setProfile, addPerson, removePerson, daily, setDaily, chart, profile } = useStore();
  const [dailyMsg, setDailyMsg] = useState<string | null>(null);
  const t = T2S[lang];
  const [editId, setEditId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  useEffect(() => { if (!saved) return; const id = setTimeout(() => setSaved(null), 3500); return () => clearTimeout(id); }, [saved]);
  const [removed, setRemoved] = useState<{ p: typeof people[number]; wasActive: boolean } | null>(null);
  useEffect(() => { if (!removed) return; const id = setTimeout(() => setRemoved(null), 8000); return () => clearTimeout(id); }, [removed]);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const timer = useRef<any>(null);
  useEffect(() => {
    if (q.trim().length < 2) { setResults([]); return; }
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => setResults(await searchPlaces(q.trim(), lang)), 400);
    return () => clearTimeout(timer.current);
  }, [q]);
  const editing = people.find(p => p.id === editId) ?? null;

  return (
    <View>
      <H1>{s.settings}</H1>

      <Section title={t.people}>
        {removed ? <Notice text={lang === 'tr' ? `${removed.p.name || 'Kişi'} silindi.` : `${removed.p.name || 'Person'} removed.`} action={lang === 'tr' ? 'Geri al' : 'Undo'}
          onAction={() => { const { id, ...rest } = removed.p; const np = addPerson(rest); if (removed.wasActive) setActiveId(np.id); setRemoved(null); }} /> : null}
        {people.map(p => (
          <View key={p.id} style={[st.row, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
            <Pressable style={{ flex: 1 }} onPress={() => setActiveId(p.id)} accessibilityRole="button">
              <Text style={[st.p, { fontWeight: p.id === activeId ? '700' : '400' }]}>{p.name || '—'}{p.id === activeId ? `, ${t.active}` : ''}</Text>
              <Text style={st.sub}>{String(p.birth.day).padStart(2, '0')}.{String(p.birth.month).padStart(2, '0')}.{p.birth.year}, {p.place}</Text>
            </Pressable>
            <Pressable onPress={() => setEditId(p.id)} hitSlop={8} accessibilityRole="button"><Text style={{ color: C.rose }}>{t.edit}</Text></Pressable>
            {people.length > 1 ? <Pressable onPress={() => { setRemoved({ p, wasActive: p.id === activeId }); removePerson(p.id); }} hitSlop={8} accessibilityRole="button" accessibilityLabel={`${t.remove}: ${p.name}`}><Text style={{ color: C.danger }}>{t.remove}</Text></Pressable> : null}
          </View>
        ))}
        {saved ? <Notice text={saved} /> : null}
        <Btn kind="ghost" title={t.addPerson} onPress={() => setAdding(true)} />
        <Modal visible={!!editing || adding} transparent animationType="fade" onRequestClose={() => { setEditId(null); setAdding(false); }}>
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <View style={{ width: '100%', maxWidth: 520, maxHeight: '92%', backgroundColor: C.bg, borderRadius: 20, borderWidth: 1, borderColor: C.line, overflow: 'hidden' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 16, paddingBottom: 8 }}>
                <Text style={{ flex: 1, fontSize: 20, color: C.ink, fontWeight: '600' }}>{editing ? (lang === 'tr' ? `${editing.name || 'Kişi'} düzenle` : `Edit ${editing.name || 'person'}`) : t.addPerson}</Text>
                <Pressable onPress={() => { setEditId(null); setAdding(false); }} accessibilityRole="button" accessibilityLabel={lang === 'tr' ? 'Kapat' : 'Close'} hitSlop={10} style={{ padding: 6 }}>
                  <Text style={{ fontSize: 22, color: C.sub }}>✕</Text>
                </Pressable>
              </View>
              <ScrollView contentContainerStyle={{ padding: 18, paddingTop: 4 }} keyboardShouldPersistTaps="handled">
                {editing ? <BirthForm key={editing.id} initial={editing} submitLabel={t.save} onSubmit={v => { setProfile({ ...v, id: editing.id }); setEditId(null); setSaved(lang === 'tr' ? `✓ ${v.name || 'Kişi'} güncellendi` : `✓ ${v.name || 'Person'} updated`); }} />
                  : adding ? <BirthForm submitLabel={t.save} onSubmit={v => { const np = addPerson(v); setActiveId(np.id); setAdding(false); setSaved(lang === 'tr' ? `✓ ${v.name || 'Kişi'} eklendi` : `✓ ${v.name || 'Person'} added`); }} /> : null}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </Section>

      <Section title={lang === 'tr' ? 'Sabah özeti' : 'Morning summary'}>
        {DAILY_SUPPORTED ? (
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Switch value={daily.on} accessibilityLabel={lang === 'tr' ? 'Sabah özeti bildirimi' : 'Morning summary notification'}
                onValueChange={async on => {
                  const next = { ...daily, on }; setDaily(next);
                  const r = await syncDaily(chart, lang, profile?.name, next);
                  if (r === 'denied') { setDaily({ ...next, on: false }); setDailyMsg(lang === 'tr' ? 'Bildirim izni verilmedi. Telefonun ayarlarından Gökyüzü Haritam için bildirimlere izin verebilirsin.' : 'Notification permission was not granted. You can allow it in your phone’s settings.'); }
                  else setDailyMsg(null);
                }} />
              <P style={{ flex: 1 }}>{lang === 'tr' ? 'Her sabah haritana göre günün kısa özeti bildirim olarak gelsin.' : 'Get a short summary of your day, based on your chart, every morning.'}</P>
            </View>
            {daily.on ? (
              <View style={{ marginTop: 10 }}>
                <Sub>{lang === 'tr' ? 'Saat' : 'Time'}</Sub>
                <Chips items={[[7, 0], [7, 30], [8, 0], [8, 30], [9, 0], [10, 0]].map(([h, m]) => ({ key: `${h}:${m}`, label: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` }))}
                  value={`${daily.h}:${daily.m}`} onChange={k => { const [h, m] = k.split(':').map(Number); setDaily({ ...daily, h, m }); }} />
              </View>
            ) : null}
            {dailyMsg ? <Notice tone="warn" text={dailyMsg} /> : null}
            <Sub style={{ marginTop: 8 }}>{lang === 'tr' ? 'Ana ekran widget’ı: telefonunun ana ekranına uzun bas, widget ekle ve “Gökyüzü Haritam”ı seç.' : 'Home screen widget: long-press your home screen, add a widget and pick “Gökyüzü Haritam”.'}</Sub>
          </View>
        ) : <P>{lang === 'tr' ? 'Sabah özeti bildirimi ve ana ekran widget’ı telefon uygulamasında çalışır.' : 'The morning notification and home screen widget work in the phone app.'}</P>}
      </Section>
      <Section title={s.language}>
        <Chips items={[{ key: 'tr', label: 'Türkçe' }, { key: 'en', label: 'English' }]} value={lang} onChange={setLang} />
      </Section>
      <Section title={t.theme}>
        <Chips<ThemeMode> items={[{ key: 'light', label: t.light }, { key: 'dark', label: t.dark }]} value={theme} onChange={setTheme} />
      </Section>
      <Section title={s.houseSystem}>
        <Chips<HouseSystem> items={HOUSE_SYSTEMS.map(k => ({ key: k, label: s.hsNames[k] }))} value={hs} onChange={setHs} />
      </Section>
      <Section title={t.zodiac}>
        <Chips<Zodiac> items={[{ key: 'tropical', label: t.tropical }, { key: 'sidereal', label: t.sidereal }]} value={zodiac} onChange={setZodiac} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Switch value={showAsteroids} onValueChange={setShowAsteroids} trackColor={{ true: C.rose, false: C.line }} />
          <P style={{ flex: 1 }}>{t.asteroids}</P>
        </View>
      </Section>
      <Section title={t.location}>
        <Sub style={{ marginBottom: 8 }}>{here ? here.label : `${t.useBirth}`}</Sub>
        <Field label="" value={q} onChangeText={setQ} placeholder={s.searchCity} />
        {results.map((r, i) => (
          <Pressable key={i} onPress={() => { setHere(r); setQ(''); setResults([]); }} style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.line }}>
            <Text style={st.p}>{r.label}</Text><Text style={st.sub}>{r.tz}</Text>
          </Pressable>
        ))}
        {here ? <Btn kind="ghost" title={t.useBirth} onPress={() => setHere(null)} /> : null}
      </Section>

      <Section title={s.about}>
        <P>{s.aboutText}</P>
      </Section>
      {confirmReset ? (
        <Section>
          <P>{lang === 'tr' ? 'Kayıtlı tüm kişiler ve ayarlar silinecek. Emin misin?' : 'All saved people and settings will be deleted. Are you sure?'}</P>
          <Btn title={s.resetAll} onPress={() => { setProfile(null); setConfirmReset(false); }} />
          <Btn kind="ghost" title={lang === 'tr' ? 'Vazgeç' : 'Cancel'} onPress={() => setConfirmReset(false)} />
        </Section>
      ) : <Btn kind="ghost" title={s.resetAll} onPress={() => setConfirmReset(true)} />}
    </View>
  );
}
