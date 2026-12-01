// Sinastri için ünlü dizi/film çiftleri ve ikilileri (kurgusal karakterler).
// Her çiftin dört alandaki profili (0–100): [çekim/enerji, duygusal bağ, iletişim, uzun vade/sadakat].
// İkilinin sinastri puanlarının dağılımına en yakın profil seçilir: hem düzey hem de "hangi alan güçlü, hangisi zayıf" biçimi önemlidir.
import type { L, Lang } from './base';
import type { Chart } from '../engine/astro';
import { LOVE_PAIRS_2, FRIEND_PAIRS_2, CHARS_2 } from './famousPairs2';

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
  const list = bond === 'love' ? [...LOVE_PAIRS, ...LOVE_PAIRS_2] : [...FRIEND_PAIRS, ...FRIEND_PAIRS_2];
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

// ---------------- Kim hangi karakter? ----------------
// Her karakterin element profili [ateş, toprak, hava, su] (toplam ≈ 1) ve kısa tarifi.
// Ateş: cesur, coşkulu, atak · Toprak: ayakları yere basan, düzenli, sorumlu · Hava: konuşkan, esprili, zihinsel · Su: duygusal, sezgisel, koruyucu
type El = [number, number, number, number];
export interface Char { name: string; el: El; trait: L }
const c = (name: string, el: El, tr: string, en: string): Char => ({ name, el, trait: l(tr, en) });
const CHARS: Record<string, [Char, Char]> = {
  'Jim & Pam': [c('Jim', [0.15, 0.25, 0.35, 0.25], 'şakacı, sabırlı, içten', 'playful, patient, sincere'), c('Pam', [0.1, 0.3, 0.2, 0.4], 'yumuşak, sanatçı ruhlu, sessiz ama sağlam', 'gentle, artistic, quiet but solid')],
  'Monica & Chandler': [c('Monica', [0.3, 0.45, 0.1, 0.15], 'düzenli, rekabetçi, koruyucu', 'tidy, competitive, protective'), c('Chandler', [0.1, 0.15, 0.5, 0.25], 'esprili, kaygılı, şakayla kendini koruyan', 'witty, anxious, hides behind jokes')],
  'Ross & Rachel': [c('Ross', [0.15, 0.3, 0.35, 0.2], 'bilgiç, romantik, kıskanç', 'nerdy, romantic, jealous'), c('Rachel', [0.35, 0.15, 0.35, 0.15], 'sosyal, modaya düşkün, özgürlüğünü arayan', 'social, fashionable, seeking independence')],
  'Noah & Allie': [c('Noah', [0.3, 0.25, 0.05, 0.4], 'tutkulu, sadık, sabırlı', 'passionate, loyal, patient'), c('Allie', [0.45, 0.1, 0.2, 0.25], 'içi kıpır kıpır, özgür ruhlu, ateşli', 'restless, free-spirited, fiery')],
  'Carrie & Mr. Big': [c('Carrie', [0.2, 0.05, 0.45, 0.3], 'meraklı, yazar ruhlu, romantik ve kararsız', 'curious, writerly, romantic and indecisive'), c('Mr. Big', [0.25, 0.45, 0.15, 0.15], 'kendinden emin, mesafeli, bağlanmaktan çekinen', 'confident, distant, wary of commitment')],
  'Elizabeth & Mr. Darcy': [c('Elizabeth', [0.3, 0.15, 0.45, 0.1], 'zeki, hazırcevap, bağımsız', 'clever, quick-witted, independent'), c('Mr. Darcy', [0.1, 0.5, 0.1, 0.3], 'gururlu, ağırbaşlı, içten içe derin', 'proud, reserved, deep inside')],
  'Jack & Rose': [c('Jack', [0.5, 0.05, 0.2, 0.25], 'özgür, maceracı, anı yaşayan', 'free, adventurous, living in the moment'), c('Rose', [0.25, 0.15, 0.2, 0.4], 'kalıplardan kaçmak isteyen, duygusal, cesur', 'longing to break free, emotional, brave')],
  'Mia & Sebastian': [c('Mia', [0.25, 0.1, 0.2, 0.45], 'hayalperest, duygusal, kararlı', 'dreamy, emotional, determined'), c('Sebastian', [0.45, 0.2, 0.15, 0.2], 'tutkulu, inatçı, idealist', 'passionate, stubborn, idealistic')],
  'Marshall & Lily': [c('Marshall', [0.15, 0.2, 0.2, 0.45], 'sıcak, saf kalpli, duygusal', 'warm, pure-hearted, emotional'), c('Lily', [0.35, 0.1, 0.35, 0.2], 'enerjik, sosyal, biraz da entrikacı', 'energetic, social, a bit of a schemer')],
  'Leslie & Ben': [c('Leslie', [0.5, 0.25, 0.15, 0.1], 'hırslı, enerjik, coşkulu', 'ambitious, energetic, enthusiastic'), c('Ben', [0.05, 0.5, 0.35, 0.1], 'planlı, mantıklı, biraz inek', 'organised, logical, a bit nerdy')],
  'Eda & Serkan': [c('Eda', [0.5, 0.1, 0.2, 0.2], 'ateşli, dobra, inatçı', 'fiery, outspoken, stubborn'), c('Serkan', [0.15, 0.5, 0.25, 0.1], 'mükemmeliyetçi, kontrolcü, soğuk görünen', 'perfectionist, controlling, cool on the surface')],
  'Hayat & Murat': [c('Hayat', [0.25, 0.1, 0.25, 0.4], 'neşeli, saf, duygusal', 'cheerful, innocent, emotional'), c('Murat', [0.3, 0.4, 0.1, 0.2], 'otoriter, kıskanç, korumacı', 'bossy, jealous, protective')],
  'Defne & Ömer': [c('Defne', [0.3, 0.35, 0.2, 0.15], 'çalışkan, gururlu, ayakları yere basan', 'hard-working, proud, down to earth'), c('Ömer', [0.25, 0.4, 0.25, 0.1], 'inatçı, işkolik, mesafeli', 'stubborn, workaholic, distant')],
  'Bihter & Behlül': [c('Bihter', [0.4, 0.15, 0.1, 0.35], 'tutkulu, hırslı, duygusal fırtınalar yaşayan', 'passionate, ambitious, emotionally stormy'), c('Behlül', [0.35, 0.05, 0.4, 0.2], 'çapkın, havai, karar veremeyen', 'flirtatious, flighty, indecisive')],
  'Chuck & Blair': [c('Chuck', [0.25, 0.35, 0.1, 0.3], 'hırslı, karanlık, kontrolcü', 'ambitious, dark, controlling'), c('Blair', [0.35, 0.4, 0.15, 0.1], 'planlı, hırslı, mükemmeliyetçi', 'scheming, ambitious, perfectionist')],
  'Joey & Chandler': [c('Joey', [0.45, 0.15, 0.1, 0.3], 'rahat, iştahlı, sıcak kalpli', 'easy-going, hungry, warm-hearted'), c('Chandler', [0.1, 0.15, 0.5, 0.25], 'esprili, kaygılı, şakayla kendini koruyan', 'witty, anxious, hides behind jokes')],
  'Monica & Rachel': [c('Monica', [0.3, 0.45, 0.1, 0.15], 'düzenli, rekabetçi, koruyucu', 'tidy, competitive, protective'), c('Rachel', [0.35, 0.15, 0.35, 0.15], 'sosyal, modaya düşkün, özgürlüğünü arayan', 'social, fashionable, seeking independence')],
  'Meredith & Cristina': [c('Meredith', [0.15, 0.15, 0.3, 0.4], 'kara mizahlı, duygusal yaraları olan', 'darkly funny, emotionally scarred'), c('Cristina', [0.4, 0.4, 0.15, 0.05], 'hırslı, dobra, işine tutkun', 'ambitious, blunt, devoted to her work')],
  'Frodo & Sam': [c('Frodo', [0.05, 0.25, 0.2, 0.5], 'hassas, iç dünyası derin', 'sensitive, with a deep inner world'), c('Sam', [0.1, 0.55, 0.05, 0.3], 'sadık, pratik, koruyucu', 'loyal, practical, protective')],
  'Harry & Ron': [c('Harry', [0.45, 0.15, 0.1, 0.3], 'cesur, inatçı, adalet duygusu güçlü', 'brave, stubborn, strong sense of justice'), c('Ron', [0.25, 0.25, 0.3, 0.2], 'esprili, kıskanç, sadık', 'funny, jealous, loyal')],
  'Sherlock & Watson': [c('Sherlock', [0.25, 0.15, 0.55, 0.05], 'dâhi, soğuk, merakını bastıramayan', 'brilliant, cold, endlessly curious'), c('Watson', [0.15, 0.45, 0.1, 0.3], 'sağduyulu, sadık, pratik', 'sensible, loyal, practical')],
  'Timon & Pumbaa': [c('Timon', [0.4, 0.05, 0.45, 0.1], 'konuşkan, kurnaz, eğlence peşinde', 'talkative, crafty, fun-seeking'), c('Pumbaa', [0.15, 0.35, 0.05, 0.45], 'iyi kalpli, rahat, hassas', 'kind-hearted, relaxed, sensitive')],
  'Thelma & Louise': [c('Thelma', [0.3, 0.05, 0.25, 0.4], 'saf, sonradan cesaretlenen, duygusal', 'naive, growing bolder, emotional'), c('Louise', [0.3, 0.45, 0.1, 0.15], 'kontrollü, sert, koruyucu', 'controlled, tough, protective')],
  'Woody & Buzz': [c('Woody', [0.25, 0.4, 0.15, 0.2], 'lider, sorumluluk sahibi, biraz kıskanç', 'a leader, responsible, a little jealous'), c('Buzz', [0.5, 0.15, 0.25, 0.1], 'kendinden emin, cesur, idealist', 'confident, brave, idealistic')],
  'Barney & Ted': [c('Barney', [0.5, 0.05, 0.4, 0.05], 'çılgın, gösterişli, kendi kurallarını koyan', 'wild, flashy, makes his own rules'), c('Ted', [0.1, 0.2, 0.3, 0.4], 'romantik, bilgiç, hayalperest', 'romantic, know-it-all, dreamy')],
  'Mecnun & Erdal Bakkal': [c('Mecnun', [0.2, 0.05, 0.3, 0.45], 'saf, hayalperest, âşık', 'innocent, dreamy, lovestruck'), c('Erdal Bakkal', [0.45, 0.2, 0.3, 0.05], 'girişken, kurnaz, hızlı konuşan', 'pushy, crafty, fast-talking')],
};

const EL_NAME: [L, L, L, L] = [l('ateş', 'fire'), l('toprak', 'earth'), l('hava', 'air'), l('su', 'water')];
const EL_HINT: [L, L, L, L] = [l('cesur ve coşkulu', 'bold and enthusiastic'), l('ayakları yere basan', 'grounded'), l('konuşkan ve zihinsel', 'talkative and cerebral'), l('duygusal ve sezgisel', 'emotional and intuitive')];

/** Haritanın element dağılımı: Güneş, Ay ve Yükselen ağır; Merkür, Venüs, Mars daha hafif */
export function elementMix(ch: Chart): El {
  const out: El = [0, 0, 0, 0];
  const add = (sign: number, w: number) => { out[sign % 4] += w; };
  add(ch.positions.sun.sign, 3); add(ch.positions.moon.sign, 3);
  if (ch.asc !== null) add(Math.floor(ch.asc / 30) % 12, 2);
  add(ch.positions.mercury.sign, 1); add(ch.positions.venus.sign, 1.5); add(ch.positions.mars.sign, 1.5);
  const t = out.reduce((a, b) => a + b, 0);
  return out.map(v => v / t) as El;
}

export interface RoleMatch { me: Char; them: Char; meWhy: string; themWhy: string; close: boolean }

/** İki kişiden hangisinin çiftteki hangi karaktere daha yakın olduğu (element profiline göre) */
export function whoIsWho(pair: FamousPair, me: Chart, them: Chart, myName: string, theirName: string, lang: Lang): RoleMatch | null {
  const cs = CHARS[pair.names] ?? CHARS_2[pair.names];
  if (!cs) return null;
  const a = elementMix(me), b = elementMix(them);
  const d = (x: El, y: El) => Math.sqrt(x.reduce((s, v, i) => s + (v - y[i]) ** 2, 0));
  const straight = d(a, cs[0].el) + d(b, cs[1].el), swapped = d(a, cs[1].el) + d(b, cs[0].el);
  const [mc, tc] = straight <= swapped ? [cs[0], cs[1]] : [cs[1], cs[0]];
  const why = (mix: El, ch: Char, _who: string) => {
    const order = [0, 1, 2, 3].sort((i, j) => mix[j] - mix[i]);
    const top = order[0], second = order[1];
    const elTxt = mix[second] >= mix[top] * 0.75
      ? (lang === 'tr' ? `${EL_NAME[top].tr} ve ${EL_NAME[second].tr}` : `${EL_NAME[top].en} and ${EL_NAME[second].en}`)
      : EL_NAME[top][lang];
    const charTop = ch.el.indexOf(Math.max(...ch.el));
    const same = charTop === top;
    return lang === 'tr'
      ? `Haritası ${elTxt} ağırlıklı${same ? `; ${ch.name} gibi ${EL_HINT[top].tr}.` : `; ${ch.name} profiline diğer karakterden daha yakın.`}`
      : `Chart leans ${elTxt}${same ? `; like ${ch.name}, ${EL_HINT[top].en}.` : `; closer to ${ch.name} than to the other character.`}`;
  };
  return { me: mc, them: tc, meWhy: why(a, mc, myName), themWhy: why(b, tc, theirName), close: Math.abs(straight - swapped) < 0.08 };
}
