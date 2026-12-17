// Sinastri açı metinleri F: Juno, Lilith, Chiron ve Ay Düğümü’nün kişisel gezegenlerle temasları.
// Bu temaslar iki tarafa da aynı cümleyle okunur; metin "ikiniz" diliyle yazıldı ({O} diğer kişi).
import type { SynEntry, SynSide } from './synTypes';
const l = (tr: string, en: string) => ({ tr, en });
const both = (tr: string, en: string): SynSide => ({ x: l(tr, en), y: l(tr, en) });
const e = (conj: SynSide, soft: SynSide, hard: SynSide): SynEntry => ({ conj, soft, hard });

export const SYN_F: Record<string, SynEntry> = {
  'sun|juno': e(
    both('Biriniz “ben kimim” derken öteki “biz neyiz” sorusunu duyar; bu yüzden {Oyla} ilişkinin adını koymak sizde ertelenmeyen bir konu olur. Yüzüğü ya da “bizim” kelimesini ilk söyleyen çoğu zaman bu temasın sahibidir. Risk: bağlılık bir kimlik gösterisine dönerse “evet”i biri öteki yerine söylemiş olur.',
      'When one of you asks “who am I”, the other hears “what are we”, so naming the relationship never stays postponed with {O}. The first to say “ours” or to mention a ring is usually the owner of this contact. The risk: if commitment becomes an identity show, one of you says “yes” on the other’s behalf.'),
    both('{Onun} ışığı sizin bağlılık anlayışınızı doğal biçimde destekler; “evlilik” kelimesi korkutucu değil, yürünebilir bir yol gibi durur. Karşılıklı gurur duyarsınız ve bunu başkalarının önünde göstermekten çekinmezsiniz.',
      '{Onun} light naturally supports your idea of commitment; the word “marriage” feels like a path you can walk rather than a threat. You take pride in each other and do not mind showing it in public.'),
    both('Biriniz bağlılığı güvenceye, öteki ise kendi alanına bağlar; “evlilik” konusu açıldığında biri baskı hisseder. Tartışma çoğu zaman “senin için ne kadar vazgeçtim” hesabına döner. Çıkış: bağlılığı kimin hangi kayıptan kurtardığı üzerinden değil, ikinizin neyi seçtiği üzerinden konuşun.',
      'One of you ties commitment to security, the other to personal space, so when marriage comes up someone feels pressured. Fights tend to turn into a tally of “how much I gave up for you”. The way out: talk about what you both choose, not about who rescued whom from which loss.')),
  'moon|juno': e(
    both('İkiniz de ilişkiye ev duygusuyla bağlanırsınız; {Oyla} birlikte yaşamak, ortak bir düzen kurmak çok erken başlar. Ay’ın ihtiyacı ile Juno’nun sözü aynı yerde buluşur: “Seninle evim.” Risk, bağlılığın yalnız rahatlığa dayanıp heyecanı sönük bırakmasıdır.',
      'You both attach through a sense of home; living together and building a shared routine with {O} starts early. The Moon’s need and Juno’s vow meet in one place: “with you, I am home.” The risk is commitment resting only on comfort and leaving the spark dim.'),
    both('Duygusal ihtiyaçlarınız bağlılık biçiminizle uyumludur; biri sevildiğini hissettiğinde öteki kalıcı olmak ister. Ortak ev, ortak sofra, ortak bir rutin bu bağın doğal dilidir.',
      'Your emotional needs fit the way you commit; when one feels loved, the other wants to stay for good. A shared home, table and routine are the natural language of this bond.'),
    both('Biriniz duygusal güvence ister, öteki bunu bağlılık sözüyle kapatmaya çalışır; ama söz verildi diye his dinmez. “Zaten buradayım” cümlesi ikinizde farklı yankılanır. Çıkış: söz yerine gündelik yakınlık göstermek.',
      'One of you wants emotional reassurance, the other tries to answer it with a promise of commitment, but a promise does not calm a feeling. “I am already here” echoes differently in each of you. The way out: show daily closeness instead of repeating the promise.')),
  'venus|juno': e(
    both('Bu, evlilik haritalarının en tanıdık temaslarından biridir: sevgi ve bağlılık aynı kapıdan girer. {Oyla} flört ederken bile “bu kişiyle yıllar geçirir miyim” sorusu sessizce çalışır. Risk: ilişkiyi çok erken bağlayıp henüz tanımadığınız taraflara göz yummaktır.',
      'This is one of the most familiar contacts in marriage charts: love and commitment enter through the same door. Even while flirting with {O} the question “could I spend years with this person” runs quietly. The risk: binding the relationship too early and overlooking sides you have not met yet.'),
    both('Sevgi dilinizle bağlılık biçiminiz birbirini besler; küçük jestler kalıcı bir düzene dönüşür. Birbirinize “yoldaş” gibi bakarsınız ve bu, aşk geçse bile ilişkiyi ayakta tutar.',
      'Your love language and your way of committing feed each other; small gestures turn into a lasting routine. You see each other as companions, and that keeps the relationship standing even when the romance cools.'),
    both('Neyin sevgi, neyin bağlılık sayıldığı konusunda ayrışırsınız: biri sevgiyi her gün göstermek ister, öteki bir kez söylenen sözün yettiğini düşünür. Evlilik fikri bir tarafta süs, öbüründe yük olabilir. Çıkış: “bağlılık nasıl görünür?” sorusunu birlikte tanımlamak.',
      'You differ on what counts as love and what counts as commitment: one wants love shown daily, the other thinks a promise once made is enough. The idea of marriage can be decoration for one and a burden for the other. The way out: define together what commitment looks like.')),
  'mars|juno': e(
    both('Arzu ve bağlılık aynı yerde yanar; {Oyla} yakınlık hızlı ve kararlı ilerler. Biriniz harekete geçtiğinde öteki bunu “ciddi” olarak okur. Risk: ilişki tutkunun hızıyla bağlanıp konuşulması gerekenleri atlayabilir.',
      'Desire and commitment burn in the same place; closeness with {O} moves fast and decisively. When one of you acts, the other reads it as “serious”. The risk: the relationship binds at the speed of passion and skips the conversations that were needed.'),
    both('Arzunuz bağlılığınızı güçlendirir; fiziksel yakınlık sizin için güven kurma yoludur. Ortak hedefler uğruna harekete geçmeniz kolaydır.',
      'Your desire strengthens your commitment; physical closeness is how you build trust. Moving into action for shared goals comes easily.'),
    both('Öfke ve bağlılık birbirine karışır: tartışmalarda biriniz “ayrılırım” kozunu, öteki “zaten hiç bağlanmadın” suçlamasını kullanabilir. Bu cümleler yıllar sonra bile hatırlanır. Çıkış: kavgada bağlılığı koz yapmamak.',
      'Anger and commitment get mixed: in fights one of you may play the “I’ll leave” card and the other the “you never committed” accusation. Those sentences are remembered for years. The way out: never use commitment as a weapon in a fight.')),
  'venus|lilith': e(
    both('{Oyla} çekim ağır ve yasak bir tada sahiptir; “bu kişiye bulaşmamalıyım” diyerek yaklaşırsınız. Biriniz öteki için kontrol edilemeyen bir arzu nesnesi olur. Risk: ilişki tutku ve takıntı arasında gidip gelir; sevgiyi arzudan ayırmak güçleşir.',
      'The pull with {O} has a heavy, forbidden taste; you approach saying “I shouldn’t get involved with this person”. One of you becomes an uncontrollable object of desire for the other. The risk: the relationship swings between passion and obsession and it gets hard to separate love from craving.'),
    both('Çekiminiz doğal ve utançsızdır; birbirinizin “uygunsuz” saydığı yanlarını sevmekte zorlanmazsınız. Yakınlıkta sınır koymayı ve arzuyu açıkça konuşmayı kolay bulursunuz.',
      'Your attraction is natural and shameless; you have no trouble loving the sides others call “inappropriate”. Setting boundaries and speaking openly about desire comes easily in closeness.'),
    both('Çekim güçlüdür ama biri kendini kullanılmış, öteki kendini suçlanmış hisseder. Kıskançlık, aşağılanma ve “beni tam görmüyorsun” duygusu bu temasın acı tarafıdır. Çıkış: arzuyu da öfkeyi de isimleriyle söylemek, ima etmemek.',
      'The pull is strong but one feels used and the other feels accused. Jealousy, humiliation and “you don’t really see me” are the bitter side of this contact. The way out: name both desire and anger directly instead of hinting.')),
  'mars|lilith': e(
    both('Ham ve doğrudan bir cinsel kimyadır; sözün bittiği yerde bedenler konuşur. {Oyla} kontrol, güç ve teslimiyet oyunu kolay ısınır. Risk: ilişkinin tamamı bu kimyaya yaslanır ve sevgi çoğu zaman arka planda kalır.',
      'A raw, direct sexual chemistry; where words end, bodies talk. Games of control, power and surrender warm up easily with {O}. The risk: the whole relationship leans on that chemistry and affection stays in the background.'),
    both('Arzunuzun karanlık ve oyuncu yanlarını birbirinizle açıkça paylaşabilirsiniz; utanç yerine merak vardır. Bu, yatak odasında özgürleştirici olur.',
      'You can share the dark and playful sides of your desire openly; there is curiosity instead of shame. This is liberating in the bedroom.'),
    both('Kavgalarınız çabuk fiziksel ya da sözel şiddete kayar; biri kışkırtır, öteki sert karşılık verir. “Beni zorlama” ile “beni ürkütme” arasındaki çizgi kolay aşılır. Çıkış: sınırı kavga başlamadan konuşmak.',
      'Your fights slide quickly into verbal or physical roughness; one provokes, the other answers hard. The line between “don’t push me” and “don’t scare me” is crossed easily. The way out: talk about the limit before a fight starts.')),
  'moon|lilith': e(
    both('{Onun} yanında duygularınızın en az sevilen, en saklanan yanı yüzeye çıkar. Biriniz “bu kişi beni fazla iyi anlıyor, hatta ürkütüyor” diyebilir. Risk: duygusal yakınlık, birbirinizin gölgesine kapılmaya dönüşür.',
      'Around {O}, the least loved, most hidden side of your feelings comes to the surface. One of you may say “this person understands me too well, it almost scares me”. The risk: emotional closeness turns into getting caught in each other’s shadow.'),
    both('Birbirinizin “fazla” duygusallığını ya da “fazla” soğukluğunu yargılamadan kabul edersiniz. Gizli kalmış yanlarınızı güvenle gösterebilmek bu bağın armağanıdır.',
      'You accept each other’s “too much” emotion or “too much” coldness without judgement. Being able to show the hidden parts safely is this bond’s gift.'),
    both('Biri duygusal ihtiyacını gösterdiğinde öteki bunu tehdit ya da manipülasyon olarak okuyabilir. Eski yaralar bu temas üzerinden tetiklenir. Çıkış: tepki vermeden önce “ne hissediyorum?” sorusunu yüksek sesle sormak.',
      'When one shows an emotional need, the other may read it as a threat or manipulation. Old wounds get triggered through this contact. The way out: ask “what am I feeling?” out loud before reacting.')),
  'sun|chiron': e(
    both('{O} sizin en hassas olduğunuz yere, kimliğinize dokunur; hem iyileştirir hem acıtır. Biriniz öteki sayesinde “ben yeterliyim” duygusuna ilk kez inanabilir. Risk: yarayı kurcalayan kişiyle ilişki, yaranın sahibi olmaya dönüşür.',
      '{O} touches the most sensitive place in your identity; both healing and hurting. One of you may believe “I am enough” for the first time thanks to the other. The risk: a relationship with the person who presses on the wound can turn into owning that wound.'),
    both('Biri öteki için güvenli bir ayna olur; eleştiriye değil, anlayışa dayanan bir destek verir. Ona yanında kendini küçük hissetmeden büyüme alanı bırakırsınız.',
      'One becomes a safe mirror for the other, offering support based on understanding rather than criticism. You leave each other room to grow without feeling small.'),
    both('Güneş sahibi farkında olmadan, Chiron sahibinin “yetersizlik” duygusunu tetikler; övünç ile utanç çarpışır. Şakalar bile derine batabilir. Çıkış: yarayı bilen kişi, bunu silah gibi kullanmamalı.',
      'Without meaning to, the Sun’s owner triggers the Chiron owner’s sense of inadequacy; pride collides with shame. Even jokes can cut deep. The way out: whoever knows the wound must not use it as a weapon.')),
  'moon|chiron': e(
    both('Duygusal güvenin en kırılgan olduğu yerde karşılaşırsınız; çocuklukta eksik kalan ilgi {Oyla} birlikte hem hatırlanır hem iyileşir. Biriniz “ilk kez böyle anlaşıldım” diyebilir. Risk: bakım vermek ilişkinin tek görevi haline gelir.',
      'You meet where emotional safety is most fragile; the attention missing in childhood is both remembered and healed with {O}. One of you may say “this is the first time I felt understood”. The risk: caregiving becomes the relationship’s only job.'),
    both('Birbirinizin duygusal yaralarına şefkatle bakarsınız; konuşmadan anlaşılan bir sessiz destek vardır. Ağlamak ve zayıf görünmek bu bağda güvenlidir.',
      'You look at each other’s emotional wounds with tenderness; there is a silent support that needs no talking. Crying and looking weak are safe in this bond.'),
    both('Biri öteki üzülünce kendini suçlu hisseder, öteki ise anlaşılmamaktan yorulur. Aynı tartışma eski bir yarayı yeniden açar. Çıkış: yarayı çözmeye çalışmadan yalnızca yanında olmak.',
      'One feels guilty whenever the other is upset, while the other grows tired of being misunderstood. The same argument reopens an old wound. The way out: just be present without trying to fix the wound.')),
  'venus|chiron': e(
    both('Sevilmeye layık olup olmadığınızla ilgili en eski sorular {Oyla} yüzeye çıkar. Çekim güçlüdür ama içinde bir “fazla iyi gerçek olamaz” korkusu vardır. İyi tarafı: biri, öteki sayesinde sevilebilir olduğuna ilk kez inanabilir.',
      'The oldest questions about whether you deserve to be loved surface with {O}. The attraction is strong but carries a “too good to be true” fear. The good side: one of you can believe for the first time that they are lovable.'),
    both('Şefkatli, yargılamayan bir sevgi dili kurarsınız; birbirinizin kusurlarını görüp yine de sevmek kolay olur. Aşkınız bir iyileşme alanı gibidir.',
      'You build a tender, non-judging love language; seeing each other’s flaws and still loving comes easily. Your love works like a space for healing.'),
    both('Sevgi beklentiniz yaraya çarpar; biri “yeterince sevilmiyorum”, öteki “ne yapsam yetmiyor” hisseder. Küçük ilgisizlikler büyük bir reddedilme gibi yaşanır. Çıkış: sevgiyi kanıtlamak yerine korkuyu adlandırmak.',
      'Your expectation of love hits a wound; one feels “I’m not loved enough”, the other “nothing I do is enough”. Small lapses are felt as major rejection. The way out: name the fear instead of proving the love.')),
  'mars|chiron': e(
    both('{Oyla} harekete geçmek, hem cesaret hem eski bir kırgınlıkla karışır; biriniz öteki için “nerede durulacağını” bilmeyen bir hassas nokta olur. İlk yakınlıkta beklenmedik bir kırılganlık görülebilir. Risk: biri yanlışlıkla acıtır, öteki çekilir.',
      'Taking action with {O} mixes courage with an old hurt; one of you becomes a sensitive spot for the other who does not know where to stop. Unexpected vulnerability can show up in the first intimacy. The risk: one hurts by accident and the other withdraws.'),
    both('Cesaretinizi birbirinizin yaralarını iyileştirmek için kullanırsınız; biri harekete geçerken öteki güvende hisseder. Birlikte korkulan şeylerin üstüne gitmek kolaylaşır.',
      'You use your courage to heal each other’s wounds; one acts while the other feels safe. Facing together what you each fear gets easier.'),
    both('Öfke, öteki tarafın eski acısına çarpar; sert bir söz beklenenden derin yaralar. Bedensel yakınlıkta da ani geri çekilmeler yaşanabilir. Çıkış: sertliği ve hızı ilişki içinde bilinçli ayarlamak.',
      'Anger hits the other’s old pain; a harsh word wounds deeper than expected. Sudden withdrawals can also happen in physical closeness. The way out: consciously adjusting your harshness and speed inside the relationship.')),
  'mercury|node': e(
    both('Konuşmalarınız bir yönlendirme gibi hissedilir; {O} sizin “gitmeniz gereken” yöne dair doğru sözcüğü söyler. İlk sohbet çoğu zaman yıllarca hatırlanır. Risk: yolun başında hep aynı konuşmaları tekrarlamak.',
      'Your conversations feel like guidance; {O} says the right word about the direction you are meant to go. The first chat is often remembered for years. The risk: repeating the same conversations at the start of the road.'),
    both('Düşünce tarzlarınız birbirini ileri taşır; biri öteki için öğretici, haber verici bir rol üstlenir. Aklınızdan geçeni anlatmak kolaydır.',
      'Your ways of thinking carry each other forward; one takes a teaching or informing role for the other. Telling each other what is on your mind comes easily.'),
    both('Sözler, hayatınızın gidişatına dair beklenmedik bir baskı oluşturur; biri “bana yön veriyorsun” diye rahatsız olur. Konuşmalar bazen yükümlülüğe dönüşür. Çıkış: öğüt vermeyi değil, sorular sormayı seçmek.',
      'Words create unexpected pressure about the direction of your life; one is bothered by “you are steering me”. Talks sometimes turn into obligations. The way out: ask questions rather than giving advice.')),
  'mars|node': e(
    both('{Oyla} hareket kader gibidir; biri başlatır, öteki onu yolun doğru tarafında bulur. Birlikte kurduğunuz ilk plan hızla gerçeğe döner. Risk: aceleyle bağlanmak.',
      'Action with {O} feels like fate; one starts and the other finds themselves on the right side of the road. The first plan you make together quickly turns real. The risk: binding in a rush.'),
    both('Enerjiniz ve hayat yönünüz aynı hatta ilerler; biri cesaret verirken öteki yön gösterir. Birlikte yaptığınız işler beklediğinizden daha çok açılım getirir.',
      'Your energy and life direction run on the same line; one gives courage while the other gives direction. Things you do together open more than you expected.'),
    both('Biri öteki için bir engeli aşmak zorunda bırakır; ilişki bir sınav gibi yaşanır. Öfke ve hedef çatıştığında kimin yolunun öncelikli olduğu tartışılır. Çıkış: ortak hedefi önce yazılı konuşmak.',
      'One forces the other to overcome an obstacle; the relationship feels like an exam. When anger and goals clash, whose path takes priority is argued. The way out: agree on the shared goal first, explicitly.')),
  'juno|asc': e(
    both('{O} sizin için “evlenilecek kişi” duygusunu ilk görüşte uyandırır; yanında durduğunuzda başkaları “yakışıyorsunuz” der. Bağlılık, ilişkinin görünür yüzü olur. Risk: dışarıdan uyumlu görünmek, içerdeki konuşmaların yerini tutar.',
      '{O} awakens the “person to marry” feeling at first sight; when you stand together others say “you suit each other”. Commitment becomes the visible face of the relationship. The risk: looking compatible from outside replaces the talks that need to happen inside.'),
    both('Birbirinizin ilk izlenimi ve bağlılık kapasitesi uyumludur; ilişkiyi tanıtmak ve çevreye kabul ettirmek kolay olur.',
      'Your first impressions and capacity for commitment are in tune; introducing the relationship and getting it accepted by those around you is easy.'),
    both('Dış görünüş ve bağlılık beklentisi çatışır; biri “ben böyle görünmek istemiyorum”, öteki “bizi böyle tanıtmalısın” der. Çevrenin etkisi bağın üstüne basar. Çıkış: ilişkiyi kime nasıl anlatacağınızı birlikte seçmek.',
      'Appearance and commitment expectations clash; one says “I don’t want to look like this”, the other “you should present us this way”. The weight of others’ opinions presses on the bond. The way out: choose together how and to whom you describe the relationship.')),
};
