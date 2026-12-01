// Uyum matrisi, arkadaşlık: dostluğun iki tarafın gözünden okunması.
import { L } from './base';
import { ARCANA } from './arcana';
import { FRIEND_SIDE, FriendSide } from './friendSide';

export interface FriendSideR extends FriendSide { name: string; n: number }
export interface FriendReading { sides: [FriendSideR, FriendSideR]; between: L; cooling: L; flow: L; same: L | null }

/** a/b: kişilerin kendi matrislerindeki kişilik (A) noktası; c: uyum matrisinin kıvılcım, öz ve sınav noktaları */
export function friendReading(a: { name: string; A: number }, b: { name: string; A: number }, c: { A: number; E: number; D: number }): FriendReading {
  const sx: FriendSideR = { name: a.name, n: a.A, ...FRIEND_SIDE[a.A] }, sy: FriendSideR = { name: b.name, n: b.A, ...FRIEND_SIDE[b.A] };
  const between: L = {
    tr: `${a.name} bu dostluktan ${sx.expect.tr} beklerken, ${b.name} ${sy.problem.tr}. ${b.name} ise ${sy.expect.tr} ararken, ${a.name} ${sx.problem.tr}. Arkadaşlıklar çoğu zaman büyük bir kavgayla değil, tam bu iki noktadaki küçük kırgınlıkların birikmesiyle zayıflar.`,
    en: `While ${a.name} expects ${sx.expect.en}, ${b.name} ${sy.problem.en}. And while ${b.name} looks for ${sy.expect.en}, ${a.name} ${sx.problem.en}. Friendships rarely end in one big fight; they wear down as small hurts pile up at exactly these two points.`,
  };
  const cooling: L = {
    tr: `Bir şeyler ters gittiğinde ilk işaretler farklı gelir: ${a.name} ${sx.cooling.tr}; ${b.name} ise ${sy.cooling.tr}. Bu işaretleri tanırsanız, mesafe kalıcı olmadan konuşabilirsiniz.`,
    en: `When something goes wrong, the first signs differ: ${a.name} ${sx.cooling.en}; ${b.name} ${sy.cooling.en}. If you recognise these signs, you can talk before the distance becomes permanent.`,
  };
  if (a.A === b.A) {
    between.tr = `${a.name} ve ${b.name} bu dostluktan aynı şeyi bekler: ${sx.expect.tr}. Sorun da aynı yerden çıkar: ikinizden biri ${sx.problem.tr}; diğeri de aynı eğilimi taşıdığı için bunu fark edip durduran olmaz.`;
    between.en = `${a.name} and ${b.name} want the same thing from this friendship: ${sx.expect.en}. Trouble comes from the same place too: one of you ${sx.problem.en}, and since the other shares the tendency, nobody notices and stops it.`;
    cooling.tr = `İkiniz de aynı biçimde uzaklaşırsınız: biriniz ${sx.cooling.tr}; diğeri de çoğu zaman aynısını yapar. Bu yüzden mesafeyi fark etmeniz uzun sürebilir, ilk işareti gören konuşmayı açsın.`;
    cooling.en = `You both drift away the same way: one of you ${sx.cooling.en}, and the other usually does the same. So the distance can go unnoticed for a long time; whoever sees the first sign should start the conversation.`;
  }
  const A = ARCANA[c.A], E = ARCANA[c.E], D = ARCANA[c.D];
  const flow: L = {
    tr: `Dostluğun seyri: sizi ilk başta ${A.name.tr} birbirinize yaklaştırır (${A.key.tr}). Zamanla bağınız asıl hâline, ${E.name.tr} enerjisine oturur (${E.key.tr}). Dostluğunuzu en çok sınayacak konu ${D.name.tr} ile gelir: ${D.key.tr}.`,
    en: `How it unfolds: at first ${A.name.en} brings you together (${A.key.en}). Over time the bond settles into its true form, ${E.name.en} (${E.key.en}). The thing that will test your friendship most comes with ${D.name.en}: ${D.key.en}.`,
  };
  const same = a.A === b.A
    ? { tr: `İkinizin kişilik noktası aynı (${ARCANA[a.A].name.tr}): birbirinizi aynada görür gibi anlarsınız, ama aynı kör noktayı paylaştığınız için o konuda birbirinizi uyaramayabilirsiniz.`, en: `You share the same personality point (${ARCANA[a.A].name.en}): you understand each other like a mirror, but since you share the same blind spot you may not warn each other about it.` }
    : null;
  return { sides: [sx, sy], between, cooling, flow, same };
}
