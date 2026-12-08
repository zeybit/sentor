// Sinastri açı metinleri (E): Mars’ın ağır gezegenlerle ve Yükselen’le temasları, Jüpiter–Satürn, Satürn, Plüton, Merkür, Jüpiter ve Yükselen eşleşmeleri.
import type { SynEntry } from './synTypes';
const l = (tr: string, en: string) => ({ tr, en });

const SAT_SAT_CONJ = l(
  'İkiniz aynı korkuyla ve aynı hırsla büyümüş gibisiniz; neyin “ciddi iş” olduğu konusunda neredeyse hiç tartışmıyorsunuz. Otuz beşe kadar ev, düzenli bir birikim, ailelere mahcup olmamak: listeleriniz birbirinin kopyası ve bunu ilk konuşmada fark edip rahatlıyorsunuz. Acı gerçek şu: ikiniz de aynı yerde donup kalıyorsunuz, biri risk almadığında diğeri de onu cesaretlendirmiyor, çünkü o çekingenlik ikinize de mantıklı geliyor. Yılda en az bir kararı “hazır olmadan” almayı birlikte kural yapın.',
  'You seem to have grown up with the same fear and the same ambition; you barely ever argue about what counts as “serious”. A house by thirty-five, steady savings, never embarrassing your families: your lists are copies of each other, and you notice it with relief in the first conversation. The hard truth: you both freeze in the same place, and when one of you won’t take a risk the other doesn’t push, because that caution makes sense to both of you. Make it a shared rule to take at least one decision a year “before you feel ready”.',
);
const SAT_SAT_SOFT = l(
  'Sorumluluğa bakışınız birbirini tamamlıyor; kim neyi taşıyacak, konuşmadan bölüşülüyor. Faturalar, yaşlı ebeveynin doktor randevusu, kira artışı gibi konular aranızda kavga değil, sakin bir yapılacaklar listesi. Bedeli şu: ilişki zamanla iyi işleyen bir kuruma dönüşebiliyor; her şey yolunda ama en son ne zaman sebepsiz yere güldüğünüzü hatırlamıyorsunuz. Takvime hiçbir işe yaramayan, sadece eğlenceli bir şeyi de ödev gibi yazmaktan utanmayın.',
  'Your views on responsibility complement each other; who carries what gets divided without discussion. Bills, an ageing parent’s doctor appointment, a rent increase: between you these are not fights but a calm to-do list. The price: over time the relationship can turn into a well-run institution; everything works, yet you can’t remember the last time you laughed for no reason. Don’t be embarrassed to put something useless and simply fun on the calendar like an assignment.',
);
const SAT_SAT_HARD = l(
  'Hayatın ağır derslerini farklı zamanlarda ve farklı biçimde öğreniyorsunuz; birinizin “artık yerleşme vakti” dediği dönemde diğeri tam kendini kanıtlama telaşında. Biriniz maaşın yarısını kenara koyarken öteki “şimdi yatırım zamanı” diye kursa, işe, şehre harcıyor; aile ziyaretlerinde kimin daha olgun olduğu sessizce yarışa dönüşüyor. Acı gerçek şu: ikiniz de karşınızdakini kendi yolunuzun önündeki engel gibi görmeye meyillisiniz, oysa çoğu zaman sadece takvimleriniz farklı. Beş yıllık hedeflerinizi ayrı ayrı yazıp sonra yan yana koyun; çatışmanın nerede gerçek, nerede sadece zamanlama olduğunu görürsünüz.',
  'You learn life’s heavy lessons at different times and in different ways; when one of you says “it’s time to settle down”, the other is busy proving themselves. One of you saves half the salary while the other spends on a course, a job change or a new city because “now is the time to invest”; at family visits, who looks more mature quietly becomes a contest. The hard truth: you both tend to see the other as the obstacle on your own path, when often your calendars are simply different. Write your five-year goals separately, then put them side by side; you’ll see where the conflict is real and where it’s just timing.',
);

const ASC_ASC_CONJ = l(
  'Dünyaya aynı kapıdan giriyorsunuz; ilk izleniminiz, tavrınız, bir odaya giriş biçiminiz birbirine şaşırtıcı ölçüde benziyor. Arkadaşlarınız fotoğraflarda kardeş gibi durduğunuzu söylüyor, bir davette aynı anda aynı köşeye çekildiğinizi fark ediyorsunuz. Acı gerçek şu: aynada kendini görmek her zaman keyifli değil; kendinde sevmediğin bir huyu onda gördüğünde, ona kendine davrandığından daha sert davranabiliyorsun. Birbirinizi düzeltmeye çalışmadan önce “Bu onun mu, benim mi?” diye bir saniye durun.',
  'You enter the world through the same door; your first impression, your manner, the way you walk into a room are strikingly alike. Friends say you look like siblings in photos, and at a party you notice you both drift to the same corner at the same moment. The hard truth: seeing yourself in a mirror isn’t always pleasant; when you spot a habit you dislike in yourself in them, you can be harsher with them than you are with yourself. Before trying to fix each other, pause for a second and ask: “Is this theirs or mine?”',
);
const ASC_ASC_SOFT = l(
  'Tavırlarınız birbirine kolayca uyuyor; yan yana durduğunuzda dışarıdan bakan kişi hemen “bunlar anlaşıyor” diyor. Düğünlerde, iş yemeklerinde, ailelerin tanışmasında ikiniz de rolünüzü biliyorsunuz ve ortamı birlikte rahatlıkla taşıyorsunuz. Bedeli şu: dışarıya verdiğiniz bu uyumlu görüntü o kadar iyi işliyor ki, evde konuşulmamış bir sorun olduğunda bile çiftin vitrini parlamaya devam ediyor. Misafir gittikten sonraki ilk yarım saati, gecenin gerçekte nasıl geçtiğini konuşmaya ayırın.',
  'Your manners fit together easily; anyone watching you side by side says right away, “they get along”. At weddings, work dinners and when the families meet, you both know your roles and carry the room together without effort. The price: the harmonious picture you give the world works so well that even when there’s an unspoken problem at home, the couple’s shop window keeps shining. Use the first half hour after guests leave to talk about how the evening really went.',
);
const ASC_ASC_HARD = l(
  'Dünyayı karşılama biçimleriniz zıt; biriniz kapıdan girer girmez herkesi selamlarken diğeri önce ortamı kokluyor. Bir partide biriniz gece yarısı daha yeni ısınırken öteki ceketini çoktan almış, arabada da “Neden o kadar yüksek sesle güldün?” ya da “Neden kimseyle konuşmadın?” kavgası başlıyor. Acı gerçek şu: başta seni çeken o farklılık, zamanla karşındakinden utanmana dönüşebiliyor ve bunu ona belli etmemek neredeyse imkânsız. Ortama girmeden önce ne kadar kalacağınızı ve birbirinizden ne beklediğinizi arabada konuşun.',
  'You meet the world in opposite ways; one of you greets everyone the moment you walk in while the other first sniffs out the room. At a party one of you is just warming up at midnight while the other already has their coat, and in the car the “Why did you laugh so loudly?” or “Why didn’t you talk to anyone?” fight begins. The hard truth: the difference that drew you in at first can slowly turn into being embarrassed by the other, and hiding that from them is almost impossible. Before you walk in, agree in the car how long you’ll stay and what you need from each other.',
);

export const SYN_E: Record<string, SynEntry> = {
  'mars|saturn': {
    conj: {
      x: l(
        'Senin Mars’ın {Onun} Satürn’üyle birleşince her atılımın bir frenle karşılaşıyor; sen “hadi” dediğin anda {O} “önce bir düşünelim” diyor. Cuma akşamı heyecanla anlattığın hafta sonu planı, {Onun} bütçeyi, trafiği ve pazartesi sabahını hatırlatmasıyla masada ölüyor. Acı gerçek şu: bu fren bazen seni gerçekten bir hatadan kurtarıyor, ama sen her seferinde bunu küçümsenmek olarak yaşıyor ve içten içe öfke biriktiriyorsun. Fikirlerini {Ona} onay için değil kontrol için götür: “Ne dersin?” yerine “Bunu yapacağım, neyi atlıyorum?” diye sor.',
        'When your Mars merges with {Onun} Saturn, every push you make meets a brake; the moment you say “let’s go”, {O} would rather think it over first. The weekend plan you pitch excitedly on Friday night dies at the table once {Onun} reminders about budget, traffic and Monday morning arrive. The hard truth: that brake sometimes really does save you from a mistake, but you experience it every time as being belittled and quietly store up anger. Bring your ideas for a check, not for approval: instead of “What do you think?”, ask “I’m doing this, what am I missing?”',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Mars’ıyla birleşince kendini {Onun} dürtüselliğinden sorumlu hissediyorsun; {O} harekete geçmek istediği anda içindeki ses “dur” diyor. {O} gece yarısı istifa mektubunu yazıp sana okuduğunda, sen tebrik etmek yerine kira ve sigorta hesabına başlıyorsun. Acı gerçek şu: buna dikkat diyorsun, ama çoğu zaman altında kontrolü kaybetme korkusu var ve {O} senin yanında giderek daha az şey paylaşıyor. Küçük konularda düşmesine izin ver; senin onayın olmadan da ayağa kalkabildiğini görmen ikinizi de rahatlatır.',
        'When your Saturn merges with {Onun} Mars, you feel responsible for their impulsiveness; the moment they want to act, a voice in you says “stop”. When {O} writes a resignation letter at midnight and reads it to you, you start calculating rent and insurance instead of saying congratulations. The hard truth: you call it caution, but underneath there is often a fear of losing control, and around you {O} will share less and less. Let them fall on small things; seeing them get back up without your approval will relax you both.',
      ),
    },
    soft: {
      x: l(
        'Senin Mars’ın {Onun} Satürn’ünden sabır ve yön alıyor; dağınık hevesin {Onun} yanında bitirilmiş işlere dönüşüyor. Üç kez bıraktığın sabah koşusuna {O} saat yedide ayakkabılarını giymiş seni beklediği için bu sefer devam ediyorsun. Bedeli şu: düzeni {Onun} taşımasına o kadar alışıyorsun ki, {O} bir hafta şehir dışına çıktığında rutinin de onunla gidiyor; tutku da yavaş yavaş takvime dönüşebiliyor. Disiplini ondan ödünç almak yerine her ay bir alışkanlığı tek başına sürdürmeyi dene.',
        'Your Mars takes patience and direction from {Onun} Saturn; your scattered enthusiasm turns into finished work around them. You keep up the morning run you’ve quit three times because this time {O} is waiting at seven with shoes already on. The price: you get so used to them carrying the structure that when {O} leaves town for a week your routine leaves too; desire can slowly turn into a schedule. Instead of borrowing their discipline, try keeping one habit going on your own each month.',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Mars’ına sağlam bir zemin veriyor; {Onun} hızı senin planlarınla gerçek sonuca dönüşüyor. {Onun} yan işi için gece oturup tablo hazırlayan, faturayı kesen, son tarihi hatırlatan sensin ve bundan sessiz bir gurur duyuyorsun. Acı gerçek şu: partner olmaktan çıkıp yöneticisi olmaya kayabiliyorsun ve {O} bir noktada sevgilisinin değil patronunun yanında yaşadığını hissedebilir. Ayda bir gün hiçbir öneri getirmeden sadece {Onun} anlattıklarını dinle.',
        'Your Saturn gives {Onun} Mars solid ground; their speed turns into real results through your plans. You’re the one staying up building a spreadsheet for their side business, issuing invoices and reminding them of deadlines, and you feel a quiet pride in it. The hard truth: you can slide from partner into manager, and at some point {O} may feel they live with a boss rather than a lover. One day a month, bring no suggestions at all and just listen to what they tell you.',
      ),
    },
    hard: {
      x: l(
        'Senin Mars’ın {Onun} Satürn’üne çarptıkça kendini engellenmiş, eleştirilmiş ve yavaşlatılmış hissediyorsun. Arabada {O} hızını, şeridini, park edişini tek tek düzeltiyor ve sen direksiyonu sıkarak susuyorsun; kavga yarım saat sonra alakasız bir konuda patlıyor. Acı gerçek şu: bu sürtünme garip biçimde çekici, ama öfkeni dolaylı yollardan akıtmaya başlarsan ilişki soğuk bir savaşa dönüşür. Zor konuşmalardan önce yürü, spor yap ya da bir saat bekle; vücudun sakinleşmeden açtığın her konu kaybedilmiş bir maç.',
        'As your Mars collides with {Onun} Saturn, you feel blocked, criticised and slowed down. In the car {O} will correct your speed, your lane and your parking one by one while you grip the wheel in silence; the fight erupts half an hour later over something unrelated. The hard truth: this friction is strangely attractive, but if your anger starts leaking out sideways, the relationship turns into a cold war. Walk, work out or wait an hour before hard conversations; any topic you open before your body calms down is a match already lost.',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Mars’ıyla sürtüştükçe {Onun} aceleciliği, sesi ve sormadan harekete geçmesi sinirlerini bozuyor. {O} kapıyı çarpıp çıktığında sen bağırmıyorsun; günlerce kısa cevaplar, kapalı bir yüz ve “bir şey yok” ile karşılık veriyorsun. Acı gerçek şu: kendini olgun taraf sanıyorsun, ama senin soğukluğun {Onun} beş dakikalık patlamasından daha uzun süre ve daha derin yaralıyor. Sessizliğe girmeden önce ne zaman konuşacağını söyle: “Şu an değil, akşam dokuzda.”',
        'As your Saturn grinds against {Onun} Mars, their haste, their volume and their acting without asking get on your nerves. When {O} slams the door and leaves, you don’t shout; you answer with days of short replies, a closed face and “nothing’s wrong”. The hard truth: you think you’re the mature one, but your coldness wounds longer and deeper than their five-minute outburst. Before going silent, say when you’ll talk: “Not now, at nine tonight.”',
      ),
    },
  },

  'mars|uranus': {
    conj: {
      x: l(
        'Senin Mars’ın {Onun} Uranüs’üyle birleşince arzun elektrik çarpmış gibi hızlanıyor; {Onun} yanında hiç yapmayacağın şeyleri anında yapıyorsun. Gece ikide “Hadi sahile gidelim” mesajı geliyor ve sen ertesi gün iş olduğunu bile bile arabanın anahtarını alıyorsun. Acı gerçek şu: aynı öngörülemezlik {Onun} üç gün ortadan kaybolmasını da getiriyor ve sen kendini o heyecanın peşinden koşarken buluyorsun. Baştan net bir asgari iletişim kuralı koyun; özgürlükle ilgisizlik arasındaki çizgiyi ancak böyle görürsün.',
        'When your Mars merges with {Onun} Uranus, your desire speeds up like it’s been electrified; around them you instantly do things you never would otherwise. A “let’s drive to the beach” message lands at 2 a.m. and you grab the car keys knowing full well you have work tomorrow. The hard truth: the same unpredictability also means {O} may vanish for three days, and you find yourself chasing that thrill. Set a clear minimum-contact rule early; it’s the only way to see the line between freedom and indifference.',
      ),
      y: l(
        'Senin Uranüs’ün {Onun} Mars’ını kışkırtıyor; {Onu} harekete geçirmek, sınırlarını zorlamak sana tuhaf bir keyif veriyor. İşinden sıkıldığını söylediğinde “Bırak, kendi işini kur” diyen, gece yarısı alışılmadık saatlerde mesaj atan sensin. Acı gerçek şu: {O} yaktığın ateşle bir düzen kurmak istediğinde sen sıkılmaya başlıyorsun ve yaktığın yangını {Ona} bırakıp uzaklaşabiliyorsun. Bir şeyi başlattıysan, en azından ilk sıkıcı aşamasında yanında kalmayı kendine borç say.',
        'Your Uranus provokes {Onun} Mars; stirring them into action and pushing their limits gives you an odd pleasure. You’re the one who says “quit, start your own thing” when they mention being bored at work, and who texts at strange hours of the night. The hard truth: when {O} wants to build something steady from the fire you lit, you start getting bored, and you can walk away leaving them to handle the blaze. If you started something, consider it your debt to stay at least through its first dull stage.',
      ),
    },
    soft: {
      x: l(
        'Senin Mars’ın {Onun} Uranüs’ü sayesinde daha cesur ve daha özgür hareket ediyor; {O} seni denemediğin şeylere kolayca ikna ediyor. Hiç aklında yokken {Onunla} tırmanış dersine yazılıyor, saçını kestiriyor, yıllardır ertelediğin şehir değişikliğini konuşmaya başlıyorsun. Bedeli şu: heyecan o kadar zahmetsiz geliyor ki hiçbir şey kök salmıyor; yenilik bir alışkanlığa, hatta bir bağımlılığa dönüşebiliyor. Her yeni denemeden sonra en az birini üç ay sürdürmeyi aranızda iddia konusu yapın.',
        'Thanks to {Onun} Uranus your Mars moves more boldly and freely; {O} can easily talk you into things you’ve never tried. Out of nowhere you sign up for climbing lessons, cut your hair, and start discussing the city move you’ve postponed for years. The price: excitement comes so effortlessly that nothing takes root; novelty can become a habit, even an addiction. Make it a bet between you: of all the new things you try, keep at least one going for three months.',
      ),
      y: l(
        'Senin Uranüs’ün {Onun} Mars’ına alan açıyor; {Onun} hızına kızmak yerine ondan ilham alıyor, {Ona} kendi yolunda koşma özgürlüğü tanıyorsun. {O} tek başına bir hafta kampa gitmek istediğinde itiraz etmiyorsun, aksine çadırı sen buluyorsun. Acı gerçek şu: o kadar çok alan tanıyorsunuz ki kimse “Neredeydin?” diye sormuyor ve bu mesafeyi olgunluk sanabiliyorsunuz. Arada bir merak etmek ve bunu söylemek kıskançlık değil, ilgidir.',
        'Your Uranus makes room for {Onun} Mars; instead of getting irritated by their pace you’re inspired by it and give them the freedom to run their own race. When {O} wants to go camping alone for a week you don’t object, you’re the one who finds the tent. The hard truth: you give each other so much space that nobody asks “where were you?”, and you can mistake that distance for maturity. Wondering now and then, and saying so, isn’t jealousy; it’s interest.',
      ),
    },
    hard: {
      x: l(
        'Senin Mars’ın {Onun} Uranüs’üyle çatıştıkça {Onun} öngörülemezliği öfkeni tetikliyor; tam plan yaptığın anda zemin kayıyor. Haftalardır konuştuğunuz doğum günü yemeğini {O} son saatte iptal ettiğinde patlıyorsun ve kendini bile şaşırtan bir sertlikle konuşuyorsun. Acı gerçek şu: aranızdaki çekim en çok kavgadan hemen sonra yükseliyor ve bu ilişki adrenalinle beslenen bir döngüye dönüşebiliyor. Çatışmadan sonraki ilk bir saat içinde hiçbir karar almayın, ne ayrılık ne barışma.',
        'As your Mars clashes with {Onun} Uranus, their unpredictability triggers your anger; just when you’ve made a plan, the ground shifts. When {O} cancels the birthday dinner you’ve discussed for weeks at the last minute, you explode and speak with a harshness that surprises even you. The hard truth: the pull between you peaks right after a fight, and the relationship can become a loop fed by adrenaline. Make no decisions in the first hour after a clash, neither breaking up nor making up.',
      ),
      y: l(
        'Senin Uranüs’ün {Onun} Mars’ına çarptıkça {Onun} talepleri, sorguları ve ısrarı sana kafes gibi geliyor. {O} nerede olduğunu sorduğunda telefonu sessize alıyor, cevabı bilerek geciktiriyor ve bunu “kendime alan açmak” diye anlatıyorsun. Acı gerçek şu: buna özgürlük diyorsun, ama bazen düpedüz kışkırtma ve {Onun} öfkesinin bir kısmını sen besliyorsun. Uzaklaşman gerektiğinde ne kadar süreceğini tek cümleyle söyle; belirsizlik, yokluktan çok daha fazla öfke üretiyor.',
        'As your Uranus hits {Onun} Mars, their demands, questions and insistence feel like a cage. When {O} asks where you are, you silence your phone, delay the answer on purpose and describe it as “making space for myself”. The hard truth: you call it freedom, but sometimes it’s plain provocation, and you feed part of their anger. When you need distance, say in one sentence how long it will last; uncertainty produces far more anger than absence.',
      ),
    },
  },

  'mars|neptune': {
    conj: {
      x: l(
        'Senin Mars’ın {Onun} Neptün’üyle birleşince arzun romantik bir sise karışıyor; {Onun} için hareket etmek sana neredeyse kutsal bir görev gibi geliyor. Kendi işini bırakıp {Onun} taşınmasına, {Onun} sergisine, {Onun} unuttuğu randevuya koşuyorsun ve bundan hiç şikâyet etmiyorsun. Acı gerçek şu: {Ona} mı yoksa kafanda kurduğun hayale mi çekildiğini ayırt etmek zorlaşıyor ve öfkeni de o sisin içinde eritip hiç düzgün kavga edemiyorsun. Ayda bir kendine “Bunu {Onun} için değil, kendim için de ister miydim?” diye sor.',
        'When your Mars merges with {Onun} Neptune, your desire blends into a romantic fog; acting for them feels almost like a sacred duty. You drop your own work to rush to their move, their exhibition, the appointment they forgot, and you never complain. The hard truth: it gets hard to tell whether you’re drawn to them or to the fantasy in your head, and you dissolve your anger in that fog too, so you never manage to have a proper fight. Once a month ask yourself: “Would I want this for myself too, not just for them?”',
      ),
      y: l(
        'Senin Neptün’ün {Onun} Mars’ını idealleştiriyor; {Onu} güçlü, cesur, seni kurtaracak biri olarak görüyorsun. {O} sinirlenip sesini yükselttiğinde bunu tutku diye yorumluyor, bir sorun çıktığında çözmesini sessizce bekliyorsun. Acı gerçek şu: zor bir konu açıldığında belirsizleşiyor, “bilmem, sen bilirsin” diyerek sise saklanıyorsun ve {Onun} hayal kırıklığı tam da bu kaçışlardan büyüyor. Fikrin olduğunda, küçük de olsa net söyle; {O} senin bir tercihin olmasını kurtarılmandan daha çok istiyor.',
        'Your Neptune idealises {Onun} Mars; you see them as strong, brave, someone who will rescue you. When {O} gets angry and raises their voice, you read it as passion, and when a problem comes up you quietly wait for them to solve it. The hard truth: when a hard subject comes up you go vague, hiding in the fog with “I don’t know, you decide”, and their frustration grows from exactly these escapes. When you have an opinion, however small, say it clearly; they want you to have a preference more than they want to rescue you.',
      ),
    },
    soft: {
      x: l(
        'Senin Mars’ın {Onun} Neptün’ünden şefkat öğreniyor; gücünü {Onunla} birlikte birine yardım etmek için kullanmaktan keyif alıyorsun. Hafta sonları birlikte barınakta gönüllü çalışıyor, {Onun} sürekli ertelediği resmi işleri sen sessizce hallediyorsun. Bedeli şu: bakıcı rolüne o kadar rahat oturuyorsun ki {Onun} dağınıklığı hiçbir zaman sorgulanmıyor ve bir gün tüm yükü tek başına taşıdığını fark edip içerleyebilirsin. Yardım etmeden önce bir kez “Bunu benden istedin mi?” diye sor.',
        'Your Mars learns compassion from {Onun} Neptune; you enjoy using your strength to help someone, together with them. On weekends you volunteer at the shelter together, and you quietly handle the paperwork they keep putting off. The price: you settle into the caretaker role so comfortably that their disorganisation never gets questioned, and one day you may realise you carry the whole load and resent it. Before helping, ask once: “Did you actually ask me for this?”',
      ),
      y: l(
        'Senin Neptün’ün {Onun} Mars’ı sayesinde hayal olmaktan çıkıyor; yıllardır anlattığın fikirlere {O} gerçekten el atıyor. Kafandaki küçük online mağazanın sitesini {O} bir hafta sonunda kuruyor, ilk siparişleri paketlerken de yanında oturuyor. Acı gerçek şu: yapma kısmını {Ona} bırakmak o kadar rahat ki sen yine hayal kısmında kalabiliyorsun ve proje aslında {Onun} omuzlarına biniyor. Her ortak işte senin üstleneceğin somut bir görevi baştan adıyla yazın.',
        'Thanks to {Onun} Mars, your Neptune stops being just a dream; {O} actually gets hands-on with the ideas you’ve talked about for years. {O} builds the site for the little online shop in your head over one weekend and sits beside you as you pack the first orders. The hard truth: leaving the doing to them is so comfortable that you can stay in the dreaming part, and the project really ends up on their shoulders. In every shared venture, write down by name one concrete task that’s yours from the start.',
      ),
    },
    hard: {
      x: l(
        'Senin Mars’ın {Onun} Neptün’üyle sürtüştükçe {Onun} kaçamaklığı seni deli ediyor; net bir cevap istedikçe eline sis geçiyor. “Cumartesi geliyor musun, gelmiyor musun?” sorusuna gelen “bakarız” mesajı bütün gününü zehirliyor. Acı gerçek şu: bu belirsizlik seni şüpheci yapıyor; bazen olmayan yalanları da sezdiğini sanıyorsun, bazen de gerçekten gizlenen bir şey oluyor ve ikisini ayırmak zorlaşıyor. Planları yazılı ve tarihli yapın, soruyu “evet ya da hayır” şeklinde sorun.',
        'As your Mars grinds against {Onun} Neptune, their evasiveness drives you mad; the more you want a clear answer, the more fog you get. A “we’ll see” reply to “Are you coming Saturday or not?” poisons your whole day. The hard truth: the vagueness makes you suspicious; sometimes you think you sense lies that aren’t there, and sometimes something really is being hidden, and telling the two apart gets harder. Make plans written and dated, and ask questions in a yes-or-no form.',
      ),
      y: l(
        'Senin Neptün’ün {Onun} Mars’ına çarptıkça {Onun} dobralığı sana kaba ve yorucu geliyor; çatışma kokusu alır almaz kayıp gidiyorsun. “İyiyim” deyip sessizleşiyor, küçük yarım gerçeklerle tartışmayı atlatmaya çalışıyorsun. Acı gerçek şu: {Onu} öfkelendiren şey çoğu zaman meselenin kendisi değil, senin bu küçük kaçamakların ve sen bunu {Onun} sertliği diye anlatıyorsun. Hazır değilsen bunu söyle: “Şu an konuşamıyorum” demek, “iyiyim” yalanından çok daha az hasar bırakır.',
        'As your Neptune hits {Onun} Mars, their bluntness feels rude and exhausting; the moment you smell conflict, you slip away. You say “I’m fine” and go quiet, trying to dodge the argument with small half-truths. The hard truth: what angers them is often not the issue itself but these little evasions, and you describe it as their harshness. If you’re not ready, say so: “I can’t talk right now” does far less damage than the “I’m fine” lie.',
      ),
    },
  },

  'mars|pluto': {
    conj: {
      x: l(
        'Senin Mars’ın {Onun} Plüton’uyla birleşince arzun da öfken de yoğunlaşıyor; {Onun} yanında yarım bir duygu yaşamak neredeyse imkânsız. {O} seni tam olarak hangi cümleyle kışkırtacağını biliyor, sıradan bir tartışma bile gece üçte en derin korkularınızın konuşulduğu bir yere iniyor. Acı gerçek şu: zamanla öfkenin düğmesi {Onun} elinde kalabiliyor ve sen ne zaman, neye kızacağına kendin karar vermez oluyorsun. {Onun} olmadığı, sadece sana ait bir hedefin mutlaka olsun.',
        'When your Mars merges with {Onun} Pluto, both your desire and your anger intensify; it’s almost impossible to feel anything halfway around them. {O} knows exactly which sentence will provoke you, and even an ordinary disagreement descends at 3 a.m. into a place where your deepest fears get discussed. The hard truth: over time the switch for your anger can end up in their hand, and you stop deciding for yourself when and what to be angry about. Make sure you always have one goal that’s yours alone, with no part of them in it.',
      ),
      y: l(
        'Senin Plüton’un {Onun} Mars’ıyla birleşince {Onun} gücünü ve arzusunu hem çok çekici buluyor hem de kontrol altında tutmak istiyorsun. Spor salonunda kiminle çalıştığını, mesajlara neden geç döndüğünü, eski sevgilisiyle hâlâ takipleşip takipleşmediğini sessizce takip ediyorsun. Acı gerçek şu: bunu tutku sanıyorsun ama altında kaybetme korkusu var ve {O} izlendiğini hissettiği an daha da uzaklaşıyor. Kontrol etmek istediğin anı yakala ve onu {Ona} soru olarak sor; gizlice araştırmak yerine.',
        'When your Pluto merges with {Onun} Mars, you find their strength and desire very attractive and also want to keep them under control. You quietly track who they train with at the gym, why they answer messages late, whether they still follow their ex. The hard truth: you think it’s passion, but underneath is a fear of loss, and the moment {O} feels watched they pull further away. Catch the moment you want to control and ask it as a question instead of investigating in secret.',
      ),
    },
    soft: {
      x: l(
        'Senin Mars’ın {Onun} Plüton’undan derinlik ve dayanıklılık alıyor; {O} senin içindeki gücü senden önce görüyor. Yıllardır istemeye cesaret edemediğin zammı {O} seni her akşam prova ettirdiği için sonunda istiyor ve alıyorsun. Bedeli şu: harekete geçmek için {Onun} yoğunluğuna ihtiyaç duymaya başlayabiliyorsun ve onun dışındaki insanlar sana sönük, hatta sıkıcı gelebiliyor. Kendi kararlarını bazen {Ona} danışmadan alıp sonuçlarını yalnız taşımayı dene.',
        'Your Mars takes depth and stamina from {Onun} Pluto; {O} sees the strength in you before you do. You finally ask for the raise you’ve been afraid to request for years, and get it, because {O} had you rehearse it every evening. The price: you can start needing their intensity in order to act, and people other than them can seem dull, even boring. Try sometimes making your own decisions without consulting them and carrying the results alone.',
      ),
      y: l(
        'Senin Plüton’un {Onun} Mars’ına strateji veriyor; {O} hızlı hareket ederken sen perde arkasındaki hamleleri planlıyorsun. Ev pazarlığında kimin ne söyleyeceğini, hangi rakamda kalkacağını sen belirliyorsun, {O} masada uyguluyor ve kazanıyorsunuz. Acı gerçek şu: iyi niyetle de olsa {Onu} sürekli yönlendirmek kolayca manipülasyona kayabiliyor ve {O} bir gün kendi kararlarının ne kadarının gerçekten kendisine ait olduğunu sorgulayabilir. Önerini söyle, sonra gerçekten geri çekil; seçimi {Ona} bırak.',
        'Your Pluto gives {Onun} Mars a strategy; while they move fast, you plan the moves behind the curtain. In a house negotiation you decide who says what and at which number to walk away, {O} carries it out at the table, and you win. The hard truth: steering them constantly, even with good intentions, can easily slide into manipulation, and one day {O} may question how many of their decisions were really their own. Give your suggestion, then truly step back and leave the choice to them.',
      ),
    },
    hard: {
      x: l(
        'Senin Mars’ın {Onun} Plüton’uyla çatıştıkça her anlaşmazlık bir güç savaşına dönüşüyor; konu değil, kimin kazanacağı önemli hale geliyor. Hangi şehirde yaşayacağınız tartışması, birkaç cümlede kimin daha çok fedakârlık yaptığı ve kimin kime borçlu olduğu hesabına kayıyor. Acı gerçek şu: ikiniz de önce özür dileyen taraf olmayı yenilgi sayıyorsunuz ve bir fotoğrafa atılan beğeni bile saatler süren bir sorguya dönüşebiliyor. Ses yükseldiğinde ikinizin de söyleyebileceği bir mola kelimesi belirleyin ve ona uyun.',
        'As your Mars clashes with {Onun} Pluto, every disagreement becomes a power struggle; what matters isn’t the topic but who wins. A discussion about which city to live in slides within a few sentences into a tally of who has sacrificed more and who owes whom. The hard truth: you both count apologising first as defeat, and even a like on a photo can turn into an interrogation that lasts for hours. Pick a time-out word either of you can say when voices rise, and honour it.',
      ),
      y: l(
        'Senin Plüton’un {Onun} Mars’ına çarptıkça {Onun} saldırganlığı içindeki hükmetme ihtiyacını uyandırıyor. {O} bağırıp çağırdığında sen sakin görünüyorsun ama aklında bir defter tutuyorsun; haftalar sonra o cümleyi tam zamanında, tam yerinden geri veriyorsun. Acı gerçek şu: hiçbir şeyi unutmuyorsun ve küçük, sessiz rövanşların {Onun} açık öfkesinden daha zehirli; {O} neyle vurulduğunu bile anlamıyor. Bir şey seni yaraladıysa bunu aynı hafta içinde söyle; sakladığın her kırgınlık faiziyle geri dönüyor.',
        'As your Pluto hits {Onun} Mars, their aggression awakens your need to dominate. When {O} shouts, you look calm but keep a ledger in your head; weeks later you return that sentence at exactly the right moment, exactly where it hurts. The hard truth: you forget nothing, and your small, silent revenges are more poisonous than their open anger; they don’t even understand what hit them. If something hurt you, say it within the same week; every grievance you store comes back with interest.',
      ),
    },
  },

  'mars|asc': {
    conj: {
      x: l(
        'Senin Mars’ın {Onun} Yükselen’ine oturduğu için {Onun} varlığına, bedenine, duruşuna doğrudan dokunuyorsun; ilk görüşte fiziksel bir çekim hissetmiş olman çok olası. {Ona} “Bu ceketi giy”, “Yürüyüşe çıkalım”, “Şunu bir dene” diyen, onu harekete geçiren sensin ve şakalaşmalarınız bile fiziksel. Acı gerçek şu: senin için sadece istek olan şey {Ona} bazen itilip kakılmak gibi geliyor ve {O} kendi temposunu kaybettiğini hissedebilir. Öneri yapmadan önce bir kez “Bugün nasıl hissediyorsun?” diye sor.',
        'Because your Mars sits on {Onun} Ascendant, you touch their presence, body and posture directly; it’s very likely you felt a physical pull at first sight. You’re the one who says “wear this jacket”, “let’s go for a walk”, “try this”, who gets them moving, and even your teasing is physical. The hard truth: what is simply desire for you can sometimes feel to them like being pushed around, and {O} may feel they’ve lost their own pace. Before suggesting anything, ask once: “How are you feeling today?”',
      ),
      y: l(
        '{Onun} Mars’ı senin Yükselen’ine oturduğu için {Onun} arzusunu doğrudan bedeninde hissediyorsun; {Onun} yanında daha görünür, daha canlı oluyorsun. {O} hızlı yürüyor, sen yetişmek için adımlarını açıyorsun; kıyafetin, saçın, duruşun hakkında yorumları geliyor ve bunlar seni hem heyecanlandırıyor hem geriyor. Acı gerçek şu: farkında olmadan {Onun} temposunda yaşamaya başlayabilirsin ve bir gün yönlendirilmiş olmaya duyduğun öfke birden patlar. Kendi ritmini korumak için bazı günleri bilerek yavaş geçir ve bunu {Ona} açıkça söyle.',
        'Because {Onun} Mars sits on your Ascendant, you feel their desire directly in your body; around them you become more visible, more alive. {O} walks fast and you lengthen your stride to keep up; comments arrive about your clothes, hair and posture, and they both thrill you and put you on edge. The hard truth: without noticing you can start living at their tempo, and one day your anger at being steered bursts out all at once. To keep your own rhythm, deliberately take some days slowly and tell them so plainly.',
      ),
    },
    soft: {
      x: l(
        'Senin Mars’ın {Onun} kendini dünyaya sunuşunu destekliyor; {Ona} cesaret ve hareket veriyorsun. Yıllardır ertelediği spora {Onunla} birlikte başlıyor, sabah koşularında onun temposunu yavaş yavaş artırıyorsun. Bedeli şu: koçluk rolü romantizmin yerini alabiliyor ve ilişki birlikte yürütülen bir gelişim projesine dönüşüyor. Haftada bir kez hiçbir hedefi olmayan, sadece keyif için bir şey yapın.',
        'Your Mars supports the way {O} presents themselves to the world; you give them courage and momentum. They finally start the exercise they’ve postponed for years because you start with them, and on morning runs you slowly raise their pace. The price: the coach role can replace romance, and the relationship turns into a self-improvement project you run together. Once a week do something with no goal at all, purely for pleasure.',
      ),
      y: l(
        '{Onun} Mars’ı senin Yükselen’ine güç veriyor; {Onun} yanında kendini daha cesur, daha çekici ve harekete hazır hissediyorsun. {O} bir iş görüşmesinden önce seni gaza getirdiğinde odaya bambaşka bir duruşla giriyorsun. Acı gerçek şu: motivasyonunu {Ona} devretmek kolay ve {O} ortada olmadığında kendini eski, çekingen haline geri dönmüş bulabilirsin. Önemli bir günün öncesinde kendi kendine söyleyeceğin cümleyi {Onun} cümlelerinden bağımsız olarak hazırla.',
        '{Onun} Mars gives strength to your Ascendant; around them you feel bolder, more attractive and ready to act. When {O} hypes you up before a job interview, you walk into the room with a completely different posture. The hard truth: handing your motivation over to them is easy, and when they’re not around you may find yourself back in your old, hesitant state. Before an important day, prepare the line you’ll say to yourself independently of theirs.',
      ),
    },
    hard: {
      x: l(
        'Senin Mars’ın {Onun} Yükselen’iyle sürtüştükçe {Onun} dünyaya çıkış biçimi seni sinirlendiriyor; tavrını yavaş, yapmacık ya da fazla gösterişli bulabiliyorsun. Bir yere birlikte giderken kıyafetini, konuşma tarzını, odaya girişini eleştiriyor ve bunu şaka kılıfına sokuyorsun. Acı gerçek şu: çekimle sinir aynı yerden geliyor, ama {Onun} görünüşüne ve bedenine yönelik sözlerin {Onda} senin tahmin ettiğinden çok daha uzun süre kalıyor. Görünüşüyle ilgili yorumu yalnızca {O} sorduğunda yap.',
        'As your Mars grinds against {Onun} Ascendant, the way they show up in the world irritates you; you can find their manner slow, fake or too showy. Heading out together, you criticise their outfit, their way of speaking, how they enter a room, and dress it up as a joke. The hard truth: the attraction and the irritation come from the same place, but your words about their looks and body stay with them far longer than you’d guess. Comment on their appearance only when they ask.',
      ),
      y: l(
        '{Onun} Mars’ı senin Yükselen’ine çarptıkça {Onun} yanında sürekli meydan okunuyor gibi hissediyorsun; tavrın, sesin, giyimin tartışma konusu oluyor. {O} kalabalık bir masada sözünü kestiğinde ya da tarzına laf attığında ya hemen savunmaya geçiyor ya da inadına daha da abartıyorsun. Acı gerçek şu: bu çekişme ikiniz için de çekici olabilir, ama sonunda ya kendini {Ona} göre değiştirir ya da sırf ona karşı çıkmak için kendinden uzaklaşırsın. Bir eleştiri geldiğinde cevap vermeden önce “Ben buna katılıyor muyum?” diye kendine sor.',
        'As {Onun} Mars hits your Ascendant, you constantly feel challenged around them; your manner, voice and clothes become topics of argument. When {O} interrupts you at a crowded table or takes a jab at your style, you either go straight on the defensive or exaggerate it even more out of spite. The hard truth: this tug-of-war can be attractive for you both, but in the end you either reshape yourself to suit them or drift from yourself just to oppose them. When criticism comes, ask yourself before replying: “Do I actually agree with this?”',
      ),
    },
  },

  'jupiter|saturn': {
    conj: {
      x: l(
        'Senin Jüpiter’in {Onun} Satürn’üyle birleşince iyimserliğin {Onun} gerçekçiliğiyle aynı yere düşüyor; sen büyük hayal kuruyorsun, {O} onu plana çeviriyor. Tatil konuşmasında sen Bali diyorsun, {O} sessizce banka uygulamasını açıyor ve tarihleri üç ay sonraya kaydırıyor. Acı gerçek şu: sevincinin vergilendirildiğini hissediyorsun, ama itiraf etmesen de seni borçtan ve pişmanlıktan uzak tutan çoğu zaman {O}. Hayalini anlatırken yanında küçük bir ilk adım da getir; {O} adımı görünce frenlemek yerine destekliyor.',
        'When your Jupiter merges with {Onun} Saturn, your optimism lands in the same place as their realism; you dream big and {O} turns it into a plan. In a holiday conversation you say Bali, while {O} quietly opens the banking app and pushes the dates three months later. The hard truth: you feel your joy is being taxed, but even if you won’t admit it, they’re often the one keeping you away from debt and regret. When you share a dream, bring a small first step with it; seeing the step, they support it instead of braking.',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Jüpiter’iyle birleşince {Onun} taşkınlığını dizginleme görevini kendiliğinden üstleniyorsun. {O} arkadaşlarına cömertçe hesabı öderken sen masanın altında telefondan ay sonunu hesaplıyorsun. Acı gerçek şu: zamanla {Onun} inancını söndüren ebeveyn rolüne kayabiliyorsun ve {O} hayallerini önce başkalarına, en son sana anlatmaya başlıyor. Her “ama”dan önce bir “güzel fikir” demeyi kendine alıştır.',
        'When your Saturn merges with {Onun} Jupiter, you naturally take on the job of reining in their excess. While {O} generously picks up the bill for friends, you’re under the table calculating the end of the month on your phone. The hard truth: over time you can slide into the parent role that dims their faith, and {O} will start sharing dreams with others first and with you last. Train yourself to say “good idea” before every “but”.',
      ),
    },
    soft: {
      x: l(
        'Senin Jüpiter’in {Onun} Satürn’üyle rahat bir denge kuruyor; sen ufku açıyorsun, {O} zemini sağlamlaştırıyor. Restoranı sen seçiyorsun, bütçeyi {O} belirliyor; yeni işi sen buluyorsun, sözleşmeyi {O} okuyor ve bu bölüşüm hiç konuşulmadan oturuyor. Bedeli şu: roller o kadar rahat ki sen hiç disiplin öğrenmiyorsun, {O} da hiç oynamayı; birbirinizin eksiğini kapatırken ikiniz de büyümeyi bırakabiliyorsunuz. Arada bir rolleri değiştirin: bir ay bütçeyi sen, tatil planını {O} yapsın.',
        'Your Jupiter strikes an easy balance with {Onun} Saturn; you open the horizon and {O} firms up the ground. You choose the restaurant and they set the budget; you find the new job and they read the contract, and this split settles without discussion. The price: the roles are so comfortable that you never learn discipline and they never learn to play; covering each other’s gaps, you can both stop growing. Swap roles now and then: one month you run the budget and they plan the holiday.',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Jüpiter’iyle iyi çalışıyor; sen {Onun} planlarına yapı veriyorsun, {O} sana umut veriyor. Kötü bir haftanın sonunda {Onun} “Bu da geçer, gel bir yürüyelim” demesi seni senin bile şaşıracağın kadar toparlıyor. Acı gerçek şu: karamsar dönemlerinde {Onun} iyimserliğine yaslanmak o kadar kolay ki asıl kaygınla hiç yüzleşmeyebilirsin ve {O} da bu yükü fark etmeden taşır. Seni neyin gerçekten korkuttuğunu en az bir kez açıkça {Ona} söyle.',
        'Your Saturn works well with {Onun} Jupiter; you give their plans structure and they give you hope. At the end of a bad week, their “this will pass too, let’s go for a walk” pulls you together more than even you expected. The hard truth: leaning on their optimism in your gloomy periods is so easy that you may never face your real worry, and {O} will carry that weight without noticing. Tell them plainly, at least once, what actually frightens you.',
      ),
    },
    hard: {
      x: l(
        'Senin Jüpiter’in {Onun} Satürn’üyle çatıştıkça cömertliğin ve heyecanın {Onun} temkinine çarpıyor; para ve gelecek konuşmaları kolayca kavgaya dönüyor. Doğum günü için aldığın pahalı hediye teşekkürle değil “Bunu nereden çıkardın?” sorusuyla karşılanıyor. Acı gerçek şu: sen {Onu} cimri, {O} seni sorumsuz görüyor ve ikiniz de kısmen haklısınız; asıl sorun kimin haklı olduğunu kanıtlamaya harcadığınız yıllar. Ortak harcamalar için bir üst sınır belirleyin, altında kalan her şeyde ikiniz de serbest olun.',
        'As your Jupiter clashes with {Onun} Saturn, your generosity and excitement crash into their caution; talk of money and the future easily becomes a fight. The expensive birthday present you bought is met not with thanks but with “where did this come from?” The hard truth: you see them as stingy and they see you as reckless, and you’re both partly right; the real problem is the years spent proving who’s right. Set a cap for shared spending, and below it let each of you be free.',
      ),
      y: l(
        'Senin Satürn’ün {Onun} Jüpiter’ine çarptıkça {Onun} verdiği sözler ve büyük planları sana boş laf gibi geliyor. {Onun} “bu yaz kesin İspanyolca öğreneceğim” cümlesini aklına not ediyor, eylülde sessizce hatırlatıyorsun. Acı gerçek şu: haklı da olsan şüpheciliğin {Onun} girişkenliğini öldürüyor ve {O} zamanla planlarını sana hiç anlatmamaya başlıyor. Yapılmayanları saymak yerine yapılan tek şeyi yüksek sesle takdir et; bu, {Onun} sözlerini tutmasını sorgulamaktan daha çok kolaylaştırır.',
        'As your Saturn hits {Onun} Jupiter, their promises and big plans sound like empty talk to you. You mentally note their “this summer I’m definitely learning Spanish” and quietly remind them in September. The hard truth: even when you’re right, your scepticism kills their initiative, and over time {O} will stop telling you their plans at all. Instead of counting what didn’t get done, praise the one thing that did out loud; that helps them keep their word more than questioning does.',
      ),
    },
  },

  'saturn|saturn': {
    conj: { x: SAT_SAT_CONJ, y: SAT_SAT_CONJ },
    soft: { x: SAT_SAT_SOFT, y: SAT_SAT_SOFT },
    hard: { x: SAT_SAT_HARD, y: SAT_SAT_HARD },
  },

  'saturn|asc': {
    conj: {
      x: l(
        'Senin Satürn’ün {Onun} Yükselen’ine oturduğu için {Onun} dünyaya çıkış biçimine ciddi, hatta yargılayıcı bir gözle bakıyorsun; aynı zamanda {Ondan} kendini sorumlu hissediyorsun. Aile yemeğinden önce {Onun} kıyafetine “Bu biraz fazla rahat olmadı mı?” diyen, iş toplantısından önce cümlelerini düzelten sensin. Acı gerçek şu: tavsiye diye verdiğin her küçük düzeltme {Onun} özgüvenini aşındırıyor ve {O} senin yanında gittikçe kaskatı, kendini kontrol eden birine dönüşüyor. Bir hafta boyunca görünüşüyle ilgili yalnızca beğendiğin şeyleri söylemeyi dene.',
        'Because your Saturn sits on {Onun} Ascendant, you look at the way they meet the world with a serious, even judging eye; at the same time you feel responsible for them. You’re the one who asks “isn’t this a bit too casual?” about their outfit before a family dinner and corrects their sentences before a work meeting. The hard truth: every small correction you offer as advice wears down their confidence, and around you {O} becomes increasingly stiff and self-monitoring. For one week, try saying only what you like about how they look.',
      ),
      y: l(
        '{Onun} Satürn’ü senin Yükselen’ine oturduğu için {Onun} yanında kendini değerlendiriliyor gibi hissediyorsun; ilk tanıştığınızda {O} sana muhtemelen soğuk ya da mesafeli göründü. {Onunla} buluşmadan önce aynanın karşısında kıyafetini iki kez değiştiriyor, cümlelerini kafanda prova ediyorsun. Acı gerçek şu: {Onun} ağırbaşlılığı sana güven veriyor ama bu güvenin bedeli olarak kendini küçültüp sessizleştirebilirsin. {Onun} onayını beklemeden, en rahat olduğun haliyle bir kez karşısına çık ve ne olduğuna bak.',
        'Because {Onun} Saturn sits on your Ascendant, you feel evaluated around them; when you first met, {O} probably seemed cold or distant to you. Before seeing them you change outfits twice in front of the mirror and rehearse your sentences in your head. The hard truth: their seriousness gives you security, but as the price of that security you may shrink yourself and go quiet. Show up once, without waiting for their approval, as the version of you that feels most at ease, and see what happens.',
      ),
    },
    soft: {
      x: l(
        'Senin Satürn’ün {Onun} Yükselen’ine ağırlık ve güvenilirlik katıyor; {O} senin yanında daha olgun, daha profesyonel görünüyor. Mülakat kıyafetini birlikte seçiyor, ilk maaş pazarlığından önce {Onunla} prova yapıyorsun ve {O} iş yerinde ciddiye alınmaya başlıyor. Bedeli şu: {Onu} fazla ciddileştirebiliyorsun; o eski kendiliğindenliği ve çocuksu neşesi senin yanında yavaş yavaş kayboluyor. {Onun} saçmaladığı anlarda düzeltmek yerine gül.',
        'Your Saturn adds weight and reliability to {Onun} Ascendant; around you they look more mature, more professional. You choose their interview outfit together and rehearse their first salary negotiation with them, and {O} starts being taken seriously at work. The price: you can make them too serious; their old spontaneity and childlike joy slowly fade around you. When they’re being silly, laugh instead of correcting them.',
      ),
      y: l(
        '{Onun} Satürn’ü senin Yükselen’ine sakin bir sağlamlık veriyor; {Onun} yanında kendini daha toplu ve güvenilir hissediyorsun. Arkadaşların seni {Onunla} tanıştıktan sonra daha dengeli bulduklarını söylüyor, sen de geç saat çılgınlıklarını azalttığını fark ediyorsun. Acı gerçek şu: “güvenilir sen” rolü rahat ama bir noktada sıkıcılaşıyor ve kendi deli tarafını özlemeye başlayabilirsin. O tarafını {Ondan} saklamak yerine arada bir {Onu} da içine davet et.',
        '{Onun} Saturn gives your Ascendant a calm steadiness; around them you feel more composed and reliable. Friends say you seem more balanced since meeting them, and you notice you’ve cut back on late-night wildness. The hard truth: the “reliable you” role is comfortable but eventually gets boring, and you may start missing your own wild side. Instead of hiding that side from them, invite them into it now and then.',
      ),
    },
    hard: {
      x: l(
        'Senin Satürn’ün {Onun} Yükselen’iyle sürtüştükçe {Onun} tarzı, temposu ve tavırları seni sürekli rahatsız ediyor. {O} buluşmaya yine on beş dakika geç ve yüksek sesle geldiğinde sen saatine bakıp dudaklarını büzüyorsun; daha selam bile verilmeden hava gerginleşiyor. Acı gerçek şu: sürekli eleştiri {Onu} değiştirmiyor, sadece senin yanında daha savunmacı ya da daha isyankâr yapıyor ve sen haklı olduğunu kanıtladıkça yalnızlaşıyorsun. Eleştirilerini haftada bir konuya indir ve onu da sakin bir anda söyle.',
        'As your Saturn grinds against {Onun} Ascendant, their style, pace and manner constantly bother you. When {O} turns up fifteen minutes late and loud yet again, you glance at your watch and purse your lips; the air tightens before anyone has even said hello. The hard truth: constant criticism doesn’t change them, it just makes them more defensive or more rebellious around you, and the more you prove you’re right, the lonelier you get. Limit your criticism to one topic a week and raise it at a calm moment.',
      ),
      y: l(
        '{Onun} Satürn’ü senin Yükselen’ine çarptıkça {Onun} bakışı altında sürekli not alıyormuş gibi hissediyorsun. Yeni aldığın bir şeyi giydiğinde {Onun} tek bir kaş kaldırışı bütün akşamını mahvediyor; sonra ya kıyafeti değiştiriyor ya da inadına daha dikkat çekici bir şey giyiyorsun. Acı gerçek şu: ya saklanıyor ya isyan ediyorsun ve iki durumda da kendini {Onun} gözüne göre ayarlıyorsun. Bir yorum seni yaraladığında bunu o akşam söyle: “O bakış beni kırdı.”',
        'As {Onun} Saturn hits your Ascendant, you feel as if you’re constantly being graded under their gaze. When you wear something new, a single raised eyebrow from them ruins your whole evening; then you either change clothes or deliberately wear something even louder. The hard truth: you either hide or rebel, and either way you’re calibrating yourself to their eyes. When a comment hurts, say so that evening: “That look hurt me.”',
      ),
    },
  },

  'pluto|asc': {
    conj: {
      x: l(
        'Senin Plüton’un {Onun} Yükselen’ine oturduğu için {Onun} dışarıya gösterdiği yüzün ardını hemen görüyorsun; {Onun} maskesi senin yanında uzun süre dayanmıyor. Saçını değiştirmesini, başka renkler giymesini, hatta kiminle görüşeceğini öneriyorsun ve {O} çoğu zaman sahiden değişiyor. Acı gerçek şu: bu dönüştürme gücü kolayca {Onun} imajı üzerinde bir kontrole dönüşüyor ve {O} bir gün aynaya baktığında kendini değil senin projeni görebilir. {O} değişmek istediğinde yardım et; değişmesini istediğinde sus.',
        'Because your Pluto sits on {Onun} Ascendant, you see straight past the face they show the world; their mask doesn’t last long around you. You suggest they change their hair, wear different colours, even who they should see, and {O} often really does change. The hard truth: this transforming power easily becomes control over their image, and one day {O} may look in the mirror and see your project rather than themselves. Help when they want to change; stay quiet when you want them to.',
      ),
      y: l(
        '{Onun} Plüton’u senin Yükselen’ine oturduğu için {Onun} bakışı altında çıplak kalmış gibi hissediyorsun; ilk andan itibaren güçlü, neredeyse sarsıcı bir çekim var. {O} sana kimsenin fark etmediği bir huyunu söylediğinde hem korkuyor hem bağlanıyorsun. Acı gerçek şu: {Onun} yanında fark etmeden tarzını, çevreni, hatta sesini değiştirebilirsin ve bunun ne kadarının senin seçimin olduğunu sonradan sorgularsın. Bir değişikliğe karar vermeden önce kendine sor: “{O} hayatımda olmasaydı da bunu ister miydim?”',
        'Because {Onun} Pluto sits on your Ascendant, you feel laid bare under their gaze; from the first moment there’s a strong, almost unsettling pull. When {O} names a habit of yours nobody else has noticed, you’re both frightened and hooked. The hard truth: around them you may unknowingly change your style, your circle, even your voice, and later question how much of it was your choice. Before deciding on a change, ask yourself: “Would I want this even if they weren’t in my life?”',
      ),
    },
    soft: {
      x: l(
        'Senin Plüton’un {Onun} Yükselen’ine derin ama yumuşak bir güç veriyor; {Onun} kendini daha güçlü göstermesine yardım ediyorsun. Kariyer değişikliği öncesinde {Onunla} LinkedIn profilini baştan yazıyor, yeni işine ilk gün nasıl gireceğini birlikte kuruyorsunuz. Bedeli şu: {Onun} her başarısında görünmez bir payın olduğunu bilmek sana sessiz bir sahiplik hissi veriyor ve bu his bir gün kıskançlığa dönüşebilir. {Onun} başarısını kendi katkını anmadan kutlamayı alışkanlık edin.',
        'Your Pluto gives {Onun} Ascendant a deep but gentle strength; you help them present themselves as more powerful. Before a career change you rewrite their LinkedIn profile together and plan how they’ll walk in on the first day. The price: knowing you have an invisible share in each of their successes gives you a quiet sense of ownership, and one day that feeling can turn into jealousy. Make a habit of celebrating their success without mentioning your contribution.',
      ),
      y: l(
        '{Onun} Plüton’u senin Yükselen’ine sakin bir dönüşüm getiriyor; {Onun} yanında yıllardır taşıdığın bir kabuğu yavaş yavaş bırakıyorsun. {Onunla} geçen bir yılın sonunda eski fotoğraflarına bakıp yüzündeki gerginliğin gittiğini fark ediyorsun. Acı gerçek şu: bu değişim o kadar sessiz oluyor ki {Onu} kendi dönüşümünün tek sebebi sanabilir ve {O} gidince her şeyin geri geleceğinden korkabilirsin. Değişimi {Ona} bağlamak yerine neyi kendi başına sürdürdüğünü not et.',
        '{Onun} Pluto brings a calm transformation to your Ascendant; around them you slowly drop a shell you’ve carried for years. After a year with them you look at old photos and notice the tension has left your face. The hard truth: the change is so quiet that you may think they’re its only cause, and fear everything will come back if {O} leaves. Rather than tying the change to them, note what you keep up on your own.',
      ),
    },
    hard: {
      x: l(
        'Senin Plüton’un {Onun} Yükselen’iyle çatıştıkça {Onun} dışarıya gösterdiği hal sana sahte geliyor ve onu kırmak için tuhaf bir dürtü duyuyorsun. Bir davette {O} herkese gülümserken sen kulağına “Bu sen değilsin” diye fısıldıyor ve gecenin tadını kaçırıyorsun. Acı gerçek şu: {Onun} maskesini indirme çaban, kendi kontrol ihtiyacını gizleyen bir bahane olabilir ve {O} senin yanında giderek daha savunmacı bir zırh giyer. {Onun} sosyal yüzünü yorumlamayı eve dönüp sorduğunda yap.',
        'As your Pluto clashes with {Onun} Ascendant, the face they show the world seems fake to you and you feel an odd urge to crack it. At a party, while {O} is smiling at everyone, you whisper “this isn’t you” in their ear and spoil the night. The hard truth: your drive to strip their mask can be an excuse hiding your own need for control, and around you {O} will put on ever more defensive armour. Comment on their social face only when they ask, once you’re home.',
      ),
      y: l(
        '{Onun} Plüton’u senin Yükselen’ine çarptıkça {Onun} yanında hem gözlendiğini hem de çekildiğini hissediyorsun; bu karışım hem bağımlılık yapıcı hem yorucu. {O} kıyafetine, arkadaşlarına, sosyal medyadaki fotoğraflarına uzun bakışlarla ya da imalı yorumlarla müdahale ediyor ve sen ya geri çekiliyor ya da kavga çıkarıyorsun. Acı gerçek şu: {Onun} gücüne karşı koymak için kendi imajını silah gibi kullanmaya başlayabilir, sırf {Onu} kızdırmak için bir şey paylaşabilirsin. Bir paylaşımdan önce kime cevap verdiğini kendine sor.',
        'As {Onun} Pluto hits your Ascendant, around them you feel both watched and pulled in; the mix is addictive and exhausting. {O} intervenes in your clothes, your friends and your social media photos with long looks or loaded remarks, and you either withdraw or start a fight. The hard truth: to resist their power you may start using your own image as a weapon, posting something just to anger them. Before posting, ask yourself who you’re really answering.',
      ),
    },
  },

  'mercury|asc': {
    conj: {
      x: l(
        'Senin Merkür’ün {Onun} Yükselen’ine oturduğu için {Onu} kelimelere döken, tarif eden, adlandıran sensin; {Onun} kendini nasıl gördüğü senin cümlelerinden etkileniyor. {Ona} takma adlar takıyor, fotoğraflarının altına espriler yazıyor, arkadaşlarına {Onu} anlatırken sahneyi sen kuruyorsun. Acı gerçek şu: tatlı bir sataşma sandığın tek bir cümle, {Onun} yıllarca hatırladığı bir etikete dönüşebilir. Görünüşüyle ilgili şakaları sevdiğin şeyler üzerine kur; kusuru işaret eden espri, ne kadar komik olursa olsun, iz bırakır.',
        'Because your Mercury sits on {Onun} Ascendant, you’re the one who puts them into words, describes them and names them; how they see themselves is shaped by your sentences. You give them nicknames, write jokes under their photos, and set the scene when describing them to your friends. The hard truth: a single line you think is sweet teasing can become a label they remember for years. Build jokes about their looks around what you love; a joke that points at a flaw leaves a mark, however funny.',
      ),
      y: l(
        '{Onun} Merkür’ü senin Yükselen’ine oturduğu için {O} seninle kolayca konuşuyor ve görünüşünü, tavrını hemen fark edip yorumluyor. Yeni saç kesimini fark eden ilk kişi {O}, toplantıdaki tavrını akşam ayrıntısıyla anlatan da {O}. Acı gerçek şu: {Onun} yorumlarını o kadar önemsemeye başlayabilirsin ki görünüşünü ve davranışını farkında olmadan {Onun} anlatacağı hikâyeye göre düzenlersin. Bir şeyi yalnızca {O} görmeyecek olsa da yapar mıydın, arada bir bunu kendine sor.',
        'Because {Onun} Mercury sits on your Ascendant, {O} can talk to you easily and immediately notices and comments on your looks and manner. They’re the first to spot your new haircut and the one who recounts in detail, that evening, how you came across in the meeting. The hard truth: you can start caring about their comments so much that you unknowingly arrange your looks and behaviour around the story they’ll tell. Every so often ask yourself whether you’d do something even if they were never going to see it.',
      ),
    },
    soft: {
      x: l(
        'Senin Merkür’ün {Onun} Yükselen’iyle rahat akıyor; {Onunla} konuşmak, {Onu} anlamak ve {Onu} başkalarına anlatmak sana zahmetsiz geliyor. Bir mesajında {Onun} o günkü ruh halini, sesinin tonundan ya da tek bir emojiden anlayabiliyorsun. Bedeli şu: {Onu} okuduğundan o kadar eminsin ki bazen sormadan cevap veriyor, {Onun} söylemediği şeyleri söylemiş gibi davranıyorsun. Ne kadar emin olursan ol, arada bir “Doğru mu anladım?” diye sor.',
        'Your Mercury flows easily with {Onun} Ascendant; talking to them, understanding them and describing them to others feels effortless. From a single message you can tell their mood that day, from a tone or a lone emoji. The price: you’re so sure you read them that sometimes you answer without asking and act as if they’d said things they never said. However sure you are, ask now and then: “Did I get that right?”',
      ),
      y: l(
        '{Onun} Merkür’ü senin Yükselen’ine kolaylık getiriyor; {Onun} yanında rahat konuşuyor, kendini iyi ifade ediyorsun. İlk buluşmanızda saatlerin nasıl geçtiğini anlamadınız ve {O} hâlâ en iyi espri ortağın. Bedeli şu: sohbet o kadar kolay ki ağır konular bu hafiflik içinde kaybolabiliyor; espriyle geçiştirilen her sorun bir sonraki konuşmaya ek yük olarak taşınıyor. Önemli bir şeyi konuşacağınızda bunu baştan “Bu ciddi” diyerek işaretle.',
        '{Onun} Mercury brings ease to your Ascendant; around them you talk freely and express yourself well. On your first date you lost track of the hours, and {O} is still your best partner in jokes. The price: conversation is so easy that heavy topics can get lost in the lightness; every problem waved away with a joke gets carried into the next talk as extra weight. When something important needs discussing, flag it from the start with “this one’s serious”.',
      ),
    },
    hard: {
      x: l(
        'Senin Merkür’ün {Onun} Yükselen’iyle sürtüştükçe {Onun} tavrı ve görünüşü hakkında söylediklerin sık sık yanlış anlaşılıyor ya da fazla keskin çıkıyor. Bir arkadaş grubunda {Onun} anlattığı hikâyeyi düzelttiğinde ya da kıyafetine laf ettiğinde masada küçük ama hissedilir bir soğukluk oluyor. Acı gerçek şu: sen sadece dürüst olduğunu düşünüyorsun ama {O} senin cümlelerinde sürekli bir değerlendirme duyuyor ve seninle konuşurken kendini sansürlüyor. Başkalarının yanında düzeltme yapma; söylemen gerekeni sonra, ikinizken söyle.',
        'As your Mercury grinds against {Onun} Ascendant, what you say about their manner and looks often gets misread or comes out too sharp. When you correct a story they’re telling among friends or remark on their outfit, a small but noticeable chill falls over the table. The hard truth: you think you’re just being honest, but {O} hears constant evaluation in your sentences and self-censors when talking to you. Never correct them in front of others; say what you need to later, when it’s just the two of you.',
      ),
      y: l(
        '{Onun} Merkür’ü senin Yükselen’ine çarptıkça {Onun} yorumları sana iğneli, tavrına yönelik sorular da sorgu gibi geliyor. {O} “Neden öyle surat yaptın?” diye sorduğunda henüz bir şey hissetmiyorken bile savunmaya geçiyor ve gerçekten surat yapmaya başlıyorsun. Acı gerçek şu: her yorumu saldırı gibi okumak, {Onun} gerçekten merak ettiği anları da kaçırmana neden oluyor ve iletişim yavaş yavaş kısır bir çekişmeye dönüyor. Bir cümle sana batarsa önce “Bunu nasıl kastettin?” diye sor, sonra cevap ver.',
        'As {Onun} Mercury hits your Ascendant, their comments sound barbed to you and questions about your manner feel like interrogation. When {O} asks “why did you make that face?”, you get defensive even when you weren’t feeling anything yet, and then you really do start making a face. The hard truth: reading every comment as an attack makes you miss the moments when they’re genuinely curious, and communication slowly turns into a sterile tug-of-war. If a sentence stings, first ask “how did you mean that?”, then answer.',
      ),
    },
  },

  'jupiter|asc': {
    conj: {
      x: l(
        'Senin Jüpiter’in {Onun} Yükselen’ine oturduğu için {Onu} olduğundan daha büyük, daha parlak ve daha şanslı görüyorsun; {O} senin yanında kendine inanıyor. {Onun} her fotoğrafına kalp bırakıyor, arkadaşlarına {Onu} abartarak anlatıyor, {Ona} kendi alamayacağı kıyafetler alıyorsun. Acı gerçek şu: övgün o kadar bol ki zamanla değerini kaybedebilir; {O} senin iltifatına güvenmemeye, gerçek fikrini başkalarından duymaya başlar. Övgünü özgül yap: “Harikasın” yerine tam olarak neyi beğendiğini söyle.',
        'Because your Jupiter sits on {Onun} Ascendant, you see them as bigger, brighter and luckier than they are; around you {O} believes in themselves. You heart every photo they post, describe them to friends with generous exaggeration, and buy them clothes they’d never buy themselves. The hard truth: your praise is so plentiful it can lose its value over time; {O} may stop trusting your compliments and start seeking honest opinions elsewhere. Make your praise specific: instead of “you’re amazing”, say exactly what you liked.',
      ),
      y: l(
        '{Onun} Jüpiter’i senin Yükselen’ine oturduğu için {Onun} yanında kendini daha büyük, daha şanslı ve daha görünür hissediyorsun. {Onunla} tanıştıktan sonra daha cesur giyinmeye, daha çok dışarı çıkmaya, uzun akşam yemeklerine ve geç saat tatlılarına alıştığını fark ediyorsun. Acı gerçek şu: kendini iyi hissetmek için {Onun} alkışına yaslanmaya başlayabilirsin ve {O} bir gün sessiz kaldığında aynı kişi gibi hissetmezsin. Kendi beğendiğin bir yanını, {Onun} yorumundan bağımsız olarak, kendine yüksek sesle söyle.',
        'Because {Onun} Jupiter sits on your Ascendant, around them you feel bigger, luckier and more visible. After meeting them you notice you’ve got used to dressing more boldly, going out more, long dinners and late-night desserts. The hard truth: you may start leaning on their applause to feel good, and on a day {O} stays quiet you won’t feel like the same person. Say out loud to yourself one thing you like about you, independent of their opinion.',
      ),
    },
    soft: {
      x: l(
        'Senin Jüpiter’in {Onun} Yükselen’ine cömert ve sıcak bir destek veriyor; {O} senin yanında rahatlıyor ve daha kolay gülümsüyor. Zor bir günün sonunda {Onu} sevdiği yere götürüp hiçbir şey sormadan keyfini yerine getiren sensin. Bedeli şu: hep iyi hissettiren taraf olmak seni kendi ihtiyaçlarını söylemekten alıkoyabiliyor ve {O} senin de desteğe ihtiyacın olduğunu fark etmeyebilir. Senin de kötü günlerin olduğunu {Ona} göstermekten çekinme.',
        'Your Jupiter gives {Onun} Ascendant generous, warm support; around you they relax and smile more easily. At the end of a hard day, you’re the one who takes them to their favourite place and lifts their mood without asking a single question. The price: always being the one who makes things feel good can keep you from voicing your own needs, and {O} may not notice you need support too. Don’t hesitate to show them your bad days too.',
      ),
      y: l(
        '{Onun} Jüpiter’i senin Yükselen’ine kolay bir iyimserlik katıyor; {Onun} yanında dünyaya daha açık bir yüzle çıkıyorsun. {Onunla} birlikteyken yabancılarla sohbet ediyor, bir düğünde ilk dans eden oluyorsun ve kendine şaşırıyorsun. Bedeli şu: bu rahatlık o kadar doğal ki {Onun} sana kattıklarını zamanla fark etmez olur, {Onu} kanıksayabilirsin. Ayda bir kez {Onun} seni neyde cesaretlendirdiğini somut olarak söyle.',
        '{Onun} Jupiter adds easy optimism to your Ascendant; around them you face the world more openly. With them you chat with strangers and are the first one dancing at a wedding, surprising yourself. The price: this ease feels so natural that over time you stop noticing what they add to you and can take them for granted. Once a month, tell them concretely what they encouraged you to do.',
      ),
    },
    hard: {
      x: l(
        'Senin Jüpiter’in {Onun} Yükselen’iyle çatıştıkça iyi niyetli abartıların {Ona} baskı gibi gelebiliyor; {Onu} olduğundan farklı birine dönüştürmeye çalışıyor gibisin. Sürpriz parti, pahalı hediye, “Sen bundan çok daha fazlasını yaparsın” konuşmaları: {O} bunlar karşısında teşekkür etmek yerine geriliyor. Acı gerçek şu: cömertliğin bazen {Onun} ne istediğini değil senin ne görmek istediğini yansıtıyor ve {O} bunu sezdiğinde kendini yetersiz hissediyor. Bir sonraki sürprizden önce {Ona} neyin gerçekten keyif verdiğini sor.',
        'As your Jupiter clashes with {Onun} Ascendant, your well-meant exaggeration can feel like pressure to them; it’s as if you’re trying to turn them into someone else. A surprise party, an expensive gift, “you could do so much more”: faced with these, {O} tenses up instead of saying thanks. The hard truth: your generosity sometimes reflects not what they want but what you want to see, and when {O} senses that, they feel inadequate. Before the next surprise, ask them what actually brings them joy.',
      ),
      y: l(
        '{Onun} Jüpiter’i senin Yükselen’ine çarptıkça {Onun} coşkusu sana fazla, hatta biraz kaba gelebiliyor; {O} her ortama büyük girerken sen gölgede kalıyorsun. Bir aile yemeğinde {O} herkesin dikkatini toplarken sen sessizce telefonuna bakıyor, eve dönerken “Biraz abarttın” diyorsun. Acı gerçek şu: {Onun} gösterişini eleştirmek, kendi görünür olma isteğini bastırmanın bir yolu olabilir. Kalabalıkta bir kez de sen konuyu aç; sahneyi paylaşmak ondan rol çalmak değil.',
        'As {Onun} Jupiter hits your Ascendant, their exuberance can feel excessive, even a bit crude; {O} makes a big entrance everywhere while you stay in the shadow. At a family dinner, while {O} gathers everyone’s attention, you quietly look at your phone and say “you overdid it a bit” on the way home. The hard truth: criticising their showiness can be a way of suppressing your own wish to be seen. For once, be the one to start a topic in the crowd; sharing the stage isn’t stealing it.',
      ),
    },
  },

  'asc|asc': {
    conj: { x: ASC_ASC_CONJ, y: ASC_ASC_CONJ },
    soft: { x: ASC_ASC_SOFT, y: ASC_ASC_SOFT },
    hard: { x: ASC_ASC_HARD, y: ASC_ASC_HARD },
  },
};
