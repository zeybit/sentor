// Kader matrisi: kişiye özel "acı gerçekler" ve kombinasyon okumaları.
// Tek tek enerjilerin genel anlamı yerine, kişinin kendi sayılarının birbirine göre durumunu yorumlar.
import { L } from './base';
import { ARCANA } from './arcana';
import type { Truth } from './deepTypes';
import { TRUTH_A } from './truthA';
import { TRUTH_B } from './truthB';

export const TRUTH: Record<number, Truth> = { ...TRUTH_A, ...TRUTH_B };

export interface Insight { tech: L; title: L; text: L }
interface M { A: number; B: number; C: number; D: number; E: number; love: number; money: number; X: number; tail: number[]; personal: number; social: number; spiritual: number }

const nm = (n: number) => ARCANA[n].name;
const cap = (s: string, lang: 'tr' | 'en') => s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);

/** Kombinasyon okumaları: en özgül olanlar önce */
export function matrixInsights(m: M, ageNow?: { age: number; arcana: number; next?: { age: number; arcana: number } }): Insight[] {
  const out: Insight[] = [];
  const T = (n: number) => TRUTH[n];
  const ta = T(m.A), te = T(m.E);

  // 1) Görünen yüz ve öz
  if (ta && te) {
    out.push(m.A === m.E
      ? { tech: { tr: `Kişilik ${m.A} = Merkez ${m.E}`, en: `Personality ${m.A} = Centre ${m.E}` }, title: { tr: 'Dışın ile için aynı', en: 'Your outside matches your inside' },
          text: { tr: `Kişilik noktan ile merkezin aynı enerji (${nm(m.A).tr}). İnsanlar seni ${ta.facade.tr} olarak görür ve bu doğrudur; ama bu, saklanacak bir yerin de olmadığı anlamına gelir. ${te.truthE.tr}`, en: `Your personality point and centre share one energy (${nm(m.A).en}). People see you as ${ta.facade.en}, and they are right; but it also means you have nowhere to hide. ${te.truthE.en}` } }
      : { tech: { tr: `Kişilik ${m.A} · Merkez ${m.E}`, en: `Personality ${m.A} · Centre ${m.E}` }, title: { tr: 'İnsanların gördüğü ile sen', en: 'What people see vs. who you are' },
          text: { tr: `İnsanlar seni ${ta.facade.tr} sanır; oysa içeride ${te.core.tr}. Bu yüzden seni yakından tanımayanlar ne zaman yorulduğunu ya da gerçekte ne istediğini neredeyse hiç doğru tahmin edemez; sen de bunu söylemek yerine onların anlamasını beklersin.`, en: `People take you for ${ta.facade.en}; inside, you are ${te.core.en}. So those who don’t know you well almost never guess when you are tired or what you really want, and instead of saying it you wait for them to notice.` } });
  }

  // 2) Aşk ile karmik görev
  const inTail = m.tail.includes(m.love);
  if (T(m.love) && (m.love === m.D || inTail)) {
    out.push({ tech: { tr: `Aşk ${m.love} = ${m.love === m.D ? `Karmik görev ${m.D}` : `karmik kuyruk ${m.tail[2]}-${m.tail[1]}-${m.tail[0]}`}`, en: `Love ${m.love} = ${m.love === m.D ? `Karmic task ${m.D}` : `karmic tail ${m.tail[2]}-${m.tail[1]}-${m.tail[0]}`}` },
      title: { tr: 'Aşk senin sınav alanın', en: 'Love is your exam room' },
      text: { tr: `Aşk noktan, ${m.love === m.D ? 'bu hayattaki karmik görevinle' : 'karmik kuyruğundaki bir enerjiyle'} aynı: ${nm(m.love).tr}. İlişkiler senin için tesadüfi değil; dersini en çok partnerlerin üzerinden alırsın. ${T(m.love)!.truthTask.tr} Ders bitmeden aynı tip insanı farklı yüzlerle tekrar tekrar karşına çekmen bundandır.`, en: `Your love point shares an energy with ${m.love === m.D ? 'your karmic task' : 'your karmic tail'}: ${nm(m.love).en}. Relationships are not random for you; you learn your lesson mostly through partners. ${T(m.love)!.truthTask.en} That is why you keep attracting the same type in different faces until the lesson is done.` } });
  }

  // 3) Aşk ile para aynı kanal
  if (m.love === m.money) {
    out.push({ tech: { tr: `Aşk ${m.love} = Para ${m.money}`, en: `Love ${m.love} = Money ${m.money}` }, title: { tr: 'Aşk ve para aynı musluktan akıyor', en: 'Love and money flow from one tap' },
      text: { tr: `Aşk ve para noktan aynı enerji (${nm(m.love).tr}). Matris okumalarında bu, ikisinin birbirine bağlı çalıştığı anlamına gelir: ilişkin bozulduğunda işin ve paran da tıkanır, ilişkin yoluna girdiğinde para da açılır. Kötü giden bir ilişkiyi “işime odaklanırım” diyerek telafi etmeye çalışmak sende işe yaramaz.`, en: `Your love and money points share one energy (${nm(m.love).en}). In matrix readings this means the two work together: when your relationship breaks down your work and money stall too, and when it heals money opens up. Trying to compensate for a bad relationship by “focusing on work” doesn’t work for you.` } });
  }

  // 4) Aşk merkezle aynı
  if (m.love === m.E && T(m.love)) {
    out.push({ tech: { tr: `Aşk ${m.love} = Merkez ${m.E}`, en: `Love ${m.love} = Centre ${m.E}` }, title: { tr: 'İlişki senin için yan konu değil', en: 'A relationship is not a side topic for you' },
      text: { tr: `Aşk noktan merkezinle aynı (${nm(m.E).tr}). İlişki senin için kimliğinin bir parçası; yalnız kaldığın dönemlerde kendini eksik ya da “yarım” hissetmen tesadüf değil. Bu yüzden yanlış biriyle kalmayı yalnız kalmaya tercih etme riskin yüksek.`, en: `Your love point equals your centre (${nm(m.E).en}). A relationship is part of your identity; feeling incomplete when single is no accident. That is why you risk choosing the wrong person over being alone.` } });
  }

  // 5) Kalbin arzusu
  if (m.X === m.love || m.X === m.money) {
    const w = m.X === m.love ? { tr: 'aşk', en: 'love' } : { tr: 'para', en: 'money' };
    out.push({ tech: { tr: `Kalbin arzusu ${m.X} = ${cap(w.tr, 'tr')} ${m.X}`, en: `Heart’s desire ${m.X} = ${cap(w.en, 'en')} ${m.X}` }, title: { tr: 'En çok istediğin şey belli', en: 'What you want most is clear' },
      text: { tr: `Kalbinin arzusu ${w.tr} noktanla aynı enerji (${nm(m.X).tr}). İçten içe en çok istediğin şey ${w.tr} alanında; bu alanda bir şey eksik olduğunda başka hiçbir başarı seni tam doyurmaz. Bunu kendine itiraf etmeden yaptığın seçimler hep yarım kalır.`, en: `Your heart’s desire matches your ${w.en} point (${nm(m.X).en}). What you want most lies in ${w.en}; when something is missing there, no other success fully satisfies you. Choices made without admitting this always feel half-done.` } });
  }

  // 6) Tekrar eden enerji
  const pts: [string, number][] = [['A', m.A], ['B', m.B], ['C', m.C], ['D', m.D], ['E', m.E], ['love', m.love], ['money', m.money], ['X', m.X], ['personal', m.personal], ['social', m.social], ['spiritual', m.spiritual]];
  const count = new Map<number, number>();
  pts.forEach(([, n]) => count.set(n, (count.get(n) ?? 0) + 1));
  const top = [...count.entries()].filter(([, c]) => c >= 3).sort((a, b) => b[1] - a[1])[0];
  if (top && T(top[0])) {
    const [n, c] = top;
    out.push({ tech: { tr: `${n} ${nm(n).tr} · ${c} kez`, en: `${n} ${nm(n).en} · ${c} times` }, title: { tr: 'Matrisinin baskın sesi', en: 'Your matrix’s dominant voice' },
      text: { tr: `${nm(n).tr} matrisinin ana noktalarında ${c} kez çıkıyor. Bu enerjinin hem armağanı hem gölgesi hayatında normalden yüksek sesle çalışır. Kafanın içindeki cümle büyük ihtimalle şu: “${T(n)!.voice.tr}” Kararlarının çoğunu bu cümle verir; farkında olmadığın sürece.`, en: `${nm(n).en} appears ${c} times in your main points. Both its gift and its shadow run louder than usual in your life. The sentence in your head is likely: “${T(n)!.voice.en}” It makes most of your decisions, as long as you don’t notice it.` } });
  }

  // 7) Kuyruk kişilikte ya da merkezde
  const tailHit = m.tail.find(t => t === m.A || t === m.E);
  if (tailHit && !(m.love === tailHit && inTail)) {
    const where = tailHit === m.A ? { tr: 'kişilik noktanda', en: 'your personality point' } : { tr: 'merkezinde', en: 'your centre' };
    out.push({ tech: { tr: `Kuyruk ${m.tail[2]}-${m.tail[1]}-${m.tail[0]} · ${tailHit}`, en: `Tail ${m.tail[2]}-${m.tail[1]}-${m.tail[0]} · ${tailHit}` }, title: { tr: 'Geçmişten getirdiğin ders yüzünde', en: 'Your old lesson shows on your face' },
      text: { tr: `Karmik kuyruğundaki ${nm(tailHit).tr} ${where.tr} da var. Çözmen gereken ders sadece ara sıra karşına çıkan bir sınav değil; her gün taşıdığın, insanların sende ilk fark ettiği şey. ${T(tailHit)!.truthTask.tr}`, en: `${nm(tailHit).en} from your karmic tail also sits in ${where.en}. Your lesson is not an occasional test; it is something you carry daily, the first thing people notice. ${T(tailHit)!.truthTask.en}` } });
  }

  // 8) Şu anki yaş dönemi
  if (ageNow) {
    const a = ageNow.arcana;
    const hit = m.tail.includes(a) || a === m.D;
    const yrs = (x: number) => `${Math.floor(x)}${x % 1 ? `,${Math.round((x % 1) * 100)}` : ''}`;
    if (hit && T(a)) {
      out.push({ tech: { tr: `Şu anki dönem (${yrs(ageNow.age)} yaş): ${a} ${nm(a).tr}`, en: `Current period (age ${yrs(ageNow.age)}): ${a} ${nm(a).en}` }, title: { tr: 'Dersin en yoğun yılları şimdi', en: 'Your lesson’s most intense years are now' },
        text: { tr: `Yaş haritanda şu an içinde bulunduğun dönemin enerjisi ${nm(a).tr} ve bu enerji ${a === m.D ? 'karmik görevinle' : 'karmik kuyruğundakiyle'} aynı. Bu yıllar, ertelediğin dersin kapıyı en sert çaldığı dönem: ${T(a)!.truthTask.tr.charAt(0).toLocaleLowerCase('tr') + T(a)!.truthTask.tr.slice(1)}`, en: `The energy of your current age period is ${nm(a).en}, the same as ${a === m.D ? 'your karmic task' : 'one in your karmic tail'}. These are the years when the lesson you postponed knocks loudest: ${T(a)!.truthTask.en.charAt(0).toLowerCase() + T(a)!.truthTask.en.slice(1)}` } });
    } else if (ageNow.next && T(ageNow.next.arcana)) {
      const n = ageNow.next;
      out.push({ tech: { tr: `Şu an ${a} ${nm(a).tr} · ${yrs(n.age)} yaşından itibaren ${n.arcana} ${nm(n.arcana).tr}`, en: `Now ${a} ${nm(a).en} · from age ${yrs(n.age)}: ${n.arcana} ${nm(n.arcana).en}` }, title: { tr: 'Sıradaki dönemin uyarısı', en: 'A warning for your next period' },
        text: { tr: `Şu an ${nm(a).tr} döneminin içindesin; ${yrs(n.age)} yaşından itibaren ${nm(n.arcana).tr} dönemi başlıyor. O dönemde en çok şu kalıba dikkat et: ${T(n.arcana)!.truthA.tr.charAt(0).toLocaleLowerCase('tr') + T(n.arcana)!.truthA.tr.slice(1)}`, en: `You are in a ${nm(a).en} period now; from age ${yrs(n.age)} a ${nm(n.arcana).en} period begins. Watch this pattern most then: ${T(n.arcana)!.truthA.en.charAt(0).toLowerCase() + T(n.arcana)!.truthA.en.slice(1)}` } });
    }
  }
  return out;
}
