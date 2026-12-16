import React from 'react';
import { View } from 'react-native';
import { BreakupResult, Ind } from '../engine/breakup';
import { P, Section, Sub, st } from '../ui/kit';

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

