// F ve G tablolarındaki temaslar iki tarafa aynı cümleyle yazılmıştı; burada okuyanın hangi taraf olduğuna göre
// başa kısa bir "rol" cümlesi eklenir. [x, y]: x = ilk gezegenin sahibi okuyorsa, y = ikinci gezegenin sahibi okuyorsa.
import type { L } from './base';
import type { SynEntry } from './synTypes';
const l = (tr: string, en: string): L => ({ tr, en });
type R = [L, L];
const r = (xt: string, xe: string, yt: string, ye: string): R => [l(xt, xe), l(yt, ye)];

export const SYN_ROLES: Record<string, R> = {
  'sun|juno': r('Sen “ben kimim” diyen, {O} “biz neyiz” diye soran taraftasın.', 'You are the one asking “who am I”; {O} is the one asking “what are we”.', 'Sen “biz neyiz” diye soran, {O} “ben kimim” diyen taraftasın.', 'You are the one asking “what are we”; {O} is the one asking “who am I”.'),
  'moon|juno': r('İhtiyacını gösteren sensin, sözü veren {O}.', 'You show the need; {O} gives the vow.', 'Sözü veren sensin, ihtiyacını gösteren {O}.', 'You give the vow; {O} shows the need.'),
  'venus|juno': r('Sevgiyi sunan sensin, bağlılığı soran {O}.', 'You offer the love; {O} asks for the commitment.', 'Bağlılığı soran sensin, sevgiyi sunan {O}.', 'You ask for the commitment; {O} offers the love.'),
  'mars|juno': r('Harekete geçen sensin, “bu ciddi mi” diye yorumlayan {O}.', 'You are the one who acts; {O} reads it as “is this serious”.', '“Bu ciddi mi” diye yorumlayan sensin, harekete geçen {O}.', 'You read it as “is this serious”; {O} is the one who acts.'),
  'venus|lilith': r('Çeken ve cezbeden sensin; {O} bu çekimi zapt edemediğinden ürker.', 'You are the one who attracts; {O} is wary because they cannot tame the pull.', 'Çekimi zapt edemeyen ve bundan ürken sensin; {O} cezbeden taraf.', 'You are the one who cannot tame the pull and is wary of it; {O} is the one attracting.'),
  'mars|lilith': r('Kışkırtan ve ilk adımı atan sensin; {O} bunu ham bir çağrı olarak duyar.', 'You provoke and take the first step; {O} hears it as a raw call.', 'Bu ham çağrıyı duyan ve karşılık veren sensin; kışkırtan {O}.', 'You hear that raw call and answer it; {O} is the one provoking.'),
  'moon|lilith': r('Duygunu gösteren sensin; {O} bunu gölgesine dokunan bir yakınlık olarak yaşar.', 'You show your feeling; {O} experiences it as a closeness that touches their shadow.', 'Gölgene dokunulan sensin; duygu gösteren {O}.', 'You are the one whose shadow is touched; {O} is the one showing feeling.'),
  'sun|chiron': r('Işığın {Onun} hassas yerine düşüyor; farkında olmadan iyileştirebilir ya da acıtabilirsin.', 'Your light falls on {Onun} tender place; without noticing you can heal or hurt.', 'Hassas yerine temas edilen sensin; {O} kimliğiyle sana ayna olur.', 'Your tender place is the one touched; {O} mirrors you through their identity.'),
  'moon|chiron': r('Duygusal güvenin {Onun} eski yarasına temas ediyor; bakım veren taraf sen olabilirsin.', 'Your emotional safety touches {Onun} old wound; you may be the caring one.', 'Eski yarana dokunulan sensin; {O} sana duygusal güvence verir ya da eksikliğini hatırlatır.', 'Your old wound is touched; {O} gives you emotional reassurance or reminds you of what was missing.'),
  'venus|chiron': r('Sevgi dilin {Onun} sevilebilirlik yarasına dokunuyor; ona ilk kez “değerlisin” diyen sen olabilirsin.', 'Your love language touches {Onun} wound about being lovable; you may be the first to tell them “you are worthy”.', 'Sevilmeye layık olup olmadığın sorusu {O} ile yüzeye çıkar; sevgi beklentin yaraya çarpar.', 'The question of whether you deserve love surfaces with {O}; your expectation of love hits the wound.'),
  'mars|chiron': r('Eylemin ve öfken {Onun} eski acısına çarpabilir; sertliğini ayarlayan taraf sen olmalısın.', 'Your action and anger can hit {Onun} old pain; you are the one who should adjust your harshness.', 'Eski acın {Onun} hareketiyle tetiklenir; geri çekilen taraf sen olabilirsin.', 'Your old pain is triggered by {Onun} action; you may be the one who withdraws.'),
  'mercury|node': r('Sözlerin {Onun} yönünü belirliyor; yön veren sensin.', 'Your words set {Onun} direction; you are the one who guides.', 'Yön bulan sensin; {Onun} söyledikleri yolunu belirler.', 'You are the one who finds direction; what {O} says shapes your road.'),
  'mars|node': r('Hareket eden sensin; {O} yolunun doğru tarafını seninle bulur.', 'You are the one in motion; {O} finds the right side of their road with you.', 'Yolunun doğru tarafını {O} ile bulan sensin; harekete geçiren o.', 'You find the right side of your road with {O}; they set you in motion.'),
  'juno|asc': r('Bağlılık sözü sende, görünür yüzü {O}’da; seni “evlenilecek kişi” gibi görür.', 'The vow of commitment is yours, its visible face is {Onun}; they see you as “someone to marry”.', 'Görünen yüz sen, bağlılık sözü {O}’da; ilk bakışta onu “evlenilecek kişi” gibi görürsün.', 'You are the visible face, the vow is {Onun}; at first sight you see them as “someone to marry”.'),
  'sun|mc': r('Sen {Onun} hedeflerinin ışığısın.', 'You are the light on {Onun} goals.', '{O} senin hedeflerinin ışığı.', '{O} is the light on your goals.'),
  'moon|mc': r('Sen {Onun} kariyerini duygusal olarak besleyen taraftasın.', 'You are the one feeding {Onun} career emotionally.', '{O} senin kariyerini duygusal olarak besleyen taraf.', '{O} is the one feeding your career emotionally.'),
  'mercury|mc': r('Fikirlerinle {Onun} mesleki imajını şekillendiriyorsun.', 'With your ideas you shape {Onun} professional image.', '{O} fikirleriyle senin mesleki imajını şekillendiriyor.', '{O} shapes your professional image with their ideas.'),
  'venus|mc': r('Sen {Onun} kamusal imajına çekicilik katıyorsun.', 'You add charm to {Onun} public image.', '{O} senin kamusal imajına çekicilik katıyor.', '{O} adds charm to your public image.'),
  'mars|mc': r('Sen {Onun} hedeflerine enerji katan ya da meydan okuyan taraftasın.', 'You are the one adding energy to {Onun} goals, or challenging them.', '{O} senin hedeflerine enerji katan ya da meydan okuyan taraf.', '{O} is the one adding energy to your goals, or challenging them.'),
  'jupiter|mc': r('Sen {Onun} kariyerine şans ve inanç getiriyorsun.', 'You bring luck and belief to {Onun} career.', '{O} senin kariyerine şans ve inanç getiriyor.', '{O} brings luck and belief to your career.'),
  'saturn|mc': r('Sen {Onun} hedefine yapı ve sorumluluk getiriyorsun.', 'You bring structure and responsibility to {Onun} goal.', '{O} senin hedefine yapı ve sorumluluk getiriyor.', '{O} brings structure and responsibility to your goal.'),
  'pluto|mc': r('Sen {Onun} hayat yönünü dönüştüren taraftasın.', 'You are the one transforming {Onun} life direction.', '{O} senin hayat yönünü dönüştüren taraf.', '{O} is the one transforming your life direction.'),
  'jupiter|node': r('Şans ve cömertlik sende; {O} yönünü seninle bulur.', 'Luck and generosity are yours; {O} finds direction with you.', 'Yönünü {O} ile bulursun; şans ve cömertlik onda.', 'You find direction with {O}; luck and generosity are theirs.'),
  'saturn|node': r('Ders veren, sınırı koyan sensin.', 'You are the one teaching and setting the limit.', 'Dersi alan sensin; sınırı koyan {O}.', 'You are the one receiving the lesson; {O} sets the limit.'),
  'pluto|node': r('Dönüştüren sensin; {O} yolunu değiştirmeye zorlanır.', 'You are the one transforming; {O} is pushed to change their path.', 'Yolu değiştirilen sensin; dönüştüren {O}.', 'Your path is the one being changed; {O} is the transforming one.'),
  'mercury|juno': r('Sözün {Onun} bağlılık beklentisini besliyor.', 'Your words feed {Onun} expectation of commitment.', '{Onun} sözleri senin bağlılık beklentini besliyor.', '{Onun} words feed your expectation of commitment.'),
  'saturn|juno': r('Bağlılığa ciddiyet ve yük katan sensin.', 'You are the one adding seriousness and weight to commitment.', 'Bağlılığın ağırlığını taşıyan sensin; {O} ciddiyeti ve sorumluluğu getirir.', 'You carry the weight of commitment; {O} brings seriousness and responsibility.'),
  'node|asc': r('Sen {Onun} kaderine işaret eden kişisin.', 'You are the sign of fate pointing at {Onun} path.', '{O} senin kaderine işaret eden kişi.', '{O} is the sign of fate pointing at your path.'),
  'chiron|asc': r('Senin yaran, {Onun} kendini gösterme biçimiyle tetikleniyor.', 'Your wound is triggered by the way {O} presents themselves.', 'Kendini gösterme biçimin {Onun} eski yarasını tetikliyor.', 'The way you present yourself triggers {Onun} old wound.'),
  'lilith|asc': r('Senin gölgen, {Onun} ilk izleniminde çekim olarak görünüyor.', 'Your shadow shows up as attraction in {Onun} first impression of you.', 'Sen {Onun} gölgesine ilk bakışta çekim duyan taraftasın.', 'You are the one who feels a pull toward {Onun} shadow at first sight.'),
  'saturn|chiron': r('Sen {Onun} yarasına yapı ve zaman getiriyorsun.', 'You bring structure and time to {Onun} wound.', '{O} senin yarana yapı ve zaman getiriyor.', '{O} brings structure and time to your wound.'),
  'saturn|lilith': r('Sen {Onun} arzusuna sınır koyan sesisin.', 'You are the voice setting limits on {Onun} desire.', '{Onun} sınırları senin arzunu bastırabilir.', '{Onun} limits can suppress your desire.'),
  'pluto|lilith': r('Sen {Onun} en derin gizli yanını ortaya çıkarıyorsun.', 'You bring out {Onun} deepest hidden side.', '{O} senin en derin gizli yanını ortaya çıkarıyor.', '{O} brings out your deepest hidden side.'),
  'mercury|chiron': r('Sözlerin {Onun} “anlaşılmamak” yarasına dokunuyor.', 'Your words touch {Onun} wound about “not being understood”.', '{Onun} sözleri senin “anlaşılmamak” yarana dokunuyor.', '{Onun} words touch your wound about “not being understood”.'),
  'mercury|lilith': r('Sözlerin {O} için yasak ve çekici bir tada sahip.', 'Your words have a forbidden, alluring taste for {O}.', '{Onun} sözleri sende yasak bir çekim uyandırıyor.', '{Onun} words stir a forbidden pull in you.'),
};

/** Kayıtlı bir tabloya rolleri uygular: her ailenin x ve y metnine rol cümlesi eklenir. */
export function withRoles(tab: Record<string, SynEntry>): Record<string, SynEntry> {
  const out: Record<string, SynEntry> = {};
  for (const [k, ent] of Object.entries(tab)) {
    const role = SYN_ROLES[k];
    if (!role) { out[k] = ent; continue; }
    const f = (s: { x: L; y: L }) => ({
      x: l(`${role[0].tr} ${s.x.tr}`, `${role[0].en} ${s.x.en}`),
      y: l(`${role[1].tr} ${s.y.tr}`, `${role[1].en} ${s.y.en}`),
    });
    out[k] = { conj: f(ent.conj), soft: f(ent.soft), hard: f(ent.hard) };
  }
  return out;
}
