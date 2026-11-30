// Sinastri için ünlü dizi/film çiftleri ve ikilileri (kurgusal karakterler).
// Her çiftin dört alandaki profili (0–100): [çekim/enerji, duygusal bağ, iletişim, uzun vade/sadakat].
// İkilinin sinastri puanlarının dağılımına en yakın profil seçilir: hem düzey hem de "hangi alan güçlü, hangisi zayıf" biçimi önemlidir.
import type { L, Lang } from './base';

const l = (tr: string, en: string): L => ({ tr, en });
export type Bond = 'love' | 'friend';
export type Dims = [number, number, number, number];
export interface FamousPair { names: string; from: L; dims: Dims; why: L }

export const LOVE_PAIRS: FamousPair[] = [
  { names: 'Jim & Pam', from: l('The Office (dizi)', 'The Office (TV)'), dims: [55, 85, 90, 90],
    why: l('Önce yakın arkadaş, sonra sevgili: şakalaşma, sessiz destek ve sabırla büyüyen bir aşk.', 'Friends first, then lovers: jokes, quiet support and a love that grows with patience.') },
  { names: 'Monica & Chandler', from: l('Friends (dizi)', 'Friends (TV)'), dims: [60, 85, 80, 92],
    why: l('Dostluktan doğan, şakayla dengelenen, güvenli ve kalıcı bir ilişki.', 'Born from friendship, balanced by humour, safe and lasting.') },
  { names: 'Ross & Rachel', from: l('Friends (dizi)', 'Friends (TV)'), dims: [85, 80, 45, 55],
    why: l('Yıllarca süren güçlü bir çekim ama yanlış anlamalar ve kötü zamanlama; "ara vermiştik" tartışması hâlâ konuşulur.', 'Years of strong pull, but misunderstandings and bad timing; the “we were on a break” fight is still debated.') },
  { names: 'Noah & Allie', from: l('Not Defteri (film)', 'The Notebook (film)'), dims: [95, 90, 45, 85],
    why: l('Farklı dünyalara ve yıllara rağmen sönmeyen bir tutku; tartışsalar da birbirlerinden kopamazlar.', 'A passion that survives different worlds and years apart; they fight but can’t let go.') },
  { names: 'Carrie & Mr. Big', from: l('Sex and the City (dizi)', 'Sex and the City (TV)'), dims: [92, 50, 35, 45],
    why: l('Karşı konulmaz bir çekim ama bağlanma ve açık konuşma sorunları; yıllarca süren gel-gitler.', 'Irresistible chemistry, but trouble committing and talking openly; years of on-and-off.') },
  { names: 'Elizabeth & Mr. Darcy', from: l('Aşk ve Gurur (roman/film)', 'Pride and Prejudice (novel/film)'), dims: [70, 60, 40, 88],
    why: l('Önyargıyla başlayan, ikisinin de gururunu yenmesiyle derinleşen bir bağ.', 'Starts with prejudice and deepens once both overcome their pride.') },
  { names: 'Jack & Rose', from: l('Titanik (film)', 'Titanic (film)'), dims: [97, 88, 70, 30],
    why: l('Kısa sürede çok yoğun yaşanan, insanı değiştiren bir aşk.', 'An intense love lived in a short time that changes a person.') },
  { names: 'Mia & Sebastian', from: l('La La Land (film)', 'La La Land (film)'), dims: [85, 80, 70, 35],
    why: l('Birbirinin hayallerini besleyen ama hayatın onları farklı yönlere çektiği bir aşk.', 'They feed each other’s dreams, but life pulls them in different directions.') },
  { names: 'Marshall & Lily', from: l('How I Met Your Mother (dizi)', 'How I Met Your Mother (TV)'), dims: [70, 90, 88, 96],
    why: l('Üniversiteden beri birlikte; krizleri konuşarak aşan, takım gibi bir çift.', 'Together since college; a team that talks its way through every crisis.') },
  { names: 'Leslie & Ben', from: l('Parks and Recreation (dizi)', 'Parks and Recreation (TV)'), dims: [60, 75, 92, 88],
    why: l('Aynı değerleri paylaşan, birbirinin hırsını destekleyen iki iş arkadaşı.', 'Two colleagues who share values and back each other’s ambitions.') },
  { names: 'Eda & Serkan', from: l('Sen Çal Kapımı (dizi)', 'Love Is in the Air (TV)'), dims: [92, 70, 40, 80],
    why: l('Didişmeyle başlayan, zıt kutupların birbirini çektiği tutkulu bir aşk.', 'Starts with bickering; opposites attract into a passionate love.') },
  { names: 'Hayat & Murat', from: l('Aşk Laftan Anlamaz (dizi)', 'Aşk Laftan Anlamaz (TV)'), dims: [85, 72, 50, 78],
    why: l('Patron ve asistan; atışmalar, kıskançlık ve tatlı bir çekim.', 'Boss and assistant; banter, jealousy and a sweet attraction.') },
  { names: 'Defne & Ömer', from: l('Kiralık Aşk (dizi)', 'Kiralık Aşk (TV)'), dims: [80, 75, 55, 80],
    why: l('Bir oyunla başlayıp gerçeğe dönüşen, inatlaşmalarla büyüyen bir aşk.', 'Starts as a game, turns real and grows through stubborn standoffs.') },
  { names: 'Bihter & Behlül', from: l('Aşk-ı Memnu (dizi)', 'Aşk-ı Memnu (TV)'), dims: [96, 60, 40, 20],
    why: l('Yasak, yoğun ve yıkıcı bir tutku; çekim büyük ama temeli sağlam değil.', 'Forbidden, intense and destructive; huge pull but no solid ground.') },
  { names: 'Chuck & Blair', from: l('Gossip Girl (dizi)', 'Gossip Girl (TV)'), dims: [90, 65, 45, 70],
    why: l('Güç oyunları ve inatla süren, birbirine çok benzeyen iki kişinin tutkusu.', 'Power games and stubbornness between two people who are very alike.') },
];

export const FRIEND_PAIRS: FamousPair[] = [
  { names: 'Joey & Chandler', from: l('Friends (dizi)', 'Friends (TV)'), dims: [85, 70, 80, 90],
    why: l('Ev arkadaşı, kahkaha ortağı ve her koşulda birbirinin yanında.', 'Roommates, partners in laughter, there for each other no matter what.') },
  { names: 'Monica & Rachel', from: l('Friends (dizi)', 'Friends (TV)'), dims: [70, 85, 75, 90],
    why: l('Çocukluk arkadaşı ve ev arkadaşı; tartışsalar da kız kardeş gibiler.', 'Childhood friends and roommates; they fight but are like sisters.') },
  { names: 'Meredith & Cristina', from: l('Grey’s Anatomy (dizi)', 'Grey’s Anatomy (TV)'), dims: [55, 92, 85, 90],
    why: l('Birbirinin "kişisi": her şeyi konuşabilen, hırsı ve acıyı paylaşan iki dost.', 'Each other’s “person”: they can say anything and share ambition and pain.') },
  { names: 'Frodo & Sam', from: l('Yüzüklerin Efendisi (film)', 'The Lord of the Rings (film)'), dims: [45, 95, 65, 98],
    why: l('Ne olursa olsun yanında olan, sessiz ama sarsılmaz bir sadakat.', 'Quiet, unshakeable loyalty that stays no matter what.') },
  { names: 'Harry & Ron', from: l('Harry Potter (film)', 'Harry Potter (film)'), dims: [70, 75, 55, 88],
    why: l('Kıskançlık ve kavgalara rağmen hep geri dönen, kardeş gibi bir dostluk.', 'A brotherly friendship that always comes back despite jealousy and fights.') },
  { names: 'Sherlock & Watson', from: l('Sherlock (dizi)', 'Sherlock (TV)'), dims: [65, 50, 90, 80],
    why: l('Zekâyı ve macerayı paylaşan, farklı mizaçların birbirini tamamladığı bir ortaklık.', 'A partnership of minds and adventure where opposite temperaments complete each other.') },
  { names: 'Timon & Pumbaa', from: l('Aslan Kral (film)', 'The Lion King (film)'), dims: [95, 65, 75, 80],
    why: l('Hakuna Matata: dertleri dert etmeyen, eğlenceyi ve rahatlığı paylaşan ikili.', 'Hakuna Matata: a carefree duo who share fun and ease.') },
  { names: 'Thelma & Louise', from: l('Thelma & Louise (film)', 'Thelma & Louise (film)'), dims: [90, 88, 75, 92],
    why: l('Birlikte yola çıkan, birbiri için her şeyi göze alan iki kadın.', 'Two women who hit the road together and risk everything for each other.') },
  { names: 'Woody & Buzz', from: l('Oyuncak Hikâyesi (film)', 'Toy Story (film)'), dims: [70, 65, 40, 90],
    why: l('Rakip olarak başlayıp sarsılmaz dosta dönüşen ikili.', 'Rivals who become unshakeable friends.') },
  { names: 'Barney & Ted', from: l('How I Met Your Mother (dizi)', 'How I Met Your Mother (TV)'), dims: [92, 55, 70, 75],
    why: l('Macera ve eğlence ortaklığı; biri çılgın, diğeri romantik.', 'Partners in adventure and fun; one wild, one romantic.') },
  { names: 'Mecnun & Erdal Bakkal', from: l('Leyla ile Mecnun (dizi)', 'Leyla ile Mecnun (TV)'), dims: [92, 70, 55, 82],
    why: l('Absürt maceralarda birbirini hiç bırakmayan, kahkaha dolu bir dostluk.', 'A friendship full of laughter that never lets go, even in the most absurd adventures.') },
];

/** Alan adları; arkadaşlıkta "çekim" yerine ortak enerji, "uzun vade" yerine sadakat */
export const DIM_LABEL: Record<Bond, [L, L, L, L]> = {
  love: [l('çekim', 'attraction'), l('duygusal bağ', 'emotional bond'), l('iletişim', 'communication'), l('uzun vade', 'long-term potential')],
  friend: [l('ortak enerji', 'shared energy'), l('duygusal destek', 'emotional support'), l('iletişim', 'communication'), l('sadakat', 'loyalty')],
};

/** Arkadaşlıkta çekimin payı az, duygusal destek ve iletişimin payı büyük */
const WEIGHTS: Record<Bond, Dims> = { love: [0.25, 0.25, 0.25, 0.25], friend: [0.15, 0.35, 0.3, 0.2] };
export const bondScore = (d: Dims, bond: Bond) => Math.round(d.reduce((s, v, i) => s + v * WEIGHTS[bond][i], 0));

export const FRIEND_BAND: Record<'bad' | 'average' | 'good' | 'perfect', L> = {
  bad: l('Zayıf arkadaşlık uyumu: farklı dünyalardasınız; bağ kurmak emek ister.', 'Weak friendship harmony: different worlds; bonding takes effort.'),
  average: l('Orta arkadaşlık uyumu: iyi anlar da sürtüşmeler de olur.', 'Average friendship harmony: good times and some friction.'),
  good: l('İyi arkadaşlık uyumu: rahat, eğlenceli ve güvenilir bir dostluk.', 'Good friendship harmony: easy, fun and reliable.'),
  perfect: l('Mükemmel arkadaşlık uyumu: nadir görülen, ömürlük bir dostluk potansiyeli.', 'Perfect friendship harmony: a rare, lifelong friendship potential.'),
};

/** Rastgele 1.500 çiftte sinastri alan puanlarının ortalaması ve standart sapması (çekim, duygusal, iletişim, uzun vade) */
const POP_MEAN: Dims = [67, 60.4, 58.2, 61.1];
const POP_SD: Dims = [7.2, 8.4, 6.6, 8.4];

export interface PairMatch { pair: FamousPair; sim: number; runner: FamousPair; shared: string | null; /** Her alan, sıradan bir çifte göre kaç sapma üstte/altta */ rel: number[] }

export function famousMatch(d: Dims, bond: Bond, lang: Lang): PairMatch {
  const list = bond === 'love' ? LOVE_PAIRS : FRIEND_PAIRS;
  const mean = (x: number[]) => x.reduce((a, b) => a + b, 0) / x.length;
  const mu = mean(d);
  // Sinastri puanları alanlara göre farklı eğilimlidir (çekim genelde yüksek çıkar). Bu yüzden her alan, rastgele 1.500 çiftten
  // ölçülen tipik değere göre değerlendirilir: "bu ikilide hangi alan sıradan bir çiftten daha güçlü, hangisi daha zayıf?"
  // Çift profilleri de kendi ortalaması ve yayılımına göre ölçeklenir; biçim düzeyden daha önemlidir.
  const sd = (x: number[], m: number) => Math.sqrt(x.reduce((a, v) => a + (v - m) ** 2, 0) / x.length);
  const rel = d.map((v, i) => (v - POP_MEAN[i]) / POP_SD[i]);
  const rm = mean(rel), rs = Math.max(0.5, sd(rel, rm));
  const zu = rel.map(v => (v - rm) / rs);
  const dist = (p: FamousPair) => {
    const pm = mean(p.dims), sp = Math.max(3, sd(p.dims, pm));
    let shape = 0;
    p.dims.forEach((v, i) => { shape += (zu[i] - (v - pm) / sp) ** 2; });
    const level = rm - (pm - 72) / 12; // ikilinin genel düzeyi (sapma birimi) ile çiftin genel düzeyi
    return Math.sqrt(shape / 4) + 0.3 * Math.abs(level);
  };
  const ranked = list.map(p => ({ p, x: dist(p) })).sort((a, b) => a.x - b.x);
  const best = ranked[0].p;
  const top = (x: number[]) => x.indexOf(Math.max(...x)), low = (x: number[]) => x.indexOf(Math.min(...x));
  const L = DIM_LABEL[bond];
  let shared: string | null = null;
  if (top(zu) === top(best.dims)) shared = lang === 'tr' ? `Sıradan bir çifte göre en güçlü alanınız ${L[top(zu)].tr}; ${best.names} ilişkisinde de öne çıkan bu.` : `Compared with a typical pair, your strongest area is ${L[top(zu)].en}; it stands out for ${best.names} too.`;
  if (low(zu) === low(best.dims)) shared = (shared ? shared + ' ' : '') + (lang === 'tr' ? `En çok emek isteyen alanınız ${L[low(zu)].tr}; onlarda da durum aynı.` : `Your area needing most work is ${L[low(zu)].en}; same for them.`);
  return { pair: best, rel, sim: Math.max(40, Math.min(97, Math.round(100 - ranked[0].x * 30))), runner: ranked[1].p, shared };
}
