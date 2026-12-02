// Uyum matrisi, arkadaşlık / iş ortaklığı / ebeveyn-çocuk: bağın iki tarafın gözünden okunması.
import { L } from './base';
import { ARCANA } from './arcana';
import { FRIEND_SIDE, FriendSide } from './friendSide';
import { BIZ_SIDE } from './bizSide';
import { PARENT_SIDE, CHILD_SIDE } from './familySide';

export type SideKind = 'friend' | 'business' | 'family';
export interface SideLabels { tag: L; role: L; expect: L; gift: L }
export interface FriendSideR extends FriendSide { name: string; n: number; labels: SideLabels }
export interface FriendReading { title: L; intro: L; sides: [FriendSideR, FriendSideR]; between: L; cooling: L; coolTitle: L; flow: L; flowTitle: L; same: L | null }
const l = (tr: string, en: string): L => ({ tr, en });

const LBL: Record<'friend' | 'business' | 'parent' | 'child', SideLabels> = {
  friend: { tag: l('kişilik noktası', 'personality point'), role: l('Arkadaş olarak nasıl biri?', 'What kind of friend?'), expect: l('Arkadaşından beklediği', 'What they expect from a friend'), gift: l('Hayatına kattığı', 'What they bring to your life') },
  business: { tag: l('maddi dünya noktası', 'material-world point'), role: l('Ortak olarak nasıl biri?', 'What kind of partner?'), expect: l('Ortağından beklediği', 'What they expect from a partner'), gift: l('İşe kattığı', 'What they bring to the business') },
  parent: { tag: l('ebeveyn · kişilik noktası', 'parent · personality point'), role: l('Ebeveyn olarak nasıl biri?', 'What kind of parent?'), expect: l('Çocuğundan beklediği', 'What they expect from their child'), gift: l('Çocuğuna kattığı', 'What they give their child') },
  child: { tag: l('evlat · kişilik noktası', 'child · personality point'), role: l('Evlat olarak nasıl biri?', 'What kind of child?'), expect: l('Ebeveyninden beklediği', 'What they need from their parent'), gift: l('Ebeveyninin hayatına kattığı', 'What they bring to their parent’s life') },
};
const WORD: Record<SideKind, { from: L; endTr: string; endEn: string; cool: L; flow: L; bond: L; intro: L }> = {
  friend: { from: l('bu dostluktan', 'from this friendship'), endTr: 'Arkadaşlıklar çoğu zaman büyük bir kavgayla değil, tam bu iki noktadaki küçük kırgınlıkların birikmesiyle zayıflar.', endEn: 'Friendships rarely end in one big fight; they wear down as small hurts pile up at exactly these two points.', cool: l('Dostluk soğurken', 'When the friendship cools'), flow: l('Dostluk nasıl ilerler?', 'How does it unfold?'), bond: l('Dostluğun', 'The friendship’s'),
    intro: l('Aynı dostluk iki taraf için farklı yaşanır. Burada her kişinin kendi matrisindeki kişilik noktası okunur: arkadaş olarak nasıl biri olduğu, arkadaşından ne beklediği, dostluğa ne kattığı ve hangi sorunu yaşatabileceği.', 'The same friendship is lived differently by each side. Here each person’s own personality point is read: what kind of friend they are, what they expect, what they bring and what trouble they may cause.') },
  business: { from: l('bu ortaklıktan', 'from this partnership'), endTr: 'Ortaklıklar çoğu zaman tek bir büyük zararla değil, bu iki noktada konuşulmadan geçiştirilen küçük hesaplarla bozulur.', endEn: 'Partnerships rarely break over one big loss; they break over small accounts left unspoken at exactly these two points.', cool: l('Ortaklık bozulurken', 'When the partnership breaks down'), flow: l('Ortaklık nasıl ilerler?', 'How does it unfold?'), bond: l('Ortaklığın', 'The partnership’s'),
    intro: l('Aynı ortaklık iki taraf için farklı yaşanır. Burada her kişinin kendi matrisindeki maddi dünya noktası, yani parayla ve işle kurduğu ilişki okunur: ortak olarak nasıl biri olduğu, ortağından ne beklediği, işe ne kattığı ve hangi sorunu yaşatabileceği.', 'The same partnership is lived differently by each side. Here each person’s own material-world point, their relationship with money and work, is read: what kind of partner they are, what they expect, what they bring and what trouble they may cause.') },
  family: { from: l('bu bağdan', 'from this bond'), endTr: 'Aile içindeki mesafe çoğu zaman tek bir olaydan değil, yıllarca tam bu iki noktada söylenmeden kalan beklentilerden doğar.', endEn: 'Distance in a family rarely comes from one event; it grows from expectations left unsaid for years at exactly these two points.', cool: l('Aranız açılırken', 'When you drift apart'), flow: l('Bağınız nasıl ilerler?', 'How does the bond unfold?'), bond: l('Bağın', 'The bond’s'),
    intro: l('Aynı aile bağı ebeveyn ve evlat için farklı yaşanır. Burada her kişinin kendi matrisindeki kişilik noktası okunur: büyük olanın ebeveyn, küçük olanın evlat olarak nasıl biri olduğu, birbirinden ne beklediği, ne kattığı ve hangi sorunu yaşatabileceği.', 'The same family bond is lived differently by parent and child. Here each person’s own personality point is read: what kind of parent the older one is and what kind of child the younger one is, what they expect, what they bring and what trouble they may cause.') },
};

/** a/b: kişiler ve kendi matrislerindeki ilgili nokta (arkadaşlık ve aile: A, iş: C); aile türünde a ebeveyn (büyük), b evlattır. c: uyum matrisinin kıvılcım, öz ve sınav noktaları */
export function sideReading(kind: SideKind, a: { name: string; n: number }, b: { name: string; n: number }, c: { A: number; E: number; D: number }): FriendReading {
  const ta = kind === 'business' ? BIZ_SIDE : kind === 'family' ? PARENT_SIDE : FRIEND_SIDE;
  const tb = kind === 'business' ? BIZ_SIDE : kind === 'family' ? CHILD_SIDE : FRIEND_SIDE;
  const la = LBL[kind === 'family' ? 'parent' : kind], lb = LBL[kind === 'family' ? 'child' : kind];
  const sx: FriendSideR = { name: a.name, n: a.n, labels: la, ...ta[a.n] }, sy: FriendSideR = { name: b.name, n: b.n, labels: lb, ...tb[b.n] };
  const w = WORD[kind];
  const between: L = {
    tr: `${a.name} ${w.from.tr} ${sx.expect.tr} beklerken, ${b.name} ${sy.problem.tr}. ${b.name} ise ${sy.expect.tr} ararken, ${a.name} ${sx.problem.tr}. ${w.endTr}`,
    en: `While ${a.name} expects ${sx.expect.en}, ${b.name} ${sy.problem.en}. And while ${b.name} looks for ${sy.expect.en}, ${a.name} ${sx.problem.en}. ${w.endEn}`,
  };
  const cooling: L = {
    tr: `Bir şeyler ters gittiğinde ilk işaretler farklı gelir: ${a.name} ${sx.cooling.tr}; ${b.name} ise ${sy.cooling.tr}. Bu işaretleri tanırsanız, mesafe kalıcı olmadan konuşabilirsiniz.`,
    en: `When something goes wrong, the first signs differ: ${a.name} ${sx.cooling.en}; ${b.name} ${sy.cooling.en}. If you recognise these signs, you can talk before the distance becomes permanent.`,
  };
  const sameText = kind !== 'family' && a.n === b.n;
  if (sameText) {
    between.tr = `${a.name} ve ${b.name} ${w.from.tr} aynı şeyi bekler: ${sx.expect.tr}. Sorun da aynı yerden çıkar: ikinizden biri ${sx.problem.tr}; diğeri de aynı eğilimi taşıdığı için bunu fark edip durduran olmaz.`;
    between.en = `${a.name} and ${b.name} want the same thing ${w.from.en}: ${sx.expect.en}. Trouble comes from the same place too: one of you ${sx.problem.en}, and since the other shares the tendency, nobody notices and stops it.`;
    cooling.tr = `İkiniz de aynı biçimde uzaklaşırsınız: biriniz ${sx.cooling.tr}; diğeri de çoğu zaman aynısını yapar. Bu yüzden mesafeyi fark etmeniz uzun sürebilir, ilk işareti gören konuşmayı açsın.`;
    cooling.en = `You both drift away the same way: one of you ${sx.cooling.en}, and the other usually does the same. So the distance can go unnoticed for a long time; whoever sees the first sign should start the conversation.`;
  }
  const A = ARCANA[c.A], E = ARCANA[c.E], D = ARCANA[c.D];
  const flow: L = {
    tr: `${w.bond.tr} seyri: sizi ilk başta ${A.name.tr} birbirinize yaklaştırır (${A.key.tr}). Zamanla bağınız asıl hâline, ${E.name.tr} enerjisine oturur (${E.key.tr}). Sizi en çok sınayacak konu ${D.name.tr} ile gelir: ${D.key.tr}.`,
    en: `${w.bond.en} course: at first ${A.name.en} brings you together (${A.key.en}). Over time the bond settles into its true form, ${E.name.en} (${E.key.en}). What will test you most comes with ${D.name.en}: ${D.key.en}.`,
  };
  const pt = kind === 'business' ? l('maddi dünya noktası', 'material-world point') : l('kişilik noktası', 'personality point');
  const same = sameText
    ? { tr: `İkinizin ${pt.tr} aynı (${ARCANA[a.n].name.tr}): birbirinizi aynada görür gibi anlarsınız, ama aynı kör noktayı paylaştığınız için o konuda birbirinizi uyaramayabilirsiniz.`, en: `You share the same ${pt.en} (${ARCANA[a.n].name.en}): you understand each other like a mirror, but since you share the same blind spot you may not warn each other about it.` }
    : null;
  return { title: l(`${a.name} ve ${b.name} gözünden`, `Through ${a.name}’s and ${b.name}’s eyes`), intro: w.intro, sides: [sx, sy], between, cooling, coolTitle: w.cool, flow, flowTitle: w.flow, same };
}
