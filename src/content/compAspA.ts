// Kompozit ilişki dinamikleri (A): Güneş ve Ay eşleşmeleri; "siz" dili, dürüst ve özgül metinler.
const l = (tr: string, en: string) => ({ tr, en });
export const COMP_ASP_A: Record<string, { conj: { tr: string; en: string }; soft: { tr: string; en: string }; hard: { tr: string; en: string } }> = {
  'sun|moon': {
    conj: l(
      'Birlikte ne olduğunuz ile birlikteyken nasıl hissettiğiniz arasında neredeyse hiç mesafe yok; ilişkinizin amacı ile evdeki duygusal hava aynı şey. Pazar sabahı kahvaltı masasında kimse rol yapmıyor, dışarıya gösterdiğiniz çift ile kapı kapanınca kalan çift aynı insanlar. Ödediğiniz fiyat şu: dışarıdan bir ses kalmadığı için birinizin keyfi bozulduğunda bütün ilişki kararıyor ve kötü bir günü kötü bir ilişkiden ayırt etmek zorlaşıyor.',
      'There is almost no gap between who you are together and how you feel together; what your relationship is for and the emotional weather at home are the same thing. At Sunday breakfast nobody performs, and the couple you show the world is the same couple left when the door closes. The price: with no outside voice in the mix, when one of you sinks the whole bond darkens, and it gets hard to tell a bad day from a bad relationship.',
    ),
    soft: l(
      'Birlikte ne istediğinizle evde neye ihtiyaç duyduğunuz aynı yöne akıyor; hedefler duygusal düzeni bozmadan kurulabiliyor. Taşınma, iş değişikliği ya da bir tatil planı konuşulurken kimse ezilmiş hissetmiyor, karar sofrada iki çay arasında çıkıveriyor. Bu kolaylığın bedeli, zor konuşmaları erteleme alışkanlığı: hiçbir şey acımadığı için hiçbir şeyi derinlemesine sorgulamıyorsunuz.',
      'What you want together and what you need at home flow in the same direction; goals get set without wrecking the emotional order. When a move, a job change or a holiday comes up nobody feels steamrolled, and the decision appears between two cups of tea. The cost of that ease is a habit of postponing hard talks: since nothing hurts, nothing gets questioned deeply.',
    ),
    hard: l(
      'İlişkinin dışarıya vaat ettiği şey ile evde hissettirdiği şey birbirini tutmuyor; bir yanınız ilerlemek isterken ilişkinin duygusal tarafı korunmak istiyor. Akşam yemeğinde kariyer ya da şehir değiştirme fikri gündeme geldiğinde biriniz heyecanlanırken diğeriniz sessizce tabağını karıştırıyor ve sohbet bir anda kırgınlığa dönüyor. Burada ikiniz de haklısınız; asıl sorun, ilişkinin hem yuva hem proje olmaya çalışıp ikisini aynı anda doyuramaması.',
      'What the relationship promises the world and what it feels like at home don’t match; part of you wants to move forward while the emotional side of the bond wants shelter. When a career or city change comes up at dinner, one of you lights up while the other quietly pushes food around the plate, and the talk turns to hurt in seconds. You are both right here; the real problem is a relationship trying to be both a nest and a project and failing to feed both at once.',
    ),
  },
  'sun|mercury': {
    conj: l(
      'Konuşmak bu ilişkinin ta kendisi; sizi bir arada tutan şeyin büyük kısmı fikir alışverişi, espriler ve bitmeyen yazışmalar. Gün içinde onlarca mesaj atmak, gece yarısı başlayan bir tartışmayı sabaha kadar sürdürmek size gayet normal geliyor. Her şey konuşularak çözüldüğü için konuşulmayanı, yani bedeni, sessizliği ve yorgunluğu fark etmekte hep geç kalıyorsunuz.',
      'Talking is the relationship itself; most of what holds you two together is swapping ideas, jokes and endless texting. Dozens of messages a day, a debate that starts at midnight and runs until morning, all of it feels perfectly normal to you. Because everything gets solved by talking, you are always late to notice what isn’t said: the body, the silence, the exhaustion.',
    ),
    soft: l(
      'Ortak bir dil kurmak size zor gelmiyor; ne istediğinizi kelimelere dökebilmek ilişkinin yönünü belirlemeyi kolaylaştırıyor. Tatil planı, kira artışı ya da bir arkadaşın düğününe gidip gitmemek tek bir telefon görüşmesinde netleşiyor. İyi anlaştığınızı düşündüğünüz için birbirinize söylenmeyenleri sormayı bırakıyorsunuz ve küçük kırgınlıklar düzgün cümlelerin altında sessizce birikiyor.',
      'Building a shared language comes easily; being able to put what you want into words makes it simple to steer the relationship. A holiday plan, a rent increase or whether to go to a friend’s wedding gets settled in a single phone call. Because you assume you understand each other, you stop asking about what goes unsaid, and small hurts pile up quietly under well-made sentences.',
    ),
    hard: l(
      'Ne söylediğiniz ile ilişkinin gerçekte ne olduğu arasında bir çatlak var; konuşmalar sık sık yanlış anlaşılmaya ya da kelime avcılığına dönüyor. Bir mesajdaki tek bir nokta, geç gelen bir cevap ya da yanlış seçilmiş bir emoji bütün akşamın tonunu belirleyebiliyor. Haklı çıkmak için tartıştığınız sürece kazandığınız her münakaşa ilişkiden bir parça daha götürüyor.',
      'There is a crack between what you say and what the relationship actually is; conversations keep sliding into misunderstanding or word-hunting. A single full stop in a text, a late reply or the wrong emoji can set the tone for the whole evening. As long as you argue to be right, every argument you win takes another piece out of the relationship.',
    ),
  },
  'sun|venus': {
    conj: l(
      'Bu bağın varlık sebebi büyük ölçüde zevk, güzellik ve birbirinize iyi gelmek; birlikteyken hayat daha estetik ve daha tatlı görünüyor. Güzel bir restoran, ortak bir çalma listesi ya da evi birlikte döşemek size ilişkinin kendisi kadar önemli geliyor. Tatlılık bozulmasın diye çatışmadan kaçmayı öğrenirseniz sorunlar halının altında büyüyor ve bir gün hepsi birden ortaya dökülüyor.',
      'This bond exists largely for pleasure, beauty and being good for each other; together, life looks more beautiful and sweeter. A good restaurant, a shared playlist or furnishing the flat together feels as important as the relationship itself. If you learn to dodge conflict so the sweetness isn’t spoiled, problems grow under the rug and one day spill out all at once.',
    ),
    soft: l(
      'Sevgi göstermek bu ilişkide kendiliğinden işleyen bir alışkanlık; iltifatlar, küçük hediyeler ve dokunuşlar ortak kimliğinizin parçası. Bir cumartesiyi hiçbir plan yapmadan film, yemek ve uzun bir kahveyle geçirmek ikinize de yetiyor. Konfor o kadar hoş ki sizi zorlayan hedefler koymayı ihmal edebilir ve yıllar sonra “biz aslında birlikte ne yaptık?” diye sorabilirsiniz.',
      'Showing love is an automatic habit here; compliments, small gifts and touch are part of your shared identity. A Saturday with no plans, just a film, food and a long coffee, is enough for both of you. The comfort is so pleasant that you may neglect goals that stretch you, and years later ask, “What did we actually do together?”',
    ),
    hard: l(
      'İlişkinin ne için var olduğu ile size neyin keyif verdiği farklı yönlere çekiyor; romantizm ile hedefler arasında sürekli bir pazarlık dönüyor. Doğum günü için pahalı bir akşam yemeği mi yoksa ev için birikim mi tartışması yalnızca para kavgası değil, ilişkinin önceliği üzerine bir kavga. Biriniz sevgiyi keyifte, diğeriniz ortak amaçta aradığında karşı tarafın tavrını “sevgisizlik” diye okumak kolay ama yanlış.',
      'What the relationship is for and what gives you pleasure pull in different directions; there is a constant bargain between romance and goals. A pricey birthday dinner versus saving for a home isn’t just a money fight, it is a fight about what the relationship puts first. When one of you looks for love in pleasure and the other in a shared purpose, it is easy, and wrong, to read the other’s stance as not caring.',
    ),
  },
  'sun|mars': {
    conj: l(
      'Bu ilişki harekete geçmek için var; birlikteyken daha cesur, daha hızlı ve daha istekli oluyorsunuz. Spora başlamak, bir işe girişmek ya da gece yarısı arabaya atlayıp yola çıkmak beş dakikada kararlaştırılıyor ve yataktaki çekim de aynı hızda yanıyor. Aynı ateş öfkeyi de besliyor; kavgalarınız kısa ama sert ve bir noktadan sonra kimin başlattığı önemini yitiriyor.',
      'This relationship exists to make things happen; together you become bolder, faster and hungrier. Starting a sport, launching a venture or jumping in the car at midnight gets decided in five minutes, and the pull in bed burns just as fast. The same fire feeds anger too; your fights are short but harsh, and past a point nobody cares who started it.',
    ),
    soft: l(
      'Ortak yönünüz ile enerjiniz aynı tarafa bakıyor; bir şeyi birlikte istediğinizde onu yapmaya gücünüz yetiyor. Taşınma günü kutular kimse söylenmeden taşınıyor, bir proje başladığında ikiniz de kolları sıvıyorsunuz. Kolayca harekete geçtiğiniz için durup “bunu gerçekten istiyor muyuz?” diye sormayı atlıyor, bazen yanlış bir hedefe büyük bir verimle koşuyorsunuz.',
      'Your shared direction and your drive point the same way; when you both want something, you have the strength to do it. On moving day the boxes get carried without a single complaint, and when a project starts you both roll up your sleeves. Because action comes so easily, you skip asking “Do we really want this?” and sometimes run very efficiently toward the wrong goal.',
    ),
    hard: l(
      'Ortak yön ile ikinizin istekleri çarpışıyor; ilişkide kimin önden gideceği sorusu hiçbir zaman tam kapanmıyor. Basit bir hafta sonu planı bile “hep senin dediğin oluyor” cümlesine varabiliyor ve kavganın ardından gelen yakınlaşma da bir o kadar yoğun oluyor. Kavga ile tutkuyu birbirine karıştırmaya başlarsanız sakin dönemler size sıkıcı gelir ve gerginliği farkında olmadan kendiniz üretirsiniz.',
      'Your shared direction and your individual wants collide; the question of who leads is never fully settled. Even a simple weekend plan can end in “It’s always your way,” and the making up after the fight is just as intense. If you start confusing fighting with passion, calm stretches will bore you and you will create the tension yourselves without noticing.',
    ),
  },
  'sun|jupiter': {
    conj: l(
      'Bu ilişki büyümek için var; birlikteyken daha iyimser, daha cömert ve hayattan daha fazlasını isteyen iki kişiye dönüşüyorsunuz. Yurt dışı planları, büyük ev hayalleri ya da “bir gün kendi işimizi kurarız” sohbetleri sofranızdan eksik olmuyor. Her şey büyük göründüğünde fatura da büyüyor; harcamalar, verilen sözler ve beklentiler kolayca kontrolden çıkabiliyor.',
      'This relationship exists to grow; together you turn into two people who are more hopeful, more generous and want more from life. Plans abroad, dreams of a big house or “one day we’ll start our own business” talks are always on your table. When everything looks big, so does the bill; spending, promises and expectations can easily get out of hand.',
    ),
    soft: l(
      'İyi niyet ve şans bu bağı kolayca taşıyor; ilişkinin amacı ile gelişme isteğiniz birbirini besliyor. Biriniz bir kurstan ya da yeni bir iş fırsatından bahsettiğinde diğerinizin ilk cevabı “neden olmasın” oluyor ve aileler de çoğu zaman bu çifti seviyor. Her şey yolunda gittiği için disiplin geliştirmeye pek zorlanmıyorsunuz, bu yüzden ilk ciddi kriz beklediğinizden ağır gelebilir.',
      'Goodwill and luck carry this bond easily; what the relationship is for and your urge to grow feed each other. When one of you mentions a course or a new job offer, the other’s first answer is “Why not?”, and families usually like this couple. Because things go well, you are rarely pushed to build discipline, so the first serious crisis may hit harder than you expect.',
    ),
    hard: l(
      'İlişkinin kim olduğu ile ne kadar büyümek istediği uyuşmuyor; hep daha fazlasına uzanan bir hayal ve ona yetişemeyen bir gerçeklik var. Kredi kartı ekstresi geldiğinde ya da söz verilen tatil yine ertelendiğinde hayal kırıklığı sessizce birikiyor. Abartı bu ilişkinin hem yakıtı hem zaafı; gerçekçi bir plan yapmadığınız sürece her ortak hayal, sonradan küçük bir ihanet gibi hatırlanıyor.',
      'Who the relationship is and how big it wants to get don’t match; there is a dream that always reaches for more and a reality that can’t keep up. When the credit card statement arrives or the promised holiday is postponed again, disappointment piles up quietly. Excess is both this relationship’s fuel and its weak spot; without a realistic plan, every shared dream is later remembered as a small betrayal.',
    ),
  },
  'sun|saturn': {
    conj: l(
      'Bu bağ sorumluluk üzerine kurulu; ilişkinin amacı birlikte dayanmak ve uzun vadede bir şey inşa etmek. Faturalar, aile yükümlülükleri ya da ortak bir kredi sizi birbirinize romantik anlardan daha sıkı bağlayabiliyor. Görev duygusu ağır bastıkça neşe ikinci plana düşüyor ve birlikte olmanın keyfini değil, yalnızca gerekliliğini yaşamaya başlayabilirsiniz.',
      'This bond is built on responsibility; the relationship exists to endure together and build something for the long run. Bills, family obligations or a joint loan can tie you more tightly than romantic moments ever do. As duty takes over, joy slips to second place, and you may start living the necessity of being together rather than the pleasure of it.',
    ),
    soft: l(
      'İlişkinin kimliği ile sabır ve dayanıklılık birbirini destekliyor; zaman geçtikçe bu bağ zayıflamak yerine sağlamlaşıyor. Zor bir ayda kimse panik yapmıyor, bütçe oturup hesaplanıyor ve işler sırasıyla hallediliyor. Bu güvenilirlik zaman zaman duygusal bir mesafe gibi hissedilebilir; sağlam bir ortaklık kurmuşken birbirinize sarılmayı unutabilirsiniz.',
      'The relationship’s identity and its patience and staying power support each other; with time this bond gets sturdier instead of weaker. In a hard month nobody panics, the budget gets worked out and things are handled in order. That reliability can sometimes feel like emotional distance; having built a solid partnership, you may forget to simply hold each other.',
    ),
    hard: l(
      'İlişkinin istedikleri ile korkuları arasında süregelen bir sınav var; ne zaman ileri bir adım atılacak olsa bir engel, bir gecikme ya da bir şüphe beliriyor. Nişan, taşınma ya da aileyle tanıştırma gibi kararlar aylarca ertelenebiliyor ve konu her gündeme geldiğinde hava bir anda soğuyor. Bu ilişki ya zamanla çelikleşir ya da yorgunluktan söner; aradaki fark, korkuyu dile getirip getirmediğinizde yatıyor.',
      'There is an ongoing test between what the relationship wants and what it fears; whenever a step forward is due, an obstacle, a delay or a doubt shows up. Decisions like an engagement, moving in or meeting the family can be put off for months, and every time the topic comes up the air turns cold. This relationship either hardens into steel over time or burns out from fatigue; the difference lies in whether you put the fear into words.',
    ),
  },
  'sun|uranus': {
    conj: l(
      'Bu ilişki özgürlük için var; sıradan bir çift olmak ikinize de dar geliyor ve kuralları kendiniz yazmak istiyorsunuz. Ayrı evlerde yaşamak, plansız seyahatler ya da çevrenizin bir türlü anlamadığı bir düzen size gayet doğal geliyor. İstikrar sıkıcı geldiği için ani kopuşlara ve geri dönüşlere yatkınsınız; her ayrılık özgürlük gibi görünse de bazen yalnızca yüzleşmekten kaçmaktır.',
      'This relationship exists for freedom; being an ordinary couple feels too narrow for both of you, and you want to write your own rules. Living in separate homes, unplanned trips or an arrangement your friends never quite understand all feel natural to you. Since stability feels dull, you are prone to sudden breaks and comebacks; every split may look like freedom, but sometimes it is just avoiding a confrontation.',
    ),
    soft: l(
      'İlişki yenilikle besleniyor; birlikte yeni şeyler denemek bağınızı sarsmak yerine güçlendiriyor. Bir gün aniden başka bir şehirde hafta sonu geçirmeye karar vermek ya da hobi değiştirmek tartışma konusu bile olmuyor. Birbirinize alan tanımak bu kadar kolay olduğu için uzaklaşmayı da fark etmeyebilirsiniz; özgürlük bir gün sessiz bir kopukluğa dönüşebilir.',
      'The relationship feeds on novelty; trying new things together strengthens the bond instead of shaking it. Suddenly deciding to spend the weekend in another city or switching hobbies doesn’t even count as a discussion. Because giving each other space is so easy, you may not notice drifting apart either; freedom can one day turn into a quiet disconnection.',
    ),
    hard: l(
      'İlişkinin kimliği ile özgürlük ihtiyacı çatışıyor; bağlanmak ile kaçmak arasında gidip gelen bir ritim var. Her şey yolunda giderken biriniz ansızın “biraz alana ihtiyacım var” diyebiliyor ya da sıradan bir tartışma hiç beklenmedik bir anda ayrılık konuşmasına dönüyor. Bu gelgitler tutku gibi hissettirse de güveni aşındırır; ne kadar özgür kalmak istediğinizi dürüstçe konuşmadan istikrar gelmez.',
      'The relationship’s identity and its need for freedom clash; there is a rhythm that swings between committing and bolting. With everything going fine, one of you may suddenly say “I need some space,” or an ordinary argument turns into a breakup talk out of nowhere. These ups and downs may feel like passion, but they wear down trust; stability won’t come until you talk honestly about how much freedom you each want.',
    ),
  },
  'sun|neptune': {
    conj: l(
      'Bu bağ bir rüya gibi başlamış olabilir; ilişkinin amacı sizi sıradan hayatın ötesine taşıyan bir şey bulmak. Birlikte müzik dinlerken, deniz kenarında ya da manevi bir sohbette “biz başkayız” hissi güçleniyor. İdealize edilen bir ilişki gerçek sorunları görmekte zorlanır; bir hatayı romantik bir hikâyeyle örtmek burada çok kolay.',
      'This bond may have started like a dream; the relationship exists to find something that lifts you beyond ordinary life. Listening to music together, by the sea or in a spiritual conversation, the feeling that “we’re different” grows. An idealised relationship struggles to see real problems; here it is all too easy to cover a mistake with a romantic story.',
    ),
    soft: l(
      'İlişkiye şefkat ve sezgi kolayca akıyor; söylenmeden anlamak bu bağın doğal dili. Biriniz yorgun döndüğünde diğeriniz sormadan çayı koyuyor, kötü bir haberi birbirinizin yüzünden okuyorsunuz. Sezgiye bu kadar güvenmek net konuşmayı tembelleştirir; varsayımlar birikip bir gün “beni hiç tanımamışsın” cümlesine dönüşebilir.',
      'Compassion and intuition flow easily into this relationship; understanding without words is its natural language. When one of you comes home tired, the other puts the kettle on without asking, and you read bad news on each other’s faces. Relying this much on intuition makes clear talk lazy; assumptions can pile up until one day they become “You never really knew me.”',
    ),
    hard: l(
      'İlişkinin ne olduğu ile ne olduğuna inanmak istediğiniz arasında bir sis var; gerçek ile hayal sık sık yer değiştiriyor. Söz verilen planlar belirsizleşiyor, para ya da zaman konusunda kim ne yaptı sorusu bulanıklaşıyor ve kimse net bir cevap vermiyor. Kırgınlığı söylemek yerine fedakârlık yapmak bu ilişkide kurban rolünü besler; sizi kurtaracak şey netlik, daha fazla anlayış değil.',
      'There is a fog between what the relationship is and what you want to believe it is; reality and fantasy keep trading places. Promised plans go vague, who did what with money or time gets blurry, and nobody gives a straight answer. Sacrificing instead of naming the hurt feeds the victim role here; what will save you is clarity, not more understanding.',
    ),
  },
  'sun|pluto': {
    conj: l(
      'Bu ilişki dönüştürmek için var; birlikte olmak ikinizi de geri dönülmez biçimde değiştiriyor. Birbirinizin geçmişini, korkularını ve sırlarını bilmek bağın temel taşı; yüzeysel başlayan bir akşam bile derin bir konuşmaya dönüyor. Bu yoğunluk kontrol ihtiyacını da doğuruyor; birbirinizin telefonunu, arkadaşlarını ya da kararlarını izleme eğilimi ilişkiyi boğabilir.',
      'This relationship exists to transform; being together changes both of you in ways you can’t undo. Knowing each other’s past, fears and secrets is the cornerstone of the bond; even an evening that starts light ends in a deep conversation. That intensity breeds a need for control too; a tendency to monitor each other’s phones, friends or decisions can suffocate the relationship.',
    ),
    soft: l(
      'Derinlik bu ilişkiye zarar vermeden işliyor; zor dönemlerden birlikte geçtikçe bağınız daha da güçleniyor. Bir kayıptan ya da işten çıkarılmanın ardından ikiniz de kaçmak yerine kalıyorsunuz ve bu güven sessiz bir güç gibi hissediliyor. Yoğunluğa alıştığınız için hafif, sıradan günler size boş gelebilir ve farkında olmadan dram aramaya başlayabilirsiniz.',
      'Depth works in this relationship without doing damage; every hard stretch you get through together makes the bond stronger. After a loss or a layoff, both of you stay instead of running, and that trust feels like a quiet power. Because you are used to intensity, light ordinary days can feel empty, and you may start looking for drama without realising it.',
    ),
    hard: l(
      'İlişkinin kimliği ile güç dengesi arasında bir mücadele var; kimin karar verdiği ve kimin boyun eğdiği sorusu hep gündemde. Bir tartışma kolayca iktidar savaşına dönüyor, küslükler günlerce sürüyor ve sessizlik bazen bir silah gibi kullanılıyor. Biriniz kazandığında ilişki kaybediyor; kontrolü bırakmak ölüm gibi hissettirse de bu bağın yaşaması tam olarak buna bağlı.',
      'There is a struggle between the relationship’s identity and its balance of power; who decides and who gives in is always on the agenda. An argument easily becomes a power war, silent treatments last for days, and silence is sometimes used as a weapon. When one of you wins, the relationship loses; letting go of control may feel like dying, but this bond’s survival depends on exactly that.',
    ),
  },
  'moon|mercury': {
    conj: l(
      'Duygular ile kelimeler bu ilişkide iç içe; ne hissettiğinizi hemen konuşmak ikinize de rahatlama veriyor. Gün sonunda telefonda saatlerce o günün en küçük ayrıntılarını anlatmak sizin için bir tür sarılma. Her duygu anında konuşulunca sakinleşmesine fırsat kalmıyor ve küçük bir kırgınlık uzun bir analiz seansına dönüşebiliyor.',
      'Feelings and words are intertwined here; saying what you feel right away is a relief for both of you. Spending hours on the phone at the end of the day going over its tiniest details is your version of a hug. When every feeling gets talked through instantly, it never gets the chance to settle, and a small hurt can turn into a long analysis session.',
    ),
    soft: l(
      'Evdeki hava ile konuşma tarzınız birbirine uyuyor; duygusal konuları dile getirmek size korkutucu gelmiyor. Bir anlaşmazlık olduğunda mutfakta birlikte yemek yaparken lafı dolandırmadan konuşup çözmek size kendiliğinden geliyor. Kolay konuştuğunuz için duygularınızı fazla mantıklaştırabilirsiniz; bazen bir derdi çözmek değil, yalnızca dinlemek gerekiyor.',
      'The mood at home and the way you talk fit each other; voicing emotional topics doesn’t scare you. When you disagree, talking it out plainly while cooking together in the kitchen comes naturally. Because talking is easy, you may over-rationalise your feelings; sometimes a worry needs listening, not solving.',
    ),
    hard: l(
      'Hissettikleriniz ile söyledikleriniz arasında bir kopukluk var; duygusal bir anı kelimelere dökmeye çalıştıkça birbirinizi yanlış anlıyorsunuz. Biriniz teselli beklerken diğeriniz çözüm önerisi sunuyor ya da kısa bir mesaj soğuk bir tavır gibi okunuyor. Duygusal meseleleri yazışarak çözmeye çalıştığınız sürece tartışmalar büyüyor; bu ilişkide önemli konuşmaların yüz yüze yapılması gerekiyor.',
      'There is a disconnect between what you feel and what you say; the more you try to put an emotional moment into words, the more you misread each other. One of you wants comfort while the other offers a fix, or a short text reads like a cold shoulder. As long as you try to settle emotional matters over text, the arguments grow; in this relationship the important conversations need to happen face to face.',
    ),
  },
  'moon|venus': {
    conj: l(
      'Sevgi ve güven bu ilişkide aynı kaynaktan geliyor; birlikte olmak ikinize de yuvada olmak gibi hissettiriyor. Kanepede battaniyenin altında film izlemek ya da birbirinize sevdiğiniz yemeği yapmak bağınızın en güçlü ifadesi. Rahatlık o kadar tatlı ki ilişki yerinde saymaya başlayabilir ve tutku yerini zamanla ev arkadaşlığına bırakabilir.',
      'Love and safety come from the same source here; being together feels like being home for both of you. Watching a film under a blanket on the sofa or cooking each other’s favourite meal is the strongest expression of your bond. The comfort is so sweet that the relationship can start to stand still, and passion may slowly give way to being flatmates.',
    ),
    soft: l(
      'Şefkat ile romantizm bu bağda zahmetsizce birleşiyor; birbirinize iyi bakmak ikiniz için de doğal. Hasta yatarken getirilen bir kâse çorba ya da kötü bir günün sonunda masada bekleyen bir çikolata ilişkinin gündelik dili. Hep hoş olmaya çalışmak bazı hayal kırıklıklarını yutmanıza yol açabilir ve söylenmeyen küçük sorunlar yıllar içinde mesafe yaratabilir.',
      'Tenderness and romance blend effortlessly in this bond; looking after each other is natural for you both. A bowl of soup brought to bed when one of you is ill, or a chocolate waiting on the table after a bad day, is the everyday language of this relationship. Always trying to be pleasant can make you swallow some disappointments, and small unspoken issues can build distance over the years.',
    ),
    hard: l(
      'Duygusal ihtiyaçlar ile romantik beklentiler bu ilişkide farklı şeyler istiyor; birinizin güven aradığı yerde diğeriniz heyecan arıyor olabilir. Bir akşam planı yapılırken biriniz evde kalmak isterken diğeriniz dışarı çıkmak istiyor ya da eğlenceye harcanan para evin güvencesi adına bir tartışmaya dönüşüyor. Sevgi dilleriniz farklı; birbirinizi kendi dilinizle sevip aynı dilde karşılık beklediğiniz sürece ikiniz de sevilmediğinizi düşüneceksiniz.',
      'Emotional needs and romantic expectations want different things here; where one of you looks for safety, the other may be looking for excitement. Planning an evening, one wants to stay in while the other wants to go out, or money spent on fun turns into an argument about the household’s security. Your love languages differ; as long as you love each other in your own language and expect a reply in the same one, you will both feel unloved.',
    ),
  },
  'moon|mars': {
    conj: l(
      'Duygular bu ilişkide hızlı ve ateşli; hissedilen şey anında eyleme dönüşüyor. Bir anlık kırgınlık kapı çarpmaya, ardından gelen barışma tutkulu bir yakınlaşmaya dönüşebiliyor. Duygusal güven ile öfke aynı odada yaşadığı için evdeki gerginlik kolayca tırmanıyor ve sakin kalmak ikinize de zor geliyor.',
      'Feelings in this relationship are fast and hot; what is felt turns into action immediately. A moment of hurt can become a slammed door, and the making up afterwards can become passionate closeness. Because emotional safety and anger live in the same room, tension at home escalates easily and staying calm is hard for you both.',
    ),
    soft: l(
      'Duygular ile istek birbirini destekliyor; ilişkide koruyuculuk ve tutku dengede duruyor. Biriniz zor bir gün geçirdiğinde diğeriniz hemen harekete geçiyor; bir sorun halloluyor, bir yemek söyleniyor ya da birlikte yürüyüşe çıkılıyor. Hep bir şey yaparak teselli etmek, yalnızca yan yana oturmanın yeteceği anları atlamanıza neden olabilir.',
      'Feelings and desire support each other; protectiveness and passion are in balance. When one of you has a hard day, the other springs into action: a problem gets sorted, food gets ordered, or you head out for a walk together. Always comforting by doing something can make you skip the moments when simply sitting side by side would be enough.',
    ),
    hard: l(
      'Ev huzuru ile ham istek bu ilişkide çarpışıyor; duygular incindiğinde savunma hemen saldırıya dönüşüyor. Bulaşık, aile ziyareti ya da geç kalmak gibi küçük konular bile ağır cümlelerin kurulduğu kavgalara varabiliyor. Öfkeyle söylenen sözler bu ilişkide uzun süre hatırlanıyor; kavga biçiminizi değiştirmezseniz evin kendisi gergin bir yere dönüşür.',
      'Domestic peace and raw desire collide here; when feelings get hurt, defence turns straight into attack. Even small things like the dishes, a family visit or running late can end in fights where heavy words get said. Words spoken in anger are remembered for a long time in this relationship; if you don’t change how you fight, home itself becomes a tense place.',
    ),
  },
  'moon|jupiter': {
    conj: l(
      'Bu ilişki duygusal cömertlikle dolu; birlikteyken ikiniz de daha korunmuş ve daha iyimser hissediyorsunuz. Kalabalık sofralar, kapıdan eksik olmayan misafirler ve büyük kutlamalar evinizin doğal hali olabilir. Duygusal bolluk sınır koymayı zorlaştırıyor; ailelere, arkadaşlara ya da birbirinize fazlasını verip sonra tükenmiş hissedebilirsiniz.',
      'This relationship overflows with emotional generosity; together you both feel more protected and more hopeful. Crowded dinner tables, a steady stream of guests and big celebrations may be your home’s natural state. That emotional abundance makes boundaries hard; you may give too much to family, friends or each other and then feel drained.',
    ),
    soft: l(
      'Güven ve iyimserlik bu ilişkiyi kolayca taşıyor; zor bir dönemde bile bir şekilde iyi olacağına inanıyorsunuz. Taşınma ya da işten ayrılma gibi bir değişiklikte evdeki hava bozulmuyor, birbirinizi neşelendirmenin yolunu hep buluyorsunuz. İyimserlik sorunları erteleme bahanesine dönüşebilir; her şeyin kendiliğinden düzeleceğine güvenmek bazen pahalıya patlıyor.',
      'Trust and optimism carry this relationship easily; even in a hard spell you believe it will somehow be fine. A move or leaving a job doesn’t spoil the mood at home, and you always find a way to cheer each other up. Optimism can become an excuse to postpone problems; trusting that everything will sort itself out sometimes costs you dearly.',
    ),
    hard: l(
      'Evdeki konfor ile daha fazlasını isteme hali birbirini aşıyor; duygusal ihtiyaçlar ölçüsüz bir büyüme arzusuyla karışıyor. Ev alışverişi, yeme içme ya da hediyeleşme gibi konularda sınır koymak zorlaşıyor ve bir süre sonra hepsinin faturası birden geliyor. Sevgiyi bollukla ölçtüğünüz sürece daha azıyla yetinmek zorunda kaldığınız gün ilişki de sarsılır.',
      'Comfort at home and the urge for more keep outgrowing each other; emotional needs get tangled with an unchecked hunger to expand. Setting limits on home shopping, eating out or gift-giving gets hard, and after a while the bill for all of it arrives at once. As long as you measure love by abundance, the day you have to make do with less, the relationship shakes too.',
    ),
  },
  'moon|saturn': {
    conj: l(
      'Duygular bu ilişkide ciddiye alınıyor ama temkinle; sevgi gösterilmeden önce güvenin kanıtlanması gerekiyor. Sarılmaktan çok sorumluluk alarak seviyorsunuz; faturayı ödemek ya da arabayı tamire götürmek bu ilişkideki şefkatin biçimi. Duygusal soğukluk zamanla olağan hale gelebilir ve biriniz yalnız hissetmeye başladığında bunu söylemek giderek zorlaşır.',
      'Feelings are taken seriously here, but cautiously; trust has to be proven before affection is shown. You love by taking responsibility more than by hugging; paying the bill or taking the car to the garage is how care looks in this relationship. Emotional coolness can become normal over time, and when one of you starts feeling lonely, saying so gets harder and harder.',
    ),
    soft: l(
      'Duygusal sadakat ve istikrar bu ilişkinin dokusunda var; zaman geçtikçe birbirinize daha çok güveniyorsunuz. Zor bir kış, maddi sıkıntı ya da ailevi bir kriz sizi dağıtmak yerine birbirinize yaklaştırıyor. Bu sağlamlık kendiliğindenliği köreltebilir; her şey öngörülebilir olduğunda ilişki güvenli ama renksiz hissettirebilir.',
      'Emotional loyalty and steadiness are woven into this relationship; as time passes you trust each other more. A hard winter, money trouble or a family crisis pulls you closer instead of scattering you. That solidity can dull spontaneity; when everything is predictable, the relationship may feel safe but colourless.',
    ),
    hard: l(
      'Evdeki duygusal ihtiyaç ile sorumluluk yükü çatışıyor; şefkat istendiği anda soğuk bir mesafeyle karşılaşılıyormuş gibi hissediliyor. Aile ziyaretleri, ev işleri ya da bütçe konuşmaları sırasında “beni hiç anlamıyorsun” hissi derinleşiyor. Duygularınızı korumak için ördüğünüz duvarlar ilişkiyi de dışarıda bırakıyor; birbirinizin yanında savunmasız kalmayı öğrenmedikçe sıcaklık geri gelmez.',
      'Emotional need at home and the weight of responsibility clash; the moment tenderness is asked for, it seems to meet a cold distance. During family visits, chores or budget talks, the feeling of “you never understand me” deepens. The walls you build to protect your feelings shut the relationship out too; until you learn to be defenceless around each other, the warmth won’t come back.',
    ),
  },
};
