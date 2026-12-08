// Kompozit açı metinleri (B): Ay–dış gezegenler, Merkür ve Venüs çiftleri; ilişkinin kendi dinamiği, "siz" dili.
const l = (tr: string, en: string) => ({ tr, en });
export const COMP_ASP_B: Record<string, { conj: { tr: string; en: string }; soft: { tr: string; en: string }; hard: { tr: string; en: string } }> = {
  'moon|uranus': {
    conj: l(
      'İkinizin duygusal iklimi ani değişimlerle yaşıyor; bir gün evcimen ve iç içesiniz, ertesi gün ikiniz de nefes alacak alan arıyorsunuz. Hafta sonu için kurduğunuz sakin ev planı son dakikada bir yol macerasına ya da tamamen ayrı geçen bir güne dönüşebiliyor. Bu bağ size özgürlük veriyor ama ikinizden biri güvenli bir liman aradığı bir döneme girdiğinde, öngörülemezliği zamanla sevgisizlik gibi okumaya başlayabilir.',
      'Your emotional climate runs on sudden shifts; one day you are cosy and wrapped up in each other, the next you both need room to breathe. The quiet weekend at home you planned can turn at the last minute into a road trip or a day spent completely apart. This bond gives you freedom, but when either of you goes through a phase of needing a safe harbour, the unpredictability can slowly start to read as a lack of love.',
    ),
    soft: l(
      'Birbirinize yer açmayı biliyorsunuz; ilişkiniz yakınlıkla bağımsızlığı aynı evde barındırabiliyor. Biri gece geç saatte kendi işine dalınca diğeri bunu reddedilme sanmıyor, sabah kahvaltıda kaldığınız yerden devam ediyorsunuz. Bedeli şu: bu kadar rahat bir mesafe, zor bir dönemde gerçekten birbirinize yaslanmanız gerektiğinde bunun nasıl yapıldığını unutmuş olmanıza yol açabilir.',
      'You know how to make room for each other; your relationship can hold closeness and independence under the same roof. When one of you disappears into a project late at night, the other doesn’t take it as rejection, and you pick up where you left off over breakfast. The cost: a distance this comfortable can mean that when a hard stretch comes and you truly need to lean on each other, you have forgotten how.',
    ),
    hard: l(
      'Yakınlık arttıkça biriniz kaçış kapısı arıyor, mesafe arttıkça diğeriniz huzursuzlanıyor; ilişkinin duygusal ritmi sık sık kesintiye uğruyor. Tam yerleştiğinizi hissettiğiniz hafta birinin aniden “biraz kafamı dinlemem lazım” demesi, evde soğuk ve tuhaf bir sessizlik bırakıyor. Açık konuşalım: ayrılıp barışma döngüsü burada romantik bir tutku değil, ikinizin de kendini tam güvende hissetmediği bir alışkanlık ve kendiliğinden durmuyor.',
      'The closer you get, the more one of you looks for an exit; the more distance there is, the more uneasy the other becomes, so the emotional rhythm keeps cutting out. In the very week you feel settled, someone suddenly saying “I need some time to clear my head” leaves a cold, strange silence in the house. Let’s be plain: the break-up-and-make-up loop here is not passionate romance but a habit in which neither of you feels fully safe, and it doesn’t stop on its own.',
    ),
  },
  'moon|neptune': {
    conj: l(
      'İlişkiniz duygusal olarak neredeyse telepatik bir yakınlık kuruyor; sözsüz anlaşıyor, birbirinizin ruh halini odaya girer girmez seziyorsunuz. Bir akşam hiç konuşmadan aynı filme ağlayıp sonra aynı anda aynı şeyi düşündüğünüzü fark etmek sizin için sıradan bir olay. Sorun şu ki sezgiye bu kadar güvenince gerçekten ne istediğinizi söylemeyi bırakıyorsunuz ve yanlış tahminler sessizce kırgınlığa dönüşüyor.',
      'Emotionally you two share an almost telepathic closeness; you understand each other without words and sense each other’s mood the moment you walk into a room. Crying at the same film without a word and then realising you were thinking the same thing is an ordinary evening for you. The problem is that trusting intuition this much means you stop saying what you actually want, and wrong guesses quietly turn into hurt.',
    ),
    soft: l(
      'Evinizde yumuşak, şefkatli ve hayal gücü bol bir atmosfer var; ikiniz de birbirinizin yorgunluğunu yargılamadan taşıyabiliyorsunuz. Kötü bir günün ardından biri sadece battaniyeyi uzatıp çay koyduğunda konuşmaya bile gerek kalmıyor. Bu sığınak o kadar tatlı ki dış dünyanın gerçek işlerini, faturaları, aile meselelerini, ertelenen evrakı görmezden gelmek için de kullanılabiliyor.',
      'Your home has a soft, tender, imaginative atmosphere; you can both carry each other’s exhaustion without judging it. After a bad day, one of you simply handing over a blanket and making tea is enough, no words needed. This refuge is so sweet that it can also become a way to ignore the real world: bills, family matters, the paperwork you keep postponing.',
    ),
    hard: l(
      'Birbirinize duygusal olarak ideal bir resim yansıtıyorsunuz ve gerçek ihtiyaçlar o resmin arkasında bulanıklaşıyor. Biri “iyiyim” derken aslında kırgın, diğeri bunu sezse de ortalık karışmasın diye görmezden geliyor ve evde kimsenin adını koymadığı bir hüzün dolaşıyor. Acı gerçek: burada en çok zarar veren şey kavga değil, ikinizin birbirinizi kurtarmaya ya da korumaya çalışırken söylemediği şeyler.',
      'You show each other an idealised emotional picture, and your real needs blur behind it. One of you says “I’m fine” while actually hurt, the other senses it but lets it go to keep the peace, and a sadness nobody names drifts through the house. The hard truth: what damages you most is not fighting but everything you both leave unsaid while trying to rescue or protect each other.',
    ),
  },
  'moon|pluto': {
    conj: l(
      'Duygusal bağınız yoğun, derin ve geri dönüşsüz bir yerden çalışıyor; birbirinizi sıradan bir sevgiyle değil, neredeyse varoluşsal bir ihtiyaçla sahipleniyorsunuz. Biri bir akşam arkadaşlarıyla geç kaldığında diğerinin içinde büyüyen huzursuzluk, ertesi sabah kahvaltıda bile havayı ağırlaştırabiliyor. Bu derinlik sizi ayrılmaz kılıyor ama ilişkinin dışında ayrı birer hayat kurmayı ikiniz için de zorlaştırıyor.',
      'Your emotional bond works from an intense, deep, irreversible place; you hold on to each other not with ordinary affection but with an almost existential need. When one of you stays out late with friends, the unease growing in the other can still weigh on breakfast the next morning. This depth makes you inseparable, but it also makes it hard for either of you to keep a life of your own outside the relationship.',
    ),
    soft: l(
      'Krizler ilişkinizi yıkmak yerine derinleştiriyor; zor dönemlerde birbirinizin en karanlık halini görmekten korkmuyorsunuz. Bir yas, iş kaybı ya da aile krizi sırasında birinin dağıldığı gece, diğeri hiç sorgulamadan başında sabahlıyor. Bedeli şu: yoğunluğa bu kadar alışınca sakin, olaysız dönemler size boş gelebilir ve farkında olmadan drama arayabilirsiniz.',
      'Crises deepen your relationship instead of breaking it; in hard times you aren’t afraid to see each other at your darkest. On the night one of you falls apart during grief, a job loss or a family crisis, the other stays up until morning without asking a single question. The cost: once you are this used to intensity, calm, uneventful stretches can feel empty, and you may go looking for drama without noticing.',
    ),
    hard: l(
      'Ev ve duygular ilişkinizde bir güç alanına dönüşüyor; kimin ihtiyacının daha önemli olduğu sessiz bir kontrol savaşıyla belirleniyor. Ailelerden birine yapılacak bayram ziyareti, haftalarca süren surat asma, suçlama ve “sen zaten hep böylesin” cümleleriyle sonuçlanabiliyor. Açık konuşmak gerekirse duygusal şantaj, kıskançlık ya da cezalandırıcı sessizlik burada sevginin kanıtı değil, bağı yavaş yavaş zehirleyen bir alışkanlık.',
      'Home and feelings become a power zone; whose need matters more gets decided by a silent struggle for control. A holiday visit to one of your families can end in weeks of sulking, blame and “you’re always like this”. To be blunt: emotional blackmail, jealousy or punishing silence are not proof of love here but a habit that slowly poisons the bond.',
    ),
  },
  'mercury|venus': {
    conj: l(
      'Konuşmak ilişkinizin en büyük keyiflerinden biri; birbirinizle sohbet etmek size hâlâ flört gibi geliyor. Gün içinde birbirinize attığınız komik mesajlar ve sesli notlar, akşam yemeğinde saatlerce süren tatlı bir muhabbete dönüşüyor. Bedeli şu: hoş sözler o kadar kolay akıyor ki zor konuları, parayı, sınırları, kırgınlıkları da şakaya vurup geçiştirme eğiliminiz var.',
      'Talking is one of the great pleasures of your relationship; chatting with each other still feels like flirting. The funny texts and voice notes you send during the day turn into hours of sweet conversation over dinner. The cost: pleasant words flow so easily that you tend to laugh off the hard subjects too, money, boundaries, hurt feelings.',
    ),
    soft: l(
      'Nazik konuşmayı biliyorsunuz; anlaşmazlıkları bile kırıcı olmadan ifade edebilen ortak bir diliniz var. Tatil planı yaparken biri lüks otel, diğeri kamp istediğinde bile mesele birkaç gülüşmeli pazarlıkla çözülüyor. Ama bu incelik bazen dürüstlüğün önüne geçiyor ve gerçekten rahatsız olduğunuz şeyi söylemek için fazla kibar kalıyorsunuz.',
      'You know how to speak gently; you share a language that can express even disagreement without wounding. When one of you wants a luxury hotel and the other wants to camp, it gets settled with a bit of laughing negotiation. But this tact sometimes gets ahead of honesty, and you stay too polite to say what is really bothering you.',
    ),
    hard: l(
      'Sevgiyi ifade etme biçiminiz ile konuşma tarzınız birbirine oturmuyor; biriniz sözle, diğeriniz jestle sevgi bekliyormuş gibi bir kopukluk oluşuyor. Bir mesaja geç ya da kısa cevap verilmesi, “demek ki artık umursamıyorsun” diye yorumlanıp bütün akşamı germeye yetiyor. Gerçek şu: sorun sevginin azlığı değil, birbirinizin sevgi dilini çevirmeye üşenmeniz; bu çeviri yapılmadıkça aynı kırgınlık farklı kılıklarla geri geliyor.',
      'The way you show love and the way you talk don’t line up; it feels as if one of you expects affection in words and the other in gestures. A late or short reply to a text gets read as “so you don’t care anymore” and is enough to sour the whole evening. The truth: the problem isn’t a shortage of love but that you can’t be bothered to translate each other’s love language, and until you do, the same hurt keeps coming back in new disguises.',
    ),
  },
  'mercury|mars': {
    conj: l(
      'Konuşmalarınız hızlı, keskin ve enerjik; fikirler hemen eyleme, tartışmalar da hemen ateşe dönüşüyor. Basit bir “bulaşığı kim yıkayacak” sorusu iki dakikada kimin daha haklı olduğuna dair hararetli bir münazaraya dönebiliyor, ama aynı hız birlikte karar alıp iş bitirmenizi de sağlıyor. Kazanmak için konuşma alışkanlığı, zamanla ikinizin de karşısındakini dinlemek yerine cevap hazırlamasına yol açıyor.',
      'Your conversations are fast, sharp and energetic; ideas turn straight into action and arguments straight into fire. A simple “who’s doing the dishes” can become a heated debate about who is more right within two minutes, yet the same speed lets you decide and get things done together. The habit of talking to win slowly turns you both into people who prepare a comeback instead of listening.',
    ),
    soft: l(
      'Birlikte düşünüp hızla harekete geçebiliyorsunuz; bir işi planlayıp bitirmek konusunda iyi bir ekip gibi çalışıyorsunuz. Taşınma, düğün ya da tadilat gibi işlerde biri listeyi çıkarırken diğeri telefonları açıyor ve iş bir hafta sonunda bitiyor. Ama bu verimlilik, duygusal konuları da “çözülüp kapatılacak” görevler gibi görmenize neden olabiliyor; oysa bazı şeyler çözüm değil, dinlenmek ister.',
      'You can think together and move quickly; when it comes to planning and finishing something, you work like a good team. With a move, a wedding or a renovation, one of you writes the list while the other makes the calls, and it’s done in a weekend. But that efficiency can make you treat emotional matters as tasks to be “solved and closed”, when some things don’t want a solution, they want to be heard.',
    ),
    hard: l(
      'Kelimeler aranızda kolayca silaha dönüşüyor; sinirlendiğinizde söylenenler karşı tarafın en hassas yerine nişan alıyor. Gece yarısı mesajlaşmayla başlayan bir tartışma, ekran görüntüleri ve “geçen ay da aynısını demiştin” cümleleriyle sabaha kadar uzayabiliyor. Acı gerçek: kavgadan sonra barışmak kolay olsa da söylenen sözler unutulmuyor ve her keskin cümle güvenden küçük bir parça koparıyor.',
      'Words easily become weapons between you; when you’re angry, what gets said aims straight at the other’s softest spot. A fight that starts over midnight texting can stretch until morning with screenshots and “you said exactly this last month”. The hard truth: making up afterwards may be easy, but the words aren’t forgotten, and every sharp sentence chips a little more off your trust.',
    ),
  },
  'mercury|jupiter': {
    conj: l(
      'Birlikte büyük konuşuyor, büyük düşünüyorsunuz; ilişkiniz fikirler, planlar ve gelecek hayalleriyle dolu bir sohbet masası gibi. Bir pazar kahvaltısında başlayan “bir gün yurt dışında yaşasak” muhabbeti, öğlene kadar şehir seçimine, kira fiyatlarına ve dil kurslarına uzanıyor. Sorun şu ki konuşulan planların çoğu masada kalıyor ve ikiniz de sözü eylemin yerine koymaya alışabiliyorsunuz.',
      'Together you talk big and think big; your relationship is like a table full of ideas, plans and dreams about the future. A Sunday-breakfast “what if we lived abroad one day” stretches by noon into choosing a city, comparing rents and looking up language courses. The problem is that most of those plans stay on the table, and you can both get used to letting talk stand in for action.',
    ),
    soft: l(
      'Birbirinize iyi gelen, ufuk açan bir iletişiminiz var; konuşmalarınız ikinizi de daha iyimser ve daha cömert kılıyor. Biri işte kötü bir gün geçirdiğinde diğeri olaya geniş bir çerçeveden bakıp birkaç cümleyle durumu katlanılır hale getirebiliyor. Bedeli şu: her şeye olumlu bir açıklama bulmak, bazen gerçekten ciddiye alınması gereken bir sorunu da hafife almanız anlamına geliyor.',
      'You talk in a way that does you both good and widens your horizons; your conversations make you more hopeful and more generous. When one of you has a bad day at work, the other can zoom out and make it bearable in a few sentences. The cost: always finding a positive spin can mean you also brush off a problem that genuinely needed to be taken seriously.',
    ),
    hard: l(
      'Abartma ve fazla söz verme eğiliminiz var; söylenenlerle yapılanlar arasında sık sık bir boşluk açılıyor. “Bu yaz kesin tatile gideriz” ya da “bu ay kesin birikim yapıyoruz” cümleleri her ay tekrarlanıyor ve bir noktada biriniz saymayı bırakıyor. Gerçek şu: tutulmayan büyük sözler ilişkinin itibarını eritiyor ve bir süre sonra en iyi niyetli planınız bile ikinizde de inanç yerine yorgunluk uyandırıyor.',
      'You tend to exaggerate and over-promise, and a gap keeps opening between what gets said and what gets done. “We’re definitely going on holiday this summer” or “this month we’re definitely saving” comes back every month, until one of you stops counting. The truth: big promises that aren’t kept wear down the relationship’s credibility, and after a while even your best-meant plan stirs fatigue rather than belief in both of you.',
    ),
  },
  'mercury|saturn': {
    conj: l(
      'İletişiminiz ciddi, temkinli ve sonuç odaklı; ağızdan çıkan her söz tartılarak söyleniyor. Ev alma, iş değiştirme ya da bütçe gibi konuları masaya oturup not alarak konuşabiliyorsunuz ama birbirinize “seni özledim” mesajı attığınız nadir. Bu sağlamlık güven veriyor; fakat hafiflik ve oyunbazlık eksikliği, zamanla sohbetinizin bir toplantı tutanağına dönüşmesine yol açabiliyor.',
      'Your communication is serious, careful and results-driven; every word is weighed before it’s spoken. You can sit down and talk through buying a home, changing jobs or the budget with notes in hand, but you rarely text each other “I miss you”. That solidity builds trust, yet the lack of lightness and play can slowly turn your conversations into meeting minutes.',
    ),
    soft: l(
      'Birbirinizin sözüne güvenebiliyorsunuz; söylenen şey yapılıyor, verilen söz tutuluyor. Biri “yedide oradayım” dediğinde diğeri saatine bakma ihtiyacı duymuyor, uzun vadeli planlar da sakin ve gerçekçi konuşmalarla şekilleniyor. Bedeli şu: bu düzenin içinde bir korkuyu, kararsızlığı ya da yarım kalmış bir düşünceyi dile getirmek, sorumsuzluk gibi görüneceği endişesiyle erteleniyor.',
      'You can rely on each other’s word; what is said gets done and promises are kept. When one of you says “I’ll be there at seven”, the other doesn’t need to check the clock, and long-term plans take shape in calm, realistic talks. The cost: inside this order, voicing a fear, an indecision or a half-formed thought gets postponed for fear it will look irresponsible.',
    ),
    hard: l(
      'Konuşmalarınıza bir soğukluk ve eleştiri tonu kolayca yerleşiyor; birbirinize açılmak, sınava girmek gibi hissettiriyor. Biri heyecanla bir fikir anlattığında diğerinin ilk tepkisi “iyi de bunu nasıl karşılayacağız” olunca, anlatan taraf bir dahaki sefere hiç anlatmamayı seçiyor. Acı gerçek: konuşulmayan konular yok olmuyor, birikiyor; ve bir gün aynı evde yaşayıp birbirinizin aklından geçenleri bilmediğinizi fark edebilirsiniz.',
      'A cold, critical tone settles easily into your conversations; opening up to each other feels like sitting an exam. When one of you shares an idea excitedly and the other’s first reaction is “fine, but how will we pay for it”, the one sharing chooses not to bother next time. The hard truth: topics you don’t discuss don’t disappear, they pile up, and one day you may realise you live in the same house without knowing what’s on each other’s minds.',
    ),
  },
  'mercury|uranus': {
    conj: l(
      'Sohbetleriniz elektrikli, beklenmedik ve sıra dışı; birlikteyken ikiniz de daha özgün düşünüyorsunuz. Gece ikide bir belgeselden başlayan konuşma, sabaha karşı birlikte bir girişim fikrine ya da şehir değiştirme planına dönüşebiliyor. Ama bu hızda dikkatiniz de dağınık; günlük ayrıntılar, faturalar ve verdiğiniz küçük sözler bu parlak sohbetlerin arasında kaybolup gidiyor.',
      'Your conversations are electric, unexpected and unconventional; together you both think more originally. A chat that starts with a documentary at 2 a.m. can become a startup idea or a plan to move cities by dawn. But at that speed your attention scatters too; daily details, bills and the small promises you make get lost among those brilliant talks.',
    ),
    soft: l(
      'Birbirinize düşünce özgürlüğü tanıyorsunuz; farklı düşünmek aranızda tehdit değil, eğlence kaynağı. Hayat tarzı ya da gelecek gibi konularda zıt görüşler savunduğunuz bir akşam, kavga yerine ikinizi de güldüren bir tartışmayla bitiyor. Bedeli şu: zihinsel olarak bu kadar özgür olmak, bazen duygusal olarak bağlanmaktan kaçmanın kibar bir yolu oluyor.',
      'You give each other freedom of thought; thinking differently is a source of fun between you, not a threat. An evening spent defending opposite views on lifestyle or the future ends in a debate that has you both laughing, not fighting. The cost: being this free in your heads can sometimes be a polite way of avoiding emotional commitment.',
    ),
    hard: l(
      'İletişiminiz kesintili ve sürprizlerle dolu; önemli konular ya bir anda patlıyor ya da hiç konuşulmadan kapanıyor. Birinin hiç tartışılmamış bir kararı, örneğin işi bırakmayı ya da tek başına seyahate çıkmayı, mesajla bildirmesi diğerini şoka sokabiliyor. Gerçek şu: “ben böyleyim, özgür biriyim” cümlesi burada çoğu zaman sorumluluktan kaçmanın kılıfı ve tekrarlandıkça güven ilişkinin temelinden çekiliyor.',
      'Your communication is patchy and full of surprises; big topics either explode out of nowhere or get shut down without being discussed. One of you announcing an undiscussed decision by text, quitting a job or going travelling alone, can leave the other in shock. The truth: “that’s just me, I’m a free spirit” is often a cover for dodging responsibility here, and each time it’s repeated, trust drains out of the foundations.',
    ),
  },
  'mercury|neptune': {
    conj: l(
      'İletişiminiz şiirsel, sezgisel ve hayalci; aranızda kelimelerden çok imalar, şarkılar ve bakışlar konuşuyor. Birbirinize gönderdiğiniz bir şarkı ya da yarım bir cümle, ikiniz için uzun bir mektuptan daha çok şey anlatabiliyor. Sorun şu ki net konuşma gerektiğinde, örneğin para, saat ya da sınır konusunda, ikiniz de bulanık kalıyor ve sonra “ben öyle anlamadım” kavgası çıkıyor.',
      'Your communication is poetic, intuitive and dreamy; hints, songs and glances say more between you than words. A song you send each other or a half-finished sentence can say more to you than a long letter. The problem is that when you need to be clear, about money, timing or boundaries, you both stay vague, and then comes the “that’s not what I understood” fight.',
    ),
    soft: l(
      'Birbirinizi sözcüklerin ötesinde anlayabiliyorsunuz; hayal kurmak ve birlikte bir şeyler yaratmak aranızda doğal akıyor. Uzun bir araba yolculuğunda hayali bir ev, hayali bir çocuk adı ya da baştan uydurduğunuz bir hikayeyle saatler geçirebiliyorsunuz. Bedeli şu: bu nazik, rüya gibi iletişim zor gerçekleri söylemeyi zorlaştırıyor ve rahatsız eden şeyler hep “şimdi zamanı değil” denilerek erteleniyor.',
      'You understand each other beyond words; daydreaming and creating together come naturally to you. On a long car journey you can spend hours on an imaginary house, an imaginary child’s name or a story you make up from scratch. The cost: this gentle, dreamlike way of talking makes hard truths harder to say, and what bothers you keeps getting postponed with “now’s not the time”.',
    ),
    hard: l(
      'Yanlış anlaşılmalar, söylenmeyenler ve küçük beyaz yalanlar aranızda kolayca birikiyor. Biri nerede olduğunu ya da ne harcadığını “sorun olmasın” diye biraz değiştirerek anlatıyor, diğeri de sezip sormamayı tercih ediyor. Acı gerçek: tek tek masum görünen bu kaçamak cevaplar bir gün toplandığında, ikiniz de karşınızdakinin gerçekte kim olduğundan emin olamayabilirsiniz.',
      'Misunderstandings, things left unsaid and little white lies pile up easily between you. One of you slightly edits where they were or what they spent “so it won’t be an issue”, and the other senses it but chooses not to ask. The hard truth: when those evasive answers, each harmless on its own, finally add up, neither of you may be sure who the other really is.',
    ),
  },
  'mercury|pluto': {
    conj: l(
      'Konuşmalarınız yüzeyde kalmıyor; her sohbet bir sorguya, her soru da derin bir kazıya dönüşebiliyor. Basit bir “bugün nasıldı” sorusu, gece yarısına kadar süren çocukluk, korkular ve sırlar üzerine bir konuşmayla bitebiliyor. Bu derinlik sizi birbirinize bağlıyor ama telefon karıştırmak, mesajları okumak ya da “bana her şeyi anlatmak zorundasın” beklentisi aynı yoğunluğun karanlık yüzü.',
      'Your conversations never stay on the surface; any chat can become an interrogation and any question a deep dig. A simple “how was your day” can end in a midnight talk about childhood, fears and secrets. That depth binds you, but going through phones, reading messages or expecting “you have to tell me everything” is the dark side of the same intensity.',
    ),
    soft: l(
      'Birlikte gerçeğin peşine düşmekten korkmuyorsunuz; zor konuşmaları kaldırabilecek kadar sağlam bir zihinsel bağınız var. Bir aile sırrı ya da geçmişten gelen bir utanç açığa çıktığında, ikiniz de kaçmak yerine oturup sonuna kadar konuşabiliyorsunuz. Bedeli şu: her şeyi çözümleme isteği bazen bir anı sadece yaşamak yerine didik didik etmenize, hafif olanı bile ağırlaştırmanıza yol açıyor.',
      'You aren’t afraid to chase the truth together; your mental bond is solid enough to survive difficult conversations. When a family secret or an old shame comes to light, you both sit down and talk it through to the end instead of running. The cost: the urge to analyse everything sometimes makes you pick a moment apart instead of just living it, turning even light things heavy.',
    ),
    hard: l(
      'Tartışmalarınız güç mücadelesine dönüşüyor; kimin haklı olduğu, son sözü kimin söylediği gizli bir mesele haline geliyor. Bir kavgada geçmişte güvenerek paylaşılmış bir sır ya da zayıflık, karşı tarafı susturmak için ortaya atılabiliyor. Gerçek şu: mahrem bilgiyi koz olarak kullanmak bir kez yaşandığında ikiniz de birbirinize bir daha tam açılmaktan çekiniyorsunuz ve bu güveni geri kazanmak yıllar alabiliyor.',
      'Your arguments turn into power struggles; who is right and who gets the last word quietly become the real issue. In a fight, a secret or weakness once shared in trust can be thrown out to silence the other. The truth: once private information has been used as ammunition, you both hesitate to fully open up again, and winning that trust back can take years.',
    ),
  },
  'venus|mars': {
    conj: l(
      'Çekim ilişkinizin motoru; arzu, romantizm ve tutku birbirinden ayrılmadan birlikte çalışıyor. Küçük bir tartışma bile çoğu zaman yatakta ya da uzun bir öpüşmeyle bitiyor, çünkü sinir ve arzu sizde aynı kaynaktan besleniyor. Bedeli şu: sorunları fiziksel yakınlıkla kapatma alışkanlığı konuşulması gerekeni sürekli erteliyor ve tutku azaldığında o konular bir anda önünüze yığılıyor.',
      'Attraction is the engine of your relationship; desire, romance and passion work together without coming apart. Even a small argument often ends in bed or in a long kiss, because anger and desire draw from the same well for you. The cost: the habit of closing problems with physical closeness keeps postponing what needs to be said, and when passion dips, all of it lands in front of you at once.',
    ),
    soft: l(
      'Romantizm ile arzu arasında rahat bir denge var; ilişkiniz hem şefkatli hem de canlı kalmayı başarıyor. Uzun bir haftanın sonunda sıradan bir akşam yemeği, ikinizin de zorlamadan yakınlaştığı tatlı bir geceye dönüşüyor. Ama bu uyum fazla kolay geldiği için sevişmenize ve romantizminize emek vermeyi unutabilir, bir gün rutinin içine sessizce gömüldüğünüzü fark edebilirsiniz.',
      'There is an easy balance between romance and desire; your relationship manages to stay both tender and alive. At the end of a long week, an ordinary dinner turns into a sweet night where you drift together without any effort. But because the harmony comes so easily, you may forget to invest in your sex life and romance, and one day notice you have quietly sunk into routine.',
    ),
    hard: l(
      'Arzunun ve sevginin ritmi aranızda sık sık çakışıyor; biriniz yakınlık isterken diğeriniz meydan okuma, tartışma ya da mesafeyle karşılık veriyor gibi. Sevişme isteğinin geri çevrildiği bir akşam, ertesi gün tamamen alakasız bir konuda patlayan bir kavgaya dönüşebiliyor. Acı gerçek: bu sürtüşme çekimi canlı tutsa da kavgayla tutkuyu birbirine karıştırmak, sakin bir sevginin ikinize de sıkıcı gelmesine yol açabilir.',
      'The rhythms of desire and affection keep clashing; it feels as if one of you reaches for closeness and the other answers with challenge, argument or distance. An evening when a move toward sex is turned down can become, the next day, a fight that explodes over something completely unrelated. The hard truth: this friction keeps the attraction alive, but confusing fighting with passion can make calm love feel boring to you both.',
    ),
  },
  'venus|jupiter': {
    conj: l(
      'İlişkiniz cömert, keyifli ve bolluk seven bir yapıda; birlikteyken hayattan daha fazlasını istiyorsunuz. Basit bir akşam yemeği planı şarap, tatlı ve ertesi gün için yapılmış bir otel rezervasyonuyla bitebiliyor. Bedeli şu: zevk için harcanan para kolayca kontrolden çıkıyor ve kredi kartı ekstresi bu romantizmin faturasını sessizce tutuyor.',
      'Your relationship is generous, pleasure-loving and fond of abundance; together you want more out of life. A simple dinner plan can end with wine, dessert and a hotel booked for the next day. The cost: money spent on pleasure easily gets out of hand, and the credit card statement quietly keeps the tab for all that romance.',
    ),
    soft: l(
      'Birbirinize iyi davranmak size doğal geliyor; sevgi ve takdir bol ve cömertçe paylaşılıyor. Birinin terfisi de diğerinin küçük bir başarısı da evde kutlanacak bir sebebe dönüşüyor. Ama bu iyimserlik zor yerlere bakmayı erteletebiliyor; her şey güzel giderken küçük çatlakları görmezden gelmek size fazla kolay geliyor.',
      'Being good to each other comes naturally; affection and appreciation are shared freely and generously. A promotion for one of you or a small win for the other becomes a reason to celebrate at home. But this optimism can delay looking at the hard spots; while things are going well, ignoring the small cracks comes far too easily.',
    ),
    hard: l(
      'Aşırılığa ve şişkin beklentilere açıksınız; sevgiyi daha büyük jestler ve daha fazla zevkle ölçme eğilimindesiniz. Bir yıldönümünde beklenen büyüklükte bir sürpriz gelmediğinde, aslında güzel geçen bir akşam bile hayal kırıklığıyla bitebiliyor. Gerçek şu: hep daha fazlasını istemek, sahip olduğunuz iyi şeylerin tadını çıkarmanızı engelliyor ve hem bütçenizi hem de bağınızı sürekli zorluyor.',
      'You are prone to excess and inflated expectations; you tend to measure love in bigger gestures and more pleasure. When an anniversary surprise isn’t as big as expected, even a lovely evening can end in disappointment. The truth: always wanting more stops you enjoying the good things you already have, and it keeps straining both your budget and your bond.',
    ),
  },
  'venus|saturn': {
    conj: l(
      'Sevgi aranızda ciddi bir taahhüt olarak yaşanıyor; romantizmden çok sadakat ve dayanıklılık öne çıkıyor. Sevgililer Günü’nde çiçek yerine birlikte konut kredisi hesabı yapmak size gayet romantik gelebilir. Bu sağlam bir zemin; fakat şefkat göstermekte cimri davranmak, zamanla ikinizde de “sevilmekten çok idare ediliyorum” hissi yaratabilir.',
      'Love is lived between you as a serious commitment; loyalty and endurance come before romance. Working out a mortgage together instead of buying flowers on Valentine’s Day can feel perfectly romantic to you. It’s a solid foundation, but being stingy with tenderness can leave you both feeling, over time, “managed rather than loved”.',
    ),
    soft: l(
      'Zamanla olgunlaşan, yavaş ama sağlam bir sevginiz var; birbirinize duyduğunuz güven yıllar içinde birikiyor. Zor bir dönemde, örneğin iş kaybı ya da borç yüküyle, ikiniz de kaçmak yerine bütçeyi kısıp sakince yan yana kalıyorsunuz. Bedeli şu: sorumluluk o kadar ön planda ki eğlence, flört ve hafiflik “sonra yaparız” listesine düşüyor ve o sonra bazen hiç gelmiyor.',
      'Your love is slow but sturdy and ripens with time; the trust between you builds up over the years. In a hard stretch, a job loss or a pile of debt, you both tighten the budget and stay calmly side by side instead of running. The cost: responsibility is so front and centre that fun, flirting and lightness fall onto the “we’ll do it later” list, and sometimes later never comes.',
    ),
    hard: l(
      'Sevgiyi göstermek aranızda zor ve temkinli; birbirinize açılmak reddedilme korkusuyla frenleniyor. Biri sarılmak istediğinde diğerinin gerildiğini hissediyor ve bir sonraki sefer hiç denemiyor; zamanla ev sessiz ama soğuk bir yere dönüşüyor. Acı gerçek: burada sevgisizlik değil korku konuşuyor; ama korkunun adını koymadığınız sürece ikiniz de karşınızdakinin soğukluğunu kanıt olarak biriktirmeye devam ediyorsunuz.',
      'Showing love is hard and guarded between you; opening up is held back by fear of rejection. When one of you goes in for a hug and feels the other tense up, they don’t try again next time, and slowly the house becomes quiet but cold. The hard truth: it’s fear talking here, not a lack of love, but until you name that fear you both keep collecting the other’s coldness as evidence.',
    ),
  },
  'venus|uranus': {
    conj: l(
      'Heyecanlı, sıra dışı ve kurallara meydan okuyan bir aşkla besleniyorsunuz; sıradan bir çift olmak ikinize de sıkıcı geliyor. Tanışmanız ani, buluşmalarınız plansız, tatilleriniz son dakika; arkadaşlarınız aranızda ne zaman neyin değişeceğini hiç kestiremiyor. Bedeli şu: heyecan azaldığında ilişkiyi ayakta tutacak sıradan rutinleri kurmadıysanız, ilk sakin dönemde biriniz kapıya bakmaya başlayabilir.',
      'You feed on an exciting, unconventional, rule-breaking kind of love; being an ordinary couple bores you both. You met suddenly, your dates are unplanned, your holidays are last-minute, and your friends can never predict what will change between you next. The cost: if you haven’t built ordinary routines to hold things up when the thrill fades, one of you may start eyeing the door in the first quiet stretch.',
    ),
    soft: l(
      'Birbirinize özgürlük tanıyan, yaratıcı ve arkadaşça bir sevginiz var; kıskançlık aranızda pek yer bulmuyor. Birinin ayrı bir tatil ya da yeni bir hobi istemesi kavga sebebi olmuyor, aksine eve yeni hikayelerle dönmenin keyfi yaşanıyor. Ama bu rahatlık bağlılık konularını belirsiz bırakabiliyor; “nereye gidiyoruz” sorusu hiç sorulmadan yıllar geçebiliyor.',
      'Your love is creative, friendly and gives each other freedom; jealousy hardly finds room between you. One of you wanting a separate holiday or a new hobby doesn’t start a fight; instead you enjoy coming home with new stories. But this ease can leave commitment vague; years can pass without anyone asking “where is this going”.',
    ),
    hard: l(
      'Sevgi ve özgürlük ihtiyacı aranızda sürekli çatışıyor; yakınlaştıkça birinizin içinde bir kaçış dürtüsü uyanıyor. Harika geçen bir hafta sonunun ardından gelen ani bir “biraz ara verelim” mesajı, ayrılıp barışmayı bir alışkanlığa çevirebiliyor. Gerçek şu: buradaki heyecanın kaynağı çoğu zaman belirsizliğin kendisi ve belirsizlikle beslenen bir aşk, istikrar geldiği anda sönmeye meyilli.',
      'Love and the need for freedom keep colliding; the closer you get, the more an urge to escape wakes up in one of you. A sudden “let’s take a break” text after a wonderful weekend can turn breaking up and making up into a habit. The truth: the thrill here often comes from the uncertainty itself, and a love fed on uncertainty tends to fade the moment stability arrives.',
    ),
  },
};
