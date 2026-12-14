// Kader matrisi yaş haritası: her arkananın o yaş döneminde öne çıkardığı somut olay türleri.
// Kesin olay değil, o dönemde hangi konuların gündeme gelmeye daha açık olduğu.
export type EventTag = 'marriage' | 'love' | 'career' | 'money' | 'move' | 'family' | 'child' | 'study' | 'health' | 'ending';
type L = { tr: string; en: string };
const l = (tr: string, en: string): L => ({ tr, en });

export const EVENT_TAG: Record<EventTag, L> = {
  marriage: l('Evlilik / resmi birliktelik', 'Marriage / commitment'),
  love: l('Aşk ve yeni ilişki', 'Love and new relationship'),
  career: l('Terfi, iş değişikliği, yükseliş', 'Promotion, job change, rise'),
  money: l('Para ve kazanç', 'Money and income'),
  move: l('Taşınma, yurt dışı, uzun yol', 'Moving, abroad, long travel'),
  family: l('Aile ve ev konuları', 'Family and home'),
  child: l('Çocuk, hamilelik, yaratıcı üretim', 'Children, pregnancy, creative output'),
  study: l('Eğitim, sınav, yeni beceri', 'Study, exams, new skills'),
  health: l('Sağlık ve beden', 'Health and body'),
  ending: l('Bitiş, kopuş, büyük değişim', 'Endings, breaks, big change'),
};

export const AGE_EVENTS: Record<number, { tags: EventTag[]; text: L }> = {
  1: { tags: ['career', 'study'], text: l('Yeni bir işe, projeye ya da kendi işine başlama dönemi; elinde ne varsa onunla başlatırsın.', 'A time to start a new job, project or your own business; you start with what you have.') },
  2: { tags: ['study', 'health'], text: l('İçe dönük, öğrenmeye ve sezgiye açık bir dönem; gizli kalan bir konu ortaya çıkabilir, hormon ve döngülere dikkat.', 'An inward period open to learning and intuition; something hidden may surface; watch hormones and cycles.') },
  3: { tags: ['marriage', 'child', 'money', 'family'], text: l('Bereket dönemi: evlilik, hamilelik, ev kurma ve maddi büyüme için en açık yaşlardan biri.', 'A fertile period: one of the most open ages for marriage, pregnancy, setting up a home and material growth.') },
  4: { tags: ['career', 'money'], text: l('Statü, yetki ve sorumluluk artar; terfi, yöneticilik ya da düzenli gelir kurma dönemi.', 'Status, authority and responsibility grow; a time for promotion, management or building steady income.') },
  5: { tags: ['study', 'marriage'], text: l('Öğretmen, akıl hocası ve geleneklerle ilgili dönem; diploma, sertifika, resmi tören ve nikâh gündeme gelebilir.', 'A period of teachers, mentors and tradition; diplomas, certificates, formal ceremonies and weddings may come up.') },
  6: { tags: ['love', 'marriage'], text: l('Seçim ve aşk dönemi: ciddi bir ilişki başlar ya da var olan ilişki için karar verilir; iki yol arasında kalabilirsin.', 'A period of choice and love: a serious relationship begins or a decision is made about an existing one; you may be torn between two paths.') },
  7: { tags: ['career', 'move'], text: l('Hareket ve zafer: taşınma, yurt dışı, araç alma, hızlı yükseliş; hedefe kendin sürersen kazanırsın.', 'Movement and victory: moving, going abroad, buying a vehicle, fast rise; you win if you drive towards the goal yourself.') },
  8: { tags: ['health'], text: l('Hukuk, sözleşme ve adalet konuları; resmi işler, dava ya da kontrat dönemi. Dengesiz yaşam bedende görünür.', 'Law, contracts and justice; official paperwork, lawsuits or contracts. An unbalanced life shows in the body.') },
  9: { tags: ['study'], text: l('Yalnızlaşma, araştırma ve olgunlaşma; ilişkilerde mesafe, ruhsal ya da akademik derinleşme.', 'Solitude, research and maturing; distance in relationships, spiritual or academic depth.') },
  10: { tags: ['money', 'career'], text: l('Kader çarkı döner: beklenmedik fırsat, şans, para girişi ya da hayat yönünün aniden değişmesi.', 'The wheel turns: unexpected opportunity, luck, money coming in or a sudden change of direction.') },
  11: { tags: ['health'], text: l('Güç ve dayanıklılık dönemi: yoğun çalışma, spor, beden gücüyle sonuç alma; öfke kontrolü sınanır.', 'A period of strength and endurance: hard work, sport, results through physical power; anger control is tested.') },
  12: { tags: ['health'], text: l('Askıda kalma ve fedakârlık: işler beklemeye girer, bakış açın değişir; sağlıkta dinlenme şart.', 'Suspension and sacrifice: things are put on hold, your perspective changes; rest is essential for health.') },
  13: { tags: ['ending', 'move'], text: l('Köklü dönüşüm: bir ilişki, iş ya da yaşam düzeni kapanır ve yenisine yer açılır; taşınma ve ayrılık mümkün.', 'Deep transformation: a relationship, job or way of life closes and makes room for a new one; moves and separations are possible.') },
  14: { tags: ['health', 'love'], text: l('Denge ve iyileşme: ilişkiler yumuşar, beden toparlanır; acele etmeden kurulan bağlar kalıcı olur.', 'Balance and healing: relationships soften, the body recovers; bonds built without hurry last.') },
  15: { tags: ['money', 'love'], text: l('Tutku, para ve bağımlılık dönemi: güçlü çekim, büyük kazanç ya da borç; kontrol ve bağımlılık ilişkilerine dikkat.', 'A period of passion, money and attachment: strong attraction, big gains or debt; watch control and dependency.') },
  16: { tags: ['ending', 'move'], text: l('Ani yıkım ve kurtuluş: plan dışı değişim, iş ya da ev kaybı, ilişkide kırılma; sağlam olmayan ne varsa düşer.', 'Sudden collapse and release: unplanned change, losing a job or home, a break in a relationship; whatever is not solid falls.') },
  17: { tags: ['career', 'love', 'study'], text: l('Umut ve görünürlük: yeteneklerin fark edilir, sanat, sosyal medya ve ünle ilgili fırsatlar; yeni bir aşka açıklık.', 'Hope and visibility: your talents get noticed, chances in art, social media and fame; openness to new love.') },
  18: { tags: ['family', 'health'], text: l('Belirsizlik ve korkular: aile sırları, anneyle ilgili konular, kafa karışıklığı; uyku ve su tutma gibi beden sinyalleri.', 'Uncertainty and fears: family secrets, mother issues, confusion; body signals like sleep and water retention.') },
  19: { tags: ['child', 'career', 'marriage'], text: l('Başarı ve sevinç: çocuk, kutlama, takdir ve parlama; evlilik ve aile kurmak için de olumlu.', 'Success and joy: children, celebration, recognition and shining; also good for marriage and family.') },
  20: { tags: ['family'], text: l('Uyanış ve hesaplaşma: aile ve soy konuları, eski bir meselenin kapanması, hayat amacını yeniden tanımlama.', 'Awakening and reckoning: family and lineage matters, an old issue closes, redefining your life purpose.') },
  21: { tags: ['move', 'career', 'marriage'], text: l('Tamamlanma ve dünya: büyük bir hedefe ulaşma, yurt dışı, uluslararası iş, bir döngünün mutlu kapanışı.', 'Completion and the world: reaching a big goal, abroad, international work, the happy close of a cycle.') },
  22: { tags: ['move', 'love'], text: l('Sıfırdan başlama ve özgürlük: plansız yolculuk, yeni bir şehir ya da beklenmedik bir aşk; risk de şans da yüksek.', 'Starting from zero and freedom: unplanned trips, a new city or unexpected love; both risk and luck are high.') },
};

/** Gerçekçi yaş aralıkları: evlilik için 0-17 ve 70+ yaşları göstermeyiz vb. */
export const TAG_AGE: Record<EventTag, [number, number]> = {
  marriage: [18, 60], love: [14, 75], career: [18, 68], money: [16, 80], move: [16, 80], family: [0, 80], child: [20, 45], study: [6, 60], health: [0, 80], ending: [10, 80],
};
