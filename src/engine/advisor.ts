// Kiron: Sentor'un sohbet botu. Yapay zekâ değildir: uygulamanın zaten hesapladığı her şeyi (hayat takvimi, profeksiyon,
// Güneş dönüşü, primer direksiyon, transitler, horary, "Kendini bul" cümleleri, ünlü ikizler, şehirler, matris, uyum…)
// sorulan soruya göre seçer ve kısa, sohbet diliyle özetler. Her cevabın altında ayrıntısının bulunduğu ekrana bağlantı vardır.
import type { BodyId, Chart } from './astro';
import { computeChart } from './astro';
import { lifeTimeline, Window, Topic } from './timeline';
import { personCtx } from './person';
import { primaryDirections } from './primary';
import { castHorary } from './horary';
import { bestDays, personalLunarPhase } from './extras';
import { destinyMatrix } from './matrix';
import { yearReport } from '../content/lillyYear';
import { computeDaily, synastry } from '../content/forecast';
import { mirrorLines } from '../content/mirror';
import { marriageWindows, spouseProfile, spouseJob, ageHint } from '../content/spouse';
import { LILLY_SIGN_FORM, LILLY_PLANET_FORM } from '../content/lilly';
import { SIGN_RULERS } from './astro';
import { celebTwins, cityPicks } from '../content/explore';
import { ARCANA } from '../content/arcana';
import { EVENTS } from '../content/lifeEvents';
import { QUESTIONS, VERDICT_TEXT, Q_LINE } from '../content/horaryText';
import { SIGNS, BODIES, HOUSES, SIGN_KEYWORDS } from '../content/base';
import { bigCities } from '../content/cities';
import { TERMS } from '../content/glossary';
import { placementText } from '../content/placements';
import { buildStyleReport, STYLE } from '../content/style';
import { PLANET_HOUSE } from '../content/houseTexts';
import type { Profile } from '../store';

type Lang = 'tr' | 'en';
export type Intent = 'year' | 'month' | 'today' | 'love' | 'marriage' | 'spouse' | 'career' | 'money' | 'home' | 'travel' | 'change'
  | 'self' | 'bigthree' | 'retro' | 'celeb' | 'city' | 'matrix' | 'compat' | 'bestday' | 'yesno' | 'thanks' | 'help'
  | 'spouseLook' | 'spouseJob' | 'spouseMeet' | 'spouseAge' | 'why' | 'more'
  | 'placement' | 'house' | 'sign' | 'term' | 'search' | 'style';
export interface Action { label: string; to: string }
export interface Answer { intent: Intent; paras: string[]; actions: Action[]; suggest: string[]; page: number }

const has = (q: string, ...w: string[]) => w.some(x => q.includes(x));
// ---------------- Dil yardımcıları: kaba Türkçe kök bulma ve yazım hatası toleransı ----------------
const SUFFIX = ['larının', 'lerinin', 'ların', 'lerin', 'ları', 'leri', 'lar', 'ler', 'ımın', 'imin', 'umun', 'ümün', 'nın', 'nin', 'nun', 'nün', 'dan', 'den', 'tan', 'ten', 'ım', 'im', 'um', 'üm', 'ın', 'in', 'un', 'ün', 'da', 'de', 'ta', 'te', 'yı', 'yi', 'yu', 'yü', 'sı', 'si', 'su', 'sü', 'ı', 'i', 'u', 'ü', 'a', 'e', 'y'];
const STOP = new Set(['mıyım', 'miyim', 'muyum', 'müyüm', 'mısın', 'misin', 'mıdır', 'midir', 'hep', 'hiç', 'neden', 'niye', 'ben', 'beni', 'bana', 'benim', 'sen', 'seni', 'sana', 'bir', 'bu', 'şu', 'o', 've', 'ile', 'mı', 'mi', 'mu', 'mü', 'ne', 'nasıl', 'neden', 'için', 'gibi', 'daha', 'çok', 'peki', 'acaba', 'ama', 'de', 'da', 'ki', 'var', 'yok', 'olur', 'olacak', 'olacağım', 'mısın', 'misin', 'kiron', 'the', 'is', 'my', 'me', 'i', 'a', 'and', 'what', 'how']);
export const stem = (w: string) => { let x = w; for (let k = 0; k < 2; k++) { const sfx = SUFFIX.find(f => x.length - f.length >= 3 && x.endsWith(f)); if (!sfx) break; x = x.slice(0, -sfx.length); } return x; };
export const tokens = (q: string) => q.toLocaleLowerCase('tr').normalize('NFC').replace(/[^a-zçğıöşü0-9\s]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w));
const lev = (a: string, b: string) => { const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };
/** Kelime bir anahtar kelimeye benziyor mu: kök eşleşmesi ya da tek harf yazım hatası */
const like = (w: string, kw: string) => {
  const a = stem(w), b = stem(kw);
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) return true;
  if (a === b && a.length >= 2) return true;
  return b.length >= 5 && a.length >= 4 && lev(a.slice(0, b.length + 1), b) <= 1;
};
const INTENT_KW: Partial<Record<Intent, string[]>> = {
  year: ['yıl', 'sene', 'gelecek', 'önümüzdeki'], month: ['aylık'], today: ['bugün', 'günlük'],
  love: ['aşk', 'sevgili', 'ilişki', 'flört', 'romantik', 'kalp', 'sevgi'], marriage: ['evlilik', 'evlenmek', 'nikah', 'düğün', 'nişan'],
  spouse: ['partner', 'müstakbel'], career: ['kariyer', 'iş', 'meslek', 'terfi', 'çalışmak', 'patron', 'başvuru'],
  money: ['para', 'maaş', 'zengin', 'kazanç', 'borç', 'yatırım', 'birikim'], home: ['ev', 'taşınmak', 'aile', 'anne', 'baba'],
  travel: ['yolculuk', 'seyahat', 'tatil', 'yurtdışı', 'eğitim', 'okul', 'üniversite', 'sınav'], change: ['değişim', 'dönüm', 'kriz'],
  self: ['kişilik', 'karakter', 'huy', 'kimim'], style: ['renk', 'stil', 'giyim', 'kıyafet', 'tarz', 'makyaj', 'parfüm', 'koku'], celeb: ['ünlü'], city: ['şehir', 'ülke', 'memleket'], matrix: ['matris', 'arkana'],
  retro: ['retro'], compat: ['uyum', 'uyumlu'], bestday: ['uğurlu', 'şanslı'],
};
const scoreIntents = (q: string) => {
  const ws = tokens(q);
  return (Object.entries(INTENT_KW) as [Intent, string[]][]).map(([k, kws]) => ({ k, s: ws.reduce((a, w) => a + (kws.some(kw => like(w, kw)) ? 1 : 0), 0) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
};
const PLANET_WORDS: [string[], BodyId | 'asc' | 'mc'][] = [
  [['güneş', 'gunes'], 'sun'], [['ayım', 'ayın', 'ay burc'], 'moon'], [['merkür', 'merkur'], 'mercury'], [['venüs', 'venus'], 'venus'], [['mars'], 'mars'],
  [['jüpiter', 'jupiter'], 'jupiter'], [['satürn', 'saturn'], 'saturn'], [['uranüs', 'uranus'], 'uranus'], [['neptün', 'neptun'], 'neptune'], [['plüton', 'pluton', 'pluto'], 'pluto'],
  [['kiron', 'chiron'], 'chiron'], [['lilith'], 'lilith'], [['juno'], 'juno'], [['ceres'], 'ceres'], [['kuzey düğüm', 'ay düğüm', 'node'], 'node'], [['yükselen', 'ascendant'], 'asc'], [[' mc ', 'tepe noktası', 'midheaven'], 'mc'],
];
const SIGN_WORDS = ['koç', 'boğa', 'ikizler', 'yengeç', 'aslan', 'başak', 'terazi', 'akrep', 'yay', 'oğlak', 'kova', 'balık'];
const ORD = ['birinci', 'ikinci', 'üçüncü', 'dördüncü', 'beşinci', 'altıncı', 'yedinci', 'sekizinci', 'dokuzuncu', 'onuncu', 'on birinci', 'on ikinci'];
const planetIn = (q: string) => PLANET_WORDS.find(([ws]) => ws.some(w => q.includes(w)))?.[1];
const houseIn = (q: string) => { const m = q.match(/(\d{1,2})\s*\.?\s*ev/); if (m && +m[1] >= 1 && +m[1] <= 12) return +m[1]; const o = [...ORD].reverse().findIndex(w => q.includes(w + ' ev')); return o >= 0 ? 12 - o : 0; };
const signIn = (q: string) => SIGN_WORDS.findIndex(w => new RegExp(`(^|\\s)${w}`).test(q));
const termIn = (q: string) => { const ws = tokens(q); let best = -1, bs = 0; TERMS.forEach((t, i) => { const tw = tokens(t.t[0] + ' ' + t.t[1]); const sc = tw.filter(x => ws.some(w => like(w, x))).length / Math.max(1, tw.length); if (sc > bs) { bs = sc; best = i; } }); return bs >= 0.5 ? best : -1; };

const LOVE_CTX: Intent[] = ['love', 'marriage', 'spouse', 'spouseLook', 'spouseJob', 'spouseMeet', 'spouseAge'];
/** Sorudan konu çıkarımı. `last` bir önceki cevabın konusudur: "peki ne zaman?", "sarışın mı?" gibi devam sorularını onunla anlarız. */
export function detectIntent(raw: string, last?: Intent): Intent {
  const q = ' ' + raw.toLocaleLowerCase('tr').normalize('NFC').replace(/[?!.,]+/g, ' ') + ' ';
  // Gerçek evet/hayır olay sorusu: fiil + soru eki ("girecek miyim", "dönecek mi", "olur mu", "evlenir miyim")
  const yesno = /[a-zçğıöşü]+(acak|ecek|acağ|eceğ|ır|ir|ur|ür|ar|er|abil|ebil)[a-zçğıöşü]*\s+(mı|mi|mu|mü)[a-zçğıöşü]*\s*$/.test(q.trimEnd() + ' ') || /\b(will i|will they|will it|should i)\b/.test(q);
  const when = has(q, 'ne zaman', 'when');
  const spouseCtx = has(q, 'eşim', 'eşimin', 'partnerim', 'sevgilim', 'müstakbel', 'evleneceğim kişi', 'kocam', 'karım', 'spouse', 'partner', 'husband', 'wife') || (last !== undefined && LOVE_CTX.includes(last));
  // Eşin görünüşü, mesleği, tanışma yeri, yaşı (bağlamla ya da doğrudan)
  if (has(q, 'sarışın', 'sarı saç', 'esmer', 'kumral', 'kızıl', 'saç', 'göz', 'boy', 'uzun mu', 'kısa mı', 'zayıf', 'kilolu', 'ince mi', 'dolgun', 'yakışıklı', 'güzel mi', 'nasıl görün', 'görünüş', 'tipi', 'ten ', 'blond', 'tall', 'eyes', 'hair', 'look like')) return 'spouseLook';
  if (spouseCtx && has(q, 'ne iş', 'meslek', 'işi ne', 'çalışıyor', 'job', 'profession')) return 'spouseJob';
  if (has(q, 'nerede tanış', 'nasıl tanış', 'nerde tanış', 'where will we meet', 'how will we meet')) return 'spouseMeet';
  if (spouseCtx && has(q, 'yaş', 'benden büyük', 'benden küçük', 'older', 'younger', 'age')) return 'spouseAge';
  // Devam soruları
  if (last && has(q, ' neden ', ' niye ', 'nereden çıkar', 'nasıl yani', 'neye göre', ' why ', 'how come')) return 'why';
  if (last && has(q, 'daha fazla', 'devam', 'başka', 'detay', 'ayrıntı', ' more ', 'tell me more')) return 'more';
  if (last && LOVE_CTX.includes(last) && when && q.trim().split(/\s+/).length <= 4) return 'marriage';
  if (has(q, 'teşekkür', 'sağol', 'sağ ol', 'eyvallah', 'thank')) return 'thanks';
  if (has(q, 'nedir', 'ne demek', 'ne anlama', 'ne işe yarar', 'what is', 'what does', 'anlamı ne') && termIn(q) >= 0) return 'term';
  if (planetIn(q) && !has(q, 'retro') && (has(q, 'nerede', 'hangi', 'burc', 'evde', 'evim', 'ne anlat', 'ne diyor', 'nasıl') || /(ım|im|um|üm|m)\b/.test(q))) return 'placement';
  if (houseIn(q)) return 'house';
  if (has(q, 'ünlü', 'celeb', 'ikiz')) return 'celeb';
  if (has(q, 'şehir', 'nerede yaşa', 'hangi ülke', 'city', 'where should i live')) return 'city';
  if (has(q, 'matris', 'arkana', 'matrix', 'tarot')) return 'matrix';
  if (has(q, 'retro', 'geri gid')) return 'retro';
  if (has(q, 'uyum', 'uyuşur', 'anlaşır', 'compat', 'match')) return 'compat';
  if (has(q, 'eşim', 'partnerim', 'nasıl biriyle', 'kiminle evlen', 'future spouse', 'who will i marry', 'my spouse')) return 'spouse';
  if (has(q, 'evlen', 'evlilik', 'nikah', 'nişan', 'marry', 'marriage', 'wedding')) return yesno && !when ? 'yesno' : 'marriage';
  if (has(q, 'hangi gün', 'iyi gün', 'en iyi gün', 'best day')) return 'bestday';
  if (yesno && !when && !has(q, 'nasıl', 'how', 'ne bekli')) return 'yesno';
  if (has(q, 'burcum', 'yükselen', 'ay burcu', 'büyük üçlü', 'my sign', 'rising', 'big three')) return 'bigthree';
  if (has(q, 'renk', 'reng', 'stil', 'giyin', 'kıyafet', 'tarzım', 'makyaj', 'parfüm', 'colour', 'color', 'style', 'outfit')) return 'style';
  if (has(q, 'anne', 'baba', 'kardeş', 'ailem', 'ailemle', 'mother', 'father', 'family') && !yesno) return 'home';
  if (has(q, 'bugün', 'today', 'günüm')) return 'today';
  if (has(q, 'bu ay', 'aylık', 'this month')) return 'month';
  if (has(q, 'aşk', 'sevgili', 'ilişki', 'flört', 'love', 'relationship', 'dating')) return 'love';
  if (has(q, 'para', 'maaş', 'kazanç', 'borç', 'money', 'finance', 'income')) return 'money';
  if (has(q, 'kariyer', ' iş', 'işim', 'meslek', 'terfi', 'çalış', 'career', 'job', 'work', 'promotion')) return 'career';
  if (has(q, ' ev ', 'evim', 'taşın', 'aile', 'home', 'move', 'family')) return 'home';
  if (has(q, 'yolculuk', 'seyahat', 'yurt dışı', 'yurtdışı', 'eğitim', 'okul', 'travel', 'abroad', 'study')) return 'travel';
  if (has(q, 'değişim', 'dönüm', 'kriz', 'change', 'turning')) return 'change';
  if (has(q, 'ben kimim', 'kişilik', 'karakter', 'beni anlat', 'kendimi', 'nasıl biriyim', 'who am i', 'personality', 'describe me')) return 'self';
  if (has(q, 'yıl', 'sene', 'gelecek', 'ne bekli', 'year', 'future', '2027', '2028')) return 'year';
  // Aşk/eş konuşmasının ortasında kısa bir "… mı?" sorusu: eşle ilgili sayılır ("zengin mi", "iyi biri mi")
  if (last && LOVE_CTX.includes(last) && /\s(mı|mi|mu|mü)\s*$/.test(q.trimEnd() + ' ')) return 'spouse';
  // Yazım hatası toleranslı konu tahmini ("kariyr", "evlenicem", "aşkk")
  const sc = scoreIntents(raw);
  if (sc.length) return sc[0].k;
  if (planetIn(q)) return 'placement';
  if (signIn(q) >= 0) return 'sign';
  if (termIn(q) >= 0) return 'term';
  return 'search';
}

const TOPIC: Record<Topic, [string, string]> = { love: ['aşk', 'love'], career: ['kariyer', 'career'], home: ['ev ve aile', 'home & family'], travel: ['yolculuk ve eğitim', 'travel & study'], change: ['büyük değişim', 'big change'] };
/** İlk anlamlı cümle: tırnak içinde bölünmez, "astrolojide şöyle okunur" gibi genel giriş cümlelerini atlar */
const first = (t0: string) => {
  const t = t0.replace(/(\d)\./g, '$1\u2024');
  const parts = (t.match(/[^.!?]+[.!?]+["”’]?/g) ?? [t]).map(x => x.trim().replace(/\u2024/g, '.'));
  const joined: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    let cur = parts[i];
    while ((cur.split('“').length - cur.split('”').length) > 0 && i + 1 < parts.length) cur += ' ' + parts[++i];
    joined.push(cur);
  }
  return joined.find(x => !/astrolojide|in astrology|astrolog(y|ers)|bakılır|okunur|is read from|look at the/i.test(x)) ?? joined[0] ?? '';
};
const lc = (s: string) => s.charAt(0).toLocaleLowerCase('tr') + s.slice(1);
const uc = (s: string) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

export function answer(intent: Intent, chart: Chart, profile: Profile, lang: Lang, question = '', people: Profile[] = [], last?: Intent, page = 0): Answer {
  const L = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const li = lang === 'tr' ? 0 : 1;
  const fmtM = (d: Date) => new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { month: 'long', year: 'numeric' }).format(d);
  const fmtD = (d: Date) => new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long' }).format(d);
  const now = new Date();
  const when = (w: { start: Date; end: Date }) => {
    const a = w.start < now ? L('şu an', 'right now') : fmtM(w.start), b = fmtM(new Date(w.end.getTime() - 15 * 864e5));
    return a === b ? a : `${a} – ${b}`;
  };
  const timed = chart.asc !== null && chart.cusps.length === 12;
  const person = personCtx(profile);
  const all = () => lifeTimeline(chart, { fromAge: 16, toAge: 80, ...person });
  const name = profile.name?.split(' ')[0] || '';
  const rel = profile.rel ?? 'none';
  const paras: string[] = [];
  const actions: Action[] = [];
  let suggest: string[] = [];
  const say = (tr: string, en: string) => paras.push(L(tr, en));
  const go = (tr: string, en: string, to: string) => actions.push({ label: L(tr, en), to });
  const sug = (tr: string, en: string) => { suggest = L(tr, en).split('|'); };

  const power = (w: Window) => w.techs.length >= 4 ? L('çok güçlü', 'very strong') : w.techs.length === 3 ? L('güçlü', 'strong') : L('hafif', 'light');
  const gist = (w: Window) => {
    const k = rel === 'married' ? 'm' : rel === 'partner' ? 'p' : 's';
    const e = w.reasons.map(r => EVENTS[r.id] as any).find(x => x && (x[k] || x.all));
    const t = e?.[k]?.[lang] ?? e?.all?.[lang];
    if (!t) return '';
    const f = first(t);
    if (f.length >= 40) return f;
    const rest = t.slice(t.indexOf(f) + f.length).trim();
    return rest ? `${f} ${first(rest)}` : f;
  };
  const winShort = (w: Window) => `✦ ${uc(when(w))}: ${TOPIC[w.topic][li]} (${power(w)}${w.gen ? L(', yaşıtlarınla ortak', ', shared with your age group') : ''})${gist(w) ? ' — ' + lc(gist(w)) : ''}`;
  const upcoming = (topics: Topic[] | null, months: number, n: number) => {
    const until = now.getTime() + months * (page ? 3 : 1) * 30.44 * 864e5;
    return all().filter(w => (!topics || topics.includes(w.topic)) && w.end > now && w.start.getTime() < until).sort((a, b) => a.start.getTime() - b.start.getTime()).slice(page * n, page * n + n);
  };
  const pdSoon = (years: number, angles: string[]) => primaryDirections(chart).filter(d => d.date > now && d.date.getTime() < now.getTime() + years * 365.25 * 864e5 && angles.includes(d.angle))[0];
  const noTime = () => {
    if (timed) return;
    const sc = [6, 12, 18].map(h => `${h}:00 → ${SIGNS[Math.floor(computeChart({ ...chart.input, hour: h, minute: 0, timeKnown: true }).asc! / 30)][lang]}`);
    say(`Küçük not: doğum saatin yok, o yüzden ev ve yükselen hesaplarını atladım. Saatine göre yükselenin değişiyor: ${sc.join(', ')}.`, `Quick note: no birth time, so I skipped houses and rising. Your rising changes with time: ${sc.join(', ')}.`);
    go('Saat düzeltme', 'Rectification', 'chart:rectify');
  };

  switch (intent) {
    case 'year': {
      const yr = timed ? yearReport(chart, now) : null;
      if (yr) say(`Kısaca: ${yr.age} yaşın “${HOUSES[yr.profHouse - 1].short.tr.toLocaleLowerCase('tr')}” yılı. Bu yılın patronu ${BODIES[yr.lord].name.tr}.`, `In short: age ${yr.age} is your “${HOUSES[yr.profHouse - 1].short.en.toLowerCase()}” year. The year’s boss is ${BODIES[yr.lord].name.en}.`);
      const ws = upcoming(null, 13, 4);
      if (ws.length) { say('Takvimde işaretlediğim tarihler:', 'Dates I’ve marked on your calendar:'); ws.forEach(w => paras.push(winShort(w))); }
      else say('Önümüzdeki 12 ay sakin görünüyor; büyük sarsıntı yok, inşa etme yılı.', 'The next 12 months look calm; no big shake-ups, a year for building.');
      const pd = pdSoon(1.5, ['asc', 'mc', 'dsc', 'ic']);
      if (pd) say(`Bonus: ${fmtM(pd.date)} civarı ${BODIES[pd.prom].name.tr} haritanın bir köşesine oturuyor; hayatında gözle görülür bir adım demek.`, `Bonus: around ${fmtM(pd.date)} ${BODIES[pd.prom].name.en} reaches one of your angles; a visible step in life.`);
      go('Önemli dönemler', 'Key periods', 'chart:timeline');
      sug('Peki aşkta?|Kariyerde ne var?|Bu ay nasıl?', 'And in love?|What about career?|This month?');
      noTime();
      break;
    }
    case 'month': {
      const ws = upcoming(null, 2, 3);
      say(ws.length ? 'Bu ay ve gelecek ay öne çıkanlar:' : 'Bu ay pek bir şey yok, sakin bir akış. Rutinine odaklan.', ws.length ? 'Highlights this month and next:' : 'Not much this month, a calm flow. Focus on your routine.');
      ws.forEach(w => paras.push(winShort(w)));
      const bc = bestDays(chart, 'career', 30)[0], bl = bestDays(chart, 'love', 30)[0];
      if (bc || bl) say(`Takvimine yaz: ${[bc && `iş için ${fmtD(bc.date)}`, bl && `aşk için ${fmtD(bl.date)}`].filter(Boolean).join(', ')}.`, `Save the date: ${[bc && `work on ${fmtD(bc.date)}`, bl && `love on ${fmtD(bl.date)}`].filter(Boolean).join(', ')}.`);
      go('Ay dönüşü', 'Lunar return', 'chart:lunarReturn');
      sug('Bugün nasıl?|En iyi günlerim|Bu yıl', 'How is today?|My best days|This year');
      break;
    }
    case 'today': {
      const d = computeDaily(chart, now), pm = personalLunarPhase(chart, now);
      say(`Bugün Ay ${SIGNS[d.moonSign].tr} burcunda. Senin kişisel döngünde “${lc(pm.phase.name.tr)}” evresindesin: ${lc(first(pm.phase.text.tr))}`, `Today the Moon is in ${SIGNS[d.moonSign].en}. In your personal cycle you’re in the “${pm.phase.name.en.toLowerCase()}” phase: ${lc(first(pm.phase.text.en))}`);
      const sc = d.scores;
      say(`Puanların: aşk ${sc.love}/5, kariyer ${sc.career}/5, enerji ${sc.energy}/5, ruh hâli ${sc.mood}/5.`, `Your scores: love ${sc.love}/5, career ${sc.career}/5, energy ${sc.energy}/5, mood ${sc.mood}/5.`);
      const best = (Object.entries(sc) as [keyof typeof sc, number][]).sort((a, b) => b[1] - a[1])[0][0];
      const tip: Record<string, [string, string]> = { love: ['Bugün kalbe dair bir adım atmak için iyi.', 'A good day for a step of the heart.'], career: ['Bugün işini görünür kılmak için iyi.', 'A good day to make your work visible.'], energy: ['Enerjin yüksek; ertelediğin bir işi bitir.', 'Energy is high; finish something you postponed.'], mood: ['Ruh hâlin iyi; sevdiklerinle vakit geçir.', 'Your mood is good; spend time with loved ones.'] };
      paras.push(tip[best][li]);
      if (d.retrogrades.includes('mercury')) say('Merkür retroda: önemli mesajları göndermeden önce bir kez daha oku.', 'Mercury is retrograde: reread important messages before sending.');
      go('Bugün ekranı', 'Today screen', 'today');
      sug('Bu ay nasıl?|Retro var mı?|Aşk hayatım', 'This month?|Any retrogrades?|My love life');
      break;
    }
    case 'love': {
      const ml = mirrorLines(chart).find(m => m.cat === 'love');
      if (ml) say(`Aşkta sen şöylesin: ${lc(first(ml.text.tr))}`, `In love, you’re like this: ${lc(first(ml.text.en))}`);
      const ws = upcoming(['love'], 36, 2);
      if (ws.length) { say('Sıradaki aşk dönemlerin:', 'Your next love periods:'); ws.forEach(w => paras.push(winShort(w))); }
      else say('Yakında güçlü bir aşk dönemi görünmüyor; bu, kendine yatırım yapma zamanı.', 'No strong love period soon; time to invest in yourself.');
      const bd = bestDays(chart, 'love', 30).slice(0, 2);
      if (bd.length) say(`Buluşma için önümüzdeki iyi günler: ${bd.map(x => fmtD(x.date)).join(' ve ')}.`, `Good days ahead for a date: ${bd.map(x => fmtD(x.date)).join(' and ')}.`);
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Ne zaman evlenirim?|Eşim nasıl biri?|Uyumumuz nasıl?', 'When will I marry?|What is my spouse like?|Our compatibility');
      noTime();
      break;
    }
    case 'marriage': {
      const mw = marriageWindows(chart, now, 3, undefined, person);
      if (mw.length) {
        const [top, ...rest] = [...mw].sort((a, b) => b.techs.length - a.techs.length || b.score - a.score);
        say(`En güçlü evlilik pencereni ${when(top)} olarak görüyorum (${top.techs.length} teknik aynı yeri gösteriyor).`, `I see your strongest marriage window as ${when(top)} (${top.techs.length} techniques point there).`);
        if (rest.length) say(`Yedekte: ${rest.map(w => when(w)).join(', ')}.`, `Backups: ${rest.map(w => when(w)).join(', ')}.`);
        if (top.calib) say('Bu tarihte, geçmişte senin için tutmuş işaretler de var; güvenim yüksek.', 'This date also carries signs that worked for you before; I’m fairly confident.');
      } else say('Önümüzdeki yıllarda belirgin bir evlilik penceresi çıkmadı.', 'No clear marriage window in the coming years.');
      if (!(profile.events ?? []).some(e => e.type === 'love')) say('İpucu: geçmişte bir ilişkinin başladığı tarihi eklersen tahminimi sana göre ayarlarım.', 'Tip: add a past relationship date and I’ll tune this to you.');
      go('Ayrıntılar', 'Details', 'love:spouse');
      sug('Eşim nasıl biri?|Aşk hayatım|Uyumumuz nasıl?', 'What is my spouse like?|My love life|Our compatibility');
      noTime();
      break;
    }
    case 'spouse': {
      const sp = spouseProfile(chart, lang);
      if (sp) { say('Haritana göre eşin hakkında kısaca:', 'Briefly, about your spouse:'); sp.slice(0, 3).forEach(s => paras.push(`✦ ${s.title[lang].replace(/[?:]\s*$/, '')}: ${first(s.text[lang])}`)); }
      else say('Eşini anlatmam için doğum saatin lazım; 7. evin burcu saate bağlı.', 'I need your birth time to describe your spouse; the 7th house depends on it.');
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Ne zaman evlenirim?|Aşk hayatım', 'When will I marry?|My love life');
      noTime();
      break;
    }
    case 'career': case 'money': {
      if (timed && chart.mc !== null) { const s = Math.floor(chart.mc / 30); say(`Kariyer noktan ${SIGNS[s].tr}: işinde ${lc(SIGN_KEYWORDS[s].tr)} öne çıkıyor.`, `Your career point is ${SIGNS[s].en}: ${SIGN_KEYWORDS[s].en.toLowerCase()} stand out in your work.`); }
      const ml = mirrorLines(chart).find(m => m.cat === 'work');
      if (ml) paras.push(first(ml.text[lang]));
      const ws = upcoming(['career'], 36, 2);
      if (ws.length) { say('Sıradaki kariyer dönemlerin:', 'Your next career periods:'); ws.forEach(w => paras.push(winShort(w))); }
      const pd = pdSoon(6, ['mc']);
      if (pd) say(`Uzun vadede: ${fmtM(pd.date)} civarı ${BODIES[pd.prom].name.tr} kariyer noktana ulaşıyor.`, `Long term: around ${fmtM(pd.date)} ${BODIES[pd.prom].name.en} reaches your career point.`);
      const bd = bestDays(chart, 'career', 30).slice(0, 2);
      if (bd.length) say(`Görüşme ya da imza için: ${bd.map(x => fmtD(x.date)).join(' ve ')}.`, `For an interview or signing: ${bd.map(x => fmtD(x.date)).join(' and ')}.`);
      go('Portföy', 'Portfolio', 'portfolio');
      sug('Bu yıl|Bu işe girecek miyim?|Hangi şehir bana iyi gelir?', 'This year|Will I get this job?|Which city suits me?');
      noTime();
      break;
    }
    case 'home': case 'travel': case 'change': {
      const t: Topic = intent;
      if (t === 'home') say(`Ailenle bağını Ay anlatır; seninki ${SIGNS[chart.positions.moon.sign].tr} burcunda: ${lc(first(placementText('moon', chart.positions.moon.sign).tr))}`, `The Moon describes your family bond; yours is in ${SIGNS[chart.positions.moon.sign].en}: ${lc(first(placementText('moon', chart.positions.moon.sign).en))}`);
      const ws = upcoming([t], 36, 3);
      if (ws.length) { say(`${uc(TOPIC[t][0])} için işaretlediğim tarihler:`, `Dates I’ve marked for ${TOPIC[t][1]}:`); ws.forEach(w => paras.push(winShort(w))); }
      else say('Yakın vadede bu konuda büyük bir hareket görünmüyor.', 'No big movement on this soon.');
      go('Önemli dönemler', 'Key periods', 'chart:timeline');
      sug('Bu yıl|Hangi şehir bana iyi gelir?', 'This year|Which city suits me?');
      noTime();
      break;
    }
    case 'self': {
      const ms = mirrorLines(chart);
      say('Haritan senin hakkında bana şunları fısıldıyor:', 'Your chart whispers this about you:');
      ms.slice(page * 3, page * 3 + 3).forEach(m => paras.push(`✦ ${first(m.text[lang])}`));
      say(`Kendini bul’da kaydırabileceğin ${ms.length} cümle var.`, `There are ${ms.length} lines to swipe in Find yourself.`);
      go('Kendini bul', 'Find yourself', 'explore:mirror');
      sug('Burcum ne?|Ünlü ikizim kim?|Aşkta nasılım?', 'What are my signs?|Who is my celebrity twin?|How am I in love?');
      break;
    }
    case 'bigthree': {
      const P = chart.positions, a = timed ? Math.floor(chart.asc! / 30) : -1;
      say(`Güneşin ${SIGNS[P.sun.sign].tr}, Ayın ${SIGNS[P.moon.sign].tr}${timed ? `, yükselenin ${SIGNS[a].tr}` : ''}.`, `Your Sun is ${SIGNS[P.sun.sign].en}, Moon ${SIGNS[P.moon.sign].en}${timed ? `, rising ${SIGNS[a].en}` : ''}.`);
      say(`Yani özünde ${lc(SIGN_KEYWORDS[P.sun.sign].tr)}; içinde ${lc(SIGN_KEYWORDS[P.moon.sign].tr)}${timed ? `; dışarıdan ise ${lc(SIGN_KEYWORDS[a].tr)}` : ''}.`, `So at your core: ${SIGN_KEYWORDS[P.sun.sign].en.toLowerCase()}; inside: ${SIGN_KEYWORDS[P.moon.sign].en.toLowerCase()}${timed ? `; on the outside: ${SIGN_KEYWORDS[a].en.toLowerCase()}` : ''}.`);
      go('Doğum haritan', 'Birth chart', 'chart');
      sug('Beni anlat|Ünlü ikizim kim?', 'Describe me|Who is my celebrity twin?');
      noTime();
      break;
    }
    case 'retro': {
      const r = computeDaily(chart, now).retrogrades;
      if (!r.length) say('Şu an geri giden gezegen yok, yollar açık!', 'No planets retrograde right now, the roads are clear!');
      else say(`Şu an geri gidenler: ${r.map(p => BODIES[p].name.tr).join(', ')}.${r.includes('mercury') ? ' Merkür de aralarında: sözleşmeleri ve mesajları iki kez kontrol et.' : r.includes('venus') ? ' Venüs retroda: eski aşklar gündeme gelebilir.' : ' Kişisel gezegenler düz gidiyor, günlük işler rahat.'}`, `Retrograde now: ${r.map(p => BODIES[p].name.en).join(', ')}.${r.includes('mercury') ? ' Mercury too: double-check contracts and messages.' : r.includes('venus') ? ' Venus is retrograde: exes may resurface.' : ' Personal planets are direct, daily life is smooth.'}`);
      go('Şimdiki gökyüzü', 'Sky now', 'chart:now');
      sug('Bugün nasıl?|Bu ay', 'How is today?|This month');
      break;
    }
    case 'celeb': {
      const tw = celebTwins(chart, chart.input, (profile as any)?.gender).slice(0, 3);
      say(`Ünlü ikizlerin: ${tw.map(t => `${t.name} (%${t.score})`).join(', ')}.`, `Your celebrity twins: ${tw.map(t => `${t.name} (${t.score}%)`).join(', ')}.`);
      if (tw[0]?.reasons.length) say(`${tw[0].name} ile ortak noktanız: ${tw[0].reasons.slice(0, 2).map(r => lc(r.tr)).join(', ')}.`, `What you share with ${tw[0].name}: ${tw[0].reasons.slice(0, 2).map(r => r.en.toLowerCase()).join(', ')}.`);
      go('Ünlü ikizin', 'Celebrity twins', 'explore:twin');
      sug('Beni anlat|Hangi şehir bana iyi gelir?', 'Describe me|Which city suits me?');
      break;
    }
    case 'city': {
      if (!timed) { say('Şehir önerisi için doğum saatin lazım; gezegen çizgileri saate bağlı.', 'I need your birth time for city picks; planet lines depend on it.'); go('Saat düzeltme', 'Rectification', 'chart:rectify'); break; }
      const picks = cityPicks(chart, bigCities()).filter(p => p.good).slice(0, 3);
      say(picks.length ? `Sana iyi gelecek şehirler: ${picks.map(p => `${p.city} (${lc(p.theme.tr)})`).join(', ')}.` : 'Belirgin bir şehir çıkmadı.', picks.length ? `Cities that suit you: ${picks.map(p => `${p.city} (${p.theme.en.toLowerCase()})`).join(', ')}.` : 'No clear city came up.');
      if (picks[0]) paras.push(first(picks[0].why[lang]));
      go('Şehirlerin', 'Your cities', 'explore:cities');
      sug('Kariyerim|Bu yıl', 'My career|This year');
      break;
    }
    case 'matrix': {
      const m = destinyMatrix(chart.input.day, chart.input.month, chart.input.year);
      say(`Kader matrisinde ana kartın ${ARCANA[m.E].name.tr}, kişilik kartın ${ARCANA[m.A].name.tr}.`, `In your destiny matrix your core card is ${ARCANA[m.E].name.en}, personality card ${ARCANA[m.A].name.en}.`);
      go('Matris', 'Matrix', 'matrix');
      sug('Beni anlat|Ünlü ikizim kim?', 'Describe me|Who is my celebrity twin?');
      break;
    }
    case 'compat': {
      const others = people.filter(p => p.id !== profile.id);
      const q = question.toLocaleLowerCase('tr');
      const other = others.find(p => p.name && q.includes(p.name.toLocaleLowerCase('tr').split(' ')[0])) ?? others[0];
      if (!other) { say('Uyuma bakmam için önce birini eklemen lazım. Aşk → Uyum analizi’nden ekleyebilirsin.', 'Add someone first so I can check compatibility: Love → Compatibility.'); go('Uyum analizi', 'Compatibility', 'love:compat'); break; }
      let oc: Chart | null = null; try { oc = computeChart(other.birth); } catch { oc = null; }
      if (!oc) break;
      const sy = synastry(chart, oc);
      const PART: Record<string, [string, string]> = { attraction: ['çekim', 'attraction'], emotional: ['duygusal bağ', 'emotional bond'], communication: ['iletişim', 'communication'], longterm: ['uzun vade', 'long term'] };
      const sorted = [...sy.parts].sort((a, b) => b.score - a.score);
      say(`${other.name || 'O'} ile uyumunuz %${sy.total}. En güçlü yanınız ${PART[sorted[0].key][0]}, üzerinde çalışmanız gereken ${PART[sorted[sorted.length - 1].key][0]}.`, `You and ${other.name || 'them'}: ${sy.total}% match. Strongest: ${PART[sorted[0].key][1]}; to work on: ${PART[sorted[sorted.length - 1].key][1]}.`);
      if (sy.aspects[0]) paras.push(first(sy.aspects[0].text[lang]));
      go('Uyum ayrıntısı', 'Compatibility details', `love:compat:${other.id}`);
      sug('Ne zaman evlenirim?|Aşk hayatım', 'When will I marry?|My love life');
      break;
    }
    case 'bestday': {
      const bl = bestDays(chart, 'love', 30).slice(0, 2), bc = bestDays(chart, 'career', 30).slice(0, 2);
      say(`Önümüzdeki 30 gün için takvimin: aşk ve buluşma ${bl.map(x => fmtD(x.date)).join(', ') || '—'}; iş ve imza ${bc.map(x => fmtD(x.date)).join(', ') || '—'}.`, `Your next 30 days: love & dates ${bl.map(x => fmtD(x.date)).join(', ') || '—'}; work & signing ${bc.map(x => fmtD(x.date)).join(', ') || '—'}.`);
      go('Bugün ekranı', 'Today screen', 'today');
      sug('Bugün nasıl?|Bu ay', 'How is today?|This month');
      break;
    }
    case 'yesno': {
      const key = /evlen|evlilik|nikah|nişan|ilişki|sevgili|aşk|marr|love/i.test(question) ? 'love' : /yaz|dön|ara|mesaj|text|call|back/i.test(question) ? 'contact' : /iş|terfi|kariyer|job|promot/i.test(question) ? 'career' : /para|maaş|money/i.test(question) ? 'money' : /ev|taşın|home|move/i.test(question) ? 'home' : /yolculuk|seyahat|yurt|travel|abroad/i.test(question) ? 'travel' : /okul|sınav|kabul|study|exam/i.test(question) ? 'study' : 'wish';
      const qq = QUESTIONS.find(x => x.key === key) ?? QUESTIONS[QUESTIONS.length - 1];
      const child = /çocu|bebek|hamile|child|baby|pregnan/i.test(question);
      const r = castHorary(now, chart.input.lat, chart.input.lon, child ? 5 : qq.house);
      if (child) say('Çocuk soruları haritanın 5. evinden okunur.', 'Questions about children are read from the 5th house.');
      const v = VERDICT_TEXT[r.verdict];
      say(`Bu anın haritasına baktım. Kısa cevap: ${lc(v.title.tr)}.`, `I looked at the chart of this moment. Short answer: ${v.title.en.toLowerCase()}.`);
      const ql = Q_LINE[key]?.[v.tone]?.[lang];
      if (ql) paras.push(ql);
      if (r.timing) { const d = new Date(now.getTime() + r.timing.days * 864e5); say(`Zamanlama: ${fmtD(d)} civarı.`, `Timing: around ${fmtD(d)}.`); }
      go('Soru sor ekranı', 'Ask screen', 'ask');
      sug('Bu yıl|Aşk hayatım', 'This year|My love life');
      break;
    }
    case 'spouseLook': {
      if (!timed) { say('Eşinin görünüşü 7. evin burcundan okunur; bunun için doğum saatin lazım.', 'Your spouse’s looks come from the 7th house sign; I need your birth time.'); go('Saat düzeltme', 'Rectification', 'chart:rectify'); break; }
      const s7 = Math.floor(chart.cusps[6] / 30), r7 = SIGN_RULERS[s7];
      const strip = (x?: string) => (x ?? '').replace(/^[^:]{2,20}:\s*/, '');
      const signT = strip(LILLY_SIGN_FORM[s7].tr), planT = strip(LILLY_PLANET_FORM[r7]?.tr);
      const segs = (t: string) => t.split(/[,;]/).map(x => x.trim().replace(/\.$/, '')).filter(Boolean);
      const all2 = [...segs(signT), ...segs(planT)];
      const find = (re: RegExp) => all2.filter(x => re.test(x));
      const qq = question.toLocaleLowerCase('tr');
      const quote = (xs: string[]) => xs.slice(0, 2).map(x => `“${x}”`).join(L(' ve ', ' and '));
      const wantsHair = /sarı|saç|kumral|kızıl|blond|hair/.test(qq), wantsDark = /esmer|koyu|siyah|kara/.test(qq), wantsHeight = /boy|uzun|kısa|tall|short/.test(qq);
      const wantsEyes = /göz|eye/.test(qq), wantsBody = /zayıf|kilolu|ince|dolgun|fit|kilo/.test(qq), wantsSkin = /ten|esmer|beyaz/.test(qq);
      let done = false;
      if (wantsHair || (wantsDark && !wantsSkin)) {
        const hair = find(/saç/); const light = hair.filter(x => /sarı|açık|kumral|kestane|sarımsı/.test(x)), dark = hair.filter(x => /koyu|siyah|kara/.test(x) && !/açık/.test(x));
        const askLight = /sarı|blond|kumral/.test(qq) && !wantsDark;
        if (!hair.length) say('Saç rengi için haritan net bir şey söylemiyor.', 'Your chart doesn’t say much about hair colour.');
        else if (light.length && !dark.length) say(askLight ? `Büyük ihtimalle evet ✦ Tarif ${quote(light)} diyor; sarışın ya da açık kumral bir tip.` : `Pek sanmıyorum; tarif ${quote(light)} diyor, yani açık renk saçlı biri.`, askLight ? `Most likely yes ✦ The description says ${quote(light)}: blond or light brown.` : `Not really; it says ${quote(light)}, so light-haired.`);
        else if (dark.length && !light.length) say(askLight ? `Pek değil; tarif ${quote(dark)} diyor. Sarışından çok koyu saçlı biri görünüyor.` : `Evet, büyük ihtimalle ✦ Tarif ${quote(dark)} diyor.`, askLight ? `Not really; it says ${quote(dark)}. Darker hair rather than blond.` : `Most likely yes ✦ It says ${quote(dark)}.`);
        else say(`Karışık sinyal: burç ${quote(segs(signT).filter(x => /saç/.test(x)))}, partnerini temsil eden gezegen ${quote(segs(planT).filter(x => /saç/.test(x)))} diyor. Arada bir ton, mesela açık kahve ya da kumral olabilir.`, `Mixed signal: the sign says ${quote(segs(signT).filter(x => /saç/.test(x)))}, the planet says ${quote(segs(planT).filter(x => /saç/.test(x)))}. Something in between is likely.`);
        done = true;
      }
      if (wantsHeight) {
        const h = find(/boy|uzun|kısa|ufak/).filter(x => !/saç|yüz|boyun|kol|parmak|burun/.test(x) || /boy/.test(x)); const tall = h.filter(x => /uzun boy|uzun ve|dik|üst(ü|ün)nde|uzun,/.test(x) && !/değil/.test(x)), short = h.filter(x => /kısa|ufak|değil/.test(x));
        if (tall.length && !short.length) say(`Boyu için: uzun ya da ortanın üstü ✦ ${quote(tall)}.`, `Height: tall or above average ✦ ${quote(tall)}.`);
        else if (short.length && !tall.length) say(`Boyu için: çok uzun değil ✦ ${quote(short)}.`, `Height: not very tall ✦ ${quote(short)}.`);
        else if (tall.length && short.length) say(`Orta boy civarı: burç ${quote(tall)}, gezegen ${quote(short)} diyor; ikisinin ortası.`, `Around average height: one says ${quote(tall)}, the other ${quote(short)}.`);
        else if (h.length) say(`Boy konusunda tarif şöyle: ${quote(h)}.`, `On height the description says: ${quote(h)}.`);
        else say('Boy hakkında net bir işaret yok.', 'No clear sign about height.');
        done = true;
      }
      if (wantsEyes) { const e = find(/göz/); say(e.length ? `Gözleri: ${quote(e)}.` : 'Gözler hakkında net bir işaret yok.', e.length ? `Eyes: ${quote(e)}.` : 'No clear sign about the eyes.'); done = true; }
      if (wantsBody) { const b = find(/ince|zayıf|dolgun|iri|güçlü|kompakt|yapı/); say(b.length ? `Yapısı: ${quote(b)}.` : 'Beden yapısı hakkında net bir işaret yok.', b.length ? `Build: ${quote(b)}.` : 'No clear sign about build.'); done = true; }
      if (wantsSkin && !done) {
        const t = find(/ten/); const dark = t.filter(x => /esmer|koyu|buğday|yanmış|zeytin|kızıl/.test(x)), light = t.filter(x => /açık|solgun|beyaz|berrak|pembe/.test(x));
        const askDark = /esmer|koyu/.test(qq);
        if (!t.length) say('Ten rengi hakkında net bir işaret yok.', 'No clear sign about skin tone.');
        else if (askDark && dark.length && !light.length) say(`Evet, büyük ihtimalle ✦ Tarif ${quote(dark)} diyor.`, `Most likely yes ✦ It says ${quote(dark)}.`);
        else if (askDark && light.length && !dark.length) say(`Pek sanmıyorum; tarif ${quote(light)} diyor, yani açık tenli biri.`, `Not really; it says ${quote(light)}, so fair-skinned.`);
        else say(`Teni: ${quote(t)}.`, `Skin: ${quote(t)}.`);
        done = true;
      }
      if (/güzel|yakışıklı|çekici|hoş|tatlı|handsome|beautiful|pretty/.test(qq) && !done) {
        const b = find(/güzel|sevimli|hoş|yakışıklı|çekici|parlak|canlı/);
        say(b.length ? `Haritan bu konuda cömert ✦ Tarif ${quote(b)} diyor.` : 'Tarif güzellikten çok karakteri öne çıkarıyor; çekicilik onun duruşunda.', b.length ? `Your chart is generous here ✦ It says ${quote(b)}.` : 'The description stresses character more than looks; the charm is in their presence.');
        done = true;
      }
      if (!done) say(`Haritana göre eşinin tarifi: ${lc(signT).replace(/\.$/, '')}.`, `Your spouse’s description: ${lc(strip(LILLY_SIGN_FORM[s7].en)).replace(/\.$/, '')}.`);
      say('Bunlar eğilim; gerçek kişi bazılarını taşır, hepsini değil.', 'These are tendencies; the real person carries some of them, not all.');
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Ne iş yapıyor?|Nerede tanışacağız?|Ne zaman evlenirim?', 'What does she/he do?|Where will we meet?|When will I marry?');
      break;
    }
    case 'spouseJob': {
      const j = spouseJob(chart);
      say(j ? `Eşinin işi için ipucu: ${first(j.text[lang])}` : 'Eşinin mesleğini söylemem için doğum saatin lazım.', j ? `A hint about your spouse’s work: ${first(j.text[lang])}` : 'I need your birth time to talk about your spouse’s work.');
      const sp = spouseProfile(chart, lang)?.find(x => x.id === 'life');
      if (sp) paras.push(first(sp.text[lang]));
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Nerede tanışacağız?|Sarışın mı?|Ne zaman evlenirim?', 'Where will we meet?|Are they blond?|When will I marry?');
      break;
    }
    case 'spouseMeet': {
      const sp = spouseProfile(chart, lang)?.find(x => x.id === 'meet');
      say(sp ? `Tanışma yeriniz için ipucu: ${first(sp.text[lang])}` : 'Tanışma yerini söylemem için doğum saatin lazım.', sp ? `A hint about where you’ll meet: ${first(sp.text[lang])}` : 'I need your birth time to say where you’ll meet.');
      if (timed && chart.vertex !== null) say(`Bir de kader noktan (Vertex) ${SIGNS[Math.floor(chart.vertex / 30)].tr} burcunda; “kader gibi” karşılaşmalar bu burcun tarzında gelir.`, `Your Vertex (point of fate) is in ${SIGNS[Math.floor(chart.vertex / 30)].en}; fated meetings come in that sign’s style.`);
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Ne zaman evlenirim?|Ne iş yapıyor?', 'When will I marry?|What does she/he do?');
      break;
    }
    case 'spouseAge': {
      if (!timed) { say('Yaş farkı 7. evden okunur; doğum saatin lazım.', 'Age difference comes from the 7th house; I need your birth time.'); break; }
      const s7 = Math.floor(chart.cusps[6] / 30), h = ageHint(chart, SIGN_RULERS[s7], s7);
      say(h ? first(h[lang]) : 'Yaş farkı konusunda haritanda belirgin bir işaret yok; büyük ihtimalle yaşıtın gibi biri.', h ? first(h[lang]) : 'No marked sign about age difference; probably someone close to your age.');
      go('Gelecekteki eşin', 'Future spouse', 'love:spouse');
      sug('Sarışın mı?|Ne zaman evlenirim?', 'Are they blond?|When will I marry?');
      break;
    }
    case 'why': {
      const W: Partial<Record<Intent, [string, string]>> = {
        year: ['Yılın teması yıllık profeksiyondan (her yaş bir eve denk gelir) ve Güneş dönüşünden geliyor. Tarihler ise hayat takviminden: transit, progresyon, solar arc, primer direksiyon ve tutulmaların aynı aylarda buluştuğu yerler.', 'The year’s theme comes from the annual profection and the solar return; the dates come from your life calendar, where transits, progressions, solar arcs, primary directions and eclipses meet.'],
        marriage: ['Evlilik pencerelerini; Venüs, 7. ev ve yöneticisi, Juno, Vertex, Evlilik noktası ve klasik eş gezegenine gelen transit, progresyon, solar arc ve primer direksiyonlardan buluyorum. Ne kadar çok teknik aynı aya düşerse o kadar güçlü sayıyorum.', 'I find marriage windows from transits, progressions, solar arcs and primary directions to Venus, the 7th house and its ruler, Juno, the Vertex, the Lot of Marriage and the classical spouse planet. The more techniques land on the same months, the stronger.'],
        love: ['Aşk tarafını Venüs’ün burcundan ve evinden, dönemleri ise hayat takvimindeki aşk işaretlerinden okuyorum.', 'I read love from Venus’s sign and house, and the periods from the love signs in your life calendar.'],
        spouse: ['Eşini 7. evin burcundan, o evin yöneticisinden ve yöneticinin bulunduğu evden okuyorum; klasik astrolojinin yöntemi bu.', 'I read your spouse from the 7th house sign, its ruler and the house the ruler sits in; that’s the classical method.'],
        spouseLook: ['Görünüş tarifi, 17. yüzyıl astroloğu William Lilly’nin burç ve gezegen tariflerinden geliyor: 7. evin burcu ve o evin yöneticisi.', 'The look comes from William Lilly’s 17th-century sign and planet descriptions: your 7th house sign and its ruler.'],
        career: ['Kariyeri MC’nin (tepe noktası) burcundan, dönemleri hayat takvimindeki kariyer işaretlerinden ve MC’ye gelen primer direksiyonlardan okuyorum.', 'I read career from your MC sign, and periods from career signs and primary directions to the MC.'],
        today: ['Bugünü, gökteki gezegenlerin doğum haritana yaptığı açılardan ve Ay’ın senin doğum Güneşine göre evresinden hesaplıyorum.', 'I calculate today from the sky’s aspects to your birth chart and the Moon’s phase relative to your birth Sun.'],
        yesno: ['Evet/hayır sorularında soruyu sorduğun anın haritasını (horary) kuruyorum: seni ve konuyu temsil eden gezegenlerin buluşup buluşmadığına bakıyorum.', 'For yes/no questions I cast the chart of the moment you asked (horary) and check whether the planets for you and the matter meet.'],
        self: ['Bu cümleler “Kendini bul” bölümünden; her biri haritandaki bir birleşime (açı, ev, burç) bağlı.', 'These lines come from “Find yourself”; each is tied to a combination in your chart.'],
      };
      const w = (last && W[last]) || W[last && LOVE_CTX.includes(last) ? 'spouse' : 'year']!;
      paras.push(w[li]);
      sug('Bu yıl|Aşk hayatım|Beni anlat', 'This year|My love life|Describe me');
      break;
    }
    case 'more': {
      if (last && last !== 'more' && last !== 'why') return answer(last, chart, profile, lang, question, people, undefined, page + 1);
      say('Neyin devamını istersin? Aşağıdan bir konu seç.', 'More of what? Pick a topic below.');
      break;
    }
    case 'placement': {
      const qn = ' ' + question.toLocaleLowerCase('tr') + ' ';
      const id = planetIn(qn) ?? 'sun';
      if (id === 'asc' || id === 'mc') {
        if (!timed) { say('Bunun için doğum saatin lazım.', 'I need your birth time for that.'); noTime(); break; }
        const sg = Math.floor((id === 'asc' ? chart.asc! : chart.mc!) / 30);
        say(id === 'asc' ? `Yükselenin ${SIGNS[sg].tr}: insanlar seni ilk gördüğünde ${lc(SIGN_KEYWORDS[sg].tr)} enerjisi alıyor.` : `MC’n (kariyer noktan) ${SIGNS[sg].tr}: işinde ${lc(SIGN_KEYWORDS[sg].tr)} öne çıkıyor.`, id === 'asc' ? `Your rising sign is ${SIGNS[sg].en}: people first sense ${SIGN_KEYWORDS[sg].en.toLowerCase()}.` : `Your MC is ${SIGNS[sg].en}: ${SIGN_KEYWORDS[sg].en.toLowerCase()} stand out in your work.`);
        go('Doğum haritan', 'Birth chart', 'chart');
        break;
      }
      const p = chart.positions[id];
      if (!p) { say('Bu nokta haritanda hesaplanmıyor.', 'That point isn’t calculated in your chart.'); break; }
      const nm = BODIES[id].name;
      say(`${nm.tr} senin haritanda ${SIGNS[p.sign].tr} burcunda${timed && p.house ? `, ${p.house}. evinde` : ''}${p.retro ? ' ve doğumda retroydu' : ''}.`, `Your ${nm.en} is in ${SIGNS[p.sign].en}${timed && p.house ? `, in house ${p.house}` : ''}${p.retro ? ', retrograde at birth' : ''}.`);
      paras.push(first(placementText(id, p.sign)[lang]));
      const ph = timed && p.house ? PLANET_HOUSE[id]?.[p.house - 1] : null;
      if (ph) paras.push(first(ph[lang]));
      go('Karakterin, yerleşim yerleşim', 'Placement by placement', 'chart');
      sug('Venüsüm nerede?|Marsım nerede?|7. evim', 'Where is my Venus?|Where is my Mars?|My 7th house');
      break;
    }
    case 'house': {
      const h = houseIn(question.toLocaleLowerCase('tr'));
      if (!timed) { say(`${h}. ev ${HOUSES[h - 1].area.tr} demek; ama senin evlerini hesaplamam için doğum saatin lazım.`, `House ${h} is about ${HOUSES[h - 1].area.en}; but I need your birth time to compute your houses.`); noTime(); break; }
      const sg = Math.floor(chart.cusps[h - 1] / 30);
      const inside = (['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'] as const).filter(p => chart.positions[p].house === h);
      const ruler = SIGN_RULERS[sg];
      say(`${h}. ev: ${HOUSES[h - 1].area.tr}. Senin haritanda ${SIGNS[sg].tr} burcuyla başlıyor.`, `House ${h}: ${HOUSES[h - 1].area.en}. In your chart it begins in ${SIGNS[sg].en}.`);
      say(inside.length ? `İçinde ${inside.map(p => BODIES[p].name.tr).join(', ')} var; bu alan hayatında hareketli.` : `İçi boş; bu kötü değil, alanı yöneticisi ${BODIES[ruler].name.tr} (${chart.positions[ruler].house}. evde) yönetiyor.`, inside.length ? `${inside.map(p => BODIES[p].name.en).join(', ')} sit here; this area is busy in your life.` : `It’s empty; that’s fine — its ruler ${BODIES[ruler].name.en} (in house ${chart.positions[ruler].house}) runs it.`);
      if (inside[0]) { const ph = PLANET_HOUSE[inside[0]]?.[h - 1]; if (ph) paras.push(first(ph[lang])); }
      go('Doğum haritan', 'Birth chart', 'chart');
      sug(`${h === 7 ? 10 : 7}. evim|Venüsüm nerede?|Beni anlat`, `My ${h === 7 ? 10 : 7}th house|Where is my Venus?|Describe me`);
      break;
    }
    case 'sign': {
      const sg = signIn(' ' + question.toLocaleLowerCase('tr'));
      const mine = (['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'] as const).filter(p => chart.positions[p].sign === sg);
      const ascHere = timed && Math.floor(chart.asc! / 30) === sg;
      say(`${SIGNS[sg].tr}: ${lc(SIGN_KEYWORDS[sg].tr)}.`, `${SIGNS[sg].en}: ${SIGN_KEYWORDS[sg].en.toLowerCase()}.`);
      say(mine.length || ascHere ? `Senin haritanda bu burçta ${[...mine.map(p => BODIES[p].name.tr), ...(ascHere ? ['yükselenin'] : [])].join(', ')} var; yani bu enerji sende de çalışıyor.` : `Senin haritanda bu burçta kişisel gezegen yok; ama biriyle uyumuna bakarken işine yarar.`, mine.length || ascHere ? `In your chart ${[...mine.map(p => BODIES[p].name.en), ...(ascHere ? ['your rising'] : [])].join(', ')} ${mine.length + (ascHere ? 1 : 0) > 1 ? 'are' : 'is'} in this sign, so this energy works in you too.` : `You have no personal planets in this sign; useful when checking compatibility.`);
      sug('Burcum ne?|Beni anlat|Uyumumuz nasıl?', 'What are my signs?|Describe me|Our compatibility');
      break;
    }
    case 'term': {
      const i = termIn(question);
      const t = TERMS[Math.max(0, i)];
      say(`${t.t[0]}: ${t.d[0]}`, `${t.t[1]}: ${t.d[1]}`);
      const NAV: Record<string, string> = { 'Transit': 'chart:transit', 'Progresyon': 'chart:progressed', 'Solar Arc': 'chart:solarArc', 'Güneş dönüşü': 'chart:solarReturn', 'Ay dönüşü': 'chart:lunarReturn', 'Sinastri': 'love:compat', 'Kompozit harita': 'love:compat', 'Davison haritası': 'love:compat', 'Kader matrisi': 'matrix', 'Karmik kuyruk': 'matrix', 'Horary (soru haritası)': 'ask', 'Primer direksiyon': 'chart:primary', 'Drakonik harita': 'chart:draconic', 'Antiscia': 'chart:antiscia' };
      if (NAV[t.t[0]]) go('Uygulamada aç', 'Open in the app', NAV[t.t[0]]);
      go('Terimler', 'Glossary', 'help');
      sug('Bu yıl|Beni anlat', 'This year|Describe me');
      break;
    }
    case 'search': {
      // Haritadan çıkan cümleler içinde sorudaki kelimelere en yakın olanları bul
      const ws = tokens(question).filter(w => w.length >= 3);
      const scored = mirrorLines(chart).map(m => ({ m, s: tokens(m.text.tr).filter(t => t.length >= 4 && ws.some(w => w.length >= 4 && like(w, t))).length })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || b.m.w - a.m.w);
      const hits = scored.filter(x => x.s === scored[0]?.s).slice(0, 2);
      const bestSentence = (t: string) => { const ss = t.replace(/(\d)\./g, '$1\u2024').match(/[^.!?]+[.!?]+/g)?.map(x => x.trim().replace(/\u2024/g, '.')) ?? [t]; return ss.map(x => ({ x, n: tokens(x).filter(k => ws.some(w => w.length >= 4 && like(w, k))).length })).sort((a, b) => b.n - a.n)[0].x; };
      if (hits.length) {
        say('Tam bu soruya hazır bir cevabım yok ama haritanda buna en yakın bulduğum şey:', 'I don’t have a ready answer for exactly that, but here’s the closest thing in your chart:');
        hits.forEach(h => paras.push(`✦ ${lang === 'tr' ? bestSentence(h.m.text.tr) : first(h.m.text.en)} (${h.m.why[lang]})`));
        go('Kendini bul', 'Find yourself', 'explore:mirror');
      } else {
        say(`${name ? name + ', ' : ''}buna hazır bir cevabım yok; ben yalnızca haritandan hesaplananları anlatabiliyorum. Şunlardan biri işine yarar mı?`, `${name ? name + ', ' : ''}I don’t have a ready answer for that; I can only talk about what your chart calculates. Would one of these help?`);
        say('✦ Zaman: bu yıl, bu ay, bugün, en iyi günler\n✦ Aşk: ne zaman evlenirim, eşim nasıl biri, uyumumuz\n✦ Sen: beni anlat, burcum, Venüsüm nerede, 7. evim\n✦ Diğer: kariyer, para, şehir, ünlü ikizim, “transit nedir?”', '✦ Time: this year, this month, today, best days\n✦ Love: when will I marry, my spouse, compatibility\n✦ You: describe me, my signs, where is my Venus, my 7th house\n✦ Other: career, money, city, celebrity twin, “what is a transit?”');
      }
      sug('Bu yıl beni ne bekliyor?|Beni anlat|Ne zaman evlenirim?', 'What does this year hold?|Describe me|When will I marry?');
      break;
    }
    case 'style': {
      const st = buildStyleReport(chart);
      const sp = STYLE[st.venus];
      say(`Tarzını Venüs anlatır; seninki ${SIGNS[st.venus].tr}: “${sp.aesthetic.tr}”.`, `Venus describes your style; yours is ${SIGNS[st.venus].en}: “${sp.aesthetic.en}”.`);
      say(`Sana yakışan renkler: ${st.palette.slice(0, 4).map(c => c.name.tr.toLocaleLowerCase('tr')).join(', ')}.`, `Colours that suit you: ${st.palette.slice(0, 4).map(c => c.name.en.toLowerCase()).join(', ')}.`);
      paras.push(first(sp.clothes[lang]));
      go('Portföy', 'Portfolio', 'portfolio');
      sug('Beni anlat|Ünlü ikizim kim?', 'Describe me|Who is my celebrity twin?');
      break;
    }
    case 'thanks': say('Rica ederim ✦ Başka ne merak ediyorsun?', 'You’re welcome ✦ What else are you curious about?'); break;
    default:
      say(`${name ? name + ', ' : ''}bunu tam anlayamadım. Bana şunları sorabilirsin: bu yıl, bu ay, bugün, aşk, ne zaman evleneceğin, eşinin nasıl biri olduğu, kariyer, para, burcun, ünlü ikizin, sana iyi gelen şehir, retrolar ya da “… olacak mı?” gibi evet/hayır soruları.`,
        `${name ? name + ', ' : ''}I didn’t quite get that. You can ask me about this year, this month, today, love, when you’ll marry, your spouse, career, money, your signs, celebrity twin, best city, retrogrades, or yes/no questions.`);
  }
  if (!suggest.length) sug('Bu yıl beni ne bekliyor?|Aşk hayatım|Bugün nasıl?', 'What does this year hold?|My love life|How is today?');
  if (page > 0) {
    const items = paras.filter(x => x.startsWith('✦'));
    paras.length = 0;
    if (items.length) { paras.push(L('Devamı:', 'More:')); paras.push(...items); }
    else paras.push(L('Bu konuda gösterecek başka bir şey kalmadı; ayrıntıların tamamı aşağıdaki ekranda.', 'Nothing more to show here; the full details are on the screen below.'));
  }
  return { intent, paras, actions, suggest, page };
}
