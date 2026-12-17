// Sinastri ev bindirmeleri C: Ay Düğümü, Lilith, Chiron ve Juno’nun 1-12. evlerdeki etkisi.
// Her yerleşim alanı kendi cümlesiyle yazıldı; yönü (in/out) başa eklenen kısa bir giriş belirler.
import type { OvText } from './synTypes';
const l = (tr: string, en: string) => ({ tr, en });
type Row = [string, string];
const NAME: Record<string, { tr: string; en: string }> = {
  node: { tr: 'Ay Düğümü', en: 'North Node' }, lilith: { tr: 'Lilith', en: 'Lilith' },
  chiron: { tr: 'Chiron', en: 'Chiron' }, juno: { tr: 'Juno', en: 'Juno' },
};
const ord = (n: number, lang: 'tr' | 'en') => (lang === 'tr' ? `${n}.` : `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`);
const mk = (id: string, rows: Row[], en: Row[]): Record<number, OvText> => {
  const out: Record<number, OvText> = {};
  rows.forEach(([tr], i) => {
    const h = i + 1, n = NAME[id];
    out[h] = {
      in: l(`{Onun} ${n.tr} noktası senin ${ord(h, 'tr')} evine düşüyor. ${tr}`, `{Onun} ${n.en} falls in your ${ord(h, 'en')} house. ${en[i][0]}`),
      out: l(`Senin ${n.tr} noktan {Onun} ${ord(h, 'tr')} evine düşüyor. ${rows[i][1]}`, `Your ${n.en} falls in {Onun} ${ord(h, 'en')} house. ${en[i][1]}`),
    };
  });
  return out;
};

export const OVT_C: Record<string, Record<number, OvText>> = {
  node: mk('node', [
    ['Seninle tanışmak, kendini nasıl sunduğunu değiştirmeye iten bir çağrıdır; {O} seni olduğundan biraz daha cesur biri olmaya çağırır.', '{O} sana yeni bir kimlik denemen için cesaret verir; yanında dışarıya daha açık bir yüzle çıkarsın.'],
    ['Para, değer ve güven konusunda {O} seni yeni bir ölçüye taşır; “neye değer veriyorum” sorusu bu ilişkide netleşir.', 'Yanında sahip olduklarını ve değer verdiğin şeyleri yeniden tartarsın; {O} bu konuda yön gösterir.'],
    ['{O} seni konuşmaya, öğrenmeye ve kardeş ya da komşu çevrene yeniden açılmaya çağırır; sohbetlerle yön bulursun.', 'Yanında fikir paylaşmak ve öğrenmek yolunu açar; {O} konuşmanla bir kapı aralar.'],
    ['Ev, aile ve kök meselesinde yönünü {O} gösterir; birlikte bir yuva kurma ya da eski yaralı bir aile konusuna bakma çağrısıdır.', 'Yuva ve aile alanında {Ona} yol gösterirsin; yanında bir ev duygusu kurulur.'],
    ['Seninle eğlenmek, yaratmak ve içindeki çocuğu çıkarmak {O} için bir yön işaretidir; flört ve oyun yoluyla gelişirsiniz.', 'Yanında oyun, yaratıcılık ve aşk tarafı açılır; {O} kendini daha ifade eder hale gelir.'],
    ['{O} seni günlük düzen, sağlık ve işine daha özenli bakmaya çağırır; küçük alışkanlıklar yoluyla yön bulursun.', 'Yanında günlük düzen ve emek konusunda {O} bir yön bulur; sana güvenip işleri sana emanet eder.'],
    ['Bu, “evlenilecek ya da ortak yol yürünecek kişi” hissi veren bir temastır; {O} seni ikili bağların dersine çağırır.', 'Yanında ilişki ve ortaklık dersinin öğretmeni olursun; {O} seninle “biz” olmayı öğrenir.'],
    ['Paylaşılan para, derin güven ve dönüşüm temaları {O} ile kader gibi gündeme gelir; bir şeyi bırakıp yenilenmeye çağrılırsın.', 'Yanında ortak kaynaklar ve derin yakınlık konusu açılır; {O} bir şeyi bırakıp dönüşür.'],
    ['{O} seni ufkunu genişletmeye, yolculuğa ve inançlarını sorgulamaya çağırır; yanında dünyan büyür.', 'Yanında yolculuk, öğrenme ve anlam arayışı açılır; {O} hayata daha geniş bakar.'],
    ['{O} seni kariyer ve görünürlük konusunda bir adım öne çağırır; hedeflerini yüksek sesle söylemeni sağlar.', 'Yanında meslek ve toplumsal rol alanında yön gösterirsin; {O} seninle iş hedeflerini netleştirir.'],
    ['{O} seni dostluk çevrene ve ortak ideallere çağırır; yanında bir topluluğun parçası olursun.', 'Yanında arkadaşlık ve ortak hayaller yoluyla gelişirsiniz; {O} sosyal çevresini sende bulur.'],
    ['{O} seni yalnızlığa, iç dünyaya ve bırakmaya çağırır; sessizlik ve ruhsal temizlik yoluyla yön bulursun.', 'Yanında gizli kalan şeyler bırakılır; {O} sende ruhsal bir dinlenme alanı bulur.'],
  ], [
    ['Meeting {O} pushes you to change how you present yourself; they call you to be a little braver than you are.', '{O} gets the courage to try a new identity with you; they step out with a more open face.'],
    ['{O} moves you to a new measure around money, value and security; “what do I value” becomes clear here.', 'Near you {O} reweighs what they own and value; you give direction there.'],
    ['{O} calls you to talk, learn and reopen to siblings and neighbours; you find direction through conversation.', 'You open the door to sharing ideas and learning; {O} finds a path through your words.'],
    ['{O} shows you the way on home, family and roots; a call to build a home together or look at an old family wound.', 'You guide {O} in the home and family area; a feeling of home is built near you.'],
    ['Playing, creating and releasing the inner child is a direction sign for you with {O}; you grow through flirting and play.', 'Your presence opens {O}’s playful, creative and romantic side; they express themselves more.'],
    ['{O} calls you to look after daily routine, health and work with more care; you find direction through small habits.', 'With you {O} finds direction in routine and effort; they trust you and hand things over.'],
    ['This is a “person to marry or walk a shared road with” contact; {O} calls you to the lesson of partnership.', 'You become the teacher of partnership for {O}; with you they learn to be “we”.'],
    ['Shared money, deep trust and transformation arise with {O} like fate; you are called to release something and renew.', 'Shared resources and deep closeness open near you; {O} lets something go and transforms.'],
    ['{O} calls you to widen your horizon, to travel and to question beliefs; your world gets bigger beside them.', 'Travel, learning and the search for meaning open near you; {O} looks at life more widely.'],
    ['{O} calls you a step forward in career and visibility; they get you to say your goals out loud.', 'You guide {O} in career and public role; they sharpen their work goals with you.'],
    ['{O} calls you to your friends and shared ideals; beside them you become part of a community.', 'You grow through friendship and shared dreams; {O} finds their social circle in you.'],
    ['{O} calls you to solitude, the inner world and letting go; you find direction in silence and spiritual cleansing.', 'Things hidden are released near you; {O} finds a place of spiritual rest in you.'],
  ]),
  lilith: mk('lilith', [
    ['Seninle birlikte kendin hakkında en az sevdiğin ve en çok saklayan yanın görünür olur; {O} bunu kışkırtıcı bir çekimle çıkarır.', 'Yanında {O} kendini fazla sert ya da fazla çekici hisseder; imajı yargılanır, ama sen onu cezbedersin.'],
    ['Para, sahip olma ve değer meselesinde {O} seni gerginleştirir; “beni sadece bedenim ya da parasıyla mı istiyor” şüphesi doğabilir.', 'Maddi güven alanında {Onun} içinde bir utanç ya da kıskançlık dürtüsü uyandırırsın.'],
    ['Sözler ve imalar yoluyla çekim kurarsınız; {O} söyledikleriyle seni tahrik eder, aklını esir alır. Yazışmalar tehlikeli bir yakınlık yaratabilir.', 'Sözlerin {O} için yasak bir tada sahiptir; senin söylemediğin şeyi bile duyar.'],
    ['Aile, çocukluk ve yuva konularında {O} sende eski bir gölgeyi harekete geçirir; ev içi bir sır ya da bastırılmış bir öfke ortaya çıkabilir.', 'Yanında {O} ailesine dair saklanmış bir sırrı ya da öfkeyi hisseder.'],
    ['Aşkta ve cinsellikte yoğun, sınırları zorlayan bir çekimdir; {O} seni kontrol edilemez bir arzuyla tanışır. Kıskançlık ve rekabet eşlik eder.', 'Yanında {Onun} arzusu zapt edilemez hale gelir; seni hem ister hem korkar.'],
    ['Günlük rutin içinde bile tahrik edici bir gerilim vardır; {O} işini ya da sağlığını bir ayaklanma gibi sarsabilir.', 'Yanında {O} rutinini bırakıp “neden bu kadar kuralı var” diye isyan edebilir.'],
    ['Bu, ilişki yapısını sarsan yasak ve bağımlılık yaratan bir temas olabilir; {O} sende “bu kişiye bulaşmamalıyım” duygusu uyandırır. Güç mücadelesi sıktır.', 'Sen {O} için karşı konulamaz ve riskli bir ortaktır; ilişki güç oyunlarına açık hale gelir.'],
    ['Derin cinsellik, güç ve takıntı temaları öne çıkar; {O} sende bastırdığın bir isteği açığa çıkarır. Paylaşılan kaynaklarda manipülasyon izi olabilir.', 'Yanında {Onun} tabu duyguları açılır; yoğun ve ağır bir yakınlık kurarsınız.'],
    ['{O}, inançlarını ve “doğru” saydığın şeyleri sert biçimde sorgulatır; moral üstünlük kavgası çıkabilir.', 'Yanında {O} kendi doğruları ve ahlak anlayışıyla yüzleşir; seninle tartışmak onu cezbeder.'],
    ['Kariyer ve itibar konusunda {O} seni yasak bir çekimle sarsar; ilişki gizli kalsın isteyebilirsin. Güç ve otorite çatışması sık görülür.', 'Yanında {O} itibarını riske atıp seni seçmeyi düşünür; kariyer alanında tabu bir bağ olabilir.'],
    ['Arkadaş çevresinde {O} “yanlış” sayılan bir çekim yaratır; grup içindeki yasak ilişki ya da dışlanma temaları vardır.', 'Yanında {O} sosyal çevresinin kabul etmediği bir yakınlık duyar; toplulukta fısıltı konusu olabilirsiniz.'],
    ['{O} bilinçaltında saklı arzularını ve korkularını açığa çıkarır; gizli ya da kapalı bir ilişki ya da bağımlılık riski vardır.', 'Yanında {Onun} gizli kalmış isteği ve utancı yüzeye çıkar; seninle ruhsal olarak dağılabilir.'],
  ], [
    ['With them, the side of yourself you like least and hide most becomes visible; {O} brings it out with a provocative pull.', 'Near you {O} feels too harsh or too alluring; their image is judged, but you draw them in.'],
    ['{O} makes you tense about money, possession and value; the doubt “does this person want me only for my body or my money” can arise.', 'In the area of material security you wake a shame or jealous urge in {O}.'],
    ['You build attraction through words and hints; {O} teases you with what they say and holds your mind captive. Messaging can create a risky intimacy.', 'Your words have a forbidden taste for {O}; they hear even what you leave unsaid.'],
    ['{O} stirs an old shadow in you around family, childhood and home; a household secret or a suppressed anger can surface.', 'Near you {O} feels a hidden secret or anger about their family.'],
    ['An intense, boundary-pushing pull in love and sex; {O} introduces you to an uncontrollable desire. Jealousy and rivalry come along.', 'Near you {O}’s desire becomes untamable; they both want you and fear you.'],
    ['Even inside daily routine there is a provocative tension; {O} can shake your work or health like an uprising.', 'Near you {O} may drop routine and rebel: “why are there so many rules?”'],
    ['This can be a forbidden, addictive contact that shakes the relationship’s structure; {O} wakes “I shouldn’t get involved with this person” in you. Power struggles are frequent.', 'You are an irresistible and risky partner for {O}; the relationship becomes open to power games.'],
    ['Deep sexuality, power and obsession come forward; {O} exposes a want you suppressed. There may be traces of manipulation around shared resources.', 'Near you {O}’s taboo feelings open; you build an intense and heavy closeness.'],
    ['{O} forces a harsh questioning of your beliefs and what you call “right”; a fight over moral high ground can break out.', 'Near you {O} faces their own truths and morals; arguing with you attracts them.'],
    ['{O} shakes you with a forbidden pull around career and reputation; you may want the relationship kept secret. Power and authority conflicts are common.', 'Near you {O} considers risking their standing to choose you; a taboo bond can form in the career area.'],
    ['In your friend circle {O} creates a pull seen as “wrong”; themes of forbidden relationships or exclusion within the group.', 'Near you {O} feels a closeness their social circle would not accept; you can become the group’s whisper.'],
    ['{O} brings your hidden desires and fears out of the unconscious; a secret or closed relationship, or an addiction risk.', 'Near you {O}’s hidden wish and shame surface; with you they can come apart spiritually.'],
  ]),
  chiron: mk('chiron', [
    ['{O} senin görünüşün ya da kendini sunuşunla ilgili eski bir yaraya dokunur; bir bakışla hem iyileşir hem acırsın.', 'Yanında {O} kendi görünüşü ve kimliğiyle ilgili yarasını hisseder; sen ona şefkatle bakarsın.'],
    ['Değer ve yeterlilik duygunda eski bir yara vardır; {O} bunu parayla ya da değer verme biçimiyle dokunur. Yanında kendine değer biçmeyi öğrenebilirsin.', 'Yanında {O} kendi değeri ve güvenliği hakkındaki yarasını fark eder; senin tutumun onu yatıştırır.'],
    ['İletişim ve söz konusunda eski bir yara tetiklenir; “beni anlamıyorlar” hissi {O} ile yüzeye çıkar. Doğru ifade bulunursa iyileşir.', 'Yanında {Onun} “yeterince zeki ya da yetkin değilim” korkusu ve söz yarası ortaya çıkar; seninle konuşarak iyileşir.'],
    ['Aile ve çocukluk yarası {O} ile yeniden açılır; eksik kalan ilgi ya da ev duygusu bu ilişkide hatırlanır.', 'Yanında {O} ailesine dair yarasını hisseder; sen ona bir “ev” duygusu verirsin.'],
    ['Aşkta ve yaratıcılıkta eski bir yara vardır; {O} seni “sevilmeye layık mıyım” sorusuyla yüzleştirir. İyileşme ancak oyuna izin vermekle gelir.', 'Yanında {O} sevgiye ve neşeye dair yarasını hisseder; senin yanında oynamayı yeniden öğrenir.'],
    ['Sağlık, iş ve “yeterince iyi yapamıyorum” duygusu {O} ile tetiklenir; mükemmeliyetçilik yarası açılır.', 'Yanında {O} işinde ya da bedeninde taşıdığı yaranın farkına varır; senin ilgin ona şifa gibi gelir.'],
    ['İlişki yarası: bağlanma, terk edilme ya da seçilmeme korkusu {O} ile yüzeye çıkar. Bu ilişki hem en çok acıtan hem en çok iyileştiren olabilir.', 'Yanında {O} ilişki kurma yarasını hisseder; sen onun için “şifa getiren” ortak olursun.'],
    ['Yoğun yakınlık, güven ve kayıp yaraları {O} ile açılır; iyileşme ancak kırılganlığı göstermekle olur.', 'Yanında {O} derin güven ve kayıp yarasını hisseder; seninle yakınlığa güvenmeyi dener.'],
    ['İnanç, anlam ve “nereye aitim” soruları {O} ile yaralı bir yerden dokunur; öğretmen ya da rehber rolü iyileştirir.', 'Yanında {O} inançlarındaki ya da yolculuğundaki yarayı hisseder; sen ona yol gösterebilirsin.'],
    ['Kariyer ve toplumdaki yer konusunda eski bir yara tetiklenir; {O} “yeterince başarılı mıyım” sorusunu açar. Takdir edilmek iyileştirir.', 'Yanında {O} kariyer ve itibarla ilgili yarasını hisseder; senin saygın tavrın onu güçlendirir.'],
    ['Dışlanma ve “aitlik” yaraları {O} ile yeniden açılır; arkadaş çevresinde kabul görmek iyileştirir.', 'Yanında {O} dışlanma yarasını hisseder; sen ona ait olma duygusu verirsin.'],
    ['Gizli yaralar, ruhsal acı ve yalnızlık {O} ile yüzeye çıkar; sessiz bir yakınlık iyileştirir. Başkalarının acısını kendine almak riski vardır.', 'Yanında {O} saklı acısını hisseder; senin şefkatin ona güvenli bir liman olur.'],
  ], [
    ['{O} touches an old wound about how you look or present yourself; one glance can both heal and hurt.', 'Near {O} you feel their wound about looks and identity; you look at them with tenderness.'],
    ['There is an old wound in your sense of worth; {O} touches it through money or the way they value. Beside them you can learn to value yourself.', 'Near you {O} notices their wound about worth and security; your attitude soothes them.'],
    ['An old wound about communication and speech is triggered; “they don’t understand me” surfaces with {O}. It heals if the right words are found.', 'Near you {O}’s fear of “not clever or capable enough” and their speech wound appear; they heal by talking with you.'],
    ['A family and childhood wound reopens with {O}; missing attention or a lost sense of home is remembered in this relationship.', 'Near you {O} feels their family wound; you give them a feeling of “home”.'],
    ['There is an old wound in love and creativity; {O} confronts you with “am I worthy of love”. Healing comes only by allowing play.', 'Near you {O} feels the wound about love and joy; with you they learn to play again.'],
    ['Health, work and the feeling “I can’t do it well enough” are triggered by {O}; the perfectionism wound opens.', 'Near you {O} becomes aware of a wound in their work or body; your attention feels like medicine.'],
    ['The relationship wound: fear of attachment, abandonment or not being chosen surfaces with {O}. This relationship can be both the most painful and the most healing.', 'Near you {O} feels their wound about relating; you become the healing partner for them.'],
    ['Wounds around deep closeness, trust and loss open with {O}; healing comes only by showing vulnerability.', 'Near you {O} feels the wound of deep trust and loss; with you they test trusting closeness.'],
    ['Questions of belief, meaning and “where do I belong” are touched from a wounded place by {O}; a teacher or guide role heals.', 'Near you {O} feels the wound in their beliefs or journey; you can show them the way.'],
    ['An old wound about career and social place is triggered; {O} opens “am I successful enough”. Being appreciated heals.', 'Near you {O} feels their wound about career and reputation; your respectful stance strengthens them.'],
    ['Wounds of exclusion and belonging reopen with {O}; being accepted in the friend circle heals.', 'Near you {O} feels the wound of exclusion; you give them a sense of belonging.'],
    ['Hidden wounds, spiritual pain and loneliness surface with {O}; quiet closeness heals. There is a risk of taking on others’ pain.', 'Near you {O} feels their hidden pain; your compassion becomes a safe harbour.'],
  ]),
  juno: mk('juno', [
    ['{O} sende “bu kişiyle evlenilir” duygusunu ilk görüşte uyandırır; birlikteyken ilişki kamuya açık, kalıcı bir hal alır.', 'Yanında {O} bağlanmaya hazır biri gibi görünür; seni görünce “ciddi” bir ilişki fikri aklına gelir.'],
    ['Bağlılık para ve ortak güvenlik üzerinden kurulur; {O} ile geleceği ortak hesapla planlamak kolay gelir. Ortak harcama kuralları bağın temelidir.', 'Yanında {O} ilişkiyi ortak malvarlığı ve güvence üzerinden düşünür.'],
    ['Bağlılık sohbet ve yazışmayla büyür; {O} ile her gün konuşmak sözleşme gibi bir rutin haline gelir. Kardeş ya da komşu çevresi ilişkiyi onaylar.', 'Yanında {O} bağlılığı söz vermekle gösterir; yazışmalarınız ciddiyet taşır.'],
    ['{O} ile bir yuva kurma fikri kendiliğinden doğar; aile onayı ve ortak ev konusu ilişkinin merkezidir. Birlikte yaşamak bağlılığın doğal ifadesidir.', 'Yanında {O} bir ev ve aile hayali kurar; seninle kök salmak ister.'],
    ['Flört kısa sürede ciddi bir bağa evrilir; {O} ile oyun ve aşk, evlilik ve çocuk fikrine açılır. Neşe bağlılığı besler.', 'Yanında {O} romantizmi ciddiye alır; aşk ona evlilik gibi gelir.'],
    ['Bağlılık gündelik hizmet ve emek üzerinden kurulur; {O} ile birbirinizin hayatını kolaylaştırmak “evlilik” gibi hissedilir. Düzenli rutin bağın dilidir.', 'Yanında {O} bağlılığı ilgi ve yardımla gösterir; sana güvenilir bir ortak gözüyle bakar.'],
    ['Bu, evlilik sinastrisinin klasik temaslarından biridir; {O} sende “işte bu kişi” duygusu bırakır. İlişki hukuki ya da sosyal olarak kabul görmeye yatkındır.', 'Sen {O} için aradığı ortak imgesine uyarsın; bağlılık beklentisi hızlıca yükselir.'],
    ['Bağlılık derin ve sınavlıdır; {O} ile ortak para, sır ve sadakat konusu ilişkiyi şekillendirir. Birbirinize tamamen teslim olmayı öğrenirsiniz.', 'Yanında {O} sadakat ve tam teslimiyet ister; ilişki ortaklık kadar derinleşmeye yatkındır.'],
    ['Ortak inanç, yolculuk ve yaşam felsefesi bağlılığı besler; {O} ile “aynı yöne bakmak” evliliğin özüdür. Yurt dışı ya da farklı kültürden bir bağ olabilir.', 'Yanında {O} seninle ortak bir hayat felsefesi kurmak ister; farklı bir kültür ya da ufuk ilişkiyi zenginleştirir.'],
    ['Bağlılık sosyal statü ve kariyerle iç içedir; {O} ile ilişki dışarıya “güçlü bir çift” imajı verir. Birlikte bir iş ya da proje kurulabilir.', 'Yanında {O} seni kariyeri ve toplumsal konumu içinde bir ortak olarak görür.'],
    ['Bağlılık arkadaşlıktan doğar; {O} ile “önce dost sonra eş” olma yolu vardır. Ortak çevre ve ortak ideallerle evlilik kararı olgunlaşır.', 'Yanında {O} seni en yakın dostu ve gelecekteki eşi olarak görür.'],
    ['Bağlılık ruhsal ve sessizdir; {O} ile bir tür “kader bağı” hissedilir ama sözleşmesi belirsiz kalabilir. Birlikte inziva ya da maneviyat paylaşımı bağı güçlendirir.', 'Yanında {O} ruhsal bir eş arar; ilişki resmîleşmeden de derin hissedilir.'],
  ], [
    ['{O} wakes the feeling “this is someone you marry” in you at first sight; together the relationship becomes public and lasting.', 'Near you {O} looks ready to commit; seeing you brings a “serious” relationship to mind.'],
    ['Commitment is built through money and shared security; planning the future with a shared budget is easy with {O}. Rules for shared spending are the foundation of the bond.', 'Near you {O} thinks of the relationship through shared assets and security.'],
    ['Commitment grows through conversation and messages; talking daily with {O} becomes a routine like a contract. Siblings or neighbours approve of the relationship.', 'Near you {O} shows commitment by giving their word; your messages carry seriousness.'],
    ['The idea of building a home with {O} arises on its own; family approval and a shared home sit at the centre. Living together is the natural expression of commitment.', 'Near you {O} dreams of a home and family; they want to put down roots with you.'],
    ['Flirting soon turns into a serious bond; play and love with {O} open to the idea of marriage and children. Joy feeds commitment.', 'Near you {O} takes romance seriously; love feels like marriage to them.'],
    ['Commitment is built through daily service and effort; making each other’s life easier with {O} feels like “marriage”. A steady routine is the language of the bond.', 'Near you {O} shows commitment through care and help; they see you as a reliable partner.'],
    ['This is one of the classic contacts of marriage synastry; {O} leaves you with the feeling “this is the one”. The relationship tends to gain legal or social recognition.', 'You fit {O}’s image of the partner they seek; their expectation of commitment rises fast.'],
    ['Commitment is deep and tested; shared money, secrets and loyalty with {O} shape the relationship. You learn to surrender fully to each other.', 'Near you {O} wants loyalty and full surrender; the relationship tends to deepen like a true partnership.'],
    ['Shared belief, travel and life philosophy feed commitment; “looking in the same direction” with {O} is the core of marriage. A bond from abroad or a different culture is possible.', 'Near you {O} wants to build a shared life philosophy with you; a different culture or horizon enriches the relationship.'],
    ['Commitment is intertwined with status and career; the relationship with {O} gives an image of a “strong couple”. A shared business or project can be built.', 'Near you {O} sees you as a partner within their career and social position.'],
    ['Commitment is born from friendship; with {O} there is a path of “first friend, then spouse”. The decision to marry matures through shared circles and ideals.', 'Near you {O} sees you as their closest friend and future spouse.'],
    ['Commitment is spiritual and quiet; with {O} a kind of “bond of fate” is felt but the contract can stay undefined. Shared retreat or spirituality strengthens the bond.', 'Near you {O} looks for a spiritual partner; the relationship feels deep even before it becomes official.'],
  ]),
};
