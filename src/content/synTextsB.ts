// Sinastri metinleri B: Ay ile kurulan temaslar (duygusal güvenlik, alışkanlıklar, ev hissi), "sen" dili ve acı gerçekler.
import type { SynEntry } from './synTypes';
const l = (tr: string, en: string) => ({ tr, en });
export const SYN_B: Record<string, SynEntry> = {
  'moon|moon': {
    conj: {
      x: l(
        'İkinizin duygusal ritmi neredeyse aynı saatte açılıp kapanıyor; biri kötü uyandığında diğeri de nedenini bilmeden huysuz kalkıyor. Aynı yemeği canınız çekiyor, aynı dizide aynı sahnede sessizleşiyorsunuz ve hasta olunca ikiniz de aynı şekilde yorgana gömülüp kimseyi görmek istemiyorsunuz. Sorun şu: ikiniz aynı anda dibe vurduğunda kimse kimseyi kaldıramıyor, ev bir anda iki kişilik bir sessizliğe dönüyor. Kötü günlerde kimin “sorumlu yetişkin” olacağını önceden konuşmak işe yarıyor.',
        'Your emotional rhythms open and close at almost the same hour; when one of you wakes up in a bad mood, the other gets up grumpy without knowing why. You crave the same food, go quiet at the same scene of the same show, and when you’re ill you both bury yourselves under the duvet and want to see nobody. The problem: when you both hit bottom at once, nobody can lift anybody, and the home turns into a silence for two. Agreeing in advance who plays “the responsible adult” on bad days really helps.'
      ),
      y: l(
        'İkinizin duygusal ritmi neredeyse aynı saatte açılıp kapanıyor; biri kötü uyandığında diğeri de nedenini bilmeden huysuz kalkıyor. Aynı yemeği canınız çekiyor, aynı dizide aynı sahnede sessizleşiyorsunuz ve hasta olunca ikiniz de aynı şekilde yorgana gömülüp kimseyi görmek istemiyorsunuz. Sorun şu: ikiniz aynı anda dibe vurduğunda kimse kimseyi kaldıramıyor, ev bir anda iki kişilik bir sessizliğe dönüyor. Kötü günlerde kimin “sorumlu yetişkin” olacağını önceden konuşmak işe yarıyor.',
        'Your emotional rhythms open and close at almost the same hour; when one of you wakes up in a bad mood, the other gets up grumpy without knowing why. You crave the same food, go quiet at the same scene of the same show, and when you’re ill you both bury yourselves under the duvet and want to see nobody. The problem: when you both hit bottom at once, nobody can lift anybody, and the home turns into a silence for two. Agreeing in advance who plays “the responsible adult” on bad days really helps.'
      ),
    },
    soft: {
      x: l(
        'Birbirinizin ruh halini açıklama gerekmeden okuyorsunuz; {O} kapıdan girerken yüzüne bakıp çayı mı yoksa yalnız kalmayı mı istediğini biliyorsun. Pazar sabahlarınız, alışveriş listeniz ve misafir ağırlama tarzınız kendiliğinden oturuyor, kimin bulaşığı ne zaman yıkayacağı bile kavga konusu olmuyor. Acı tarafı: bu kadar kolay anlaşınca birbirinizi soru sormadan tanıdığınızı sanıp yıllarca değişen yanlarınızı kaçırabiliyorsunuz. Arada bir “bu aralar en çok neye üzülüyorsun?” diye gerçekten sormak bu rahatlığı canlı tutuyor.',
        'You read each other’s moods without explanation; as {O} walks through the door you can tell from their face whether they want tea or to be left alone. Your Sunday mornings, shopping lists and way of hosting guests fall into place on their own, and even who washes up when never becomes a fight. The hard part: getting along this easily makes you think you know each other without asking, so for years you can miss the ways you’ve both changed. Every so often actually asking “what’s hurting you most these days?” keeps this ease alive.'
      ),
      y: l(
        'Birbirinizin ruh halini açıklama gerekmeden okuyorsunuz; {O} kapıdan girerken yüzüne bakıp çayı mı yoksa yalnız kalmayı mı istediğini biliyorsun. Pazar sabahlarınız, alışveriş listeniz ve misafir ağırlama tarzınız kendiliğinden oturuyor, kimin bulaşığı ne zaman yıkayacağı bile kavga konusu olmuyor. Acı tarafı: bu kadar kolay anlaşınca birbirinizi soru sormadan tanıdığınızı sanıp yıllarca değişen yanlarınızı kaçırabiliyorsunuz. Arada bir “bu aralar en çok neye üzülüyorsun?” diye gerçekten sormak bu rahatlığı canlı tutuyor.',
        'You read each other’s moods without explanation; as {O} walks through the door you can tell from their face whether they want tea or to be left alone. Your Sunday mornings, shopping lists and way of hosting guests fall into place on their own, and even who washes up when never becomes a fight. The hard part: getting along this easily makes you think you know each other without asking, so for years you can miss the ways you’ve both changed. Every so often actually asking “what’s hurting you most these days?” keeps this ease alive.'
      ),
    },
    hard: {
      x: l(
        'İkinizin kendini güvende hissetme yolu birbirine ters: biri üzülünce sarılmak isterken diğeri kapıyı kapatıp yalnız kalmak istiyor. Akşam yemeği saati, evin ne kadar dağınık kalabileceği, ailelere ne sıklıkla gidileceği gibi küçük şeyler, aslında “benim yuvam böyle olmalı” kavgasına dönüşüyor. Acı gerçek şu: ikiniz de kendi ailenizde öğrendiğiniz şefkat biçimini doğru sanıyor ve karşınızdakinin şefkatini soğukluk olarak okuyorsunuz. Yine de bu sürtünme size, kendi başınıza asla sorgulamayacağınız duygusal alışkanlıkları gösteriyor.',
        'The ways you each feel safe run opposite: one of you wants a hug when upset, the other wants to close the door and be alone. Small things like dinner time, how messy the house can get and how often you visit family turn into the real fight underneath: “this is what my home should feel like.” The hard truth: you each assume the kind of care you learned at home is the right one, and read the other’s care as coldness. Still, this friction shows you emotional habits you would never question on your own.'
      ),
      y: l(
        'İkinizin kendini güvende hissetme yolu birbirine ters: biri üzülünce sarılmak isterken diğeri kapıyı kapatıp yalnız kalmak istiyor. Akşam yemeği saati, evin ne kadar dağınık kalabileceği, ailelere ne sıklıkla gidileceği gibi küçük şeyler, aslında “benim yuvam böyle olmalı” kavgasına dönüşüyor. Acı gerçek şu: ikiniz de kendi ailenizde öğrendiğiniz şefkat biçimini doğru sanıyor ve karşınızdakinin şefkatini soğukluk olarak okuyorsunuz. Yine de bu sürtünme size, kendi başınıza asla sorgulamayacağınız duygusal alışkanlıkları gösteriyor.',
        'The ways you each feel safe run opposite: one of you wants a hug when upset, the other wants to close the door and be alone. Small things like dinner time, how messy the house can get and how often you visit family turn into the real fight underneath: “this is what my home should feel like.” The hard truth: you each assume the kind of care you learned at home is the right one, and read the other’s care as coldness. Still, this friction shows you emotional habits you would never question on your own.'
      ),
    },
  },
  'moon|mercury': {
    conj: {
      x: l(
        '{O} senin hissettiğini, sen daha kelimeye dökemeden söze çeviriyor; kafandaki bulanık duyguyu iki cümleyle netleştiren kişi oluyor. Gece yarısı uzun sesli mesajlar atıyorsun, {O} sabah hepsini dinleyip madde madde cevaplıyor ve sen kendini ilk kez bu kadar duyulmuş hissediyorsun. Acı tarafı: {O} duygularını analiz ettikçe bazen sadece teselli isterken kendini bir vaka gibi incelenmiş bulabilirsin. “Şu an çözüm değil, sadece dinle” demeyi öğrenmek bu bağı kurtarıyor.',
        '{O} turns what you feel into words before you’ve even found them; they’re the person who clarifies the blurry feeling in your head in two sentences. You send long voice notes at midnight, {O} listens to all of them in the morning and replies point by point, and for the first time you feel truly heard. The hard part: as {O} analyses your feelings, sometimes when you only wanted comfort you end up feeling studied like a case. Learning to say “no solutions right now, just listen” saves this bond.'
      ),
      y: l(
        '{Onun} duyguları senin zihnine doğrudan akıyor; {O} bir şey hissettiğinde sen onun adını koyan, mantığını kuran kişi oluyorsun. {O} iş yerindeki bir kırgınlığı anlatırken sen hemen “aslında sana kızgın değil, kendine kızgın” diye çözümlüyorsun ve çoğu zaman haklı çıkıyorsun. Acı gerçek: haklı olmak, yanında olmak değil; sürekli yorum yaptığında {O} kendini dinlenmiş değil düzeltilmiş hissedebiliyor. Bazen yorumu kendine saklayıp sadece “anlıyorum” demek daha çok iş görüyor.',
        '{Onun} feelings flow straight into your mind; when {O} feels something, you’re the one who names it and builds the logic around it. While {O} tells you about a hurt at work, you immediately decode it as “actually they’re angry at themselves, not at you,” and you’re usually right. The hard truth: being right is not the same as being there; when you keep interpreting, {O} can feel corrected rather than heard. Sometimes keeping the analysis to yourself and just saying “I get it” does much more.'
      ),
    },
    soft: {
      x: l(
        'Duygularını {Ona} anlatmak sana zahmetsiz geliyor; {O} kırıcı olmadan doğru soruyu soran, konuşmayı rahatlatan biri. Kötü bir günün ardından arabada yarım saat konuşup eve vardığınızda içinin hafiflediğini fark ediyorsun. Ama bu kolaylık her şeyin konuşularak halledildiği yanılgısı yaratabiliyor; bazı yaralar sohbetle değil, davranış değişikliğiyle kapanıyor. Konuştuğunuz şeylerden birini gerçekten uyguladığınızda bu bağ derinleşiyor.',
        'Telling {O} about your feelings feels effortless; they’re someone who asks the right question without hurting you and makes the conversation easy. After a bad day you talk for half an hour in the car and by the time you get home your chest feels lighter. But this ease can create the illusion that everything gets solved by talking; some wounds close not with conversation but with changed behaviour. The bond deepens when you actually put one of the things you discussed into practice.'
      ),
      y: l(
        '{Onun} ruh halini sözlere dökmekte iyisin; {O} ne hissettiğini bilmediğinde senin bir cümlen onu toparlıyor. {O} annesiyle telefondan sonra sessizleşince ne olduğunu sormanın doğru zamanını ve doğru tonunu sezgisel olarak buluyorsun. Gizli tuzak: {Onun} duygularının sözcüsü haline geldikçe kendi kırgınlıklarını konuşmayı erteliyorsun, çünkü rolün dinleyen olmak. Arada bir sohbeti kendine çevirmen ilişkiyi tek taraflı terapi olmaktan kurtarıyor.',
        'You’re good at putting {Onun} mood into words; when {O} doesn’t know what they feel, one sentence from you pulls them together. When {O} goes quiet after a phone call with their mother, you intuitively find the right moment and tone to ask what happened. The hidden trap: as you become the spokesperson for {Onun} feelings, you postpone talking about your own hurts, because your role is the listener. Turning the conversation to yourself now and then keeps the relationship from becoming one-sided therapy.'
      ),
    },
    hard: {
      x: l(
        'Sen hissederek konuşuyorsun, {O} ise kelimelerin tam anlamına takılıyor; “öyle demek istemedim” ikinizin en sık cümlesi olabilir. Üzgün olduğunu anlatan bir mesaja {Ondan} gelen mantıklı ama soğuk bir cevap, akşamın tamamını mahvetmeye yetiyor. Acı gerçek: {O} seni küçümsemiyor, sadece duyguyu bilgi gibi işliyor; sen de bazen ne istediğini söylemeden anlaşılmayı bekliyorsun. Önemli konuları mesajla değil yüz yüze açmak yanlış anlamaların yarısını siliyor.',
        'You speak from feeling, while {O} gets stuck on the exact meaning of words; “that’s not what I meant” may be your most frequent sentence. A logical but cold reply from {O} to a message saying you’re sad is enough to ruin the whole evening. The hard truth: {O} isn’t belittling you, they just process emotion like information; and you sometimes expect to be understood without saying what you want. Raising important topics face to face instead of by text erases half the misunderstandings.'
      ),
      y: l(
        '{O} duygusunu anlatırken sen istemeden düzeltiyor, tartışıyor ya da yanlış kelimeyi yakalıyorsun; {O} bunu sevgisizlik olarak duyuyor. {O} “herkes beni yalnız bıraktı” dediğinde sen “herkes değil, geçen hafta ben vardım” diyorsun ve konuşma bir anda duygudan kanıta dönüyor. Acı tarafı: haklı olduğun detaylar, {Onun} asıl söylemeye çalıştığı şeyi duymanı engelliyor. Abartılı cümleleri tutanak gibi değil, bir acının dili gibi duymayı denemek gerginliği yumuşatıyor.',
        'When {O} describes a feeling, you can’t help correcting, debating or catching the wrong word, and {O} hears that as lack of love. When {O} says “everyone left me alone,” you say “not everyone, I was there last week,” and in an instant the conversation shifts from feeling to evidence. The hard part: the details you’re right about stop you from hearing what {O} is really trying to say. Hearing exaggerated sentences as the language of pain rather than a court record softens the tension.'
      ),
    },
  },
  'moon|venus': {
    conj: {
      x: l(
        '{O} senin en kırılgan yerine şefkatle dokunan biri; yanında kendini hem korunmuş hem beğenilmiş hissediyorsun. Hasta olduğun gün çorba ve en sevdiğin tatlıyla gelen, doğum gününde küçük bir ayrıntıyı hatırlayıp seni ağlatan kişi o oluyor. Acı gerçek: bu kadar tatlı bir bağda ikiniz de kırıcı olmaktan korktuğunuz için rahatsız eden konuları halının altına süpürebiliyorsunuz. Hoşuna gitmeyen küçük bir şeyi tatlı bir dille ama hemen söylemek bu yakınlığı sahte nezaketten koruyor.',
        '{O} is someone who touches your most fragile place with tenderness; with them you feel both protected and admired. They’re the one who shows up with soup and your favourite dessert when you’re ill, and remembers a tiny detail on your birthday that makes you cry. The hard truth: in a bond this sweet, you’re both afraid of hurting each other, so uncomfortable topics can get swept under the rug. Saying a small thing you dislike gently but right away protects this closeness from fake politeness.'
      ),
      y: l(
        '{Onun} duygusal ihtiyaçlarını sezip onları güzelleştirmek sana doğal geliyor; {O} yanında kendini sevilmeye değer hissediyor. {O} yorgun geldiğinde ortamı hazırlıyor, en sevdiği müziği açıyor, onu memnun etmek için küçük sürprizler planlıyorsun. Acı tarafı: {Onu} mutlu etmeye bu kadar odaklanınca kendi isteklerini “sorun olmasın” diye geri çekiyor ve sonra sessizce kırılıyorsun. Kendin için de bir şey istemek bu bağı dengeli tutuyor.',
        'Sensing {Onun} emotional needs and making them beautiful comes naturally to you; with you, {O} feels worth loving. When {O} comes home tired you set the mood, put on their favourite music and plan little surprises to please them. The hard part: focusing so much on making {O} happy, you pull back your own wishes “so it’s no trouble,” then quietly feel hurt. Asking for something for yourself too keeps this bond balanced.'
      ),
    },
    soft: {
      x: l(
        '{Onun} sevgisi senin duygusal dilinle kendiliğinden uyuşuyor; nasıl teselli edilmek istediğini öğretmene gerek kalmıyor. Kötü bir haber aldığında {O} soru sormadan yanına oturup elini tutuyor ve bu sana uzun bir konuşmadan daha iyi geliyor. Gizli risk: bu rahatlık zamanla “zaten sevildiğimi biliyorum” tembelliğine dönüşebilir ve ikiniz de çaba göstermeyi bırakırsınız. Arada bir sıradan bir günü özel kılan küçük bir jest bu sıcaklığı taze tutuyor.',
        '{Onun} love naturally matches your emotional language; you don’t have to teach them how you want to be comforted. When you get bad news, {O} sits beside you without asking questions and holds your hand, and that does you more good than a long talk. The hidden risk: this ease can turn into “I already know I’m loved” laziness over time, and you both stop making an effort. A small gesture that makes an ordinary day special now and then keeps this warmth fresh.'
      ),
      y: l(
        '{Onu} nasıl rahatlatacağını içgüdüsel olarak biliyorsun; senin sevgi gösterme biçimin {Onun} ihtiyacına tam oturuyor. {O} gergin bir aile ziyaretinden döndüğünde ne söyleyeceğini değil, ne pişireceğini bilmen bile yetiyor. Ama {O} bu bakıma o kadar alışabilir ki teşekkür etmeyi unutur, sen de bunu dert etmediğini söyleyip içten içe biriktirebilirsin. Görülmek istediğini açıkça söylemek, sessiz kırgınlıktan çok daha az yorucu.',
        'You know instinctively how to calm {O}; the way you show love fits {Onun} needs exactly. When {O} comes back from a tense family visit, knowing what to cook, not what to say, is enough. But {O} can get so used to this care that they forget to thank you, and you might say you don’t mind while quietly keeping score. Saying openly that you want to be seen is far less exhausting than silent resentment.'
      ),
    },
    hard: {
      x: l(
        'Senin ihtiyaç duyduğun şefkat ile {Onun} sevgi gösterme biçimi farklı kanallarda yayın yapıyor; sevildiğini bildiğin halde doyamıyorsun. Sen ağlarken yanında sessizce durulmasını isterken {O} seni dışarı çıkarıp güzel bir yemekle neşelendirmeye çalışıyor ve sen kendini anlaşılmamış hissediyorsun. Acı gerçek: {O} sana sevgi veriyor ama kendi istediği türden; sen de onu reddettikçe {O} beğenilmediğini düşünüp geri çekiliyor. Yine de bu çekim ikinizi birbirinize bağlayan şeyin ta kendisi; birbirinize birer “kullanım kılavuzu” yazmak işe yarıyor.',
        'The tenderness you need and the way {O} shows love broadcast on different channels; you know you’re loved yet you never feel full. While you want someone to sit quietly with you as you cry, {O} tries to cheer you up by taking you out for a nice dinner, and you feel misunderstood. The hard truth: {O} is giving you love, but the kind they would want; and the more you reject it, the more {O} feels unappreciated and pulls back. Still, this pull is exactly what binds you; writing each other a “user manual” works.'
      ),
      y: l(
        '{Ona} sevgini gösteriyorsun ama {O} bunu çoğu zaman yanlış zamanda, yanlış biçimde gelmiş gibi yaşıyor. {O} yorgun ve içine kapanıkken sen hediye, plan ya da flörtöz bir mesajla yaklaşıyorsun ve soğuk bir tepki alınca kendini reddedilmiş hissediyorsun. Acı tarafı: güzel jestlerin, {Onun} o anki ruh halini okumanın yerini tutmuyor; bazen sevgi, hiçbir şey yapmamak demek. {Onun} gününü sormadan sürpriz yapmamak basit ama etkili bir kural.',
        'You show {O} your love, but {O} often experiences it as arriving at the wrong time, in the wrong form. When {O} is tired and withdrawn, you approach with a gift, a plan or a flirty message, and when you get a cold response you feel rejected. The hard part: your lovely gestures don’t replace reading {Onun} mood in the moment; sometimes love means doing nothing. Not surprising them before asking about their day is a simple but effective rule.'
      ),
    },
  },
  'moon|mars': {
    conj: {
      x: l(
        '{O} senin duygularını harekete geçiren, bazen de doğrudan kışkırtan biri; yanında ne hissettiğini saklayamıyorsun. Küçük bir alınganlıkla başlayan konuşma beş dakikada sesli bir tartışmaya, yarım saat sonra da tutkulu bir barışmaya dönebiliyor. Acı gerçek: {Onun} sabırsızlığı senin hassas anlarına çarptığında, {O} fark etmeden seni gerçekten incitebiliyor ve sen bunu aylarca unutmuyorsun. Tartışma büyüdüğünde ikinizin de on dakika ayrı odaya gitmesi en sağlıklı ritüel.',
        '{O} is someone who sets your feelings in motion, sometimes outright provokes them; around them you can’t hide what you feel. A conversation that starts with a small touchiness can become a loud argument in five minutes and a passionate making up half an hour later. The hard truth: when {Onun} impatience crashes into your sensitive moments, {O} can really hurt you without noticing, and you don’t forget it for months. When a fight escalates, both of you going to separate rooms for ten minutes is the healthiest ritual.'
      ),
      y: l(
        '{Onun} duygusal dünyasına doğrudan dalıyorsun; seninle {O} hem korunmuş hem de sürekli tetikte hissediyor. {O} bir şeye üzüldüğünde sen hemen “kim yaptı, ne yapalım” moduna geçiyorsun, bazen {O} sadece ağlamak istiyorken. Acı tarafı: korumacılığın ile öfken çok yakın akraba; {Ona} kızmadığın anlarda bile ses tonun onu ürkütebilir. Harekete geçmeden önce “ne lazım, çözüm mü destek mi?” diye sormak bu ateşi sıcaklığa çeviriyor.',
        'You dive straight into {Onun} emotional world; with you, {O} feels both protected and constantly on alert. When {O} is upset you switch straight into “who did it, what do we do” mode, sometimes when {O} only wants to cry. The hard part: your protectiveness and your anger are close relatives; even when you’re not angry at {O}, your tone can startle them. Asking “what do you need, a fix or support?” before acting turns this fire into warmth.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygularını cesarete çeviren biri; bir şeyden korktuğunda seni nazikçe ama kararlı biçimde ileri itiyor. Yıllardır ertelediğin bir telefonu açman, ev değiştirmen ya da bir ilişkiyi bitirmen için gereken son itki çoğu zaman {Ondan} geliyor. Ama bu kolaylık seni tembelleştirebilir; zor kararları hep {Onun} cesaretine yaslanırsan kendi kasını hiç geliştirmezsin. Bir sonraki adımı kendin seçip {Ondan} sadece alkış istemek dengeyi koruyor.',
        '{O} is someone who turns your feelings into courage; when you’re afraid of something they push you forward gently but firmly. The final push you need to make a call you’ve put off for years, move house or end a relationship often comes from {O}. But this ease can make you lazy; if you always lean on {Onun} courage for hard decisions, you never build your own muscle. Choosing the next step yourself and only asking {O} for applause keeps the balance.'
      ),
      y: l(
        '{Onun} ruh haline uygun dozda hareket katmayı biliyorsun; {O} durgunken onu yormadan kaldırıp yürüyüşe çıkaran kişi sensin. {O} kötü bir haftanın sonunda kanepeye gömüldüğünde, sen bunu bir eleştiriye çevirmeden basit bir planla günü kurtarıyorsun. Gizli tuzak: {Onun} duygularını hep “bir şey yaparak” düzeltmeye alışırsan, bazı acıların yaşanması gerektiğini unutabilirsin. Bazen sadece yanında oturup kımıldamamak da bir eylem.',
        'You know how to add just the right dose of movement to {Onun} mood; when {O} is stuck, you’re the one who gets them up for a walk without wearing them out. When {O} sinks into the sofa after a bad week, you save the day with a simple plan without turning it into criticism. The hidden trap: if you get used to always fixing {Onun} feelings by “doing something,” you may forget that some pain needs to be felt. Sometimes just sitting beside them without moving is an action too.'
      ),
    },
    hard: {
      x: l(
        '{Onun} hızı, sertliği ya da öfkesi senin güvenlik ihtiyacına çarpıyor; yanında kendini hem çekilmiş hem tehdit altında hissedebiliyorsun. {O} trafikte bağırdığında ya da bir planı son dakika değiştirdiğinde sen bunu kişisel algılıyor, sessizce içine kapanıyorsun ve {O} neden küstüğünü anlamıyor. Acı gerçek: {O} seni incitmek için değil, kendi sabırsızlığı yüzünden sert; ama niyet, senin yaşadığın sarsıntıyı silmiyor. Bu sürtünme aynı zamanda güçlü bir fiziksel çekim yaratıyor; kavgaları yatakta “çözmek” yerine ertesi gün konuşmak şart.',
        '{Onun} speed, harshness or anger crashes into your need for safety; around them you can feel both drawn in and under threat. When {O} shouts in traffic or changes a plan at the last minute, you take it personally and quietly withdraw, and {O} doesn’t understand why you’re sulking. The hard truth: {O} is harsh out of their own impatience, not to hurt you; but intent doesn’t erase the jolt you feel. This friction also creates strong physical attraction; talking about fights the next day instead of “solving” them in bed is essential.'
      ),
      y: l(
        'Senin dürtülerin, kararlılığın ya da öfken {Onun} hassas yerine denk geliyor; {O} yanında kendini sık sık savunmada hissediyor. Sen bir şeyi hemen halletmek isterken {Onun} önce duygusunu yaşamak istemesini “ağırdan almak” sanıp sıkıştırıyorsun, {O} da ağlayarak ya da susarak karşılık veriyor. Acı tarafı: {Onun} gözyaşı seni daha da sinirlendiriyorsa, mesele {O} değil, senin kırılganlığa tahammülün. Sesini yükseltmeden önce bir nefes almak ve cümleye “sana kızmıyorum” diye başlamak çok şey değiştiriyor.',
        'Your drive, decisiveness or anger lands on {Onun} sensitive spot; around you, {O} often feels on the defensive. While you want to sort something out right now, you mistake {Onun} need to feel the emotion first for “dragging their feet” and corner them, and {O} responds by crying or going silent. The hard part: if {Onun} tears make you angrier, the issue isn’t {O}, it’s your tolerance for vulnerability. Taking a breath before raising your voice and starting with “I’m not angry at you” changes a lot.'
      ),
    },
  },
  'moon|jupiter': {
    conj: {
      x: l(
        '{O} senin duygularını büyüten, iyimserliğiyle kötü gününü bile bir maceraya çeviren biri; yanında kendini daha cömert ve daha umutlu hissediyorsun. Bir hayal kırıklığını anlattığında {O} “belki de bu daha büyük bir şeyin kapısı” diyor ve sen gerçekten inanıyorsun. Acı gerçek: {Onun} iyimserliği bazen senin gerçek üzüntünü fazla hızlı geçiştiriyor; yas tutman gereken bir şeyi “pozitif bak” ile örtebiliyorsunuz. Her şeye hemen anlam yüklemeden önce bir gün sadece üzülmeye izin vermek işe yarıyor.',
        '{O} is someone who enlarges your feelings and turns even a bad day into an adventure with their optimism; with them you feel more generous and more hopeful. When you describe a disappointment, {O} says “maybe this is the door to something bigger,” and you genuinely believe it. The hard truth: {Onun} optimism sometimes rushes past your real sadness; you can cover something you need to grieve with “look on the bright side.” Allowing yourself a day of just being sad before giving everything a meaning works.'
      ),
      y: l(
        '{Onun} duygusal dünyasını genişletiyorsun; {O} yanında kendini daha büyük, daha korunmuş ve daha şanslı hissediyor. {O} küçük bir endişeyle geldiğinde sen ona geniş bir perspektif, bir plan ve bolca güvence sunuyorsun, bazen de bir hafta sonu kaçamağı. Acı tarafı: fazla vermek de bir kontrol biçimi olabilir; {Onu} sürekli kurtardığında, {O} kendi duygusal kaynaklarını keşfetmeyi erteliyor. Bazen “bence bunu sen halledebilirsin” demek en cömert hareket.',
        'You expand {Onun} emotional world; with you, {O} feels bigger, more protected and luckier. When {O} comes to you with a small worry, you offer a wide perspective, a plan and plenty of reassurance, sometimes even a weekend getaway. The hard part: giving too much can also be a form of control; when you keep rescuing {O}, {O} postpones discovering their own emotional resources. Sometimes saying “I think you can handle this” is the most generous move.'
      ),
    },
    soft: {
      x: l(
        '{O} yanında kendini kabul edilmiş, hatta biraz şımartılmış hissettiğin biri; kötü huylarına bile hoşgörüyle bakıyor. Aileni ziyarete gittiğinizde {O} herkesle kolayca kaynaşıyor, annenin yemeğini öve öve bitiriyor ve sen içten içe gururlanıyorsun. Gizli risk: bu hoşgörü zamanla “nasılsa idare eder” rahatlığına dönüşüp seni gelişmekten alıkoyabilir. {Ondan} arada bir dürüst bir eleştiri istemek bu cömertliği değerli kılıyor.',
        '{O} is someone with whom you feel accepted, even a little spoiled; they look kindly even on your bad habits. When you visit your family, {O} mixes easily with everyone, praises your mother’s cooking to the skies, and you feel quietly proud. The hidden risk: this tolerance can turn into “they’ll put up with it anyway” comfort over time and stop you from growing. Asking {O} for honest criticism now and then makes this generosity valuable.'
      ),
      y: l(
        '{Onun} ruh halini yükseltmek sana kolay geliyor; bir espri, bir öneri ya da bir sofra kurmak {Onun} kasvetini dağıtmaya yetiyor. {O} işte zor bir dönemden geçerken ona sabırla destek veriyor, gelecek için umut verici senaryolar çiziyorsun. Ama bu rahat destekte, {Onun} gerçek ihtiyacını sormadan kendi iyimserliğini dağıtma riskin var. “Bu konuda en çok neden korkuyorsun?” sorusu iyimserliğini daha isabetli kılıyor.',
        'Lifting {Onun} mood comes easily to you; a joke, a suggestion or setting a table is enough to clear their gloom. When {O} goes through a hard time at work, you support them patiently and sketch hopeful scenarios for the future. But in this easy support you risk handing out your optimism without asking what {O} actually needs. The question “what are you most afraid of here?” makes your optimism far more precise.'
      ),
    },
    hard: {
      x: l(
        '{Onun} büyük vaatleri ve abartılı iyimserliği senin güvenlik ihtiyacınla çatışıyor; yanında hem heyecanlanıyor hem de huzursuzlanıyorsun. {O} bir akşam yemeğinde bütün tatil planını ve yeni ev hayalini anlatıyor, sen ertesi sabah bütçeyi düşünüp uykusuz kalıyorsun. Acı gerçek: {O} söz verirken samimi ama tutamadığında senin hayal kırıklığın {Ona} dırdır gibi, {Onun} savrukluğu da sana umursamazlık gibi görünüyor. Yine de bu gerginlik seni daha cesur, {Onu} daha ayakları yere basan biri yapabiliyor; hayalleri tarih ve rakamla konuşmak şart.',
        '{Onun} big promises and exaggerated optimism clash with your need for security; around them you feel both excited and uneasy. Over dinner {O} lays out the whole holiday plan and the dream of a new home, and the next morning you lie awake thinking about the budget. The hard truth: {O} is sincere when promising, but when they don’t deliver, your disappointment looks to them like nagging, and their excess looks to you like carelessness. Still, this tension can make you bolder and {O} more grounded; discussing dreams with dates and numbers is a must.'
      ),
      y: l(
        'Senin cömertliğin, fikirlerin ya da “her şey yoluna girer” tavrın {Onun} duygusal hassasiyetine fazla geliyor; {O} kendini anlaşılmamış hissedebiliyor. {O} bir korkusunu anlatırken sen hemen büyük resme, felsefeye ya da fırsatlara geçiyorsun ve {O} “beni dinlemiyorsun” diyor. Acı tarafı: iyimserliğin bazen senin rahatsız duygulara katlanamamanın kibar bir maskesi. Önce {Onun} korkusunu tekrar edip doğrulamak, sonra umut vermek gerginliği yarıya indiriyor.',
        'Your generosity, your ideas or your “it’ll all work out” attitude is too much for {Onun} emotional sensitivity; {O} can feel misunderstood. While {O} describes a fear, you jump straight to the big picture, philosophy or opportunities, and {O} says “you’re not listening to me.” The hard part: your optimism is sometimes a polite mask for your inability to sit with uncomfortable feelings. First repeating and validating {Onun} fear, then offering hope, halves the tension.'
      ),
    },
  },
  'moon|saturn': {
    conj: {
      x: l(
        '{O} senin duygularına ağırlık ve ciddiyet katan biri; yanında kendini hem güvende hem de sürekli değerlendiriliyor hissedebiliyorsun. Bir akşam neşeyle bir şey anlatırken {Onun} tek bir “peki bu mantıklı mı?” sorusu bütün coşkunu söndürebiliyor. Acı gerçek: {O} seni korumaya çalışırken farkında olmadan duygularını “fazla” olarak etiketliyor ve sen zamanla kendini sansürlemeye başlıyorsun. Yine de bu bağ çok uzun ömürlü olabilir; {Ondan} eleştiri değil, önce bir “seni anlıyorum” istemek dengeyi kuruyor.',
        '{O} is someone who adds weight and seriousness to your feelings; around them you can feel both safe and constantly evaluated. While you’re happily telling them something one evening, a single “but is that sensible?” from {O} can extinguish your whole excitement. The hard truth: while trying to protect you, {O} unknowingly labels your feelings as “too much,” and over time you start censoring yourself. Still, this bond can be very long-lasting; asking {O} for an “I understand you” before any critique builds balance.'
      ),
      y: l(
        '{Onun} duygusal dünyasına sınır, düzen ve sorumluluk getiriyorsun; {O} yanında hem tutunacak bir yer buluyor hem de kendini küçük hissedebiliyor. {O} ağlarken sen sakin ve mesafeli kalıyor, pratik çözümler sıralıyorsun; {O} ise bunu soğukluk olarak yaşıyor. Acı tarafı: duygulara bu kadar ölçülü yaklaşman, büyük ihtimalle senin de bir zamanlar duygularının yük sayıldığı bir yerden geliyor. Çözüm önermeden önce bir dakika sadece sarılmak, {Onun} gözünde seni yargıçtan sığınağa çeviriyor.',
        'You bring limits, order and responsibility to {Onun} emotional world; with you, {O} finds something to hold onto but can also feel small. While {O} cries, you stay calm and distant and list practical solutions; {O} experiences this as coldness. The hard part: approaching feelings so measuredly most likely comes from a place where your own feelings were once treated as a burden. Simply hugging for a minute before offering any solution turns you, in {Onun} eyes, from a judge into a shelter.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygusal dalgalanmalarına sabırla eşlik eden, sözünü tutan biri; yanında ilk kez yarın için endişelenmeden uyuyabiliyorsun. Söylediği saatte arıyor, faturaları hatırlıyor, zor bir dönemde gösterişsiz ama düzenli biçimde yanında oluyor. Gizli risk: bu güven o kadar sağlam ki romantizmi ve sürprizi feda etmeye başlayabilirsiniz; ilişki iyi işleyen bir kuruma dönüşebilir. Planlı olmayan küçük bir kaçamak bu sağlamlığa nefes aldırıyor.',
        '{O} is someone who patiently accompanies your emotional swings and keeps their word; with them, for the first time, you can sleep without worrying about tomorrow. They call at the time they said, remember the bills, and during a hard period they’re there for you in a modest but steady way. The hidden risk: this trust is so solid that you may start sacrificing romance and surprise; the relationship can turn into a well-run institution. A small unplanned escape lets this solidity breathe.'
      ),
      y: l(
        '{Onun} duygularına yapı veriyorsun; {O} kaygılandığında senin sakin, adım adım yaklaşımın onu toparlıyor. {O} işini kaybetme korkusuyla geldiğinde sen ona bir plan, bir bütçe tablosu ve “bunu birlikte atlatırız” güvencesi sunuyorsun. Ama {O} sana bu kadar yaslanınca, sen kendi yorgunluğunu ve korkularını göstermeyi zayıflık sayıp saklayabilirsin. Arada bir “ben de korkuyorum” demek seni daha az güçlü değil, daha yakın kılıyor.',
        'You give structure to {Onun} feelings; when {O} gets anxious, your calm, step-by-step approach pulls them together. When {O} comes to you afraid of losing their job, you offer a plan, a budget spreadsheet and the reassurance that “we’ll get through this together.” But with {O} leaning on you this much, you may hide your own tiredness and fears, counting them as weakness. Saying “I’m scared too” now and then makes you not less strong but closer.'
      ),
    },
    hard: {
      x: l(
        '{Onun} mesafesi, eleştirileri ya da duygusal tutumluluğu senin en çocuksu ihtiyacına dokunuyor: koşulsuz kabul edilmek. Doğum gününde beklediğin sıcaklık yerine {Ondan} pratik bir hediye ve kısa bir mesaj geldiğinde, sen bunu sevgisizlik olarak okuyorsun. Acı gerçek: {O} sevgisini ancak güvende hissettiğinde ve sorumluluk üzerinden gösterebiliyor; sen de onu, çocukken onay bekleyip alamadığın birinin yerine koyabiliyorsun. Bu sürtünme ikinizi de olgunlaştırıyor; ne istediğini somut olarak söylemek beklemekten iyi.',
        '{Onun} distance, criticism or emotional stinginess touches your most childlike need: to be accepted unconditionally. When instead of the warmth you hoped for on your birthday you get a practical gift and a short message from {O}, you read it as lack of love. The hard truth: {O} can only show love when they feel safe and through responsibility; and you may cast them as someone whose approval you waited for as a child and never got. This friction matures you both; saying concretely what you want is better than waiting.'
      ),
      y: l(
        'Senin ölçülü, eleştirel ya da mesafeli tarafın {Onun} duygusal ihtiyacına soğuk bir duvar gibi geliyor; {O} yanında kendini fazla duygusal ve yetersiz hissedebiliyor. {O} heyecanla bir fikrini anlattığında senin ilk tepkin riskleri saymak oluyor ve {Onun} yüzündeki ışığın söndüğünü görüyorsun. Acı tarafı: sorumlu olduğunu düşündüğün bu tavır, {Ona} çoğu zaman “sen yetmiyorsun” olarak ulaşıyor. Eleştiriden önce iki gerçek övgü cümlesi kurmayı alışkanlık haline getirmek bu ilişkiyi değiştiriyor.',
        'Your measured, critical or distant side feels like a cold wall to {Onun} emotional needs; around you, {O} can feel too emotional and not good enough. When {O} excitedly shares an idea, your first reaction is to list the risks, and you watch the light go out of {Onun} face. The hard part: the attitude you think of as responsible often reaches {O} as “you’re not enough.” Making a habit of two genuine sentences of praise before any criticism changes this relationship.'
      ),
    },
  },
  'moon|uranus': {
    conj: {
      x: l(
        '{O} senin duygusal alışkanlıklarını sarsan, seni rutinin dışına çeken biri; yanında hem canlı hem de dengesiz hissediyorsun. Bir gün sabaha kadar konuşup ertesi gün iki gün haber vermeden kaybolabiliyor ve sen telefona bakmaktan kendini alamıyorsun. Acı gerçek: bu heyecanın bir kısmı aslında belirsizliğin yarattığı kaygı; huzursuzluğu tutkuyla karıştırmak kolay. {Onun} özgürlük ihtiyacını kişisel almamak ve kendi rutinini korumak seni bu dalgada ayakta tutuyor.',
        '{O} is someone who shakes up your emotional habits and pulls you out of routine; around them you feel both alive and off balance. One day they talk with you until morning, the next they can vanish for two days without a word and you can’t stop checking your phone. The hard truth: part of this excitement is actually anxiety from uncertainty; it’s easy to mistake restlessness for passion. Not taking {Onun} need for freedom personally and protecting your own routine keeps you standing in this wave.'
      ),
      y: l(
        '{Onun} duygusal dünyasına beklenmedik bir rüzgar gibi giriyorsun; {O} yanında kendini özgürleşmiş ama bir o kadar da güvensiz hissedebiliyor. {O} bir düzen, bir alışkanlık kurmak isterken sen son dakika planları, ani fikir değişiklikleri ve “bugün hiçbir şey yapmayalım” kararlarıyla geliyorsun. Acı tarafı: senin için heyecan olan şey, {Onun} için zemin kayması; yokluğun ona sessiz bir terk edilme gibi geliyor. Kaybolmadan önce kısa bir “iyiyim, sonra yazarım” mesajı bile çok şey değiştiriyor.',
        'You enter {Onun} emotional world like an unexpected wind; with you, {O} can feel liberated but just as insecure. While {O} wants to build a routine and some habits, you arrive with last-minute plans, sudden changes of mind and “let’s do nothing today” decisions. The hard part: what is excitement for you is the ground shifting for {O}; your absence feels to them like a silent abandonment. Even a short “I’m fine, I’ll text later” before disappearing changes a lot.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygularına taze bir bakış getiren, seni yargılamadan farklı olmaya cesaretlendiren biri. Ailenin “normal” saydığı şeylerin dışına çıkmak istediğinde, örneğin alışılmadık bir iş ya da yaşam düzeni seçtiğinde, {O} ilk destekleyen oluyor. Gizli risk: bu arkadaşça, özgür bağ bazen fazla serin kalabilir; birbirinize alan tanırken duygusal yakınlığı ihmal edebilirsiniz. Arada bir sadece ikinize ait, tekrar eden küçük bir ritüel kurmak işe yarıyor.',
        '{O} is someone who brings a fresh view to your feelings and encourages you to be different without judging you. When you want to step outside what your family considers “normal,” say by choosing an unusual job or lifestyle, {O} is the first to back you. The hidden risk: this friendly, free bond can sometimes stay too cool; while giving each other space, you may neglect emotional closeness. Creating a small, recurring ritual that belongs only to the two of you works.'
      ),
      y: l(
        '{Onun} duygusal kalıplarını yumuşakça esnetiyorsun; {O} yanında takıntılarından ve alışkanlıklarından biraz özgürleşiyor. {O} hep aynı restorana, aynı tatil yerine gitmek isterken sen onu yeni bir şehre, yeni bir deneyime ikna ediyorsun ve {O} buna minnettar kalıyor. Ama {Onun} bazı alışkanlıkları onun güvenlik kaynağı; her şeyi “değişsin” diye zorlamak gizli bir huzursuzluk yaratabilir. Hangi rutinlerine dokunmaman gerektiğini sormak saygının ta kendisi.',
        'You gently stretch {Onun} emotional patterns; with you, {O} breaks free a little from their fixations and habits. While {O} always wants the same restaurant and the same holiday spot, you persuade them to try a new city or a new experience, and {O} is grateful for it. But some of {Onun} habits are their source of security; pushing everything to “change” can create a hidden unease. Asking which routines you shouldn’t touch is respect itself.'
      ),
    },
    hard: {
      x: l(
        '{Onun} öngörülemezliği senin duygusal güvenlik ihtiyacını doğrudan sarsıyor; yanında kendini sürekli bir sonraki sürprizi bekler gibi hissedebiliyorsun. Planladığın aile yemeğine {O} son dakika gelmiyor ya da tam yakınlaştığınızı hissettiğinde soğuk ve uzak davranmaya başlıyor. Acı gerçek: {O} yakınlıktan boğulduğunda kaçıyor, sen de kaçışı gördükçe daha çok tutunuyorsun ve bu döngü ikinizi de yoruyor. Bu çekim aynı zamanda seni kendi bağımlılıklarınla yüzleştiriyor; birbirinize açık “nefes alma” günleri tanımlamak kaosu azaltıyor.',
        '{Onun} unpredictability directly shakes your need for emotional safety; around them you can feel as if you’re always waiting for the next surprise. {O} doesn’t show up to the family dinner you planned at the last minute, or just when you feel you’re getting close, starts acting cold and distant. The hard truth: when {O} feels smothered by closeness they run, and the more you see them run, the tighter you hold on, and this cycle exhausts you both. This pull also confronts you with your own dependencies; defining open “breathing days” for each other reduces the chaos.'
      ),
      y: l(
        'Senin özgürlük ihtiyacın ve ani kararların {Onun} duygusal dengesine çarpıyor; {O} yanında hiçbir zaman tam yerleşemiyormuş gibi hissediyor. {O} bir akşam sarılıp film izlemek isterken sen arkadaşlarla plan yapıyor ya da canın sıkılınca konuşmayı aniden kesiyorsun. Acı tarafı: {Onun} duygusal ihtiyaçlarını “fazla yapışkan” diye etiketlemek, senin yakınlıktan korkunu görmemenin kolay yolu. Ne zaman ulaşılabilir olduğunu önceden söylemek {Onun} kaygısını ciddi biçimde düşürüyor.',
        'Your need for freedom and your sudden decisions crash into {Onun} emotional balance; with you, {O} feels as if they can never fully settle. While {O} wants to cuddle and watch a film one evening, you make plans with friends or abruptly cut the conversation short when you get bored. The hard part: labelling {Onun} emotional needs as “too clingy” is an easy way not to see your own fear of closeness. Telling them in advance when you’ll be reachable seriously lowers {Onun} anxiety.'
      ),
    },
  },
  'moon|neptune': {
    conj: {
      x: l(
        '{O} senin duygularını neredeyse telepatik biçimde seziyor; yanında söylemediğin şeylerin bile anlaşıldığı, rüya gibi bir yakınlık yaşıyorsun. Aynı gece benzer rüyalar görmek, birbirinize aynı anda yazmak ya da {Onun} sesinden kötü bir gün geçirdiğini anlamak sizin için olağan. Acı gerçek: bu kadar sis içinde {Onu} gerçekte olduğu gibi değil, olmasını istediğin gibi görebilir, kırmızı bayrakları romantize edebilirsin. Önemli kararlarda {Onun} sözlerine değil, son üç aydaki davranışlarına bakmak seni koruyor.',
        '{O} senses your feelings almost telepathically; with them you experience a dreamlike closeness where even things you don’t say are understood. Having similar dreams on the same night, texting each other at the same moment or knowing from {Onun} voice that they had a bad day is normal for you. The hard truth: in this much fog you may see {O} not as they really are but as you want them to be, and romanticise red flags. For important decisions, looking at their behaviour over the last three months rather than {Onun} words protects you.'
      ),
      y: l(
        '{Onun} duygusal dünyasına bir şefkat ve hayal perdesi seriyorsun; {O} yanında kendini hiç olmadığı kadar anlaşılmış hissediyor. {O} üzgünken sen müzikle, bir şiirle ya da sessiz bir sarılmayla onu taşıyorsun; bu bazen kelimelerden çok daha etkili oluyor. Acı tarafı: {Ona} karşı net olmaktan kaçınıp “anlarsın” diye bıraktığın şeyler, {Onun} içinde belirsiz bir kaygıya dönüşebiliyor. Hayır demeyi ve planları net söylemeyi öğrenmek bu büyüyü güvenilir kılıyor.',
        'You spread a veil of compassion and dreams over {Onun} emotional world; with you, {O} feels understood as never before. When {O} is sad you carry them with music, a poem or a silent hug; sometimes this works far better than words. The hard part: the things you avoid being clear about with {O}, leaving them as “you’ll understand,” can turn into a vague anxiety inside them. Learning to say no and to state plans clearly makes this magic trustworthy.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygularına yumuşak, yargısız bir şefkatle yaklaşıyor; yanında kırılganlığın utanılacak bir şey gibi gelmiyor. Gece geç saatte bir korkunu anlattığında {O} mantık yürütmek yerine seni anlayan bir cümle buluyor, bazen de sadece doğru şarkıyı açıyor. Gizli risk: bu tatlı anlayış, ikinizin de zor konuları “şimdi büyüyü bozmayalım” diye ertelemesine yol açabilir. Para, gelecek ve ev işleri gibi sıkıcı konuları da bu sıcaklıkla konuşmak ilişkiyi gerçek kılıyor.',
        '{O} approaches your feelings with soft, non-judgmental compassion; with them, your vulnerability doesn’t feel like something to be ashamed of. When you share a fear late at night, {O} finds a sentence that understands you instead of reasoning, sometimes just puts on the right song. The hidden risk: this sweet understanding can lead you both to postpone hard topics with “let’s not break the spell now.” Talking about boring things like money, the future and chores with the same warmth makes the relationship real.'
      ),
      y: l(
        '{Onun} ruh hallerine sezgiyle ayak uyduruyorsun; {O} ne hissettiğini anlatamasa bile sen havadan anlıyor ve ona alan açıyorsun. {O} ailesiyle ilgili eski bir yarayı ilk kez sana açıyor, çünkü yanında yargılanmayacağını biliyor. Ama {Onun} acısını bu kadar içine çekince kendi sınırlarını kaybedebilir, onun hüznünü günlerce taşıyabilirsin. Kendi ruh halini {Onun} ruh halinden ayırmak için yalnız geçirdiğin küçük zamanlar şart.',
        'You attune intuitively to {Onun} moods; even when {O} can’t explain what they feel, you pick it up from the air and make space for them. {O} opens up to you for the first time about an old family wound, because they know you won’t judge them. But absorbing {Onun} pain this much, you can lose your own boundaries and carry their sadness for days. Small stretches of time alone are essential to separate your mood from theirs.'
      ),
    },
    hard: {
      x: l(
        '{Onun} belirsizliği, kaçamak tavrı ya da gerçekçi olmayan vaatleri senin güvenlik ihtiyacını sessizce kemiriyor; yanında neye inanacağını bilemiyorsun. {O} “bu hafta sonu kesin görüşürüz” diyor, sonra bulanık bir bahaneyle iptal ediyor ve sen {Onun} niyetini mi yoksa kendi algını mı sorgulayacağını şaşırıyorsun. Acı gerçek: {Onu} kurtarma ya da anlamaya çalışma isteğin seni, söylenmeyenleri hayal gücünle doldurmaya itiyor. Yine de bu bağ ikinize şefkati öğretiyor; sözlerin değil tekrarlanan davranışların sayılacağı bir kural koymak gerekiyor.',
        '{Onun} vagueness, evasiveness or unrealistic promises quietly gnaw at your need for security; around them you don’t know what to believe. {O} says “we’ll definitely meet this weekend,” then cancels with a blurry excuse, and you’re unsure whether to question {Onun} intentions or your own perception. The hard truth: your wish to rescue or understand {O} pushes you to fill in the unsaid with your imagination. Still, this bond teaches you both compassion; you need a rule where repeated behaviour counts, not words.'
      ),
      y: l(
        'Senin kaçamak, belirsiz ya da kendini koruyan tarafın {Onun} duygusal güvenlik ihtiyacını sarsıyor; {O} yanında “bir şey mi saklıyor?” diye düşünmeden edemiyor. Bir tartışmayı netleştirmek yerine konuyu değiştiriyor ya da “önemli değil” diyerek geçiştiriyorsun, {O} ise geceyi kafasında senaryolar kurarak geçiriyor. Acı tarafı: çatışmadan kaçmak sana barış gibi geliyor ama {Ona} terk edilmişlik gibi. Zor bir şeyi kısa ve dürüst söylemek, nazik bir belirsizlikten her zaman daha az acıtıyor.',
        'Your evasive, vague or self-protective side unsettles {Onun} need for emotional safety; around you, {O} can’t help wondering “is something being hidden?” Instead of clarifying an argument you change the subject or brush it off with “it’s nothing,” while {O} spends the night building scenarios in their head. The hard part: avoiding conflict feels like peace to you, but to {O} it feels like abandonment. Saying something hard briefly and honestly always hurts less than a gentle vagueness.'
      ),
    },
  },
  'moon|pluto': {
    conj: {
      x: l(
        '{O} senin en derin duygularına, kimseye göstermediğin yerlere iniyor; yanında hem çıplak hem de dönüştürülmüş hissediyorsun. {O} bir bakışla neyi sakladığını anlıyor, yıllardır kimseye anlatmadığın bir aile sırrını birkaç ay içinde {Ona} anlatmış buluyorsun. Acı gerçek: bu yoğunluk kolayca kontrole dönüşebilir; {Onun} kıskançlığı ya da “her şeyi bilmeliyim” ihtiyacı seni zamanla boğabilir. Kendine ait, {Oyla} paylaşmak zorunda olmadığın bir alan bırakmak sağlığının sigortası.',
        '{O} goes down into your deepest feelings, places you’ve never shown anyone; with them you feel both exposed and transformed. {O} understands with one look what you’re hiding, and within a few months you find you’ve told them a family secret you never told anyone for years. The hard truth: this intensity can easily turn into control; {Onun} jealousy or need to “know everything” can smother you over time. Keeping a space of your own that you don’t have to share with them is your health insurance.'
      ),
      y: l(
        '{Onun} duygusal dünyasına derinden işliyorsun; {O} yanında kendini hem görülmüş hem de biraz ele geçirilmiş hissediyor. {O} bir şeye üzüldüğünde sen yüzeydeki nedeni değil, altındaki eski yarayı görüyor ve onu dile getiriyorsun; bu bazen iyileştiriyor, bazen yakıyor. Acı tarafı: {Onun} kırılganlığını bu kadar iyi bilmek sana güç veriyor ve tartışmalarda bu bilgiyi kullanma cazibesi gerçek. Kavgada asla {Onun} bir sırrını silah yapmamak bu bağın tek kırmızı çizgisi olmalı.',
        'You work your way deep into {Onun} emotional world; with you, {O} feels both seen and a little possessed. When {O} is upset you see not the surface reason but the old wound beneath it and name it; sometimes this heals, sometimes it burns. The hard part: knowing {Onun} vulnerability this well gives you power, and the temptation to use that knowledge in arguments is real. Never turning one of {Onun} secrets into a weapon in a fight should be this bond’s one red line.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygusal yaralarına sakin ve kararlı biçimde yaklaşıyor; yanında eski korkularınla yüzleşmek daha az korkutucu geliyor. Bir kayıp yaşadığında {O} geri çekilmiyor, en karanlık gecelerinde yanında kalıp acının dibine kadar seninle iniyor. Gizli risk: bu derin güven, {Ona} karşı neredeyse bağımlı bir sadakate dönüşebilir ve başka destek kaynaklarını ihmal edebilirsin. Arkadaşlıklarını ve kendi terapötik alanını korumak bu bağı daha da güçlendiriyor.',
        '{O} approaches your emotional wounds calmly and firmly; with them, facing your old fears feels less frightening. When you go through a loss, {O} doesn’t pull back; they stay with you through your darkest nights and go all the way down into the pain with you. The hidden risk: this deep trust can become an almost dependent loyalty to {O}, and you may neglect other sources of support. Protecting your friendships and your own healing space makes this bond even stronger.'
      ),
      y: l(
        '{Onun} duygusal kalıplarını sessizce dönüştürüyorsun; {O} yanında yıllardır taşıdığı bir korkuyu ya da utancı bırakabiliyor. {O} ailesiyle ilgili kırgınlıklarını anlatırken sen onu ne yargılıyor ne de geçiştiriyorsun, sadece köke kadar inmesine yardım ediyorsun. Ama bu iyileştirici rolde, {Onun} değişim hızını kontrol etmeye kalkma eğilimin olabilir. {Onun} hazır olmadığı yerleri zorlamamak, dönüşümü kalıcı kılıyor.',
        'You quietly transform {Onun} emotional patterns; with you, {O} can let go of a fear or shame they’ve carried for years. As {O} talks about grievances with their family, you neither judge nor brush them off; you simply help them go down to the root. But in this healing role you may tend to try controlling the pace of {Onun} change. Not forcing places {O} isn’t ready for makes the transformation last.'
      ),
    },
    hard: {
      x: l(
        '{Onun} yoğunluğu, kıskançlığı ya da güç oyunları senin en savunmasız yerine dokunuyor; yanında kendini hem çekilmiş hem de tehdit altında hissedebiliyorsun. Sosyal medyadaki masum bir beğeni, uzun bir sorguya ve ardından günlerce süren soğuk bir sessizliğe dönüşebiliyor. Acı gerçek: bu bağı bırakmanın zorluğu her zaman aşkın büyüklüğünü değil, bazen yaraların birbirine kenetlendiğini gösterir. Yine de bu sürtünme seni korkularınla yüzleştirip güçlendirebiliyor; kontrolün başladığı yerde net bir sınır çizmek şart.',
        '{Onun} intensity, jealousy or power games touch your most defenceless spot; around them you can feel both drawn in and under threat. An innocent like on social media can turn into a long interrogation followed by days of cold silence. The hard truth: how hard it is to leave this bond doesn’t always show the size of the love; sometimes it shows that your wounds have locked together. Still, this friction can make you face your fears and grow stronger; drawing a clear line where control begins is essential.'
      ),
      y: l(
        'Senin kontrol ihtiyacın ya da duygusal yoğunluğun {Onun} güvenlik alanını daraltıyor; {O} yanında hem bağlanmış hem de izleniyormuş gibi hissedebiliyor. {O} arkadaşlarıyla çıktığında kiminle, nerede olduğunu bilmek istiyorsun; bunu sevgi sanıyorsun ama {O} yavaş yavaş sana daha az şey anlatmaya başlıyor. Acı tarafı: {Onu} kaybetme korkun, tam da {Onu} uzaklaştıran davranışları üretiyor. Kaygını {Onun} üzerinden değil, kendi üzerinden konuşmak (“ben korkuyorum” demek) bu döngüyü kırıyor.',
        'Your need for control or your emotional intensity narrows {Onun} safe space; with you, {O} can feel both bound and watched. When {O} goes out with friends you want to know who with and where; you call it love, but {O} slowly starts telling you less. The hard part: your fear of losing {O} produces exactly the behaviour that pushes them away. Talking about your anxiety in terms of yourself rather than them, saying “I’m afraid,” breaks this cycle.'
      ),
    },
  },
  'moon|node': {
    conj: {
      x: l(
        '{O} senin duygusal alışkanlıklarını, gitmen gereken yöne doğru çekiyor; yanında “bu kişiyle bir şey öğrenmem gerek” hissi çok güçlü. {Oyla} tanıştıktan sonra yaşam düzenin, ev kurma biçimin ya da ailene karşı tutumun fark etmeden değişmeye başlıyor. Acı gerçek: bu kader hissi her zaman kolay ve mutlu bir ilişki anlamına gelmiyor; bazen {O} sadece seni konfor alanından çıkarmak için hayatında. Bağı romantize etmek yerine sana neyi öğrettiğini sormak daha sağlıklı.',
        '{O} pulls your emotional habits towards the direction you need to grow in; with them the feeling that “I have something to learn with this person” is very strong. After meeting {O}, your lifestyle, the way you make a home or your attitude to your family starts changing without you noticing. The hard truth: this sense of destiny doesn’t always mean an easy, happy relationship; sometimes {O} is in your life only to get you out of your comfort zone. Asking what the bond is teaching you is healthier than romanticising it.'
      ),
      y: l(
        'Senin duygusal varlığın, {Onun} hayatında gitmesi gereken yönü besliyor; {O} yanında hem tanıdık hem de büyüdüğünü hissettiren bir sıcaklık buluyor. {O} yıllardır ertelediği bir aile kurma, yuva sahibi olma ya da birine güvenme cesaretini seninle bulabiliyor. Acı tarafı: {Onun} gelişiminde bu kadar merkezi bir yer tutmak, seni {Onun} annesi ya da babası rolüne itebilir. Rehber değil eşit bir partner olarak kalmak bu bağı dengede tutuyor.',
        'Your emotional presence feeds the direction {O} needs to grow in; with you, {O} finds a warmth that feels both familiar and growth-inducing. {O} may find with you the courage they’ve put off for years to start a family, make a home or trust someone. The hard part: holding such a central place in {Onun} development can push you into the role of their mother or father. Staying an equal partner rather than a guide keeps this bond in balance.'
      ),
    },
    soft: {
      x: l(
        '{O} senin duygusal güvenliğini, hayatta ilerlemeni destekleyecek biçimde besliyor; yanında büyümek zorlayıcı değil, doğal geliyor. Yeni bir şehre taşınmak ya da kariyer değiştirmek gibi bir adımı {Oyla} birlikte atınca kendini korkudan çok merak içinde buluyorsun. Gizli risk: bu kolay ilerleyiş, ikinizin de birbirinizin gelişimini garanti saymasına ve ortak hedefleri konuşmayı bırakmasına yol açabilir. Yılda bir kez “nereye gidiyoruz?” konuşması yapmak bu yönü canlı tutuyor.',
        '{O} nurtures your emotional security in a way that supports your progress in life; with them, growing feels natural rather than forced. When you take a step like moving to a new city or changing careers together with {O}, you find yourself more curious than afraid. The hidden risk: this easy progress can lead you both to take each other’s growth for granted and stop discussing shared goals. Having a “where are we heading?” talk once a year keeps this direction alive.'
      ),
      y: l(
        '{Onun} yönelmesi gereken yola senin duygusal desteğin hafifçe ışık tutuyor; {O} seninle cesaretlendiğini hissediyor. {O} korkulu bir karar öncesinde sana geldiğinde, sen onu ne iteleyip ne geri tutuyorsun, sadece kendini güvende hissedeceği bir zemin sunuyorsun. Ama bu destekte, kendi hedeflerini {Onun} gelişiminin gölgesinde bırakma eğilimin olabilir. Kendi büyüme hedeflerini de masaya koymak ilişkiyi iki yönlü kılıyor.',
        'Your emotional support gently lights up the path {O} needs to take; {O} feels encouraged with you. When {O} comes to you before a frightening decision, you neither push nor hold them back; you just offer ground where they feel safe. But in this support you may tend to leave your own goals in the shadow of {Onun} growth. Putting your own growth goals on the table too makes the relationship two-way.'
      ),
    },
    hard: {
      x: l(
        '{O} seni duygusal konfor alanınla, gitmen gereken yön arasında sıkıştırıyor; yanında hem geriye çekilmek hem de ileri itilmek gibi bir gerilim yaşıyorsun. {O} senin alıştığın ev düzenini ya da ailenle kurduğun bağı sorguladığında, sen savunmaya geçiyor ve eski alışkanlıklarına daha sıkı sarılıyorsun. Acı gerçek: bu rahatsızlık çoğu zaman {Onun} haksız olduğunu değil, senin büyümenin tam o noktada beklediğini gösteriyor. Yine de her rahatsızlık kader değil; neyin gerçekten değişmesi gerektiğini ayırt etmek senin işin.',
        '{O} squeezes you between your emotional comfort zone and the direction you need to go; with them you feel a tension of being both pulled back and pushed forward. When {O} questions the home routine you’re used to or your bond with your family, you get defensive and cling even tighter to your old habits. The hard truth: this discomfort often shows not that {O} is wrong, but that your growth is waiting exactly at that point. Still, not every discomfort is destiny; telling apart what really needs to change is your job.'
      ),
      y: l(
        'Senin duygusal alışkanlıkların, {Onun} gitmesi gereken yönle çatışıyor; {O} yanında rahat ama bir yandan da durduğunu, geriye çekildiğini hissedebiliyor. {O} yeni bir işe ya da şehre adım atmak istediğinde, senin “burada her şey yerli yerinde” rahatlığın {Onu} istemeden tutuyor. Acı tarafı: {Onun} gelişimini frenlediğini fark etmemek, ileride “senin yüzünden yapamadım” cümlesini doğurabilir. {Onun} büyük kararlarında kendi korkunu ayrı, {Onun} isteğini ayrı konuşmak bu gerilimi verimli kılıyor.',
        'Your emotional habits clash with the direction {O} needs to go; with you, {O} feels comfortable but at the same time stalled, pulled backwards. When {O} wants to step into a new job or city, your “everything is in its place here” comfort unintentionally holds them back. The hard part: not noticing that you’re slowing {Onun} growth can later produce the sentence “I couldn’t do it because of you.” Discussing your own fear separately from {Onun} wish in their big decisions makes this tension productive.'
      ),
    },
  },
  'moon|asc': {
    conj: {
      x: l(
        '{Onun} varlığı, dış görünüşü ve tavrı senin duygularına doğrudan dokunuyor; {Onu} ilk gördüğünde tanıdık, hatta “eve gelmiş” gibi hissetmiş olabilirsin. {O} odaya girdiğinde ruh halin değişiyor, {Onun} yüz ifadesinden kendi gününün nasıl geçeceğini tahmin etmeye başlıyorsun. Acı gerçek: duygularını {Onun} havasına bu kadar bağlamak, {O} kötü bir günde olduğunda senin de yıkılmana yol açıyor. Kendi ruh halini {Onun} tavrından bağımsız tutmayı denemek bu sıcaklığı sağlıklı kılıyor.',
        '{Onun} presence, appearance and manner touch your feelings directly; when you first saw {O}, you may have felt something familiar, even like “coming home.” When {O} enters a room your mood shifts, and you start predicting how your day will go from the look on {Onun} face. The hard truth: tying your feelings this closely to {Onun} vibe means that when {O} has a bad day, you crumble too. Trying to keep your mood independent of {Onun} manner keeps this warmth healthy.'
      ),
      y: l(
        'Senin duygusal varlığın {Onun} dünyaya gösterdiği yüze doğrudan oturuyor; {O} yanında kendini daha rahat, daha kendisi gibi gösterebiliyor. {O} kalabalık bir ortamda gergin olduğunda senin yakınında durması bile onu sakinleştiriyor; insanlar ikinizi zaten bir ekip olarak görüyor. Acı tarafı: {Onun} imajını ve dış dengesini bu kadar beslediğinde, {Onun} kötü anlarını kendi başarısızlığın gibi algılayabilirsin. Onun sosyal yüküne değil, kendi duygularına da yer açmak dengeyi koruyor.',
        'Your emotional presence fits right onto the face {O} shows the world; with you, {O} can present themselves more relaxed and more like who they are. When {O} is tense in a crowd, just standing near you calms them; people already see the two of you as a team. The hard part: when you nourish {Onun} image and outer balance this much, you may experience {Onun} bad moments as your own failure. Making room for your own feelings, not just their social load, keeps the balance.'
      ),
    },
    soft: {
      x: l(
        '{Onun} tavrı ve yaşam tarzı senin duygusal ihtiyaçlarına rahat bir zemin sunuyor; yanında zorlanmadan kendin olabiliyorsun. {Oyla} bir düğüne, iş yemeğine ya da aile toplantısına gittiğinizde, {O} senin gerildiğin anları sezip ortamı yumuşatıyor. Gizli risk: bu rahatlık zamanla {Onun} dış dünyaya yönelik yüzünü yeterli bulmana, iç dünyasını tanımayı ihmal etmene yol açabilir. {Ona} arada bir kimsenin bilmediği tarafını sormak bu bağı derinleştiriyor.',
        '{Onun} manner and lifestyle offer a comfortable ground for your emotional needs; with them you can be yourself without effort. When you go with {O} to a wedding, a work dinner or a family gathering, {O} senses your tense moments and softens the atmosphere. The hidden risk: this ease can lead you to be satisfied with the face {O} shows the outside world and neglect getting to know their inner world. Asking {O} now and then about the side nobody knows deepens this bond.'
      ),
      y: l(
        'Senin sıcaklığın ve sezgilerin {Onun} dışa dönük kimliğini destekliyor; {O} yanında kendini daha güvenli ve daha çekici hissediyor. {O} yeni bir işe başlarken ya da önemli bir sunum öncesinde sana gelip neye benzediğini sorduğunda, senin içten bir yorumun ona güven veriyor. Ama bu destekte, {Onun} imajını korumak için kendi gerçek fikirlerini yumuşatma eğilimin olabilir. Dürüst geri bildirim vermek, nazik bir yalandan daha çok yakınlık yaratıyor.',
        'Your warmth and intuition support {Onun} outward identity; with you, {O} feels safer and more attractive. When {O} comes to you before starting a new job or an important presentation to ask how they look, one sincere comment from you gives them confidence. But in this support you may tend to soften your real opinions to protect {Onun} image. Giving honest feedback creates more closeness than a kind lie.'
      ),
    },
    hard: {
      x: l(
        '{Onun} dünyaya yaklaşım biçimi ve tavrı senin duygusal ihtiyaçlarına ters düşüyor; yanında sık sık anlaşılmamış ya da gözden kaçırılmış hissedebiliyorsun. {O} bir davette herkesle neşeyle sohbet ederken senin yorgunluğunu fark etmiyor ve sen eve dönüş yolunda arabada sessizleşiyorsun. Acı gerçek: {Onun} doğallığı sana duyarsızlık gibi, senin hassasiyetin de {Ona} kapris gibi gelebiliyor. Yine de bu zıtlık güçlü bir çekim yaratıyor; ortamlara girmeden önce kısa bir “işaret” üzerinde anlaşmak işe yarıyor.',
        '{Onun} way of approaching the world and their manner run against your emotional needs; around them you can often feel misunderstood or overlooked. While {O} chats cheerfully with everyone at a party, they don’t notice how tired you are, and you go quiet in the car on the way home. The hard truth: {Onun} naturalness can feel like insensitivity to you, and your sensitivity can feel like moodiness to {O}. Still, this contrast creates strong attraction; agreeing on a short “signal” before going into social settings works.'
      ),
      y: l(
        'Senin duygusal tepkilerin {Onun} dış dünyaya karşı kurduğu tavırla çatışıyor; {O} yanında bazen kendini kısıtlanmış ya da eleştirilmiş hissediyor. {O} yeni bir görünüm, yeni bir tarz ya da sosyal bir plan denediğinde, senin yüzündeki küçük bir hoşnutsuzluk ifadesi bile {Onun} hevesini kırıyor. Acı tarafı: ruh halini saklayamaman, {Onun} kendini ifade etme alanını fark etmeden daraltıyor. Kendi tepkini {Onun} tercihi değil, senin duygun olarak dile getirmek gerginliği azaltıyor.',
        'Your emotional reactions clash with the stance {O} has built towards the outside world; with you, {O} sometimes feels restricted or criticised. When {O} tries a new look, a new style or a social plan, even a small expression of displeasure on your face kills their enthusiasm. The hard part: not being able to hide your mood unknowingly narrows the space {O} has to express themselves. Voicing your reaction as your feeling, not as a verdict on {Onun} choice, reduces the tension.'
      ),
    },
  },
};
