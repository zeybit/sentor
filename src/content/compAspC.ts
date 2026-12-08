// Kompozit (ilişki haritası) çift dinamikleri C: Venüs–Neptün’den Satürn–Plüton’a ve yükselen temasları ("siz" dili, dürüst, özgül)
const l = (tr: string, en: string) => ({ tr, en });
export const COMP_ASP_C: Record<string, { conj: { tr: string; en: string }; soft: { tr: string; en: string }; hard: { tr: string; en: string } }> = {
  'venus|neptune': {
    conj: l(
      'Birbirinize romantik bir film sahnesinden çıkmış gibi bakıyorsunuz ve ilişkiniz sıradan hayatın biraz üstünde süzülen bir masal gibi hissettiriyor. Mum ışığında akşam yemekleri, sabaha kadar aynı şarkıyı dinlemek ya da birbirinize yazdığınız uzun mesajlar sizin için gündelik şeyler. Zor olan şu: masal o kadar güzel ki fatura, kira ya da bir kırgınlık gibi sıkıcı konuları açmak büyüyü bozmak gibi geliyor ve bu konular sisin altında birikiyor.',
      'You look at each other as if you stepped out of a film scene, and the relationship feels like a fairy tale floating a little above ordinary life. Candlelit dinners, the same song on repeat until morning, long messages to each other are everyday things for you two. The hard part: the tale is so lovely that bringing up dull things like bills, rent or a hurt feels like breaking the spell, so those topics pile up under the fog.',
    ),
    soft: l(
      'Aranızda yumuşak, affedici bir şefkat var; küçük kusurlar ilişkinin içinde kolayca eriyip gidiyor. Biriniz kötü bir gün geçirdiğinde öteki soru sormadan çay koyup sevdiği müziği açıyor ve bu çoğu zaman yetiyor. Bunun bedeli: o kadar kolay affediyorsunuz ki gerçekten konuşulması gereken bir şey olduğunda bile ‘boş ver’ demek alışkanlığa dönüşüyor.',
      'You share a soft, forgiving tenderness; small flaws simply melt away inside the relationship. When one of you has a bad day, the other makes tea and puts on their favourite music without asking questions, and that is often enough. The price: you forgive so easily that even when something truly needs saying, ‘never mind’ becomes a habit.',
    ),
    hard: l(
      'Hayal ettiğiniz aşkla yaşadığınız aşk arasında sürekli bir boşluk var ve ikiniz de bu boşluğu hayal gücüyle doldurmaya çalışıyorsunuz. Beklenen sürpriz gelmediğinde sessiz bir hayal kırıklığı yaşanıyor, ama bunu söylemek yerine ikiniz de ‘sorun yok’ diyorsunuz. Acı tarafı: birbirinizi değil, birbiriniz hakkındaki hayali sevme riskiniz yüksek; para ya da sadakat konusunda yarım söylenen şeyler bu sisi daha da koyulaştırıyor.',
      'There is a constant gap between the love you imagine and the love you live, and you both try to fill it with fantasy. When the expected surprise does not come there is a quiet disappointment, but instead of saying so you both say ‘it’s fine’. The bitter part: you run a high risk of loving your fantasy of each other rather than each other, and half-truths about money or loyalty thicken the fog.',
    ),
  },
  'venus|pluto': {
    conj: l(
      'Aranızdaki çekim hafif bir hoşlanma değil, ikinizi de içine çeken bir takıntı gibi; ilişki hep ya hiç havasında yaşanıyor. Ayrı geçen bir hafta sonu bile tuhaf bir huzursuzluk yaratıyor, yeniden buluştuğunuzda ise geceler çok yoğun geçiyor. Gerçek şu ki bu yoğunluk kıskançlığı ve sahiplenmeyi de besliyor; kimin kimin telefonuna baktığı gibi küçük şeyler güç dengesini belirlemeye başlayabiliyor.',
      'The pull between you is not a light crush but something like an obsession that draws you both in; the relationship runs on all or nothing. Even a weekend apart creates an odd restlessness, and when you meet again the nights are very intense. The truth is this intensity also feeds jealousy and possessiveness; small things like who looks at whose phone can start to set the balance of power.',
    ),
    soft: l(
      'Zamanla derinleşen, yüzeyde kalmayan bir bağ kuruyorsunuz; birbirinizin karanlık taraflarını görüp yine de kalabiliyorsunuz. Biriniz eski bir yarayı ya da utandığı bir anıyı anlattığında öteki irkilmiyor, tersine daha çok yaklaşıyor. Bedel olarak bu derinliğe alıştıktan sonra başka ilişkiler size sığ geliyor ve arkadaşlarınızı farkında olmadan dışarıda bırakabiliyorsunuz.',
      'You build a bond that deepens over time and never stays on the surface; you can see each other’s dark sides and still stay. When one of you shares an old wound or a shameful memory, the other does not flinch but comes closer. The cost is that once you are used to this depth, other relationships feel shallow and you can shut your friends out without noticing.',
    ),
    hard: l(
      'Sevgi ve kontrol aranızda birbirine karışıyor; yakınlık çoğu zaman sessiz bir güç mücadelesine dönüşüyor. Bir kavgadan sonra kimin önce yazacağı kimin daha çok sevdiğinin kanıtı haline geliyor ve küslük günlerce sürebiliyor. Kıskançlık, para üzerinden yaptırım ya da sevgiyi geri çekerek terbiye etme gibi yöntemler fark edilmezse bağ tutku olmaktan çıkıp bir yıpratma savaşına döner.',
      'Love and control get tangled between you; closeness often turns into a quiet power struggle. After a fight, who texts first becomes proof of who loves more, and the silent treatment can last for days. If tactics like jealousy, leverage through money or disciplining each other by withdrawing affection go unnoticed, the bond stops being passion and becomes a war of attrition.',
    ),
  },
  'mars|jupiter': {
    conj: l(
      'Birlikteyken cesaretiniz büyüyor; ilişkiniz ikinizi de daha çok risk almaya, daha büyük işlere girişmeye itiyor. Bir akşam ‘hadi taşınalım’ ya da ‘hadi şu işi kuralım’ diye başlayan sohbet ertesi sabah ilan bakmaya dönüşebiliyor. Kimse ötekinin coşkusunu frenlemiyor; aşırı harcama, fazla söz verme ve yarım kalan projeler bu ilişkinin en tanıdık kazaları olabilir.',
      'Together your courage grows; the relationship pushes you both to take more risks and start bigger things. A chat that begins one evening with ‘let’s move’ or ‘let’s start that business’ can turn into browsing listings the next morning. Nobody brakes the other’s enthusiasm; overspending, overpromising and half-finished projects can be this relationship’s most familiar accidents.',
    ),
    soft: l(
      'Enerjiniz iyimserlikle akıyor; birbirinizi spora, seyahate ve yeni denemelere kolayca motive ediyorsunuz. Pazar sabahı biriniz ‘yürüyüşe çıkalım mı’ dediğinde öteki çoktan ayakkabısını bağlıyor. Her şey bu kadar kolay hareket ettiği için ağır, sıkıcı bir sorunla oturup uğraşmak size zor geliyor; tatile kaçmak bazen konuşmaktan kaçmaktır.',
      'Your energy flows with optimism; you easily motivate each other into sport, travel and new things. On a Sunday morning when one of you says ‘shall we go for a hike’, the other is already lacing up. Because everything moves so easily, sitting down with a heavy, boring problem is hard for you; escaping on holiday is sometimes escaping a conversation.',
    ),
    hard: l(
      'Bu bağ hep biraz fazlasını istiyor; ikiniz de tempoyu, harcamayı ve iddiayı yükseltmeye meyillisiniz. Küçük bir tartışma bir anda ‘sen hep böylesin’ diye büyüyor ya da bir tatil planı bütçenin iki katına çıkıyor. Abartı ilişkinin hem yakıtı hem sızıntısı; sınır koymayı öğrenmezseniz yorgunluk ve borç tutkuyu sessizce kemirir.',
      'This bond always wants a bit more; you both tend to raise the pace, the spending and the stakes. A small argument suddenly blows up into ‘you’re always like this’, or a holiday plan doubles the budget. Excess is both the relationship’s fuel and its leak; if you do not learn to set limits, fatigue and debt quietly gnaw at the passion.',
    ),
  },
  'mars|saturn': {
    conj: l(
      'Arzu ve fren aynı yerde oturuyor; birlikte çok çalışabiliyor ama kendiliğinden davranmakta zorlanıyorsunuz. Bir hafta sonu evi baştan aşağı birlikte tamir edebiliyorsunuz, ama aynı akşam romantik bir şey başlatmak için kimse ilk adımı atmıyor. Öfke yutulup soğuk bir mesafeye dönüşmeye meyilli; sessizce biriken kızgınlık bir gün beklenmedik bir sertlikle patlayabilir.',
      'Desire and the brake sit in the same place; you can work hard together but struggle to be spontaneous. You can fix up the whole house together over a weekend, yet that same evening nobody takes the first step toward anything romantic. Anger tends to be swallowed and turned into cold distance; resentment that builds in silence can one day burst out with unexpected harshness.',
    ),
    soft: l(
      'Birlikte disiplinli ve dayanıklısınız; uzun soluklu hedeflere sabırla emek vermek size kolay geliyor. Bir ev kredisi, ortak bir birikim planı ya da zor bir dönem: ikiniz de ‘tamam, adım adım’ deyip işe koyuluyorsunuz. Fakat o kadar verimlisiniz ki ilişki bir ortaklık şirketine benzemeye başlayabilir; tutku takvime yazıldığında küçülür.',
      'Together you are disciplined and resilient; working patiently toward long-term goals comes easily. A mortgage, a joint savings plan or a hard stretch: you both say ‘okay, step by step’ and get to work. But you are so efficient that the relationship can start to resemble a business partnership; passion shrinks once it is put on the calendar.',
    ),
    hard: l(
      'Biriniz harekete geçmek istediğinde öteki ya da koşullar fren yapıyormuş gibi hissediliyor; istek ile korku sürekli çarpışıyor. Bir yakınlaşma geri çevrildiğinde ya da bir plan ‘şimdi olmaz’ diye ertelendiğinde odaya soğuk, kırgın bir sessizlik çöküyor. Reddedilme korkusu ikinizi de ilk adımdan alıkoyabilir; cinsellik ve öfke konuşulmazsa ilişki görevlerden ibaret kalır.',
      'Whenever one of you wants to act, it feels as if the other, or circumstances, hit the brakes; want and fear keep colliding. When an advance is turned down or a plan is put off with ‘not now’, a cold, hurt silence falls over the room. Fear of rejection can keep you both from the first step; if sex and anger go unspoken, the relationship shrinks to a list of duties.',
    ),
  },
  'mars|uranus': {
    conj: l(
      'Aranızdaki enerji elektrik gibi; ani kararlar, beklenmedik heyecanlar ve alışılmadık bir cinsel kimya ikinizi de canlı tutuyor. Gece yarısı bir anda arabaya atlayıp şehir dışına gitmek ya da tanıştığınız hafta birlikte yaşamaya karar vermek size tuhaf gelmiyor. Aynı ani enerji kavgalarda da çalışıyor; bir anlık öfkeyle kapıyı çarpıp ‘bitti’ demek bu ilişkide fazla kolay.',
      'The energy between you is like electricity; sudden decisions, unexpected thrills and unconventional sexual chemistry keep you both alive. Jumping in the car at midnight for an out-of-town trip, or deciding to move in together the week you met, does not feel strange to you. The same sudden energy works in fights too; slamming the door in a flash of anger and saying ‘it’s over’ comes far too easily here.',
    ),
    soft: l(
      'Birbirinize hareket alanı tanırken birlikte heyecan yaşamayı iyi biliyorsunuz; ilişki rutine sıkışmadan kendini yenileyebiliyor. Biriniz yeni bir hobi, yeni bir şehir ya da yatakta yeni bir şey önerdiğinde öteki yargılamadan ‘deneyelim’ diyor. Sürekli yenilik aradığınız için sıradan günler sizi çabuk sıkabilir; heyecan düştüğü an ilişkiyi sorgulamaya başlama eğiliminiz var.',
      'You know how to share excitement while giving each other room to move; the relationship renews itself without getting stuck in routine. When one of you suggests a new hobby, a new city or something new in bed, the other says ‘let’s try’ without judging. Because you are always chasing novelty, ordinary days can bore you fast; the moment the thrill dips, you tend to start questioning the relationship.',
    ),
    hard: l(
      'Bağınız bir aç kapa düğmesi gibi işleyebiliyor; yakınlık arttığında biriniz ya da ikiniz birden boğulmuş hissedip kaçıyorsunuz. Güzel geçen bir haftanın ardından küçük bir şey yüzünden büyük bir patlama, sonra birkaç gün sessizlik, sonra yeniden barışma geliyor. Bu döngü heyecan gibi hissettirse de güveni aşındırıyor; ayrılık tehdidini silah gibi kullanmak bir gün ilişkiyi gerçekten bitirebilir.',
      'Your bond can work like an on/off switch; when closeness grows, one or both of you feel smothered and bolt. A good week is followed by a big blow-up over something small, then days of silence, then making up again. This cycle feels like excitement but it wears down trust; using the threat of leaving as a weapon can one day actually end the relationship.',
    ),
  },
  'mars|neptune': {
    conj: l(
      'Aranızdaki arzu romantik, neredeyse rüya gibi; tutku sizde bedensel olmaktan çok ruhsal bir buluşma gibi yaşanıyor. Bir konserde, denizde ya da yarı karanlık bir odada birlikte zamanın nasıl geçtiğini fark etmiyorsunuz. Ne var ki öfke ve istek bu sisin içinde net söylenemiyor; ne istediğinizi açıkça söylemek yerine ima edip sonra kırılmak tanıdık bir döngüye dönüşebilir.',
      'The desire between you is romantic, almost dreamlike; passion feels less bodily and more like a meeting of souls. At a concert, by the sea or in a half-dark room, you lose track of time together. Yet anger and want cannot be said clearly in this fog; hinting at what you want instead of saying it, then getting hurt, can turn into a familiar loop.',
    ),
    soft: l(
      'Enerjinizi ortak bir hayale ya da bir amaca yöneltmek size kolay geliyor; yaratıcı ya da yardım odaklı işlerde güzel bir uyum yakalıyorsunuz. Bir hayvan barınağına gönüllü gitmek, birlikte müzik yapmak ya da hayalinizdeki evi kâğıda çizmek ikinizi de besliyor. Çatışmadan kaçmayı ‘uyum’ sanabilirsiniz; kızgınlık o zaman yumuşak bir yorgunluk ve sessiz bir uzaklaşma olarak sızar.',
      'Channelling your energy into a shared dream or cause comes easily; you find a lovely rhythm in creative or caring work. Volunteering at an animal shelter, making music together or sketching your dream home on paper nourishes you both. You can mistake avoiding conflict for ‘harmony’; then anger leaks out as a soft weariness and a quiet drifting apart.',
    ),
    hard: l(
      'İstekler ve niyetler aranızda bulanıklaşıyor; kimin neyi neden yaptığı çoğu zaman tam anlaşılmıyor. Biriniz ‘yorgunum’ dediğinde öteki bunu reddedilme olarak okuyor, ertelenen planlar ve tutulmayan küçük sözler üst üste biniyor. Dolaylı öfke, küçük yalanlar ve kaçamak cevaplar burada kolay yer buluyor; netlik kurmazsanız güven sessizce sızar, içki gibi kaçış alışkanlıkları da sisi koyulaştırabilir.',
      'Wants and intentions blur between you; who did what and why is often not quite clear. When one of you says ‘I’m tired’, the other reads it as rejection, and postponed plans and small broken promises stack up. Indirect anger, white lies and evasive answers find room easily here; without clarity trust leaks away quietly, and escape habits like drinking can thicken the fog.',
    ),
  },
  'mars|pluto': {
    conj: l(
      'Birlikteyken ikiniz de daha kararlı, daha tutkulu ve daha sert oluyorsunuz; bu ilişki yoğun bir güç ve arzu merkezi. Bir hedefe kilitlendiğinizde, ister ev almak ister bir rakibi geçmek olsun, sizi durdurmak çok zor; aynı yoğunluk yatak odasına da taşınıyor. Kavgalar da aynı şiddette; kazanmak için sınırları zorlamak, geçmişi deşmek ve affetmemek bu bağın gölgesi olabilir.',
      'Together you both become more determined, more passionate and harsher; this relationship is a dense core of power and desire. Once you lock onto a goal, whether buying a home or beating a rival, you are very hard to stop, and the same intensity carries into the bedroom. Fights run at the same strength; pushing limits to win, digging up the past and refusing to forgive can be this bond’s shadow.',
    ),
    soft: l(
      'Krizlerden birlikte güçlenerek çıkabiliyorsunuz; zor anlarda dağılmak yerine odaklanıyorsunuz. Bir iş kaybında, bir aile krizinde ya da büyük bir taşınmada ikiniz de sessizce kolları sıvayıp ne gerekiyorsa yapıyorsunuz. Kriz anında bu kadar iyi olduğunuz için sakin dönemlerde canlı kalmakta zorlanabilir, farkında olmadan yeni dramlar üretebilirsiniz.',
      'You can come out of crises stronger together; in hard moments you focus instead of falling apart. Through a job loss, a family crisis or a big move, you both quietly roll up your sleeves and do what is needed. Because you are so good in a crisis, you can struggle to stay alive in calm periods and end up producing new dramas without noticing.',
    ),
    hard: l(
      'Arzu ve güç aynı savaş alanında; kimin yönettiği sorusu yatak odasından para konularına kadar her yere sızıyor. Bir tartışma ‘kim haklı’ sorusundan çıkıp birbirinizin en hassas noktasına vurmaya dönüşebiliyor, ardından da yoğun bir barışma geliyor. Bu döngü bağımlılık yaratabilir; tehdit, kıskançlık ya da zorlama devreye girdiğinde bu artık tutku değil, ilişkiyi yaralayan bir güç oyunudur.',
      'Desire and power share one battlefield; the question of who is in charge seeps into everything from the bedroom to money. An argument can move from ‘who’s right’ to hitting each other’s most sensitive spot, followed by an intense making-up. This cycle can become addictive; once threats, jealousy or coercion come in, it is no longer passion but a power game that wounds you both.',
    ),
  },
  'jupiter|saturn': {
    conj: l(
      'Büyüme isteği ile sorumluluk duygusu aynı potada eriyor; birlikte gerçekçi ama iddialı bir hayat kuruyorsunuz. Beş yıllık plan yapmak, ortak bir birikim hesabı açmak ya da bir işi birlikte büyütmek size doğal geliyor. Bağınız zamanla bir proje gibi yönetilmeye başlayabilir; hedefler tuttukça sevginin kendisi ikinci plana düşebilir.',
      'The urge to grow and the sense of duty melt in the same pot; together you build a realistic yet ambitious life. Making a five-year plan, opening a joint savings account or growing a business together feels natural to you. Over time your bond can start being managed like a project; as targets are hit, the love itself can slip into second place.',
    ),
    soft: l(
      'İyimserlik ile sağduyu arasında güzel bir dengeniz var; hem hayal kurmayı hem de onu gerçekleştirmeyi biliyorsunuz. Biriniz büyük bir tatil önerdiğinde öteki bütçesini çıkarıyor ve ikiniz de memnun kalıyorsunuz. Bu kadar dengeli olunca risk almaktan kaçabilirsiniz; güvenli seçenek her seferinde kazandığında heyecan yavaş yavaş solar.',
      'You have a lovely balance between optimism and good sense; you know both how to dream and how to make it real. When one of you suggests a big holiday, the other works out the budget and you are both happy. Being this balanced, you can dodge risks; when the safe option wins every single time, the excitement slowly fades.',
    ),
    hard: l(
      'Genişlemekle kısılmak arasında gidip geliyorsunuz; bir dönem her şey mümkünken sonraki dönem her şey yasak gibi hissediliyor. Bir ay lüks bir tatile çıkıyorsunuz, ertesi ay ‘artık hiçbir şey almıyoruz’ diye kemer sıkıyorsunuz. Bu gelgit para, iş ve aile planlarında yorgunluk yaratıyor; biriniz gaz, öteki fren rolüne sıkışırsa ikiniz de sessizce kırgınlık biriktirirsiniz.',
      'You swing between expanding and tightening; one period everything seems possible, the next everything feels forbidden. One month you go on a luxury holiday, the next you tighten your belts with ‘we’re buying nothing anymore’. This ebb and flow wears you out across money, work and family plans; if one gets stuck as the accelerator and the other as the brake, you both quietly store up resentment.',
    ),
  },
  'jupiter|uranus': {
    conj: l(
      'Birlikteyken sıradan bir hayatı değil, farklı bir yolu seçmek istiyorsunuz; bu bağ ikinize de özgürlük ve büyük sıçramalar vadediyor. Yurt dışına taşınmak, işi bırakıp karavanla yola çıkmak ya da kendi kurallarınızla bir ilişki modeli kurmak masaya kolayca geliyor. Şanslı sıçramalar kadar ani savrulmalar da olabilir; kök salmaktan kaçmak, ilişkinin uzun vadede neye dayandığını belirsiz bırakabilir.',
      'Together you want a different path rather than an ordinary life; this bond promises you both freedom and big leaps. Moving abroad, quitting your jobs to hit the road in a camper van or building a relationship on your own rules lands on the table easily. There can be sudden lurches as well as lucky leaps; avoiding roots can leave it unclear what the relationship rests on in the long run.',
    ),
    soft: l(
      'Birbirinize alan tanımak ve yeni şeyleri birlikte keşfetmek size kolay geliyor; aranızda kıskanç bir sıkışmışlık yok. Biriniz bir ay yalnız seyahate çıkmak istediğinde öteki bunu tehdit değil, ilişkiye gelen taze hava olarak görüyor. Bu rahatlık bağlanmayı ertelemenize yol açabilir; ‘özgürüz’ derken aslında hiçbiriniz ilişki için bir şeyden vazgeçmiyor olabilirsiniz.',
      'Giving each other space and exploring new things together comes easily; there is no jealous tightness between you. When one of you wants to travel alone for a month, the other sees it not as a threat but as fresh air for the relationship. This ease can lead you to postpone commitment; while saying ‘we’re free’, neither of you may actually be giving anything up for the relationship.',
    ),
    hard: l(
      'Yerinizde duramıyorsunuz; ikiniz de bir şeyi oturtmadan bir sonrakine atlamak istiyorsunuz. Daha ev düzeni kurulmadan yeni bir şehir, yeni bir iş ya da büyük bir harcama gündeme geliyor ve planlar bir gecede değişiyor. Heyecan bağımlılığı istikrarı sabote edebilir; birlikte neyden kaçtığınıza bakmadan bu huzursuzluğu yönetemezsiniz.',
      'You cannot sit still; you both want to jump to the next thing before settling the current one. Before the home is even set up, a new city, a new job or a big purchase comes up, and plans change overnight. An addiction to excitement can sabotage stability; you cannot manage this restlessness without looking at what you are running from together.',
    ),
  },
  'jupiter|neptune': {
    conj: l(
      'Büyük bir inanç ve idealizmle besleniyorsunuz; birlikteyken dünya size daha güzel bir yer gibi görünüyor. Ruhsal sohbetler, ortak bir inanç ya da ‘bizi kader buluşturdu’ hissi bağınızın tam merkezinde duruyor. Bu iyimserlik gerçekleri görmezden gelmeye kayabilir; para ya da iş kararlarında ‘bir şekilde olur’ demek pahalıya patlayabilir.',
      'You are fed by great faith and idealism; together the world looks like a more beautiful place. Spiritual talks, a shared belief or the feeling that ‘fate brought us together’ sits right at the centre of your bond. This optimism can slide into ignoring facts; saying ‘it’ll work out somehow’ about money or job decisions can cost you dearly.',
    ),
    soft: l(
      'Aranızda cömert ve şefkatli bir hava var; birbirinize ve başkalarına iyilik yapmak sizde doğal bir alışkanlık. Bir arkadaş zor durumda kaldığında kapınızı ikiniz birden açıyorsunuz, bağış yapmak ya da birlikte bir yardım işine katılmak size iyi geliyor. Sınır çizmekte zorlanabilirsiniz; herkese açık bir kapı, sadece ikinize ait sessiz bir alanın kalmamasına yol açabilir.',
      'There is a generous, compassionate air between you; doing good for each other and for others is a natural habit. When a friend is in trouble you both open your door at once, and donating or joining a charity effort together feels good. You can struggle to draw lines; a door open to everyone can leave you with no quiet space that belongs to just the two of you.',
    ),
    hard: l(
      'Beklentileriniz gerçekliğin önüne geçiyor; ikiniz de birbirinizden ve ortak gelecekten fazlasını umuyorsunuz. Hayali bir ev ya da iş fikri aylarca konuşuluyor ama somut bir adım gelmiyor, kredi kartı ise bu arada doluyor. Kendinizi kandırmaya en açık olduğunuz yer burası; ‘güzel olacak’ inancı, sorunlu bir durumu çok uzun süre görmezden gelmenin bahanesine dönüşebilir.',
      'Your expectations get ahead of reality; you both hope for more from each other and from your shared future. A dream house or business idea is discussed for months with no concrete step, while the credit card quietly fills up. This is where you are most open to fooling yourselves; the belief that ‘it’ll be beautiful’ can become the excuse for ignoring a problem for far too long.',
    ),
  },
  'jupiter|pluto': {
    conj: l(
      'Büyük bir güç ve hırs taşıyorsunuz; birlikte iddialı hedefler koymaktan ve onları sonuna kadar kovalamaktan çekinmiyorsunuz. Bir şirket kurmak, büyük bir yatırım yapmak ya da çevrenizde sözü geçen bir çift olmak size doğal geliyor. Güç arzusu ölçüyü kaçırabilir; başarı ilişkinin kendisinden önemli hale geldiğinde birbirinizi birer araç gibi görmeye başlayabilirsiniz.',
      'You carry great power and ambition; together you are not shy about setting bold goals and chasing them to the end. Founding a company, making a big investment or being an influential couple in your circle feels natural. The hunger for power can lose its measure; once success matters more than the relationship itself, you can start seeing each other as tools.',
    ),
    soft: l(
      'Birlikte dönüşmek ve büyümek size kolay geliyor; zor dönemlerden daha bilge ve daha güçlü çıkıyorsunuz. Biriniz terapiye başladığında, kariyer değiştirdiğinde ya da eski bir alışkanlığı bıraktığında öteki onu yürekten destekliyor. Sürekli ‘daha iyisine’ odaklanmak birbirinizi olduğunuz gibi kabul etmeyi zorlaştırabilir; ilişki bir kişisel gelişim kampına dönebilir.',
      'Changing and growing together comes easily; you come out of hard times wiser and stronger. When one of you starts therapy, changes careers or drops an old habit, the other backs them wholeheartedly. Constantly aiming for ‘better’ can make it hard to accept each other as you are; the relationship can turn into a self-improvement boot camp.',
    ),
    hard: l(
      'Büyüme isteğiniz bir güç yarışına dönüşebiliyor; ikiniz de kendi vizyonunuzu dayatmaya meyillisiniz. Ev alınıp alınmayacağı, hangi şehre taşınılacağı ya da paranın nereye yatırılacağı gibi kararlar inatlaşmaya ve ‘ben haklıyım’ savaşına dönüyor. Kazanmak uğruna ilişkiyi feda etme riski gerçek; aile ya da maddi güç üzerinden baskı kurmak geri dönüşü zor yaralar açar.',
      'Your drive to grow can turn into a power race; you both tend to impose your own vision. Decisions like whether to buy a home, which city to move to or where to invest the money turn into stubborn standoffs and ‘I’m right’ wars. The risk of sacrificing the relationship to win is real; pressuring each other through family or financial power opens wounds that are hard to undo.',
    ),
  },
  'saturn|uranus': {
    conj: l(
      'Düzen ve özgürlüğü aynı çatı altında yaşatmaya çalışıyorsunuz; birlikte hem güvenli hem farklı bir hayat istiyorsunuz. Geleneksel kalıplar yerine kendi kurallarınızı yazıyorsunuz, ama o kurallara şaşırtıcı bir sıkılıkla bağlı kalıyorsunuz. İçinizdeki ‘kal’ ve ‘git’ sesi hiç susmuyor; güvenlik arttıkça biriniz ya da ikiniz ani bir kopma isteği duyabilir.',
      'You try to keep order and freedom alive under one roof; together you want a life that is both secure and different. Instead of traditional moulds you write your own rules, then stick to them with surprising strictness. The ‘stay’ and ‘go’ voices inside you never fall silent; as security grows, one or both of you may feel a sudden urge to break away.',
    ),
    soft: l(
      'Değişimi kontrollü bir şekilde yönetmeyi biliyorsunuz; yenilikleri sağlam bir zemine oturtabiliyorsunuz. Yeni bir şehre taşınmak ya da kariyer değiştirmek gibi büyük kararları aylarca planlayıp sonra cesurca uyguluyorsunuz. Bu kadar kontrol kendiliğindenliği öldürebilir; sürpriz bile sizde hesaplanmış bir projeye dönüşebilir.',
      'You know how to manage change in a controlled way; you can set new things on solid ground. You plan big decisions like moving cities or changing careers for months, then carry them out boldly. This much control can kill spontaneity; even a surprise can turn into a calculated project with you two.',
    ),
    hard: l(
      'Güvenlik ihtiyacınız ile özgürlük ihtiyacınız sürekli çatışıyor; bir yanınız taahhüt isterken öbür yanınız kaçmak istiyor. Evlilik ya da ortak ev konusu açıldığında gerginlik başlıyor ve biriniz ‘zamanı geldi’ dediği an hava birden soğuyor. Bu çekişme ‘kal ama bağlanma’ gibi yarım bir hale sıkışabilir; ne istediğinizi dürüstçe söylemedikçe ilişki askıda kalır.',
      'Your need for security and your need for freedom keep clashing; part of you wants commitment while the other part wants out. When marriage or moving in comes up, tension starts, and the moment one of you says ‘it’s time’, the air suddenly cools. This tug-of-war can get stuck in a half-state of ‘stay but don’t commit’; until you honestly say what you want, the relationship stays in limbo.',
    ),
  },
  'saturn|neptune': {
    conj: l(
      'Hayallerinizi somut bir hayata çevirme çabası etrafında dönüyorsunuz; ideallerinizi gerçeklikle sınamak zorunda kalıyorsunuz. Hayalini kurduğunuz ev için yıllarca birikim yapmak ya da ortak bir inanç için disiplinle çalışmak size anlamlı geliyor. Hayal kırıklığı bu bağın sık misafiri olabilir; beklenti gerçekle çarpıştığında sessiz bir hüzün ve ‘bu muydu’ hissi çökebilir.',
      'You revolve around the effort to turn dreams into a concrete life; you are forced to test your ideals against reality. Saving for years for the home you dream of, or working with discipline for a shared belief, feels meaningful. Disappointment can be a frequent guest in this bond; when expectation hits reality, a quiet sadness and a ‘was this it?’ feeling can settle in.',
    ),
    soft: l(
      'Hayal ile gerçekliği dengeli biçimde birleştiriyorsunuz; birlikte yaratıcı ve anlamlı bir şey inşa edebiliyorsunuz. Birinizin sanatsal ya da manevi bir projesi olduğunda öteki ona yapı, takvim ve sabır sağlıyor. Bu denge büyüyü azaltabilir; romantizm sorumlulukların arasında fark edilmeden kaybolabilir.',
      'You blend dream and reality in a balanced way; together you can build something creative and meaningful. When one of you has an artistic or spiritual project, the other provides structure, a schedule and patience. This balance can dim the magic; romance can quietly get lost among the responsibilities.',
    ),
    hard: l(
      'Hayaller ile görevler birbirini yıpratıyor; bir yanınız kaçmak isterken öbür yanınız yükü taşımak zorunda kalıyor. Biriniz faturaları, işleri ve evi sırtlanırken öteki dalgın, ulaşılmaz ya da bitkin görünüyor ve bu roller zamanla katılaşıyor. İlişki bir kurtarıcı ile kurtarılan arasında sıkışabilir; belirsiz korkular ve suçluluk konuşulmazsa ikiniz de sessizce tükenirsiniz.',
      'Dreams and duties wear each other down; part of you wants to escape while another part has to carry the load. One of you shoulders the bills, the chores and the house while the other seems absent, unreachable or exhausted, and these roles harden over time. The relationship can get stuck between a rescuer and the rescued; if vague fears and guilt go unspoken, you both burn out in silence.',
    ),
  },
  'saturn|pluto': {
    conj: l(
      'Ağır ve kalıcı bir bağ kurmuşsunuz; birlikte büyük yükler taşıyabiliyor, zorluklara uzun süre dayanabiliyorsunuz. Bir aile krizinin, maddi bir çöküşün ya da uzun bir ayrılığın ardından hâlâ yan yana durabilmek ilişkinizin imzası. Bu dayanıklılığın bedeli kontrol ve katılık olabilir; bağ bir sığınaktan çok bir kaleye, zamanla da bir hapishaneye dönüşebilir.',
      'You have built a heavy, lasting bond; together you can carry great loads and endure hardship for a long time. Still standing side by side after a family crisis, a financial collapse or a long separation is your relationship’s signature. The price of this endurance can be control and rigidity; the bond can become less a shelter and more a fortress, and in time a prison.',
    ),
    soft: l(
      'Sabır ve dirençle derinleşiyorsunuz; birlikte uzun vadeli, kalıcı bir şey kurma gücünüz yüksek. Ortak bir mülk, uzun soluklu bir kariyer planı ya da bir aile büyütmek gibi işlerde sessizce ve kararlı biçimde ilerliyorsunuz. Duygusal açıklık geride kalabilir; güç ve güvenlik öne çıktıkça dışarıdan, hatta birbirinize bile soğuk ve ciddi görünebilirsiniz.',
      'You deepen through patience and resilience; your power to build something lasting together is high. In things like shared property, a long career plan or raising a family, you move forward quietly and with resolve. Emotional openness can fall behind; as power and security take the lead, you can seem cold and serious from outside, even to each other.',
    ),
    hard: l(
      'Güç ve korku iç içe geçmiş; kontrolü kaybetmek ortak kâbusunuz ve bu yüzden birbirinizi kısıtlamaya meyillisiniz. Para, aile ya da gelecek planları üzerine yapılan her konuşma bir pazarlığa, hatta bir sınava dönüşüyor. Bu bağ ancak dürüst bir hesaplaşmayla dönüşebilir; yoksa biriken kırgınlıklar ve güç oyunları sevgiyi yavaş yavaş boğar.',
      'Power and fear are intertwined; losing control is your shared nightmare, so you tend to restrict each other. Every conversation about money, family or future plans turns into a negotiation, even an exam. This bond can only change through an honest reckoning; otherwise piled-up grudges and power games slowly smother the love.',
    ),
  },
  'sun|asc': {
    conj: l(
      'Çift olarak nereye girseniz fark ediliyorsunuz; ilişkinizin kimliği dışarıdan da açıkça okunuyor. Bir düğünde, bir iş yemeğinde ya da sosyal medyada ‘o çift’ olarak anılıyorsunuz ve insanlar sizi hep birlikte düşünüyor. İmajınız o kadar güçlü ki zor dönemlerde bile ‘mutlu çift’ rolünü oynamak zorunda hissedip gerçek sorunları saklayabilirsiniz.',
      'Wherever you walk in as a couple, you get noticed; your relationship’s identity is easy to read from the outside. At a wedding, a work dinner or on social media you are known as ‘that couple’, and people always think of you together. Your image is so strong that even in hard times you may feel you have to play the ‘happy couple’ and hide the real problems.',
    ),
    soft: l(
      'Toplum içinde rahat ve doğal bir çiftsiniz; ilişkinizin ne için var olduğu dışarıya yansıyan halinizle örtüşüyor. Arkadaş ortamlarında sohbeti birlikte taşıyor, birbirinizin cümlesini tamamlıyor ve kimseyi dışarıda bırakmıyorsunuz. İnsanlar sizi o kadar ‘sorunsuz’ görüyor ki zor bir dönemde destek istemek ya da gerçeği söylemek garip gelebilir.',
      'In public you are an easy, natural couple; what your relationship is for matches how it looks from outside. With friends you carry the conversation together, finish each other’s sentences and leave nobody out. People see you as so ‘problem-free’ that asking for support or telling the truth in a hard period can feel awkward.',
    ),
    hard: l(
      'İçeride olan ile dışarıda görünen arasında bir uyumsuzluk var; insanlar sizi tam olarak çözemiyor. Evde gayet iyi anlaşırken bir davette gergin görünebiliyor ya da tersine, dışarıda parlarken eve dönünce ne yapacağınızı bilemiyorsunuz. Başkalarının yorumları sizi etkileyebilir; ‘nasıl görünüyoruz’ kaygısı ‘nasıl hissediyoruz’ sorusunun önüne geçerse ilişki bir sahneye dönüşür.',
      'There is a mismatch between what happens inside and what shows outside; people cannot quite figure you out. You can get along perfectly at home yet look tense at a party, or the reverse: shine in public and not know what to do with each other once you are home. Other people’s comments can sway you; if ‘how do we look’ overtakes ‘how do we feel’, the relationship becomes a stage.',
    ),
  },
  'moon|asc': {
    conj: l(
      'Dışarıda sıcak, şefkatli ve korunaklı bir çift izlenimi veriyorsunuz; insanlar yanınızda kendilerini evde gibi hissediyor. Arkadaşlarınız buluşmalar için sizin evinizi seçiyor, kalabalığın ortasında bile birbirinize dokunuşlarınız ve bakışlarınız göze çarpıyor. Duygularınız yüzünüzden okunuyor; kötü bir gün geçirdiğinizde ya da kavga ettiğinizde bunu kimseden saklayamıyorsunuz.',
      'Out in the world you come across as a warm, caring, sheltering couple; people feel at home around you. Friends pick your place for get-togethers, and even in a crowd your touches and glances stand out. Your feelings show on your faces; when you have had a bad day or a fight, you cannot hide it from anyone.',
    ),
    soft: l(
      'Toplum içinde birbirinizin duygusal ihtiyaçlarını sessizce gözetiyorsunuz; birlikteyken huzurlu ve güven veren bir çift olarak görünüyorsunuz. Bir aile yemeğinde biriniz yorulduğunda öteki fark ettirmeden konuyu değiştiriyor ya da erken kalkmak için bir bahane buluyor. Bu korunaklı hal sizi dış dünyadan biraz yalıtabilir; yeni insanlar ve yeni ortamlar size hep biraz yorucu gelebilir.',
      'In public you quietly look after each other’s emotional needs; together you come across as a calm, reassuring couple. At a family dinner, when one of you gets tired, the other changes the subject unnoticed or finds an excuse to leave early. This sheltered state can insulate you a little from the world; new people and new settings may always feel a bit draining.',
    ),
    hard: l(
      'Duygusal ihtiyaçlarınız ile dışarıya verdiğiniz izlenim arasında gerilim var; ruh haliniz toplum içinde kontrolsüzce açığa çıkabiliyor. Arkadaşlarla bir akşam yemeğinde küçük bir alınganlık herkesin fark ettiği bir soğukluğa dönüşebiliyor. Aile ve yakın çevre ilişkinize fazla karışabilir; özel alanınızın sınırlarını korumazsanız herkes sizin duygusal halinizi yorumlamaya başlar.',
      'There is tension between your emotional needs and the impression you give; your moods can spill out in public uncontrolled. At dinner with friends, a small touchiness can turn into a chill everyone notices. Family and close friends can meddle too much; if you do not guard the edges of your private space, everyone starts interpreting your emotional state.',
    ),
  },
  'venus|asc': {
    conj: l(
      'Birlikte çekici, zarif ve sevimli bir çift olarak görünüyorsunuz; ilişkiniz dışarıya hoş bir enerji yayıyor. Fotoğraflarda uyumlu kıyafetler, davetlerde kolay sohbet ve insanların ‘ne tatlılar’ dediği anlar sizin için sıradan. Güzel görünmek önceliğe dönüşebilir; yüzeyi korumak için çatışmadan kaçmak derindeki sorunları ertelemek anlamına gelir.',
      'Together you come across as an attractive, graceful, lovable couple; your relationship gives off a pleasant energy. Matching outfits in photos, easy chat at parties and moments when people say ‘how sweet are they’ are routine for you. Looking good can become the priority; dodging conflict to protect the surface means postponing the problems underneath.',
    ),
    soft: l(
      'Toplum içinde birbirinize nazik ve sevecensiniz; sevgi diliniz dışarıdan da kolayca görülüyor. Bir buluşmada birbirinize ikram etmek, küçük iltifatlar ya da el ele yürümek size doğal geliyor ve insanlar bundan hoşlanıyor. Herkesle iyi geçinme isteğiniz sınır koymayı zorlaştırabilir; ikiniz için önemli olanı başkalarını memnun etmek uğruna feda edebilirsiniz.',
      'In public you are kind and affectionate with each other; your love language is easy to see from outside. Offering each other food at a gathering, small compliments or walking hand in hand comes naturally, and people enjoy it. Your wish to get along with everyone can make boundaries hard; you may sacrifice what matters to you two in order to please others.',
    ),
    hard: l(
      'Dışarıdaki sevgi dolu görüntü ile içerideki gerçek arasında bir mesafe olabiliyor; çevreniz sizi bazen yanlış okuyor. Bir partide biriniz başkalarıyla fazla ilgilenince öteki kıskanıyor ya da hediye ve para konuları başkalarının önünde gerilim yaratıyor. Dış onay için ilişkiyi süslemek içerideki tatminsizliği gizleyebilir; görüntüye yapılan yatırım gerçek yakınlığın yerini tutmaz.',
      'There can be a distance between the loving picture outside and the reality inside; people sometimes misread you. At a party, when one of you pays too much attention to others, the other gets jealous, or gifts and money cause tension in front of people. Dressing up the relationship for outside approval can hide dissatisfaction inside; investing in appearances does not replace real closeness.',
    ),
  },
  'mars|asc': {
    conj: l(
      'Çift olarak enerjik, iddialı ve harekete geçen bir izlenim veriyorsunuz; insanlar sizi aksiyon çifti olarak görüyor. Birlikte spor yapmak, bir organizasyonu yönetmek ya da bir mücadelenin önüne geçmek size kolay geliyor. Öfkeniz de dışarıdan görünüyor; toplum içinde tartışmak ya da sert tepki vermek çevrenizde ‘kavgacı çift’ imajı yaratabilir.',
      'As a couple you come across as energetic, assertive and quick to act; people see you as the action couple. Working out together, running an event or leading a cause comes easily. Your anger shows from outside too; arguing in public or reacting harshly can earn you a ‘fighting couple’ reputation.',
    ),
    soft: l(
      'Toplum içinde birlikte cesur ve girişkensiniz; bağınız ikinizi de daha atılgan kılıyor ve bu dışarıya güven veriyor. Bir sorunda öne çıkmak, bir planı başlatmak ya da birbirinizi savunmak sizin için içgüdüsel. Hep hareket halinde olduğunuz için durmak ya da kırılganlık göstermek zor gelebilir; güçlü görünme çabası sizi yorabilir.',
      'In public you are bold and enterprising together; your bond makes you both more daring and that reassures others. Stepping up in a problem, launching a plan or defending each other is instinctive. Because you are always on the move, pausing or showing vulnerability can be hard; the effort to look strong can wear you out.',
    ),
    hard: l(
      'Dışarıya karşı sert ya da savunmacı bir tavır takınmaya meyillisiniz; çevrenizde gerginlik yaratabiliyorsunuz. Bir aile toplantısında küçük bir eleştiri ikinizin birden saldırıya geçmesine ya da aranızdaki bir tartışmanın herkesin önünde patlamasına yol açabiliyor. ‘Biz bize yeteriz’ tavrı zamanla sizi yalnızlaştırabilir; öfkeyi dünyaya karşı bir kalkan olarak kullanmak sonunda size döner.',
      'You tend to take a harsh or defensive stance toward the outside; you can create tension around you. At a family gathering, a small criticism can make you both go on the attack, or an argument between you can explode in front of everyone. The ‘we’re enough for each other’ attitude can isolate you over time; using anger as a shield against the world eventually turns back on you.',
    ),
  },
  'saturn|asc': {
    conj: l(
      'Çift olarak ciddi, ağırbaşlı ve güvenilir bir izlenim veriyorsunuz; insanlar size saygı duyuyor ama biraz mesafeli buluyor. Bir davette sorumluluğu üstlenen, her şeyi düzenleyen ve en son ayrılan çift siz oluyorsunuz. Dışarıya soğuk ya da kapalı görünebilirsiniz; insanlar size yaklaşmakta zorlandıkça ilişkiniz yalnız bir adaya dönebilir.',
      'As a couple you come across as serious, dignified and reliable; people respect you but find you a little distant. At a party you are the couple who takes charge, organises everything and leaves last. You can seem cold or closed to outsiders; as people find it hard to get close, your relationship can turn into a lonely island.',
    ),
    soft: l(
      'Toplum içinde istikrarlı ve olgun bir çift olarak görünüyorsunuz; zamanla daha çok takdir topluyorsunuz. Arkadaşlarınız tavsiye için size geliyor, aileler ilişkinizi sağlam buluyor ve ikiniz de bu rolü sessizce taşıyorsunuz. ‘Örnek çift’ olmak sizi rahat bırakmayabilir; hata yapmaya ve dağınık olmaya izin vermediğinizde bağ katılaşır.',
      'In public you look like a stable, mature couple; you earn more appreciation as time goes on. Friends come to you for advice, families see your relationship as solid, and you both carry that role quietly. Being the ‘model couple’ may never let you relax; when you allow no room for mistakes or mess, the bond stiffens.',
    ),
    hard: l(
      'Dışarıya karşı bir baskı ya da yargılanma hissiyle yaşıyorsunuz; çevrenin onayını hiç tam alamıyormuş gibisiniz. Aileler ya da çevre ilişkinizi sorguluyor, siz de kendinizi sürekli kanıtlamak zorunda hissediyorsunuz. Dış baskı sizi birbirinize kenetleyebilir ama içten içe de tüketir; ‘ne derler’ korkusu kararlarınızı ele geçirirse ilişki kendi hayatını yaşayamaz.',
      'You live with a sense of pressure or judgement from outside; it is as if you never quite get your surroundings’ approval. Families or your circle question the relationship, and you feel you constantly have to prove yourselves. Outside pressure can lock you together but also drains you from within; if fear of ‘what will people say’ takes over your decisions, the relationship cannot live its own life.',
    ),
  },
  'pluto|asc': {
    conj: l(
      'Çift olarak yoğun, gizemli ve güçlü bir izlenim veriyorsunuz; insanlar sizden etkileniyor ama tam olarak çözemiyor. Bir ortama girdiğinizde havanın değiştiği oluyor; insanlar sizi ya çok seviyor ya da sizden çekiniyor. Dışarıya karşı aşırı korumacı ve kontrolcü olabilirsiniz; ilişkinizi çevreden saklamak ya da herkesten şüphelenmek sizi yalnızlaştırabilir.',
      'As a couple you come across as intense, mysterious and powerful; people are struck by you but cannot quite read you. The atmosphere sometimes shifts when you enter a room; people either love you or are wary of you. You can be overly protective and controlling toward the outside; hiding the relationship from others or suspecting everyone can isolate you.',
    ),
    soft: l(
      'Toplum içinde derin ve etkili bir çiftsiniz; çevrenizde dönüştürücü bir iz bırakıyorsunuz. Arkadaşlarınız krizlerde size danışıyor, siz de onlara sert ama dürüst tavsiyeler veriyorsunuz. Bu güç bazen yüke dönüşüyor; herkesin sizden çözüm beklemesi kendi sorunlarınıza ayıracağınız enerjiyi tüketebilir.',
      'In public you are a deep, influential couple; you leave a transforming mark on the people around you. Friends consult you in a crisis, and you give them blunt but honest advice. This power sometimes becomes a burden; everyone expecting solutions from you can drain the energy you need for your own problems.',
    ),
    hard: l(
      'Dış dünyayla yoğun bir güç mücadelesi içindesiniz; ilişkiniz çevrenizde gerilim ya da kıskançlık uyandırabiliyor. Eski sevgililer, aile üyeleri ya da arkadaşlar araya giriyor ve siz de onlarla açık ya da gizli bir savaşa tutuşuyorsunuz. Dünyayı düşman görmek ilişkinizi bir sığınak değil bir kuşatma haline getirir; bu hava zamanla birbirinizi de boğabilir.',
      'You are locked in an intense power struggle with the outside world; your relationship can stir tension or jealousy around you. Exes, family members or friends interfere, and you get into open or hidden wars with them. Seeing the world as an enemy turns your relationship into a siege rather than a shelter; over time that atmosphere can smother you both too.',
    ),
  },
};
