// Uyum matrisi: ilişkinin kadın ve erkek tarafından nasıl yaşandığı.
// Her kişinin kendi matrisindeki "aşk" noktası (sevme biçimi) esas alınır; aynı enerji kadında ve erkekte farklı ifade bulur.
// Kader Matrisi yorumcularının aşk kanalı için ortaklaştığı anlamlardan derlenmiş, kural tabanlı metinlerdir; kesin olay değil, eğilimdir.
import { L } from './base';
import { ARCANA } from './arcana';

const l = (tr: string, en: string): L => ({ tr, en });
/** role: ilişkide nasıl biri olur · expect: partnerinden beklediği (ad öbeği) · problem: yaşatabileceği sorun (3. şahıs fiil öbeği) */
interface Side { role: L; expect: L; problem: L }

export const HER: Record<number, Side> = {
  1: { role: l('İlişkide fikir üreten, konuşan ve harekete geçiren taraftır; zekâsıyla etkiler, flörtü ve sohbeti sever.', 'She is the one who generates ideas, talks and gets things moving; she charms with her mind and loves flirting and conversation.'),
    expect: l('zihnine ayak uyduran, onunla saatlerce konuşabilen bir partner', 'a partner who keeps up with her mind and can talk with her for hours'),
    problem: l('sözleriyle keskinleşip partnerini yönlendirmeye çalışabilir', 'can turn sharp-tongued and try to steer her partner') },
  2: { role: l('Sezgisel, gizemli ve çekicidir; duygularını kolay göstermez ama bağlandığında çok derin bağlanır.', 'She is intuitive, mysterious and attractive; she does not show feelings easily, but bonds very deeply.'),
    expect: l('sözsüz anlaşabileceği, güven veren bir partner', 'a reassuring partner she can understand without words'),
    problem: l('küsüp içine kapanabilir, aklından geçenleri saklayabilir', 'can sulk, withdraw and keep her thoughts hidden') },
  3: { role: l('Şefkatli, bakımlı ve yuva kurandır; ilişkiye bolluk ve sıcaklık getirir, koruyup kollama içgüdüsü güçlüdür.', 'She is tender, well-kept and a home-maker; she brings warmth and abundance, with a strong urge to nurture.'),
    expect: l('ona değer veren, ilgi gösteren ve konfor sağlayan bir partner', 'a partner who values her, pays attention and offers comfort'),
    problem: l('ilgi göremeyince sitem edebilir ya da partnerine annelik yapıp onu boğabilir', 'can complain when ignored, or mother her partner until he feels smothered') },
  4: { role: l('Güçlü, bağımsız ve düzen kurandır; ilişkide de kararları kendisi vermek ister.', 'She is strong, independent and organised; she wants to make the decisions in the relationship too.'),
    expect: l('güvenilir, sözünün eri ve yanında güçlü durabilen bir partner', 'a reliable partner who keeps his word and can stand strong beside her'),
    problem: l('kontrolcü davranıp partnerine söz hakkı bırakmayabilir', 'can become controlling and leave her partner no say') },
  5: { role: l('Değerlerine bağlı, öğretici ve ciddi ilişki isteyendir; resmî bağlılık ve aile onayı onun için önemlidir.', 'She is loyal to her values, a teacher at heart and wants a serious bond; formal commitment and family approval matter to her.'),
    expect: l('değerlerini paylaşan ve evliliği ciddiye alan bir partner', 'a partner who shares her values and takes marriage seriously'),
    problem: l('partnerine sürekli akıl verip onu eleştirebilir', 'can lecture and criticise her partner constantly') },
  6: { role: l('Romantik, çekici ve sevgiye çok değer verendir; ilişki hayatının merkezindedir.', 'She is romantic, attractive and values love highly; the relationship is at the centre of her life.'),
    expect: l('onu her gün yeniden seçen ve sevgisini gösteren bir partner', 'a partner who chooses her again every day and shows his love'),
    problem: l('kararsız kalabilir, kıskançlık ya da aşk üçgenleri yaşayabilir', 'can stay indecisive, or fall into jealousy and love triangles') },
  7: { role: l('Hareketli, hedef odaklı ve bağımsızdır; kariyeri ve özgürlüğü ilişki kadar önemlidir.', 'She is active, goal-driven and independent; career and freedom matter as much as the relationship.'),
    expect: l('onunla birlikte ilerleyen ve onu kısıtlamayan bir partner', 'a partner who moves forward with her and does not hold her back'),
    problem: l('işine ve hedeflerine dalıp ilişkiyi ihmal edebilir', 'can get absorbed in work and goals and neglect the relationship') },
  8: { role: l('Dürüst, mantıklı ve eşitlikçidir; ilişkide karşılıklılık ve adalet arar.', 'She is honest, rational and egalitarian; she seeks fairness and reciprocity.'),
    expect: l('adil davranan, sözünü tutan ve sorumluluğu eşit paylaşan bir partner', 'a partner who is fair, keeps his word and shares responsibility equally'),
    problem: l('hesap tutup her şeyi tartarak ilişkiyi soğutabilir', 'can keep score and weigh everything until the relationship cools') },
  9: { role: l('Bilge, derin ve seçicidir; az kişiyle ama çok derin bağlar kurar.', 'She is wise, deep and selective; she bonds with few people, but very deeply.'),
    expect: l('yalnız kalma ihtiyacına saygı duyan ve derin sohbet edebileceği bir partner', 'a partner who respects her need for solitude and can talk deeply'),
    problem: l('kendi dünyasına çekilip partnerini dışarıda bırakabilir', 'can retreat into her own world and shut her partner out') },
  10: { role: l('Akışta yaşayan, iyimser ve şanslıdır; ilişkileri adeta kader gibi gelir.', 'She lives in the flow, optimistic and lucky; relationships come to her like fate.'),
    expect: l('hayatına heyecan ve değişim katan bir partner', 'a partner who brings excitement and change into her life'),
    problem: l('dönem dönem ilgisi değişip iniş çıkışlar yaşatabilir', 'can blow hot and cold, creating ups and downs') },
  11: { role: l('Güçlü, tutkulu ve enerjiktir; sevgisi de öfkesi de yoğundur.', 'She is strong, passionate and energetic; both her love and her anger are intense.'),
    expect: l('ondan çekinmeyen, onu dengeleyebilen güçlü bir partner', 'a strong partner who isn’t intimidated by her and can balance her'),
    problem: l('güç savaşına girip inatlaşabilir', 'can get into power struggles and dig in her heels') },
  12: { role: l('Fedakâr, anlayışlı ve olaylara farklı bakandır; sevdiği için çok şeyden vazgeçebilir.', 'She is self-sacrificing, understanding and sees things differently; she may give up a lot for love.'),
    expect: l('fedakârlığını gören ve karşılığında ona da bir şey veren bir partner', 'a partner who sees her sacrifices and gives something back'),
    problem: l('kendini kurban gibi hissedip mutsuz olduğu bir ilişkide kalabilir', 'can feel like a victim and stay in a relationship that makes her unhappy') },
  13: { role: l('Dönüştürücü, derin ve radikaldir; ilişkide "ya hep ya hiç" diye düşünür.', 'She is transformative, deep and radical; in love she thinks “all or nothing”.'),
    expect: l('değişime açık, onunla birlikte yenilenebilen bir partner', 'a partner open to change who can renew himself with her'),
    problem: l('beklenmedik bir anda ilişkiyi bitirip sıfırdan başlamak isteyebilir', 'can suddenly end things and want to start from scratch') },
  14: { role: l('Uyumlu, sakin ve iyileştiricidir; ilişkide dengeyi o kurar.', 'She is harmonious, calm and healing; she is the one who keeps the balance.'),
    expect: l('huzurlu, nazik ve kaba olmayan bir partner', 'a peaceful, gentle, never harsh partner'),
    problem: l('tartışmalardan kaçıp sorunları içinde biriktirebilir', 'can avoid arguments and let problems pile up inside') },
  15: { role: l('Baştan çıkarıcı, tutkulu ve çekicidir; ilişkide yoğunluk ve heyecan arar.', 'She is seductive, passionate and magnetic; she looks for intensity and excitement.'),
    expect: l('onu tutkuyla isteyen, maddi ve fiziksel olarak da tatmin eden bir partner', 'a partner who desires her passionately and satisfies her materially and physically'),
    problem: l('kıskançlık ve sahiplenmeye ya da bağımlı ilişkilere sürüklenebilir', 'can slide into jealousy, possessiveness or dependent relationships') },
  16: { role: l('Bağımsız, gerçekleri yüze söyleyen ve eski kalıpları yıkandır; ilişkiye sarsıcı bir dönüşüm getirir.', 'She is independent, blunt and breaks old patterns; she brings a shaking transformation.'),
    expect: l('krizlerden kaçmayan, onunla her şeyi yeniden kurabilen bir partner', 'a partner who doesn’t run from crises and can rebuild with her'),
    problem: l('ani öfke ve krizlerle ilişkiyi sarsabilir', 'can shake the relationship with sudden anger and crises') },
  17: { role: l('İlham veren, yaratıcı ve zariftir; sevgisini umut ve hayallerle yaşar.', 'She is inspiring, creative and graceful; she lives love through hope and dreams.'),
    expect: l('onu yücelten ve hayallerini destekleyen bir partner', 'a partner who admires her and supports her dreams'),
    problem: l('partnerini idealize edip gerçekle yüzleşince hayal kırıklığına uğrayabilir', 'can idealise her partner and be disappointed when reality hits') },
  18: { role: l('Sezgisel, duygusal ve gizemlidir; çok hisseder, çok düşünür.', 'She is intuitive, emotional and mysterious; she feels a lot and thinks a lot.'),
    expect: l('güven veren, açık ve tutarlı bir partner', 'a reassuring, open and consistent partner'),
    problem: l('kuşku ve kaygıyla kıskançlık krizleri yaşayabilir', 'can have jealous episodes fuelled by doubt and anxiety') },
  19: { role: l('Neşeli, sıcak ve parlaktır; ilgi görmeyi ve sevgiyle kucaklanmayı sever.', 'She is joyful, warm and radiant; she loves attention and being embraced with love.'),
    expect: l('onu takdir eden ve onunla gurur duyan bir partner', 'a partner who appreciates her and is proud of her'),
    problem: l('ilgi odağı olmak isteyip egosunu ilişkinin önüne koyabilir', 'can want the spotlight and put her ego before the relationship') },
  20: { role: l('Aileye bağlı, sezgileri güçlü ve geçmişe değer verendir; köklü bir yuva ister.', 'She is family-minded, intuitive and values the past; she wants a rooted home.'),
    expect: l('ailesiyle uyumlu ve geleneklere saygılı bir partner', 'a partner who gets on with her family and respects traditions'),
    problem: l('ailesinin sözünü partnerinin önüne koyabilir', 'can put her family’s word above her partner’s') },
  21: { role: l('Özgür, gezgin ve geniş ufukludur; farklı kültürlere ve yeniliklere açıktır.', 'She is free, a traveller with wide horizons, open to other cultures and new things.'),
    expect: l('dünyayı onunla keşfeden ve onu kısıtlamayan bir partner', 'a partner who explores the world with her and doesn’t restrict her'),
    problem: l('bağlanmaktan kaçıp ilişkiyi belirsiz bırakabilir', 'can avoid commitment and leave things undefined') },
  22: { role: l('Spontane, eğlenceli ve içindeki çocuğu kaybetmemiştir; ilişkiye neşe ve macera katar.', 'She is spontaneous, fun and still in touch with her inner child; she brings joy and adventure.'),
    expect: l('onunla oyun oynayan ve onu sınırlamayan bir partner', 'a partner who plays with her and doesn’t limit her'),
    problem: l('sorumluluktan kaçıp ilişkiyi yeterince ciddiye almayabilir', 'can dodge responsibility and not take the relationship seriously enough') },
};

export const HIM: Record<number, Side> = {
  1: { role: l('Girişken, ikna edici ve planlıdır; ilişkiyi genelde o başlatır, sözleriyle büyüler.', 'He is enterprising, persuasive and a planner; he usually starts things and charms with words.'),
    expect: l('onu dinleyen ve fikirlerini destekleyen bir partner', 'a partner who listens to him and backs his ideas'),
    problem: l('verdiği sözleri tutmayabilir ya da sözleriyle yönlendirmeye çalışabilir', 'can fail to keep promises or use words to manipulate') },
  2: { role: l('Sakin, ketum ve düşüncelidir; duygularını içinde yaşar ama sadık bir eştir.', 'He is calm, reserved and thoughtful; he keeps his feelings inside but is a loyal partner.'),
    expect: l('onu zorlamadan anlayan, sabırlı bir partner', 'a patient partner who understands him without pushing'),
    problem: l('duygularını söylemediği için soğuk ve mesafeli görünebilir', 'can seem cold and distant because he doesn’t voice his feelings') },
  3: { role: l('Cömert, keyif seven ve partnerini şımartandır; güzel bir ev ve kalabalık bir aile ister.', 'He is generous, pleasure-loving and spoils his partner; he wants a beautiful home and a big family.'),
    expect: l('kendisiyle ilgilenen ve evini güzelleştiren bir partner', 'a partner who takes care of him and makes the home beautiful'),
    problem: l('rahatına fazla düşkün olup tembelleşebilir ya da sahiplenici olabilir', 'can get too comfortable and lazy, or become possessive') },
  4: { role: l('Koruyucu, sorumluluk alan ve evin reisi olmak isteyendir; güven ve istikrar sunar.', 'He is protective, responsible and wants to head the household; he offers security and stability.'),
    expect: l('ona saygı duyan ve liderliğini kabul eden bir partner', 'a partner who respects him and accepts his lead'),
    problem: l('otoriter ve katı olabilir, duygularını göstermekte zorlanabilir', 'can be authoritarian and rigid, and struggle to show feelings') },
  5: { role: l('Bilgili, ahlaki değerleri güçlü ve evliliğe ciddi bakandır; iyi bir aile babası olur.', 'He is knowledgeable, principled and serious about marriage; he makes a good family man.'),
    expect: l('ailesine ve geleneklerine saygı gösteren bir partner', 'a partner who respects his family and traditions'),
    problem: l('dogmatik davranıp öğretmen gibi yukarıdan konuşabilir', 'can be dogmatic and talk down like a teacher') },
  6: { role: l('Güzellikten etkilenen, romantik ve hoş sohbettir; aşkı estetikle yaşar.', 'He is moved by beauty, romantic and charming; he lives love aesthetically.'),
    expect: l('ona hayranlık duyan ve uyum içinde olabileceği bir partner', 'a partner who admires him and with whom he feels in harmony'),
    problem: l('seçim yapmakta zorlanıp ilişkiyi belirsiz bırakabilir', 'can struggle to choose and leave the relationship undefined') },
  7: { role: l('Kararlı, seyahati seven ve sürekli ilerleyendir; ilişkide yönü o belirler.', 'He is determined, loves travel and keeps moving forward; he sets the direction.'),
    expect: l('yolculuğuna eşlik eden ve onu destekleyen bir partner', 'a partner who joins his journey and supports him'),
    problem: l('evde duramayıp partnerini yalnız bırakabilir', 'can’t stay home and may leave his partner alone') },
  8: { role: l('Sorumlu, ilkeli ve kurallara göre yaşayandır; düzgün ve resmî bir ilişki ister.', 'He is responsible, principled and lives by the rules; he wants a proper, formal relationship.'),
    expect: l('dürüst, düzenli ve güvenilir bir partner', 'an honest, orderly and reliable partner'),
    problem: l('eleştirel ve yargılayıcı olabilir, affetmekte zorlanabilir', 'can be critical and judgmental, and slow to forgive') },
  9: { role: l('İçe dönük, düşünceli ve bilgilidir; ilişkide sakinlik arar.', 'He is introverted, thoughtful and knowledgeable; he seeks calm in love.'),
    expect: l('onu sıkmayan ve kendi alanına saygı duyan bir partner', 'a partner who doesn’t crowd him and respects his space'),
    problem: l('mesafeli kalıp yalnızlığı ilişkiye tercih edebilir', 'can stay distant and prefer solitude to the relationship') },
  10: { role: l('Fırsatları değerlendiren, maceracı ve esnektir; plan yapmaktan çok akışa güvenir.', 'He seizes chances, is adventurous and flexible; he trusts the flow more than plans.'),
    expect: l('onun ritmine uyum sağlayan esnek bir partner', 'a flexible partner who adapts to his rhythm'),
    problem: l('istikrarsız davranıp geleceği planlamaktan kaçabilir', 'can be unstable and avoid planning the future') },
  11: { role: l('Enerjik, kararlı ve koruyucudur; tutkulu bir sevgilidir.', 'He is energetic, determined and protective; a passionate lover.'),
    expect: l('onu yatıştıran ve gücüne hayranlık duyan bir partner', 'a partner who calms him and admires his strength'),
    problem: l('öfkesini kontrol edemeyip baskın davranabilir', 'can lose his temper and become domineering') },
  12: { role: l('Sabırlı, duyarlı ve sıra dışıdır; ilişkide kendi yolunu çizer.', 'He is patient, sensitive and unconventional; he follows his own path in love.'),
    expect: l('onu olduğu gibi kabul eden ve acele ettirmeyen bir partner', 'a partner who accepts him as he is and doesn’t rush him'),
    problem: l('pasif kalıp karar almaktan kaçabilir, ilişkiyi askıda bırakabilir', 'can stay passive, avoid decisions and leave things hanging') },
  13: { role: l('Kararlı, yoğun ve krizlerde güçlüdür; geçmişi geride bırakmayı bilir.', 'He is decisive, intense and strong in a crisis; he knows how to leave the past behind.'),
    expect: l('onunla zor zamanlardan geçebilecek bir partner', 'a partner who can go through hard times with him'),
    problem: l('ani kopuşlar yaşayıp duygularını kesip atabilir', 'can break off suddenly and cut his feelings off') },
  14: { role: l('Sabırlı, ılımlı ve uzlaşmacıdır; partnerine destek olur.', 'He is patient, moderate and conciliatory; he supports his partner.'),
    expect: l('ona huzur veren sakin bir partner', 'a calm partner who brings him peace'),
    problem: l('fazla edilgen kalıp ilişkideki heyecanı söndürebilir', 'can be too passive and dampen the excitement') },
  15: { role: l('Karizmatik, hırslı ve güçlü bir çekim yayandır; para ve güçle ilgilenir.', 'He is charismatic, ambitious and magnetic; he is drawn to money and power.'),
    expect: l('onu tutkuyla seven ve statüsünü yansıtan bir partner', 'a partner who loves him passionately and reflects his status'),
    problem: l('kontrolcü ve sahiplenici olabilir, sadakat konusunda sınavlar yaşatabilir', 'can be controlling and possessive, and test loyalty') },
  16: { role: l('Güçlü yapılar kurmak isteyen, gururlu ve kararlıdır; ilişkide de kendi sistemini kurar.', 'He wants to build strong structures, proud and determined; he sets up his own system in love too.'),
    expect: l('ona güvenen ve kurduğu düzene uyum sağlayan bir partner', 'a partner who trusts him and fits into the order he builds'),
    problem: l('gururu yüzünden geri adım atmayıp tartışmaları yıkıcı hâle getirebilir', 'can refuse to back down out of pride and make fights destructive') },
  17: { role: l('Yaratıcı, vizyoner ve arkadaş canlısıdır; ilişkide özgürlük ve ilham arar.', 'He is creative, visionary and friendly; he seeks freedom and inspiration in love.'),
    expect: l('ona ilham veren, sosyal ve anlayışlı bir partner', 'an inspiring, social and understanding partner'),
    problem: l('hayallerde yaşayıp somut sorumluluklardan kaçabilir', 'can live in dreams and dodge practical responsibilities') },
  18: { role: l('Hassas, hayal gücü güçlü ve içten içe kaygılıdır; derin duygular taşır.', 'He is sensitive, imaginative and secretly anxious; he carries deep feelings.'),
    expect: l('onu yargılamayan sabırlı bir partner', 'a patient partner who doesn’t judge him'),
    problem: l('belirsiz davranıp duygularını gizleyebilir, kaçamak cevaplar verebilir', 'can be vague, hide his feelings and give evasive answers') },
  19: { role: l('Cömert, lider ruhlu ve iyimserdir; ailesine ve çocuklara düşkündür.', 'He is generous, a natural leader and optimistic; devoted to family and children.'),
    expect: l('ona hayranlık duyan ve başarısını kutlayan bir partner', 'a partner who admires him and celebrates his success'),
    problem: l('kibirli ve buyurgan davranıp partnerini gölgede bırakabilir', 'can be arrogant and bossy and overshadow his partner') },
  20: { role: l('Soyuna bağlı, sorumlu ve evin direği olmak isteyendir; aileyi bir arada tutar.', 'He is loyal to his roots, responsible and wants to be the pillar of the home; he holds the family together.'),
    expect: l('onun ailesini benimseyen bir partner', 'a partner who embraces his family'),
    problem: l('aile baskısıyla kararlarını partneriyle değil ailesiyle verebilir', 'can make decisions with his family instead of his partner') },
  21: { role: l('Diplomatik, sosyal ve dünyaya açıktır; ilişkide de geniş bir çevre ister.', 'He is diplomatic, social and open to the world; he wants a wide circle in love too.'),
    expect: l('onunla birlikte seyahat eden uyumlu bir partner', 'an easy-going partner who travels with him'),
    problem: l('evde duramayıp ilişkiyi ikinci plana atabilir', 'can’t settle at home and may put the relationship second') },
  22: { role: l('Özgür ruhlu, maceracı ve kurallara pek uymayandır; ilişkiyi oyun gibi yaşar.', 'He is free-spirited, adventurous and not one for rules; he lives love like a game.'),
    expect: l('ona özgürlük tanıyan eğlenceli bir partner', 'a fun partner who gives him freedom'),
    problem: l('sadakat ve evlilik konusunda kararsız kalabilir', 'can stay undecided about loyalty and marriage') },
};

export interface GenderSide { name: string; gender?: 'f' | 'm'; n: number; role: L; expect: L; problem: L }
export interface GenderReading { title: L; sides: [GenderSide, GenderSide]; between: L; flow: L; same: L | null }


/**
 * a/b: kişilerin kendi matrislerindeki aşk noktası; cA/cE/cD: uyum matrisinin kıvılcım, öz ve sınav noktaları.
 * Kadın/erkek bilgisi yoksa ya da aynıysa kişinin kendi cinsiyetine göre (bilinmiyorsa kadın metni) okunur ve başlık isimlerle kurulur.
 */
export function genderReading(a: { name: string; gender?: 'f' | 'm'; love: number }, b: { name: string; gender?: 'f' | 'm'; love: number }, c: { A: number; E: number; D: number }): GenderReading {
  // Kadın varsa önce o yazılır
  const [x, y] = a.gender === 'm' && b.gender === 'f' ? [b, a] : [a, b];
  const pick = (p: typeof a) => (p.gender === 'm' ? HIM : HER)[p.love];
  const side = (p: typeof a): GenderSide => ({ name: p.name, gender: p.gender, n: p.love, ...pick(p) });
  const sx = side(x), sy = side(y);
  const mixed = x.gender === 'f' && y.gender === 'm';
  const title = mixed ? l('Kadın ve erkek gözünden', 'Through her eyes and his') : l(`${x.name} ve ${y.name} gözünden`, `Through ${x.name}’s and ${y.name}’s eyes`);
  const between: L = {
    tr: `${x.name} bu ilişkiden ${sx.expect.tr} beklerken, ${y.name} ${sy.problem.tr}. ${y.name} ise ${sy.expect.tr} ararken, ${x.name} ${sx.problem.tr}. Sorunlar çoğu zaman tam bu iki noktada başlar: birinin ihtiyacı, diğerinin zayıf yanına denk geldiğinde.`,
    en: `While ${x.name} expects ${sx.expect.en}, ${y.name} ${sy.problem.en}. And while ${y.name} looks for ${sy.expect.en}, ${x.name} ${sx.problem.en}. Problems usually start exactly here: when one person’s need meets the other’s weak spot.`,
  };
  const A = ARCANA[c.A], E = ARCANA[c.E], D = ARCANA[c.D];
  const flow: L = {
    tr: `İlişkinin seyri: başlangıçta sizi ${A.key.tr} temasıyla gelen ${A.name.tr} birbirinize çeker. Zamanla ilişki asıl hâline, ${E.name.tr} enerjisine oturur (${E.key.tr}). En büyük sınavınız ${D.name.tr} ile gelir: ${D.key.tr} konusunda birlikte olgunlaşmanız gerekir.`,
    en: `How it unfolds: at first ${A.name.en} draws you together through ${A.key.en}. Over time the relationship settles into its true form, ${E.name.en} (${E.key.en}). Your biggest test comes with ${D.name.en}: you need to mature together around ${D.key.en}.`,
  };
  const same = x.love === y.love
    ? l(`İkinizin aşk noktası aynı enerjide (${ARCANA[x.love].name.tr}): birbirinizi çok iyi anlarsınız ama aynı zayıf yanı paylaştığınız için o konuda birbirinizi dengeleyemeyebilirsiniz.`, `Your love points share the same energy (${ARCANA[x.love].name.en}): you understand each other very well, but since you share the same weak spot you may not balance each other there.`)
    : null;
  return { title, sides: [sx, sy], between, flow, same };
}
