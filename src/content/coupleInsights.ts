// Uyum matrisi: iki kişinin kendi matrislerini birbirine göre okuyan "acı gerçekler".
// Genel enerji anlamları yerine, bu iki kişiye özgü eşleşmeler ve asimetriler.
import { L } from './base';
import { ARCANA } from './arcana';
import type { CoupleTruth } from './deepTypes';
import { COUPLE_TRUTH_A } from './coupleTruthA';
import { COUPLE_TRUTH_B } from './coupleTruthB';
import { TRUTH } from './matrixInsights';

export const COUPLE_TRUTH: Record<number, CoupleTruth> = { ...COUPLE_TRUTH_A, ...COUPLE_TRUTH_B };

interface PM { A: number; E: number; D: number; love: number; tail: number[] }
interface CM { E: number; D: number; love: number; money: number }
export interface Insight { tech: L; title: L; text: L }

/** Türkçe iyelik eki: Ayşe → Ayşe’nin, Can → Can’ın, Mert → Mert’in */
export function gen(name: string): string {
  const vs = name.toLocaleLowerCase('tr').match(/[aeıioöuü]/g);
  const last = vs ? vs[vs.length - 1] : 'e';
  const h = 'aı'.includes(last) ? 'ı' : 'ei'.includes(last) ? 'i' : 'ou'.includes(last) ? 'u' : 'ü';
  const endsVowel = /[aeıioöuü]$/i.test(name);
  return `${name}’${endsVowel ? 'n' : ''}${h}n`;
}
const nm = (n: number) => ARCANA[n].name;
const low = (s: string) => s.charAt(0).toLocaleLowerCase('tr') + s.slice(1);
const lowE = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function coupleInsights(a: PM, b: PM, c: CM, an: string, bn: string): Insight[] {
  const out: Insight[] = [];
  const P = [{ m: a, n: an }, { m: b, n: bn }];

  // 1) Kim kimde aradığını buluyor (asimetri)
  const finds = (x: PM, y: PM) => (x.love === y.A ? 'A' : x.love === y.E ? 'E' : null);
  const ab = finds(a, b), ba = finds(b, a);
  if (ab && ba) {
    out.push({ tech: { tr: `${an} aşk ${a.love} ↔ ${bn} aşk ${b.love}`, en: `${an} love ${a.love} ↔ ${bn} love ${b.love}` }, title: { tr: 'İkiniz de aradığınızı karşınızda buluyorsunuz', en: 'You both find what you seek in each other' },
      text: { tr: `${gen(an)} aşk noktası ${gen(bn)} ${ab === 'A' ? 'kişiliğiyle' : 'merkeziyle'}, ${gen(bn)} aşk noktası da ${gen(an)} ${ba === 'A' ? 'kişiliğiyle' : 'merkeziyle'} aynı. Bu nadir bir karşılıklılık: ikiniz de karşınızdakinde tam aradığınız enerjiyi görüyorsunuz. Acı tarafı şu: birbirinizi bu kadar “doğru” bulduğunuz için sorunları görmezden gelmeye, ayrılığı düşünülemez saymaya yatkınsınız.`,
        en: `${an}’s love point matches ${bn}’s ${ab === 'A' ? 'personality' : 'centre'}, and ${bn}’s love point matches ${an}’s ${ba === 'A' ? 'personality' : 'centre'}. A rare mutuality: you both see exactly the energy you look for. The hard part: because you find each other so “right”, you tend to ignore problems and treat a breakup as unthinkable.` } });
  } else if (ab || ba) {
    const [x, y, w] = ab ? [an, bn, ab] : [bn, an, ba!];
    const n = ab ? a.love : b.love;
    out.push({ tech: { tr: `${x} aşk ${n} = ${y} ${w === 'A' ? 'kişilik' : 'merkez'} ${n}`, en: `${x} love ${n} = ${y} ${w === 'A' ? 'personality' : 'centre'} ${n}` }, title: { tr: 'İlişkiye daha çok yatırım yapan taraf', en: 'The one who invests more' },
      text: { tr: `${gen(x)} aşk noktası (${nm(n).tr}) ${gen(y)} ${w === 'A' ? 'kişiliğiyle' : 'merkeziyle'} aynı: ${x}, ${y} için “tam aradığım” der. Aynı eşleşme ters yönde yok. Bu yüzden ilişki ${x} için daha erken ve daha derin başlar; ${x} daha çok verir, ${y} daha rahat davranır. Bu dengesizlik konuşulmadıkça ${x} zamanla kırgınlık biriktirir.`,
        en: `${x}’s love point (${nm(n).en}) matches ${y}’s ${w === 'A' ? 'personality' : 'centre'}: ${x} sees in ${y} exactly what they look for. The reverse match is missing. So the relationship starts earlier and deeper for ${x}; ${x} gives more, ${y} stays more relaxed. Unless this imbalance is talked about, ${x} slowly builds resentment.` } });
  }

  // 2) Birinin karmik görevi diğerinin kişiliği
  for (const [p, q] of [[P[0], P[1]], [P[1], P[0]]]) {
    if (p.m.D === q.m.A && TRUTH[p.m.D]) out.push({ tech: { tr: `${p.n} karmik görev ${p.m.D} = ${q.n} kişilik ${q.m.A}`, en: `${p.n} karmic task ${p.m.D} = ${q.n} personality ${q.m.A}` }, title: { tr: `${q.n}, ${gen(p.n)} dersini her gün hatırlatıyor`, en: `${q.n} reminds ${p.n} of the lesson every day` },
      text: { tr: `${gen(p.n)} bu hayattaki karmik görevi (${nm(p.m.D).tr}), ${gen(q.n)} en doğal hâli. ${q.n} hiçbir şey yapmasa bile ${p.n} onun yanında kendi dersiyle, yani ${ARCANA[p.m.D].key.tr} konusuyla yüzleşir. ${gen(q.n)} rahatça yaptığı şey, ${gen(p.n)} yıllardır kaçtığı şeydir. Bu yüzden ${p.n} için ${gen(q.n)} en sevimli hâli, aynı zamanda onu en çok zorlayan şeydir.`,
        en: `${p.n}’s karmic task in this life (${nm(p.m.D).en}) is ${q.n}’s natural state. Even when ${q.n} does nothing, ${p.n} faces their own lesson next to them: ${ARCANA[p.m.D].key.en}. What ${q.n} does with ease is what ${p.n} has avoided for years. That is why, for ${p.n}, ${q.n}’s most lovable side is also what challenges them most.` } });
  }

  // 3) İlişkinin özü birinin karmik kuyruğunda
  for (const p of P) if (p.m.tail.includes(c.E) && TRUTH[c.E]) {
    out.push({ tech: { tr: `İlişkinin özü ${c.E} · ${gen(p.n)} kuyruğu ${p.m.tail[2]}-${p.m.tail[1]}-${p.m.tail[0]}`, en: `Relationship core ${c.E} · ${p.n}’s tail ${p.m.tail[2]}-${p.m.tail[1]}-${p.m.tail[0]}` }, title: { tr: `Bu ilişki ${gen(p.n)} karmik dersi`, en: `This relationship is ${p.n}’s karmic lesson` },
      text: { tr: `İlişkinizin özündeki enerji (${nm(c.E).tr}), ${gen(p.n)} karmik kuyruğunda da var. Bu bağ ${p.n} için tesadüf değil: çözmesi gereken eski düğümü tam önüne koyuyor. ${p.n} için bu ilişki hem en öğretici hem en yorucu olanıdır; ders öğrenilmeden ayrılık da çözüm olmaz, aynı tema bir sonraki ilişkide geri gelir.`,
        en: `The energy at the core of your relationship (${nm(c.E).en}) is also in ${p.n}’s karmic tail. This bond is no accident for ${p.n}: it puts the old knot right in front of them. For ${p.n} this relationship is both the most instructive and the most exhausting; a breakup without learning the lesson solves nothing, the theme returns in the next relationship.` } });
  }

  // 4) İlişkinin sınavı birinin merkezinden geliyor
  for (const p of P) if (c.D === p.m.E) {
    out.push({ tech: { tr: `İlişkinin sınavı ${c.D} = ${p.n} merkez ${p.m.E}`, en: `Relationship test ${c.D} = ${p.n} centre ${p.m.E}` }, title: { tr: `Krizlerin kaynağı ${gen(p.n)} doğası`, en: `The crises spring from ${p.n}’s nature` },
      text: { tr: `İlişkinizin sınav noktası (${nm(c.D).tr}), ${gen(p.n)} merkeziyle aynı. Krizlerin çoğu dışarıdan değil, ${gen(p.n)} en rahat olduğu hâlden doğar. ${p.n} bunu değiştirmedikçe sınav da değişmez; karşı taraf ne kadar uyum sağlarsa sağlasın aynı kavga farklı konularla geri gelir.`,
        en: `Your relationship’s test point (${nm(c.D).en}) equals ${p.n}’s centre. Most crises come not from outside but from the state ${p.n} is most comfortable in. Until ${p.n} changes this, the test won’t change; however much the other adapts, the same fight returns with new topics.` } });
  }

  // 5) Birinin aradığı enerji diğerinin karmik kuyruğunda
  for (const [p, q] of [[P[0], P[1]], [P[1], P[0]]]) {
    if (q.m.tail.includes(p.m.love) && !out.some(o => o.tech.tr.includes('kuyruğu'))) out.push({ tech: { tr: `${p.n} aşk ${p.m.love} · ${gen(q.n)} kuyruğu`, en: `${p.n} love ${p.m.love} · ${q.n}’s tail` }, title: { tr: `${p.n}, ${gen(q.n)} en zor tarafına çekiliyor`, en: `${p.n} is drawn to ${q.n}’s hardest side` },
      text: { tr: `${gen(p.n)} aşkta aradığı enerji (${nm(p.m.love).tr}), ${gen(q.n)} karmik kuyruğunda. Yani ${p.n}, ${gen(q.n)} henüz çözmediği, en kırılgan tarafına âşık oluyor. ${q.n} bu tarafla barıştıkça ilişki güçlenir; barışmadıkça ${p.n} sevdiği şeyin acısını da birlikte yaşar.`,
        en: `The energy ${p.n} seeks in love (${nm(p.m.love).en}) sits in ${q.n}’s karmic tail. ${p.n} falls for the most fragile, unresolved side of ${q.n}. As ${q.n} makes peace with it the bond strengthens; otherwise ${p.n} lives the pain of what they love too.` } });
  }

  // 6) Aynı merkez: ayna ilişkisi
  if (a.E === b.E && TRUTH[a.E]) out.push({ tech: { tr: `${an} merkez ${a.E} = ${bn} merkez ${b.E}`, en: `${an} centre ${a.E} = ${bn} centre ${b.E}` }, title: { tr: 'Ayna ilişkisi', en: 'A mirror relationship' },
    text: { tr: `İkinizin merkezi aynı enerji (${nm(a.E).tr}). Birbirinizi açıklamaya gerek kalmadan anlarsınız; ama aynı konfor alanını paylaştığınız için aynı tuzağa ikiniz birden düşersiniz ve sizi oradan çekip çıkaracak kimse olmaz. Biriniz bu rahatlığı bozmaya kalktığında diğeriniz bunu ihanet gibi algılar; bu yüzden ikiniz de büyümeyi birbirinize rağmen değil, birlikte ve aynı anda göze almak zorundasınız.`,
      en: `Your centres share one energy (${nm(a.E).en}). You understand each other without explaining; but sharing the same comfort zone, you fall into the same trap together with no one to pull you out. When one of you tries to break that comfort, the other takes it as betrayal; so you have to risk growing together and at the same time, not despite each other.` } });

  // 7) Aynı aşk noktası
  if (a.love === b.love && TRUTH[a.love]) out.push({ tech: { tr: `${an} aşk ${a.love} = ${bn} aşk ${b.love}`, en: `${an} love ${a.love} = ${bn} love ${b.love}` }, title: { tr: 'Aynı kalıbı ikiniz birden taşıyorsunuz', en: 'You both carry the same pattern' },
    text: { tr: `İkinizin aşk noktası aynı (${nm(a.love).tr}). Aşkta aynı şeyi arıyor, aynı yerden kırılıyorsunuz. Bu, ilişkideki tekrar eden kalıbın iki kat güçlü çalışması demek: biriniz kalıba düştüğünde diğeriniz onu durdurmak yerine aynı kalıpla cevap verir. Kişisel matrislerinizdeki “Aşkta tekrar eden kalıbın” bölümü ikiniz için de aynı şeyi anlatıyor; onu birlikte okuyun.`,
      en: `Your love points are the same (${nm(a.love).en}). You seek the same thing and break in the same place. The recurring pattern runs twice as strong: when one of you falls into it, the other answers with the same pattern instead of stopping it. The “recurring love pattern” in your personal matrices says the same for both of you; read it together.` } });

  // 8) İlişkide aşk ve ortak para aynı kanal
  if (c.love === c.money) out.push({ tech: { tr: `Uyum aşk ${c.love} = ortak para ${c.money}`, en: `Couple love ${c.love} = shared money ${c.money}` }, title: { tr: 'Aranızdaki sevgi ve para aynı musluktan akıyor', en: 'Your love and money flow from one tap' },
    text: { tr: `Uyum matrisinizde aşk ve ortak para noktası aynı enerji (${nm(c.love).tr}). Aranız bozulduğunda ortak paranız ve işleriniz de tıkanır; para konusundaki bir kavga da doğrudan sevgiye yansır. “Para başka, duygular başka” diyerek bu ikisini ayırmaya çalışmak sizde işe yaramaz.`,
      en: `In your compatibility matrix love and shared money are the same energy (${nm(c.love).en}). When things sour between you, shared money and work stall too; a fight about money hits love directly. Saying “money is one thing, feelings another” doesn’t work for you.` } });

  return out;
}
