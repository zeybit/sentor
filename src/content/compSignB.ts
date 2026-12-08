// Kompozit harita: arzu, büyüme, sınav ve güç temalarının burçlara göre tonu; ayrıca kompozit yükselen metinleri
const l = (tr: string, en: string) => ({ tr, en });
export const COMP_SIGN_B: Record<string, Record<number, { tr: string; en: string }>> = {
  mars: {
    0: l(
      'Aranızdaki arzu da öfke de ısınma turu olmadan, ilk saniyede ateşlenir. Anahtarı kimin unuttuğu yüzünden kapı çarpılır, on dakika sonra aynı koridorda gülerek barışırsınız. Her şey hızlı başladığı için “biraz bekleyelim” diyen taraf soğuk ilan edilir ve sabırsızlık zamanla ikinizin de ortak huyu olur.',
      'Desire and anger between you both ignite in the first second, with no warm-up. A door gets slammed over who forgot the keys, and ten minutes later you’re laughing and making up in the same hallway. Because everything starts fast, whoever says “let’s wait a bit” gets labelled cold, and impatience slowly becomes a habit you share.'
    ),
    1: l(
      'İstek ikinizde yavaş, bedensel ve inatçı akar; öfke ise patlamaz, birikir. Bir pazar sabahı yataktan öğlene kadar çıkmazsınız ama koltuğun yeri konusundaki tartışma haftalarca kimse geri adım atmadan sürer. İnat bir duvara dönüştüğünde günlerce kibar ama donuk bir ateşkeste yaşayabilirsiniz ve bunu barış sanırsınız.',
      'Wanting flows slowly, physically and stubbornly in you two; anger doesn’t explode, it piles up. One Sunday morning you don’t leave the bed until noon, yet the argument about where the sofa goes runs for weeks with neither of you backing down. When stubbornness hardens into a wall, you can live for days in a polite, frozen truce and mistake it for peace.'
    ),
    2: l(
      'Arzunuz kelimelerden, takılmalardan ve mesajlardan beslenir; öfkeniz de iğneli bir espriye dönüşür. Gün içinde iş arasında yazışarak flört edersiniz, akşam bir film yorumu birden keskin bir münazaraya döner. Sorunu yapmak yerine saatlerce konuşabilirsiniz ve zekice atılan laflar şakaymış gibi geçse de iz bırakır.',
      'Your desire feeds on words, teasing and texts, and your anger turns into a barbed joke. You flirt by message between meetings, and in the evening a take on a film suddenly becomes a sharp debate. You can talk about a problem for hours instead of acting on it, and the clever jabs leave marks even when they pass as humour.'
    ),
    3: l(
      'İstek ancak kendinizi güvende hissettiğinizde açılır, öfke ise doğrudan değil yan yollardan çıkar. Biriniz kırıldığında “bir şey yok” deyip dolap kapaklarını biraz sert kapatır, diğeri de mutfaktaki gerginliği okumaya çalışır. Adı konmayan kırgınlıklar sessiz bir küslük olarak evde dolaşır ve yakınlaşma isteği de onunla birlikte geri çekilir.',
      'Desire only opens up when you both feel safe, and anger comes out sideways rather than straight. When one of you is hurt, they say “nothing’s wrong” while closing the cupboards a little too hard, and the other tries to read the tension in the kitchen. Hurts that never get named wander the house as silent sulking, and the wish for closeness retreats along with them.'
    ),
    4: l(
      'Arzunuz hayranlık görmek ister; ilk adımı atmak da gösterişli, cömert bir jestle olur. Birbiriniz için özenle giyinir, sürpriz yemekler hazırlarsınız ama bir davette biriniz görmezden gelindiğini hissedince eve dönüş yolu gerilir. Kavgaların çoğu gururla ilgilidir ve önce özür dileyen kendini kaybetmiş sayar.',
      'Your desire wants to be admired, and taking the first step comes as a showy, generous gesture. You dress up for each other and stage surprise dinners, but when one of you feels ignored at a party, the ride home turns tense. Most fights are about pride, and whoever apologises first feels like they lost.'
    ),
    5: l(
      'İstek ikinizde bir şeyler yapmak, düzeltmek ve hizmet etmek olarak görünür; öfke ise eleştiriye bürünür. Biriniz sevgisini diğerinin dağınık çekmecesini düzenleyerek gösterir, karşı taraf bunu bir saldırı gibi okur. Doğrudan kızmak yerine kusur bulmak alışkanlığa döner ve yakınlık bile bir performans değerlendirmesi havasına girebilir.',
      'Wanting shows up in you two as doing, fixing and being useful, while anger dresses itself as criticism. One of you shows love by reorganising the other’s messy drawer, and the other reads it as an attack. Fault-finding replaces honest anger, and even intimacy can start to feel like a performance review.'
    ),
    6: l(
      'Arzunuz cazibe ve incelikle akar, öfkeyse mümkün olduğunca ortalıktan kaldırılır. Bir restoranda karar vermek yirmi dakikalık “sen nereyi istersen” trafiğine döner. Çıkmayan kavgalar ortadan kalkmaz, soğuk bir mesafe olarak geri gelir ve ilk adımı kimse atmadığı için tutku da bekleme odasında kalır.',
      'Your desire flows through charm and tact, and anger gets cleared off the table whenever possible. Choosing a restaurant becomes twenty minutes of “wherever you like.” Fights that never happen don’t disappear, they come back as cool distance, and since nobody makes the first move, passion waits in the lobby too.'
    ),
    7: l(
      'İstek de öfke de ikinizde ya hep ya hiç yoğunluğundadır ve hafızası uzundur. Kalabalık bir odada tek bir bakış yeterlidir, ama bulaşık tartışmasının ortasında iki yıl önceki bir kırgınlık birden masaya konur. Kıskançlık ve kin kolay birikir; yakınlığın bir pazarlık kozu olarak kullanılması en tehlikeli alışkanlığınızdır.',
      'Desire and anger both run at all-or-nothing intensity in you two, and both have long memories. One look across a crowded room is enough, yet in the middle of an argument about the dishes a hurt from two years ago lands on the table. Jealousy and grudges pile up easily, and using intimacy as a bargaining chip is your most dangerous habit.'
    ),
    8: l(
      'Arzunuz macera ister; öfkeniz dobra çıkar ve çabuk söner. Gece yarısı bir anda yol tatili planlanır, ertesi gün biriniz diğerinin ailesi hakkında acımasızca dürüst bir cümle kurar. Rutin tutkuyu hızla söndürür ve “sadece doğruyu söyledim” savunması, açtığı yarayı kapatmaya yetmez.',
      'Your desire craves adventure, and your anger comes out blunt and burns out fast. A road trip gets booked on impulse at midnight, and the next day one of you says something brutally honest about the other’s family. Routine kills passion quickly, and “I was only being honest” is never enough to close the wound it opens.'
    ),
    9: l(
      'İstek disiplinli ve hedef odaklı akar, öfke ise kontrol altında tutulur. Ev tadilatını bir tabloyla planlarsınız ve yoğun bir haftadan sonra yakınlık bile takvime bir madde olarak girer. Hırs zamanla tutkuyu yer, kavgalarda da sesini yükseltmek yerine buz gibi bir resmiyete geçersiniz.',
      'Desire runs disciplined and goal-driven, and anger is kept under control. You plan the renovation with a spreadsheet, and after a busy week even intimacy becomes an item in the calendar. Ambition gradually eats into passion, and in fights you don’t raise your voices, you switch to an icy formality instead.'
    ),
    10: l(
      'Arzunuz alışılmadık olana ve özgürlüğe çekilir; öfke ise mesafeli bir mantıkla ifade edilir. Kavga sakin argümanlarla yürür, biriniz “biraz hava alacağım” deyip çıkar ve bir çözüm önerisiyle döner. Tutku isteyen taraf zaman zaman bir sevgiliyle değil bir kurulla konuştuğunu hisseder.',
      'Your desire is drawn to the unconventional and to freedom, and anger gets expressed through detached logic. Fights run on calm arguments, one of you says “I need some air,” leaves, and comes back with a proposed solution. The one who wants passion sometimes feels they’re talking to a committee rather than a lover.'
    ),
    11: l(
      'İstek ikinizde romantik, akışkan ve biraz rüya gibidir; öfke ise ya erir ya da sızar. Yağmurlu bir akşam müzikle uzayıp gider, ama başka bir gün biriniz kavga etmek yerine boyun eğer ve sonra banyoda sessizce ağlar. Ne istediğinizi açıkça söylemediğinizde ilk adım ortada kaybolur ve biriken kırgınlık mağduriyet olarak geri döner.',
      'Wanting is romantic, fluid and a little dreamlike in you two, while anger either dissolves or leaks. A rainy evening stretches out with music, but on another day one of you gives in instead of fighting and later cries quietly in the bathroom. When you don’t say plainly what you want, initiative gets lost in between, and the stored-up hurt returns as victimhood.'
    ),
  },
  jupiter: {
    0: l(
      'Bağınız birlikte cesaret gerektiren yeni işlere atıldıkça büyür. Bir akşam yemeğinde birlikte maratona yazılmaya ya da ufak bir iş kurmaya karar verip ertesi gün başvurusunu yaparsınız. Başlangıç heyecanı sizi o kadar besler ki yarım kalan projelerin listesi de ilişkinizle birlikte uzar.',
      'Your bond grows every time you throw yourselves into something new that takes nerve. Over one dinner you decide to sign up for a marathon or start a small business, and the next day you send in the application. The thrill of beginnings feeds you so well that the list of half-finished projects grows right alongside the relationship.'
    ),
    1: l(
      'İlişkiniz konforla, iyi yemekle ve birlikte edinilen güzel eşyalarla genişler. Pahalı ama unutulmaz akşam yemekleri ve “madem uyuyoruz, en iyisi olsun” diye alınan bir yatak sizin cömertlik dilinizdir. Rahatlık fazla tatlı geldiğinde harcamalar şişer ve kanepeden kalkmak ikiniz için de bir proje olur.',
      'Your relationship expands through comfort, good food and lovely things you acquire together. Expensive but unforgettable dinners and a mattress bought because “if we sleep on it, it should be the best” are your language of generosity. When comfort gets too sweet, spending swells and getting off the sofa becomes a project for both of you.'
    ),
    2: l(
      'Bağınız öğrendikçe, konuştukça ve çevreniz kalabalıklaştıkça büyür. Birbirinize podcast gönderir, kitap değiş tokuşu yapar, hafta sonu yakın kasabalara kısa kaçamaklar planlarsınız. Bir yandan da plan sayısı yapılan şeylerin sayısını geçer ve sohbetin bir kısmı başkalarının hayatı üzerine dedikoduya kayar.',
      'Your bond grows as you learn, talk and fill your circle with people. You send each other podcasts, swap books and plan short weekend escapes to nearby towns. Meanwhile the number of plans outruns the things you actually do, and some of the chatter slides into gossip about other people’s lives.'
    ),
    3: l(
      'İlişkiniz bir yuva kurdukça, besledikçe ve aile çevresini genişlettikçe büyür. Bayramlarda en kalabalık sofra sizin evinizde kurulur ve herkes bir tabak yemekle uğurlanır. Koruyuculuk taşınca ailenin ihtiyaçları ikinizi yutabilir ve çift olarak baş başa kalacak bir akşam bulmak zorlaşır.',
      'Your relationship grows as you build a home, feed people and widen the family circle. On holidays the most crowded table is at your place, and everyone leaves with a plate of leftovers. When protectiveness overflows, family needs can swallow you both, and finding an evening alone as a couple gets harder.'
    ),
    4: l(
      'Bağınız kutlamayla, yaratıcılıkla ve oyunla büyür; birlikte eğlenmek ilişkinin yakıtıdır. Doğum günü partileri sizin elinizden çıkar, hatta küçük bir yıldönümünü bile tema seçerek kutlarsınız. Gösteriş payı arttıkça para da imaja akar ve fotoğraflardaki parıltı evdeki yorgunluğu örtmeye başlar.',
      'Your bond grows through celebration, creativity and play; having fun together is what fuels the relationship. You’re the ones who throw the birthday parties, and you even give a small anniversary a theme. As the show-off share rises, money flows into image, and the sparkle in the photos starts to cover up the tiredness at home.'
    ),
    5: l(
      'İlişkiniz pratik yardımlaşmayla, ortak düzenlerle ve birbirinizin işine el atmakla büyür. Pazar günü haftanın yemeklerini birlikte hazırlar, birbirinizin özgeçmişini satır satır düzeltirsiniz. Cömertlik kolayca “seni düzelteyim” hâline gelir ve ne kadar iyileştirseniz de hiçbir şey yeterince iyi görünmez.',
      'Your relationship grows through practical help, shared routines and pitching in on each other’s work. On Sundays you prep the week’s meals together and edit each other’s CVs line by line. Generosity easily turns into “let me fix you,” and however much you improve things, nothing ever looks good enough.'
    ),
    6: l(
      'Bağınız ortaklıkla, sosyal hayatla ve güzelliğe gösterilen özenle büyür. Düğünlere ve davetlere ilk çağrılan çift sizsinizdir, evinizdeki her eşyayı da birlikte seçmişsinizdir. Herkesi memnun etmeye çalışırken takviminiz dolar, kendi aranızdaki anlaşmazlıklar da nezaket uğruna ertelenir.',
      'Your bond grows through partnership, social life and care for beautiful things. You’re the first couple invited to weddings and gatherings, and you chose every object in your home together. While trying to keep everyone happy your calendar fills up, and your own disagreements get postponed for the sake of politeness.'
    ),
    7: l(
      'İlişkiniz derinleştikçe, ortak kaynaklar birleştikçe ve birlikte atlatılan krizlerle büyür. Bir borcu birlikte kapattığınız ya da zor bir haberi birlikte göğüslediğiniz gece birbirinize daha çok bağlanırsınız. Yoğunluk da büyüdüğü için parayı ve hayatları çok hızlı birleştirmek, geri dönüşü zor bir bağımlılık yaratabilir.',
      'Your relationship grows as it deepens, as resources merge and through crises you get through together. The night you clear a debt together or absorb hard news side by side, you bind to each other more tightly. Because intensity grows too, merging money and lives too quickly can create a dependency that is hard to undo.'
    ),
    8: l(
      'Bağınız yolculuklarla, büyük sorularla ve özgürlük alanı tanındıkça büyür. Bavul daha boşaltılmadan bir sonraki rotayı konuşmaya başlarsınız. Büyük vaatler ve heyecanlı planlar gündelik hayatın sıkıcı işlerinden kaçmanın da yolu olabilir ve fatura ödeme günü kimse ortada olmaz.',
      'Your bond grows through travel, big questions and room for freedom. You start talking about the next destination before the suitcase is even unpacked. Big promises and exciting plans can also be a way to dodge the dull jobs of daily life, and on bill day nobody is around.'
    ),
    9: l(
      'İlişkiniz yavaş ama kalıcı biçimde, ev, birikim ve kariyer gibi somut şeyler kurdukça büyür. Ev için kumbara açar, beş yıllık bir planı mutfak masasında birlikte çizersiniz. Cömertlik karneyle dağıtılır ve sevinç “hedefe ulaşınca” diye sürekli ertelenir.',
      'Your relationship grows slowly but lastingly as you build tangible things like a home, savings and careers. You start a fund for a house and sketch a five-year plan together at the kitchen table. Generosity gets rationed, and joy keeps being postponed until “once we reach the goal.”'
    ),
    10: l(
      'Bağınız arkadaşlıklarla, ortak davalarla ve alışılmadık düzenlemelerle büyür. Eviniz sık sık arkadaşlarla dolar, hafta sonları birlikte gönüllü işlere katılırsınız. Grup büyüdükçe ikinize ait mahrem alan incelir ve baş başa bir akşam neredeyse tuhaf gelmeye başlar.',
      'Your bond grows through friendships, shared causes and unconventional arrangements. Your home is often full of friends, and on weekends you volunteer together. As the group grows, the private space that belongs to just you two thins out, and an evening alone starts to feel almost strange.'
    ),
    11: l(
      'İlişkiniz şefkatle, affetmeyle, sanatla ve anlam arayışıyla büyür. Sokakta gördüğünüz bir kediyi eve getirir, büyük bir kırgınlığı bile bir gecede bağışlarsınız. Sınırlar fazla eridiğinde hayal ve kaçış gerçeğin yerini alır, uzun dizi maratonları da yüzleşilmesi gereken konuların üstünü örter.',
      'Your relationship grows through compassion, forgiveness, art and a search for meaning. You bring home a cat you found on the street and forgive even a big hurt overnight. When boundaries melt too far, dreams and escape replace reality, and long binge-watching nights cover up the things you need to face.'
    ),
  },
  saturn: {
    0: l(
      'İlişkinizin sınavı birlikteyken kendiniz kalabilmek ve bağımsızlığı kaybetme korkusudur. Biriniz bir iş teklifine tek başına karar verdiğinde diğeri dışarıda bırakılmış hissederek günlerce mesafeli durur. Kimin yön vereceği konusundaki sessiz mücadele yorucudur, ama aşıldığında iki ayrı insanın birlikte durabildiğini kanıtlar.',
      'The test of your relationship is staying yourselves while together, and the fear is losing independence. When one of you decides on a job offer alone, the other feels left out and stays distant for days. The silent struggle over who sets the direction is exhausting, but once you get through it, it proves two separate people can stand together.'
    ),
    1: l(
      'İlişkinizin yükü para ve güvenlik üzerinden gelir; altta yatan korku yoksunluktur. Büyük bir alışverişin öncesinde bütçe uygulamasını açıp saatlerce hesap yaparsınız. Para konusundaki katılık sevgiyi bir alışverişe benzetebilir, ama sabrınız taş üstüne taş koyarak sağlam bir hayat kurar.',
      'Your relationship’s weight comes through money and security, and the fear underneath is scarcity. Before any big purchase you open the budget app and run numbers for hours. Rigidity around money can make love feel like a transaction, but your patience builds a solid life stone by stone.'
    ),
    2: l(
      'Sınavınız iletişimdir; yanlış anlaşılma korkusu ikinizin de dilini ağırlaştırır. Zor bir konuşmayı günlerce kafanızda prova eder, görülüp cevaplanmayan bir mesaj yüzünden bütün akşam tedirgin olursunuz. Söylenmeden bırakılan şeyler zamanla sertleşir; düzenli ve dürüst konuşmayı bir görev gibi sahiplendiğinizde ise en güvenilir yanınız olur.',
      'Your test is communication, and the fear of being misunderstood weighs down how you both speak. You rehearse a hard conversation in your heads for days and spend an entire evening uneasy over a message left on read. Things left unsaid harden over time, yet once you take on regular, honest talk as a duty, it becomes your most reliable strength.'
    ),
    3: l(
      'İlişkinizin sorumluluğu ev ve aile etrafında toplanır; korku duygusal olarak ihmal edilmektir. Aile ziyaretleri ve bayram sofraları keyiften çok yerine getirilmesi gereken bir görev gibi yaşanır. Ev bir yükümlülüğe dönüştüğünde sıcaklık içeride soğur, ama birbirinize gerçekten sığınak olmayı öğrendiğinizde bu bağ kolay sarsılmaz.',
      'Your relationship’s responsibilities gather around home and family, and the fear is being emotionally neglected. Family visits and holiday tables feel more like duties to fulfil than pleasures. When home turns into an obligation the warmth inside cools, but once you learn to be a real refuge for each other, the bond is hard to shake.'
    ),
    4: l(
      'Sınavınız neşe, oyun ve takdir görmek üzerinedir; altta özel olmama korkusu yatar. Yıldönümleri ya unutulur ya da kasıntı bir yemekle, zorunluluktan kutlanır. Eğlence bir göreve dönüştüğünde ilişki ağırlaşır, bilinçli olarak oyuna yer açtığınızda ise sevinciniz derin ve kalıcı olur.',
      'Your test is about joy, play and being appreciated, with a fear of not being special underneath. Anniversaries are either forgotten or marked out of obligation with a stiff dinner. When fun becomes a chore the relationship grows heavy, while deliberately making room for play gives you a joy that is deep and lasting.'
    ),
    5: l(
      'İlişkinizin yükü gündelik düzende, ev işlerinde ve sorumlulukların paylaşımındadır; korku kusurdur. Buzdolabında asılı bir iş bölümü çizelgesi kimin neyi aksattığının sessiz tutanağına dönüşür. İlişki bir işyeri gibi hissettirmeye başlayabilir ama birbirinize gösterdiğiniz bu güvenilirlik, kriz anında en çok işe yarayan şeydir.',
      'Your relationship’s weight sits in daily routines, chores and sharing responsibilities, and the fear is imperfection. A chore chart on the fridge turns into the silent minutes of who dropped which ball. The relationship can start to feel like a workplace, yet the reliability you show each other is exactly what helps most in a crisis.'
    ),
    6: l(
      'Sınavınız bağlılık ve adalettir; korkunuz dengenin bozulmasıdır. Kimin kaç kez bulaşık yıkadığını, kimin ailesine kaç kez gidildiğini kafanızda saymaya başlarsınız ve evlilik ya da taşınma kararı uzun süre bekletilir. Puan tutmak sevgiyi kemirir, ama gerçekten adil bir düzen kurduğunuzda ilişki uzun yıllar taşınabilir hâle gelir.',
      'Your test is commitment and fairness, and your fear is the balance tipping. You start counting how many times who did the dishes and whose family you visited, and decisions like marriage or moving in sit on hold for a long time. Scorekeeping gnaws at love, but once you build a genuinely fair arrangement, the relationship can be carried for many years.'
    ),
    7: l(
      'İlişkinizin sınavı güven ve gerçek yakınlıktır; altta ihanete uğrama korkusu vardır. Açılmanız uzun sürer ve kontrol edilmemiş bir telefon bile kimi geceler kafanızı meşgul eder. Kontrol ihtiyacı bağı boğabilir, ama güven bir kez emekle kazanıldığında kolay kolay geri alınmaz.',
      'Your relationship’s test is trust and real intimacy, with a fear of betrayal underneath. Opening up takes you a long time, and on some nights even an unchecked phone occupies your mind. The need for control can choke the bond, but once trust is earned through effort, it is not easily taken back.'
    ),
    8: l(
      'Sınavınız inançlar, gelecek yönü ve özgürlük üzerinedir; korku kapana kısılmaktır. Nerede yaşayacağınız ya da çocukların hangi değerlerle büyüyeceği gibi konular tartışmayı uzun bir fikir savaşına çevirir. Ahlak dersi vermeye başladığınızda iletişim kopar, ortak bir yön üzerinde uzlaştığınızda ise ilişki sağlam bir pusula kazanır.',
      'Your test is beliefs, future direction and freedom, and the fear is feeling trapped. Topics like where to live or which values the children should grow up with turn arguments into a long war of ideas. When you start moralising, communication breaks down, but once you agree on a shared direction the relationship gains a sturdy compass.'
    ),
    9: l(
      'Görev duygusu ilişkinizin omurgasıdır; birlikte bir yapı kurmak sizin için sevginin kanıtıdır. Faturaları hep zamanında ödeyen, toplantılarda güvenilen ve herkesin danıştığı çift sizsinizdir. Bu ciddiyet zamanla ağırlaşır, oyun ve hafiflik “önce işler bitsin” diye sürekli sona bırakılır.',
      'A sense of duty is the backbone of your relationship; building a structure together is your proof of love. You’re the couple who always pays the bills on time, whom people trust and come to for advice. Over time that seriousness gets heavy, and play and lightness keep being left for last under “let’s finish the work first.”'
    ),
    10: l(
      'Sınavınız bağlılık içinde özgür kalabilmektir; korku ya sıradanlaşmak ya da yutulmaktır. Ayrı arkadaş geceleri ve kişisel alan konusunda neredeyse sözleşme maddesi gibi kurallar konuşursunuz. Mesafe bir kurala dönüştüğünde sıcaklık kaybolur, ama özgürlüğü güvenle dengelediğinizde ilişki çok dayanıklı olur.',
      'Your test is staying free within commitment, and the fear is either becoming ordinary or being swallowed up. You negotiate rules about separate nights out and personal space almost like clauses in a contract. When distance becomes a rule warmth fades, but when you balance freedom with trust the relationship becomes very resilient.'
    ),
    11: l(
      'İlişkinizin sınavı sınırlar ve gerçeklikle yüzleşmektir; korku hayal kırıklığına uğramaktır. Biriniz sürekli diğerini kurtarmaya çalışır, borcunu kapatır, mazeretlerini üstlenir. Fedakârlık sessiz bir deftere yazılmaya başlar ve belirsiz bir suçluluk duygusu ikinizin de omzuna çöker.',
      'Your relationship’s test is facing boundaries and reality, and the fear is disillusionment. One of you keeps trying to rescue the other, paying off their debt and taking on their excuses. Sacrifice starts getting written into a silent ledger, and a vague guilt settles onto both your shoulders.'
    ),
  },
  pluto: {
    0: l(
      'Aranızdaki güç mücadelesi açık ve doğrudandır; ilişkiniz sizi yüzleşerek değiştirir. Hangi filmin izleneceği gibi basit bir karar bile zaman zaman bir irade sınavına döner. Kazanmak ilişkinin kendisinden daha önemli hâle geldiğinde ikiniz de kazanıp ilişkiyi kaybedebilirsiniz.',
      'The power struggle between you is open and direct, and your relationship changes you through confrontation. Even a simple decision like which film to watch sometimes turns into a test of wills. When winning becomes more important than the relationship itself, you can both win and lose the relationship.'
    ),
    1: l(
      'Takıntı sahiplik, para ve beden etrafında yoğunlaşır; ilişki size değerinizi yeniden tanımlatır. Ortak hesabı kimin yönettiği ya da kimin maaşıyla neyin alındığı sessiz bir güç dengesine dönüşür. Sahiplenme sevgiden ayırt edilemez hâle geldiğinde biriniz kendini bir mülk gibi hissetmeye başlar.',
      'Obsession concentrates around possession, money and the body, and the relationship makes you redefine your worth. Who manages the joint account or whose salary paid for what becomes a silent balance of power. When possessiveness becomes indistinguishable from love, one of you starts to feel like property.'
    ),
    2: l(
      'Güç kelimeler ve bilgi üzerinden işler; tek bir cümle ilişkinizin yönünü değiştirebilir. Birbirinizin şifrelerini bilirsiniz ve bir kavgada söylenen bir laf yıllarca hatırlanır. Bilgi bir koza, kelimeler bir silaha dönüştüğünde konuşmak güvenli olmaktan çıkar.',
      'Power runs through words and information, and a single sentence can change the course of your relationship. You know each other’s passwords, and something said in one fight is remembered for years. When information becomes leverage and words become weapons, talking stops feeling safe.'
    ),
    3: l(
      'Dönüşüm ev, aile geçmişi ve köklerle ilgilidir; ilişki eski aile yaralarını yüzeye çıkarır. Birlikte taşındığınızda ya da bir aile sırrı ortaya çıktığında hiçbir şey eskisi gibi kalmaz. Suçluluk duygusu üzerinden duygusal kontrol, bu bağın en sinsi tuzağıdır.',
      'Transformation is about home, family history and roots, and the relationship brings old family wounds to the surface. When you move in together or a family secret comes out, nothing stays the same. Emotional control through guilt is the sneakiest trap of this bond.'
    ),
    4: l(
      'Güç mücadelesi kimin parlayacağı ve kimin ilgiyi alacağı üzerinden yaşanır. Biriniz bir başarı için övüldüğünde diğerinin içinde tanıdık bir kıskançlık kıpırdar. Ego yarışı sevginin yerini aldığında ilişki iki kişilik bir sahne değil, tek kişilik bir gösteriye döner.',
      'The power struggle plays out over who gets to shine and who gets the attention. When one of you is praised for an achievement, a familiar jealousy stirs in the other. When the ego race replaces love, the relationship stops being a stage for two and becomes a one-person show.'
    ),
    5: l(
      'Kontrol gündelik ayrıntılar, düzen ve sağlıklı yaşam üzerinden kurulur; ilişki alışkanlıklarınızı kökten değiştirir. Biriniz diğerinin ne yiyeceğine, kaçta yatacağına ve takvimine neredeyse karar verir hâle gelir. Bakım kılığına girmiş kontrol fark edilmesi en zor olanıdır ve zamanla nefes alanını daraltır.',
      'Control is established through daily details, order and healthy living, and the relationship changes your habits at the root. One of you ends up almost deciding what the other eats, when they sleep and how their calendar looks. Control dressed up as care is the hardest kind to spot, and over time it shrinks the room to breathe.'
    ),
    6: l(
      'Güç kibarlığın arkasına saklanır; ilişkinin kendisi ikinizi de derinden dönüştürür. Dışarıdan uyumlu görünen bir çiftsinizdir ama asıl kararı kimin verdiği hiç konuşulmaz. Cazibe ile yönlendirmek ve sessiz bir “giderim” tehdidi, açık bir kavgadan çok daha fazla zarar verir.',
      'Power hides behind politeness, and the relationship itself transforms you both deeply. From the outside you look like a harmonious couple, but who really makes the decisions is never discussed. Steering through charm and a silent threat of leaving do far more damage than an open fight.'
    ),
    7: l(
      'Bağınız ya hep ya hiç yoğunluğundadır; birbirinizi geri dönüşü olmayan biçimde değiştirirsiniz. Birlikte geçen bir yıldan sonra eskiden kim olduğunuzu hatırlamakta zorlanırsınız. Kıskançlık ve tamamen birbirinin içinde erime isteği, bireyselliğinizi sessizce yutabilir.',
      'Your bond runs at all-or-nothing intensity, and you change each other in ways that can’t be undone. After a year together you struggle to remember who you used to be. Jealousy and the urge to dissolve completely into each other can quietly swallow your individuality.'
    ),
    8: l(
      'Takıntı anlam, inanç ve büyük resim üzerinedir; ilişki dünyaya bakışınızı kökten değiştirir. Biriniz diğerini kendi dünya görüşüne kazanmaya uğraşır ya da birlikte başka bir ülkeye taşınma kararı her şeyi yeniden kurar. Doğru olanın tek bir versiyonu olduğuna inandığınızda tartışma bir vaaza dönüşür.',
      'Obsession is about meaning, belief and the big picture, and the relationship transforms how you see the world. One of you works to win the other over to their worldview, or a decision to move abroad together rebuilds everything. Once you believe there is only one version of what’s right, every discussion turns into a sermon.'
    ),
    9: l(
      'Güç statü, hedefler ve uzun vadeli planlar üzerinden kurulur; ilişki hırslarınızı yeniden şekillendirir. Birinizin kariyeri nerede yaşayacağınızı, ne zaman tatile çıkacağınızı ve hatta çocuk planını belirler. Hırs bir kontrol aracına dönüştüğünde diğer tarafın hayatı birinin projesine ek gibi kalır.',
      'Power is built through status, goals and long-term plans, and the relationship reshapes your ambitions. One of your careers decides where you live, when you go on holiday and even the plan for children. When ambition becomes a tool of control, the other person’s life ends up as an appendix to someone else’s project.'
    ),
    10: l(
      'Dönüşüm arkadaş çevreniz ve toplumsal kimliğiniz üzerinden gelir; ilişki sizi tanıdığınız gruplardan koparıp yenilerine taşır. Birlikte geçen birkaç yılın sonunda eski arkadaşlarınızın neredeyse hiçbiri hayatınızda kalmamıştır. Güç mücadeleleri “ilke meselesi” kılığına girer ve soğuk mesafe bir silah olarak kullanılır.',
      'Transformation comes through your social circle and collective identity, and the relationship pulls you away from familiar groups into new ones. After a few years together, almost none of your old friends are left in your life. Power struggles disguise themselves as “matters of principle,” and cold distance gets used as a weapon.'
    ),
    11: l(
      'Takıntı birleşme ve kurtarma üzerinden işler; ilişki sınırlarınızı eritip yeniden çizdirir. Birinizin nerede bitip diğerinin nerede başladığını ayırt etmek zorlaşır ve fedakârlık gündelik hâle gelir. Şehitlik bir kontrol biçimine dönüştüğünde “senin için her şeyden vazgeçtim” cümlesi sessiz bir borç senedi olur.',
      'Obsession works through merging and rescue, and the relationship dissolves your boundaries and makes you redraw them. It becomes hard to tell where one of you ends and the other begins, and sacrifice becomes routine. When martyrdom turns into a form of control, “I gave up everything for you” becomes a silent IOU.'
    ),
  },
};

export const COMP_ASC: Record<number, { tr: string; en: string }> = {
  0: l(
    'Dışarıdan enerjik, rekabetçi ve hep bir yere yetişen bir ikili gibi görünürsünüz. Bir oyun gecesinde aynı takıma düşersiniz, masanın en gürültülü köşesi siz olursunuz. İnsanlar bu canlılığı sever ama başkalarının önünde birbirinize atıştığınızda ortam bir anda gerilir.',
    'From the outside you look like an energetic, competitive duo always rushing somewhere. At a game night you end up on the same team and become the loudest corner of the table. People love the liveliness, but when you snipe at each other in front of others, the room tenses up in an instant.'
  ),
  1: l(
    'Çevreniz sizi sakin, sağlam ve kendi hâlinde rahat bir çift olarak tanır. Bir yemekte sormadan birbirinizin tabağından alırsınız ve kimse bunu yadırgamaz. Aynı rahatlık dışarıdan sıkıcı ya da kapalı görünebilir ve sizi evden çıkarmak arkadaşlarınız için ayrı bir mesaidir.',
    'Those around you know you as a calm, solid couple at ease in your own company. At dinner you take food from each other’s plates without asking, and nobody finds it odd. That same ease can look boring or closed from outside, and getting you out of the house is a whole extra job for your friends.'
  ),
  2: l(
    'İnsanlar sizi konuşkan, esprili ve birbirinin cümlesini tamamlayan bir ikili olarak görür. Bir hikâyeyi birlikte anlatırken sürekli birbirinizin sözünü keser, ayrıntıları düzeltirsiniz. Dışarıdan sevgiliden çok iki iyi arkadaş gibi görünebilirsiniz ve birbirinizin üstüne konuşmak bazen karşınızdakini yorar.',
    'People see you as a chatty, witty pair who finish each other’s sentences. While telling a story together you keep interrupting each other and correcting the details. From outside you can look more like two good friends than lovers, and talking over each other sometimes wears out whoever is listening.'
  ),
  3: l(
    'Dışarıya korumacı, sıcak ve mahremiyetine düşkün bir çift olarak yansırsınız. Bir davetten herkesten önce kalkıp “evde olalım” diyen ikili genellikle sizsinizdir. Çevreniz bu kapalılığı kendi aranızda bir kale kurmak gibi algılar ve yeni insanların içeri girmesi zorlaşır.',
    'You come across as a protective, warm couple who guard their privacy. You’re usually the pair who leaves a party before everyone else, saying “let’s just be home.” Others read that closeness as building a fortress around yourselves, and new people find it hard to get in.'
  ),
  4: l(
    'Birlikteyken göz önünde olan, havalı ve dikkat çeken bir çift gibi durursunuz. Bir düğünde en çok fotoğrafı çekilen, dans pistini ilk açan ikili siz olursunuz. Dışarıya verilen parlak görüntü ile evdeki gerçek arasındaki mesafe açıldıkça o imajı korumak yorucu bir işe döner.',
    'Together you look like a glamorous couple who are always noticed. At a wedding you’re the most photographed pair and the first onto the dance floor. As the gap widens between the shiny image you project and the reality at home, keeping that image up becomes tiring work.'
  ),
  5: l(
    'Çevreniz sizi mütevazı, yardımsever ve düzenli bir çift olarak görür. Bir davetin sonunda bulaşıkları toplayan ve masayı silen iki kişi genellikle sizsinizdir. Ancak başkalarının önünde birbirinizi küçük ayrıntılarda düzeltmeniz, dışarıdan gergin ve titiz bir izlenim bırakabilir.',
    'Others see you as a modest, helpful and orderly couple. At the end of a gathering you’re usually the two collecting the dishes and wiping the table. Yet correcting each other on small details in front of people can leave an impression of tension and fussiness.'
  ),
  6: l(
    'Dışarıdan zarif, uyumlu ve herkesin “ne güzel çift” dediği bir görüntü verirsiniz. Bir masada ikiniz de sohbeti tatlı tutar, gerilen bir anı ustaca yumuşatırsınız. Bu kusursuz vitrin yüzünden çatışmalarınızı kimse görmez ve zamanla siz de onları görmezden gelmeye başlarsınız.',
    'From the outside you look graceful and harmonious, the couple everyone calls lovely. At a table you both keep the conversation pleasant and smooth over a tense moment with skill. Because of that flawless shop window nobody sees your conflicts, and over time you start ignoring them too.'
  ),
  7: l(
    'İnsanlara gizemli, yoğun ve kolay okunmayan bir çift gibi görünürsünüz. Bir partide köşede baş başa fısıldaşırken çevrenizdekiler aranızda ne olduğunu merak eder. Bu mesafeli duruş sizi ulaşılmaz gösterir ve hakkınızda dedikodunun kolay çıkmasına yol açar.',
    'You strike people as a mysterious, intense couple who aren’t easy to read. At a party you whisper together in a corner while others wonder what’s going on between you. That guarded stance makes you seem unapproachable and lets gossip about you start easily.'
  ),
  8: l(
    'Dışarıya eğlenceli, maceraperest ve açık sözlü bir ikili olarak yansırsınız. Bir sofrada son yolculuğunuzun hikâyelerini birbirinize laf atarak anlatır, herkesi güldürürsünüz. Çevreniz sizi zaman zaman ciddiyetsiz bulur ve özel konuları fazla rahat paylaşmanız bazen birinizi mahcup eder.',
    'You come across as a fun, adventurous and outspoken pair. At a dinner you tell stories from your last trip while ribbing each other, and everyone laughs. People sometimes find you unserious, and sharing private matters too freely can leave one of you embarrassed.'
  ),
  9: l(
    'Çevreniz sizi ciddi, olgun ve saygı duyulan bir çift olarak görür. Arkadaşlarınız taşınma ya da para konusunda akıl danışmak için önce size gelir. Herkesin önünde sevgi göstermekten kaçındığınız için dışarıdan soğuk bir ortaklık gibi algılanabilirsiniz.',
    'Those around you see you as a serious, mature and respected couple. Friends come to you first for advice on moving house or money. Because you avoid showing affection in public, from outside you can be read as a cool partnership.'
  ),
  10: l(
    'Dışarıdan sıra dışı, arkadaş canlısı ve bağımsız bir ikili gibi durursunuz. Bir partiye ayrı ayrı gelir, gece boyunca farklı gruplarda takılır, çıkışta buluşursunuz. Yeni tanışanlar çoğu zaman sevgili olduğunuzu anlamaz ve bu belirsizlik bazen birinizin içine dokunur.',
    'From the outside you look like an unconventional, friendly and independent pair. You arrive at a party separately, spend the night in different groups and meet up at the exit. New acquaintances often don’t realise you’re together, and that ambiguity sometimes stings one of you.'
  ),
  11: l(
    'İnsanlara yumuşak, hayalperest ve nazik bir çift gibi görünürsünüz. Hangi ortama girerseniz girin oranın havasına uyum sağlar, karşınızdakinin ruh hâlini kolayca üstlenirsiniz. Bu akışkanlık yüzünden dışarıdan okunması zor bir ilişki olursunuz ve aranızdakinin adı başkalarının gözünde bulanık kalır.',
    'You strike people as a soft, dreamy and gentle couple. Whatever room you walk into, you adapt to its mood and easily take on the feelings of whoever you’re with. That fluidity makes your relationship hard to read from outside, and what you are to each other stays blurry in other people’s eyes.'
  ),
};
