// İlişki hikâyesi: her olayın İKİ KİŞİ tarafından nasıl yaşandığı, kişilerin kendi doğum haritalarından okunur
// (olay anının gökyüzü iki kişi için aynıdır; farkı doğum haritaları yaratır). Kural tabanlı, yapay zekâ yok.
import type { BodyId, Chart } from './astro';
import { angleDiff, norm } from './astro';
import { SIGNS } from '../content/base';

export type Kind = 'start' | 'breakup' | 'reunion';
export interface PItem { tech: string; text: string; voice?: string }
interface P { name: string; chart: Chart }

/** Doğum Ay'ının burcu: olay anındaki ilk duygusal tepki ve iç ses. [başlangıç, ayrılık, barışma] */
const MOON: [string, string][][] = [
  /* Koç */ [['İlk andan heyecanlandı ve bunu saklamadı; bekleyip görmek yerine hemen bir adım attı.', 'Ya şimdi ya hiç.'], ['Önce öfkelendi, hızlı ve sert tepki verdi; üzüntü ancak günler sonra, öfke dinince geldi.', 'Madem öyle, ben de giderim.'], ['Affetmesi çabuk oldu ama heyecanı da çabuk söndü; ilk günlerin coşkusunu yeniden aradı.', 'Bu sefer farklı olacak, değil mi?']],
  /* Boğa */ [['Acele etmedi; güvenip güvenemeyeceğini sessizce tarttı, karar verdikten sonra da kolay vazgeçmedi.', 'Önce emin olayım.'], ['Kabullenmesi en uzun süren taraf oldu; alışkanlıkları, eşyaları, ortak rutini bırakmak ona ayrılığın kendisinden zor geldi.', 'Her şey yerli yerindeydi, neden?'], ['Dönmeyi en çok o istedi, çünkü tanıdık olan güven verir; ama kırgınlığı sessizce sakladı.', 'Bildiğim yere döndüm.']],
  /* İkizler */ [['Mesajlarla, sohbetle ısındı; hissettiklerinden önce merak etti, konuştukça bağlandı.', 'Bu konuşma bitmesin.'], ['Duygusunu konuşarak, anlatarak, analiz ederek işledi; acıyı hissetmek yerine açıklamaya çalıştı.', 'Neden oldu, anlamam lazım.'], ['Barışma bir konuşmayla geldi; söylenen her kelimeyi tarttı ama asıl duyguyu hâlâ tam söylemedi.', 'Konuşursak çözeriz.']],
  /* Yengeç */ [['Kalbini hemen açmadı, önce güvende olup olmadığını yokladı; güvenince de bütünüyle bağlandı.', 'Burada güvende miyim?'], ['Derinden yaralandı ve içine kapandı; dışarıdan sakin görünse de geçmişe, eski mesajlara tekrar tekrar döndü.', 'Ben her şeyimi vermiştim.'], ['Geri dönüşte önce yuvanın, güvenin yeniden kurulmasını bekledi; bir sonraki kırgınlığa karşı tetikte kaldı.', 'Bir daha incinmek istemiyorum.']],
  /* Aslan */ [['Görülmek ve seçilmek onu ısıttı; ilgi gördüğü anda kalbi açıldı ve bunu cömertçe gösterdi.', 'Beni gerçekten görüyor.'], ['En çok gururu yaralandı; acısını göstermemeye, “iyiyim” görüntüsünü korumaya çalıştı.', 'Benim değerimi bilmedi.'], ['Dönmek için önce değer gördüğünü hissetmesi gerekti; özür ve jest olmadan kalbi tam açılmadı.', 'Beni kaybetmenin ne demek olduğunu anladı mı?']],
  /* Başak */ [['Hissettiklerini hemen göstermedi; ayrıntıları, tutarlılığı izledi, aklı kalbinden önce çalıştı.', 'Bu mantıklı mı?'], ['Hatanın nerede olduğunu kendi içinde tek tek aradı; suçu çoğu zaman önce kendinde buldu.', 'Neyi yanlış yaptım?'], ['Barışırken düzeltilmesi gerekenlerin listesini kafasında tuttu; söz verilenlerin yapılıp yapılmadığını izledi.', 'Bu sefer neyi değiştireceğiz?']],
  /* Terazi */ [['Uyum ve incelik onu çekti; karşısındakini memnun etmeye çalışırken kendi isteğini geri planda tuttu.', 'Her şey güzel olsun.'], ['Çatışmayı uzatmamak için sakin göründü; ama içindeki kırgınlığı söylemeden bıraktığı için kapanış eksik kaldı.', 'Kavga etmeden bitsin.'], ['Dengeyi geri getirmek için ilk adımı çoğu zaman o attı; barış için kendinden fazla ödün verebildi.', 'Yeter ki aramız iyi olsun.']],
  /* Akrep */ [['Yüzeyde mesafeli, içeride yoğundu; güvenmeden açılmadı ama bağlandığında bütünüyle bağlandı.', 'Bana gerçeği göster.'], ['Acıyı derinden yaşadı ve kolay affetmedi; dışarıdan kapanmış görünse de içeride hesaplaşma uzun sürdü.', 'Bunu unutmayacağım.'], ['Geri döndü ama güveni tamamen geri vermedi; bir süre her şeyi gözlemledi, sınadı.', 'Bir kez daha olursa bitti.']],
  /* Yay */ [['Heyecan ve iyimserlikle atıldı; geleceğe dair büyük resimler çizdi, ağır duyguları hafife aldı.', 'Bu bir macera.'], ['Acıdan kaçmak için hareket etti: yeni planlar, yolculuklar, kalabalıklar; asıl üzüntü sonra geldi.', 'Hayat devam ediyor.'], ['İyimser bir dönüş yaptı; ama aynı sorunları “bu sefer geçer” diyerek fazla hafife aldı.', 'Bu sefer olur.']],
  /* Oğlak */ [['Duygularını kontrol etti, ciddiye alınıp alınmadığını tarttı; sevgiyi sözle değil sorumluluk alarak gösterdi.', 'Bunun bir geleceği var mı?'], ['Dışarıdan soğukkanlı göründü, işine ve düzenine sarıldı; yalnız kaldığında yükü tek başına taşıdı.', 'Kimseye muhtaç değilim.'], ['Geri dönüşü bir karar gibi yaşadı; duygudan çok “yürür mü” sorusuyla tarttı.', 'Bu sefer ciddi olacaksa.']],
  /* Kova */ [['Arkadaşlık gibi, rahat ve özgür başladı; duygunun büyüdüğünü kendine bile geç itiraf etti.', 'Sadece hoşlanıyorum, o kadar.'], ['Duygusal olarak geri çekildi, mesafeli ve mantıklı davrandı; bu soğukluk karşı tarafa umursamazlık gibi geldi.', 'Belki de böylesi daha iyi.'], ['Özgürlüğüne dokunulmayacağını görünce döndü; ama bir sonraki bunaltıda yine uzaklaşmaya hazırdı.', 'Kendi alanım kalacaksa.']],
  /* Balık */ [['Kalbini çabuk açtı, karşısındakini biraz da hayal ettiği gibi gördü; sezgileriyle ve bütünüyle bağlandı.', 'Sanki onu hep tanıyordum.'], ['Kendini kaybolmuş gibi hissetti; acıyı başkasının hikâyesiyle, müzikle, hayallerle uyuşturmaya çalıştı.', 'Belki geri döner.'], ['Affetmesi kolay oldu, hatta fazla kolay; yaşananı hayal ettiği hâliyle yeniden kurmak istedi.', 'Eskisi gibi olabiliriz.']],
];

/** MOON'un 2. tekil şahıs (sen) hâli: okura doğrudan hitap. [başlangıç, ayrılık, barışma] */
const MOON_YOU: string[][] = [
  /* Koç */ ['İlk andan heyecanlandın ve bunu saklamadın; bekleyip görmek yerine hemen bir adım attın.', 'Önce öfkelendin, hızlı ve sert tepki verdin; üzüntü ancak günler sonra, öfke dinince geldi.', 'Affetmen çabuk oldu ama heyecanın da çabuk söndü; ilk günlerin coşkusunu yeniden aradın.'],
  /* Boğa */ ['Acele etmedin; güvenip güvenemeyeceğini sessizce tarttın, karar verdikten sonra da kolay vazgeçmedin.', 'Kabullenmesi en uzun süren taraf sen oldun; alışkanlıkları, eşyaları, ortak rutini bırakmak sana ayrılığın kendisinden zor geldi.', 'Dönmeyi en çok sen istedin, çünkü tanıdık olan güven verir; ama kırgınlığını sessizce sakladın.'],
  /* İkizler */ ['Mesajlarla, sohbetle ısındın; hissettiklerinden önce merak ettin, konuştukça bağlandın.', 'Duygunu konuşarak, anlatarak, analiz ederek işledin; acıyı hissetmek yerine açıklamaya çalıştın.', 'Barışma bir konuşmayla geldi; söylenen her kelimeyi tarttın ama asıl duyguyu hâlâ tam söylemedin.'],
  /* Yengeç */ ['Kalbini hemen açmadın, önce güvende olup olmadığını yokladın; güvenince de bütünüyle bağlandın.', 'Derinden yaralandın ve içine kapandın; dışarıdan sakin görünsen de geçmişe, eski mesajlara tekrar tekrar döndün.', 'Geri dönüşte önce yuvanın, güvenin yeniden kurulmasını bekledin; bir sonraki kırgınlığa karşı tetikte kaldın.'],
  /* Aslan */ ['Görülmek ve seçilmek seni ısıttı; ilgi gördüğün anda kalbin açıldı ve bunu cömertçe gösterdin.', 'En çok gururun yaralandı; acını göstermemeye, “iyiyim” görüntüsünü korumaya çalıştın.', 'Dönmek için önce değer gördüğünü hissetmen gerekti; özür ve jest olmadan kalbin tam açılmadı.'],
  /* Başak */ ['Hissettiklerini hemen göstermedin; ayrıntıları, tutarlılığı izledin, aklın kalbinden önce çalıştı.', 'Hatanın nerede olduğunu kendi içinde tek tek aradın; suçu çoğu zaman önce kendinde buldun.', 'Barışırken düzeltilmesi gerekenlerin listesini kafanda tuttun; söz verilenlerin yapılıp yapılmadığını izledin.'],
  /* Terazi */ ['Uyum ve incelik seni çekti; karşındakini memnun etmeye çalışırken kendi isteğini geri planda tuttun.', 'Çatışmayı uzatmamak için sakin göründün; ama içindeki kırgınlığı söylemeden bıraktığın için kapanış eksik kaldı.', 'Dengeyi geri getirmek için ilk adımı çoğu zaman sen attın; barış için kendinden fazla ödün verebildin.'],
  /* Akrep */ ['Yüzeyde mesafeli, içeride yoğundun; güvenmeden açılmadın ama bağlandığında bütünüyle bağlandın.', 'Acıyı derinden yaşadın ve kolay affetmedin; dışarıdan kapanmış görünsen de içeride hesaplaşma uzun sürdü.', 'Geri döndün ama güveni tamamen geri vermedin; bir süre her şeyi gözlemledin, sınadın.'],
  /* Yay */ ['Heyecan ve iyimserlikle atıldın; geleceğe dair büyük resimler çizdin, ağır duyguları hafife aldın.', 'Acıdan kaçmak için hareket ettin: yeni planlar, yolculuklar, kalabalıklar; asıl üzüntü sonra geldi.', 'İyimser bir dönüş yaptın; ama aynı sorunları “bu sefer geçer” diyerek fazla hafife aldın.'],
  /* Oğlak */ ['Duygularını kontrol ettin, ciddiye alınıp alınmadığını tarttın; sevgiyi sözle değil sorumluluk alarak gösterdin.', 'Dışarıdan soğukkanlı göründün, işine ve düzenine sarıldın; yalnız kaldığında yükü tek başına taşıdın.', 'Geri dönüşü bir karar gibi yaşadın; duygudan çok “yürür mü” sorusuyla tarttın.'],
  /* Kova */ ['Arkadaşlık gibi, rahat ve özgür başladın; duygunun büyüdüğünü kendine bile geç itiraf ettin.', 'Duygusal olarak geri çekildin, mesafeli ve mantıklı davrandın; bu soğukluk karşı tarafa umursamazlık gibi geldi.', 'Özgürlüğüne dokunulmayacağını görünce döndün; ama bir sonraki bunaltıda yine uzaklaşmaya hazırdın.'],
  /* Balık */ ['Kalbini çabuk açtın, karşındakini biraz da hayal ettiğin gibi gördün; sezgilerinle ve bütünüyle bağlandın.', 'Kendini kaybolmuş gibi hissettin; acıyı başkasının hikâyesiyle, müzikle, hayallerle uyuşturmaya çalıştın.', 'Affetmen kolay oldu, hatta fazla kolay; yaşananı hayal ettiğin hâliyle yeniden kurmak istedin.'],
];

/** Doğum Venüs'ünün burcu: o anda sevgisini nasıl gösterdi / nasıl geri çekti. [başlangıç, ayrılık, barışma] */
const VENUS: string[][] = [
  /* Koç */ ['İlgisini açıkça, hatta biraz aceleyle gösterdi; kovalamak onu canlandırdı.', 'Sevgisi bittiğinde bunu dolandırmadan söyledi; ama kaybedince yeniden kovalamak isteyebildi.', 'Yeniden kazanmak ona yeniden âşık olmak gibi geldi.'],
  /* Boğa */ ['Sevgisini dokunuşla, emekle, sadakatle gösterdi; yavaş ama sağlam bağlandı.', 'Sevgiyi bırakmakta zorlandı; ilişki bittikten sonra bile bağlılığı sürdü.', 'Sadakatin geri geldiğini somut davranışlarda görmek istedi.'],
  /* İkizler */ ['Sevgisini sohbetle, espriyle, mesajlarla gösterdi; zihinsel bağ kurulmadan ısınmadı.', 'Konuşma bittiğinde sevgisi de soğumaya başladı; sessizlik onun için en kötü işaretti.', 'Yeniden konuşabilmek ona sevginin geri döndüğünü hissettirdi.'],
  /* Yengeç */ ['Sevgisini bakımla, korumayla, küçük ilgilerle gösterdi; yuva hissi vermek istedi.', 'Sevgisini çekmedi ama kendini korumak için kabuğuna girdi.', 'Önce güvenin, sonra sevginin geri gelmesini bekledi.'],
  /* Aslan */ ['Sevgisini cömert jestlerle, sıcaklıkla gösterdi; karşılığında görülmek istedi.', 'Kırıldığında sevgisini gururla geri çekti; “ben de istemiyorum” der gibi davrandı.', 'Yeniden takdir gördüğünde sevgisi de hızla geri geldi.'],
  /* Başak */ ['Sevgisini yardım ederek, işe yarayarak gösterdi; büyük sözlerden çok küçük işler yaptı.', 'Sevgisi eleştiriye dönüştü; bitişe doğru kusur görmek kolaylaştı.', 'Barışmayı somut düzeltmeler ve sözler üzerinden kurdu.'],
  /* Terazi */ ['Sevgisini incelikle, uyumla gösterdi; ilişkinin güzel ve dengeli görünmesini önemsedi.', 'Ayrılığı bile kibarca yapmaya çalıştı; ama bu kibarlık gerçek duyguyu saklayabildi.', 'Dengenin geri gelmesi ona sevginin de geri gelmesi gibi geldi.'],
  /* Akrep */ ['Sevgisi derin ve seçiciydi; kendini açtığı az kişiden biriydi bu.', 'Sevgisi kırgınlığa dönüştüğünde kapıyı sert kapattı; bitti dediğinde gerçekten bitmiş gibi davrandı.', 'Geri dönse de sevgisini ancak yavaşça, güven geldikçe açtı.'],
  /* Yay */ ['Sevgisini neşeyle, birlikte bir şeyler keşfederek gösterdi; bağlanırken bile alan istedi.', 'Bağ daralınca sevgisi özgürlük ihtiyacının arkasına çekildi.', 'Birlikte yeni bir şey yapmak, yeni bir plan ona yeniden başlamak gibi geldi.'],
  /* Oğlak */ ['Sevgisini sözle değil, istikrarla ve sorumluluk alarak gösterdi; temkinliydi.', 'Sevgisini bir kenara koyup “gerçekçi” davrandı; içindeki kırgınlığı göstermedi.', 'Dönüşü bir taahhüt gibi yaşadı: söz verdiyse tutmak istedi.'],
  /* Kova */ ['Sevgisini arkadaşça, özgür bir yakınlıkla gösterdi; sıradanlıktan kaçtı.', 'Sevgisini aniden geri çekip mesafeli bir arkadaşlığa çevirmeye çalıştı.', 'Kalıpların dışında, kendi kurallarıyla yeniden başlamak istedi.'],
  /* Balık */ ['Sevgisini fedakârlıkla, şefkatle gösterdi; karşısındakini idealize etmeye yatkındı.', 'Sevgisi bitmedi, sadece hayal kırıklığına büründü; bağı içinden koparmakta zorlandı.', 'Affetti ve yeniden inandı; bazen gerçeği görmezden gelecek kadar.'],
];

/** VENUS'ün 2. tekil şahıs (sen) hâli: okura doğrudan hitap. [başlangıç, ayrılık, barışma] */
const VENUS_YOU: string[][] = [
  /* Koç */ ['İlgini açıkça, hatta biraz aceleyle gösterdin; kovalamak seni canlandırdı.', 'Sevgin bittiğinde bunu dolandırmadan söyledin; ama kaybedince yeniden kovalamak isteyebildin.', 'Yeniden kazanmak sana yeniden âşık olmak gibi geldi.'],
  /* Boğa */ ['Sevgini dokunuşla, emekle, sadakatle gösterdin; yavaş ama sağlam bağlandın.', 'Sevgiyi bırakmakta zorlandın; ilişki bittikten sonra bile bağlılığın sürdü.', 'Sadakatin geri geldiğini somut davranışlarda görmek istedin.'],
  /* İkizler */ ['Sevgini sohbetle, espriyle, mesajlarla gösterdin; zihinsel bağ kurulmadan ısınmadın.', 'Konuşma bittiğinde sevgin de soğumaya başladı; sessizlik senin için en kötü işaretti.', 'Yeniden konuşabilmek sana sevginin geri döndüğünü hissettirdi.'],
  /* Yengeç */ ['Sevgini bakımla, korumayla, küçük ilgilerle gösterdin; yuva hissi vermek istedin.', 'Sevgini çekmedin ama kendini korumak için kabuğuna girdin.', 'Önce güvenin, sonra sevginin geri gelmesini bekledin.'],
  /* Aslan */ ['Sevgini cömert jestlerle, sıcaklıkla gösterdin; karşılığında görülmek istedin.', 'Kırıldığında sevgini gururla geri çektin; “ben de istemiyorum” der gibi davrandın.', 'Yeniden takdir gördüğünde sevgin de hızla geri geldi.'],
  /* Başak */ ['Sevgini yardım ederek, işe yarayarak gösterdin; büyük sözlerden çok küçük işler yaptın.', 'Sevgin eleştiriye dönüştü; bitişe doğru kusur görmek kolaylaştı.', 'Barışmayı somut düzeltmeler ve sözler üzerinden kurdun.'],
  /* Terazi */ ['Sevgini incelikle, uyumla gösterdin; ilişkinin güzel ve dengeli görünmesini önemsedin.', 'Ayrılığı bile kibarca yapmaya çalıştın; ama bu kibarlık gerçek duyguyu saklayabildi.', 'Dengenin geri gelmesi sana sevginin de geri gelmesi gibi geldi.'],
  /* Akrep */ ['Sevgin derin ve seçiciydi; kendini açtığın az kişiden biriydi bu.', 'Sevgin kırgınlığa dönüştüğünde kapıyı sert kapattın; bitti dediğinde gerçekten bitmiş gibi davrandın.', 'Geri dönsen de sevgini ancak yavaşça, güven geldikçe açtın.'],
  /* Yay */ ['Sevgini neşeyle, birlikte bir şeyler keşfederek gösterdin; bağlanırken bile alan istedin.', 'Bağ daralınca sevgin özgürlük ihtiyacının arkasına çekildi.', 'Birlikte yeni bir şey yapmak, yeni bir plan sana yeniden başlamak gibi geldi.'],
  /* Oğlak */ ['Sevgini sözle değil, istikrarla ve sorumluluk alarak gösterdin; temkinliydin.', 'Sevgini bir kenara koyup “gerçekçi” davrandın; içindeki kırgınlığı göstermedin.', 'Dönüşü bir taahhüt gibi yaşadın: söz verdiysen tutmak istedin.'],
  /* Kova */ ['Sevgini arkadaşça, özgür bir yakınlıkla gösterdin; sıradanlıktan kaçtın.', 'Sevgini aniden geri çekip mesafeli bir arkadaşlığa çevirmeye çalıştın.', 'Kalıpların dışında, kendi kurallarınla yeniden başlamak istedin.'],
  /* Balık */ ['Sevgini fedakârlıkla, şefkatle gösterdin; karşındakini idealize etmeye yatkındın.', 'Sevgin bitmedi, sadece hayal kırıklığına büründü; bağı içinden koparmakta zorlandın.', 'Affettin ve yeniden inandın; bazen gerçeği görmezden gelecek kadar.'],
];

/** Kişinin doğum kalıbı: olay türüne göre nasıl tetiklenir. [başlangıç, ayrılık, barışma] */
const PATTERN: { id: string; a: BodyId; b: BodyId; hard: boolean; lines: [string, string, string]; you: [string, string, string] }[] = [
  { id: 'vs', a: 'venus', b: 'saturn', hard: true, lines: ['Çekimi hissetse de bir adım geride durdu; reddedilme korkusu ilk günlerde onu temkinli tuttu.', 'Ayrılıkta “zaten böyle olacağını biliyordum” diye kendini korudu; asıl kırılma, sevgisini yeterince gösteremediği pişmanlığıydı.', 'Geri dönerken sevgisini yine ölçülü verdi; karşı taraf bu temkini soğukluk sanabilir.'], you: ['Çekimi hissetsen de bir adım geride durdun; reddedilme korkusu ilk günlerde seni temkinli tuttu.', 'Ayrılıkta “zaten böyle olacağını biliyordum” diye kendini korudun; asıl kırılma, sevgini yeterince gösteremediğin pişmanlığıydı.', 'Geri dönerken sevgini yine ölçülü verdin; karşı taraf bu temkini soğukluk sanabilir.'] },
  { id: 'vu', a: 'venus', b: 'uranus', hard: true, lines: ['Başlangıçtaki elektrik ona çok iyi geldi; ama ilişki ciddileştikçe içinden bir kaçış isteği de büyüdü.', 'Ayrılık onun için hem acı hem rahatlama oldu; nefes alacak alanı geri gelmişti.', 'Döndü ama alanına dokunulursa yeniden kaçabileceğini kendisi de biliyordu.'], you: ['Başlangıçtaki elektrik sana çok iyi geldi; ama ilişki ciddileştikçe içinden bir kaçış isteği de büyüdü.', 'Ayrılık senin için hem acı hem rahatlama oldu; nefes alacak alanın geri gelmişti.', 'Döndün ama alanına dokunulursa yeniden kaçabileceğini kendin de biliyordun.'] },
  { id: 'mu', a: 'moon', b: 'uranus', hard: true, lines: ['Bir gün çok yakın, ertesi gün mesafeli davrandı; duygusal yakınlık onu hem çekti hem ürküttü.', 'Duygusal baskıyı hissettiği an koptu; dışarıdan ani görünen bu kopuş içinde çoktan başlamıştı.', 'Barışma kararı da ani geldi; aynı hızla yeniden uzaklaşabilir.'], you: ['Bir gün çok yakın, ertesi gün mesafeli davrandın; duygusal yakınlık seni hem çekti hem ürküttü.', 'Duygusal baskıyı hissettiğin an koptun; dışarıdan ani görünen bu kopuş içinde çoktan başlamıştı.', 'Barışma kararın da ani geldi; aynı hızla yeniden uzaklaşabilirsin.'] },
  { id: 'vn', a: 'venus', b: 'neptune', hard: true, lines: ['Karşısındakini olduğundan daha parlak gördü; başlangıçta yaşadığı büyü gerçek kişiden çok kurduğu hayale aitti.', 'Ayrılık bir hayal kırıklığı olarak geldi: kaybettiği kişiden çok, onun hakkında kurduğu hayali kaybetti.', 'Yeniden idealize etmeye çok yatkındı; “bu sefer değişti” inancı gerçeğin önüne geçebilir.'], you: ['Karşındakini olduğundan daha parlak gördün; başlangıçta yaşadığın büyü gerçek kişiden çok kurduğun hayale aitti.', 'Ayrılık bir hayal kırıklığı olarak geldi: kaybettiğin kişiden çok, onun hakkında kurduğun hayali kaybettin.', 'Yeniden idealize etmeye çok yatkındın; “bu sefer değişti” inancı gerçeğin önüne geçebilir.'] },
  { id: 'vp', a: 'venus', b: 'pluto', hard: true, lines: ['Çekim onun için kısa sürede takıntıya yakın bir yoğunluğa dönüştü; ya hep ya hiç diye bağlandı.', 'Ayrılığı yakıp yıkarak yaşadı; bırakmak onun için kaybetmekten öte, kontrolü yitirmekti.', 'Döndü ama sahiplenme ve kıskançlık da onunla birlikte geri geldi.'], you: ['Çekim senin için kısa sürede takıntıya yakın bir yoğunluğa dönüştü; ya hep ya hiç diye bağlandın.', 'Ayrılığı yakıp yıkarak yaşadın; bırakmak senin için kaybetmekten öte, kontrolü yitirmekti.', 'Döndün ama sahiplenme ve kıskançlık da seninle birlikte geri geldi.'] },
  { id: 'mp', a: 'moon', b: 'pluto', hard: true, lines: ['Duyguları baştan çok yoğundu; terk edilme korkusu daha ilk haftalarda içinde kıpırdadı.', 'Terk edilmeden önce terk etmek ya da güç kurmak istedi; acıyı derin ve gizli yaşadı.', 'Geri dönüşte güven yerine kontrol arayabilir; korkusu geçmedi, sadece sustu.'], you: ['Duyguların baştan çok yoğundu; terk edilme korkusu daha ilk haftalarda içinde kıpırdadı.', 'Terk edilmeden önce terk etmek ya da güç kurmak istedin; acıyı derin ve gizli yaşadın.', 'Geri dönüşte güven yerine kontrol arayabilirsin; korkun geçmedi, sadece sustu.'] },
  { id: 'ms', a: 'moon', b: 'saturn', hard: true, lines: ['İhtiyaçlarını söylemedi, “iyiyim” dedi; içindeki yalnızlığı ilk günlerden göstermedi.', 'Ayrılıkta da ağlamadı, yükü kimseye vermedi; ama içerideki yalnızlık hissi ağırlaştı.', 'Dönse de ihtiyacını yine söylemekte zorlandı; anlaşılmadığında sessizce küsebilir.'], you: ['İhtiyaçlarını söylemedin, “iyiyim” dedin; içindeki yalnızlığı ilk günlerden göstermedin.', 'Ayrılıkta da ağlamadın, yükü kimseye vermedin; ama içerideki yalnızlık hissi ağırlaştı.', 'Dönsen de ihtiyacını yine söylemekte zorlandın; anlaşılmadığında sessizce küsebilirsin.'] },
  { id: 'mas', a: 'mars', b: 'saturn', hard: true, lines: ['İstediğini hemen söyleyemedi; adım atması gecikti, çoğu zaman diğer tarafın atmasını bekledi.', 'Öfkesini uzun süre bastırdı, sonunda sert ve kesin bir kararla patladı.', 'Dönüş adımını atmak ona çok zor geldi; attıysa uzun süre içinde tarttığı içindi.'], you: ['İstediğini hemen söyleyemedin; adım atman gecikti, çoğu zaman diğer tarafın atmasını bekledin.', 'Öfkeni uzun süre bastırdın, sonunda sert ve kesin bir kararla patladın.', 'Dönüş adımını atmak sana çok zor geldi; attıysan uzun süre içinde tarttığın içindi.'] },
  { id: 'map', a: 'mars', b: 'pluto', hard: true, lines: ['İstediği şeyin peşine kararlılıkla düştü; geri adım atmayan, yoğun bir enerjiyle yaklaştı.', 'Kavga güç savaşına döndü; kaybetmemek, haklı çıkmak ayrılığın kendisinden önemli hâle geldi.', 'Barışmak onun için yenilmek gibi geldi; bu yüzden dönüşü kendi şartlarıyla istedi.'], you: ['İstediğin şeyin peşine kararlılıkla düştün; geri adım atmayan, yoğun bir enerjiyle yaklaştın.', 'Kavga güç savaşına döndü; kaybetmemek, haklı çıkmak ayrılığın kendisinden önemli hâle geldi.', 'Barışmak sana yenilmek gibi geldi; bu yüzden dönüşü kendi şartlarınla istedin.'] },
  { id: 'sn', a: 'sun', b: 'neptune', hard: true, lines: ['Ne istediğini net söylemedi; belirsizlik onu korudu ama karşı tarafı da beklemede bıraktı.', 'Ayrılığı da net yapmadı; kapıyı aralık bırakan, kafa karıştıran mesajlar verdi.', 'Dönüşün ne anlama geldiğini kendisi de tam bilmiyordu.'], you: ['Ne istediğini net söylemedin; belirsizlik seni korudu ama karşı tarafı da beklemede bıraktı.', 'Ayrılığı da net yapmadın; kapıyı aralık bırakan, kafa karıştıran mesajlar verdin.', 'Dönüşün ne anlama geldiğini kendin de tam bilmiyordun.'] },
];
const ANG: Record<string, number> = { conjunction: 0, opposition: 180, square: 90 };
const hasHard = (c: Chart, a: BodyId, b: BodyId) => { const d = angleDiff(c.positions[a].lon, c.positions[b].lon); return Object.values(ANG).some(x => Math.abs(d - x) <= 6); };
const NM: Record<string, string> = { sun: 'Güneş', moon: 'Ay', venus: 'Venüs', mars: 'Mars', saturn: 'Satürn', uranus: 'Uranüs', neptune: 'Neptün', pluto: 'Plüton' };
const KI: Record<Kind, number> = { start: 0, breakup: 1, reunion: 2 };
const deg = (lon: number) => `${SIGNS[Math.floor(norm(lon) / 30)].tr} ${Math.floor(norm(lon) % 30)}°`;

/** Kişinin olayı nasıl yaşadığı: ilk duygusal tepki (Ay), sevgiyi gösterme biçimi (Venüs) ve tetiklenen doğum kalıbı */
// Paragraf içi geçişler: her perdede aynı kalıp tekrar etmesin diye sırayla dönen söyleyişler
const rot = (pool: string[], said: Set<string>, key: string): string => {
  let x = pool.find(v => !said.has(key + v));
  if (!x) { for (const v of pool) said.delete(key + v); x = pool[1] ?? pool[0]; }
  said.add(key + x); return x;
};
const MOON_OPEN = ['Duygusal olarak', 'İçinde olan şuydu:', 'Önce duygular geldi:'];
const DEEP_YOU = ['Derinde ise haritandaki bir kalıp çalışıyordu:', 'Bunun altında haritandaki bir kalıp vardı:', 'Haritandaki bir kalıp da devreye girdi:'];
const DEEP_3 = ['Derinde ise haritasındaki bir kalıp çalışıyordu:', 'Bunun altında haritasındaki bir kalıp vardı:', 'Haritasındaki bir kalıp da devreye girdi:'];
const OUT_YOU = ['Davranışına yansıyan ise şuydu:', 'Dışarıdan görünen ise şuydu:', 'Bunu dışarıya şöyle yansıttın:'];
const OUT_3 = ['Davranışına yansıyan ise şuydu:', 'Dışarıdan görünen ise şuydu:', 'Bunu dışarıya şöyle yansıttı:'];
export function personalReact(p: P, kind: Kind, skipPatterns: Set<string> = new Set(), you = false, said: Set<string> = new Set()): { items: PItem[]; para: string; voice: string } {
  const c = p.chart, k = KI[kind];
  const ms = c.positions.moon.sign, vs = c.positions.venus.sign;
  const [moonTxt, voice] = MOON[ms][k];
  const items: PItem[] = [
    { tech: `${p.name} · doğum Ay’ı ${deg(c.positions.moon.lon)}`, text: moonTxt, voice },
    { tech: `${p.name} · doğum Venüs’ü ${deg(c.positions.venus.lon)}`, text: VENUS[vs][k] },
  ];
  const pat = PATTERN.find(x => !skipPatterns.has(x.id) && hasHard(c, x.a, x.b));
  if (pat) { items.push({ tech: `${p.name} · doğum ${NM[pat.a]}–${NM[pat.b]} sert açısı`, text: pat.lines[k] }); skipPatterns.add(pat.id); }
  // hikâyeyi okuyan kişiye "sen" diliyle ve daha derin (Ay + Venüs + kalıp); diğer kişiye "o" diliyle ve kısa (Ay + kalıp)
  // Ay = içte hissedilen, Venüs = sevgiyi gösterme, kalıp = derindeki eğilim, Mars = dışarıya yansıyan davranış.
  // Kaynakları cümlede belli ederek yan yana koyuyoruz; çelişkili görünen iki eğilim uydurma bir uzlaştırmayla değil, iç/dış ayrımıyla anlatılır.
  const low = (x: string) => x.charAt(0).toLocaleLowerCase('tr') + x.slice(1);
  const mars = MARS[c.positions.mars.sign][k][you ? 1 : 0];
  const marsOut = [0, 2, 4, 8].includes(c.positions.mars.sign); // Koç, İkizler, Aslan, Yay: dışa vuran
  const marsIn = [3, 6, 9, 10, 11].includes(c.positions.mars.sign); // Yengeç, Terazi, Oğlak, Kova, Balık: içe çeken
  const forceful = !!pat && ['map', 'vp', 'mp'].includes(pat.id), held = !!pat && ['ms', 'mas', 'sn', 'vs'].includes(pat.id);
  const bridge = forceful && marsIn
    ? (you ? 'Ama içinde büyüyen bu yoğunluk dışarıya çoğu zaman tersinden yansıdı:' : 'Ama içindeki bu yoğunluk dışarıya çoğu zaman tersinden yansıdı:')
    : held && marsOut
      ? (you ? 'Yine de içerideki bu temkin, dışarıdan bambaşka görünebildi:' : 'Yine de içerideki bu temkin, dışarıdan bambaşka görünebildi:')
      : rot(you ? OUT_YOU : OUT_3, said, you ? 'oy' : 'o3');
  const deep = pat ? ` ${rot(you ? DEEP_YOU : DEEP_3, said, you ? 'dy' : 'd3')} ${low(you ? pat.you[k] : pat.lines[k])}` : '';
  const mo = rot(MOON_OPEN, said, you ? 'my' : 'm3');
  const para = you
    ? `Senin tarafında: ${mo} ${low(MOON_YOU[ms][k])} ${VENUS_YOU[vs][k]}${deep} ${bridge} ${low(mars)}`
    : `${p.name} tarafında ise: ${mo} ${low(moonTxt)}${deep} ${bridge} ${low(mars)}`;
  return { items, para, voice };
}

/** Olay türünü üç ana türe indirger */
export const kindOf = (t: string): Kind => (t === 'breakup' ? 'breakup' : t === 'reunion' ? 'reunion' : 'start');

/** Kullanılmış kalıbın gezegen adları (aynı kalıbın başka cümleyle tekrar anlatılmasını önlemek için) */
export const patternNames = (id: string): [string, string] | null => { const x = PATTERN.find(q => q.id === id); return x ? [NM[x.a], NM[x.b]] : null; };

// ---------------- perde açılışları: kişiye özel bağlam ----------------
const YEAR = 365.2422 * 864e5;
const MON = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
const DAY = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'];
/** Profeksiyon yılı: her yaş haritada bir evi öne çıkarır (yaş 0 = 1. ev). Okuyan kişi için ("sen") */
const PROF: string[] = [
  'Hayatının o yılı haritanda kendini yeniden tanımladığın bir yıldı: kim olduğun değişiyordu ve bu ilişki de o değişimin parçası oldu.',
  'O yıl haritanda para, değer ve güven yılıydı: neye değer verdiğini sorguluyordun; bu ilişki de o sorunun içine düştü.',
  'O yıl haritanda konuşmaların, mesajların ve yakın çevrenin yılıydı: hikâye sözlerle, yazışmalarla ilerledi.',
  'O yıl haritanda ev, aile ve köklerin yılıydı: ilişki ister istemez aidiyet ve güven duygunla karıştı.',
  'O yıl haritanda aşkın, flörtün ve keyfin yılıydı: kalbin yeni bir şeye her zamankinden daha açıktı.',
  'O yıl haritanda gündelik düzenin, işin ve bedeninin yılıydı: ilişki rutinlerin, yorgunluğun ve sorumlulukların arasına sıkıştı.',
  'O yıl haritanda tam olarak ilişkilerin yılıydı: biriyle karşılaşmaya, birine bağlanmaya ya da bir bağı sorgulamaya zaten hazırdın.',
  'O yıl haritanda derin bağların, krizlerin ve kontrolün yılıydı: yüzeyde kalan hiçbir şey yaşanmadı.',
  'O yıl haritanda uzakların, inançların ve büyük soruların yılıydı: ilişki sana hayata başka bir yerden baktırdı.',
  'O yıl haritanda hedeflerin, kariyerin ve görünürlüğün yılıydı: ilişki ile hayattaki yönün aynı anda konuştu.',
  'O yıl haritanda arkadaşların, grupların ve umutların yılıydı: bu hikâye bir çevrenin içinde, başkalarının gözü önünde yaşandı.',
  'O yıl haritanda kapanışların, yalnızlığın ve içe dönüşün yılıydı: yaşananların bir kısmı kimseye anlatılmadan, içeride kaldı.',
];
/** Aynı yıl diğer kişi için kısa hâli ("o") */
const PROF3: string[] = ['kendini yeniden tanımladığı bir yıldı', 'para ve değer sorgusunun yılıydı', 'konuşmaların ve yakın çevrenin yılıydı', 'ev ve aile meselelerinin yılıydı', 'aşka en açık olduğu yıldı', 'iş ve gündelik yükün ağır bastığı bir yıldı', 'ilişkilerin öne çıktığı bir yıldı', 'derin krizlerin ve dönüşümün yılıydı', 'uzakların ve büyük soruların yılıydı', 'kariyerin öne çıktığı bir yıldı', 'arkadaş çevresinin öne çıktığı bir yıldı', 'içe dönüşün ve kapanışların yılıydı'];
const INTRO: Record<string, string[]> = {
  meet: ['Her şey bir karşılaşmayla başladı.', 'Hikâyenin ilk sahnesi sıradan görünen bir karşılaşmaydı.', 'O gün yolların kesişti.'],
  firstMove: ['İlk adım atıldı: o ilk mesaj, o ilk cesaret.', 'Birinin cesaret edip ilk mesajı attığı gün geldi.', 'Sessizlik o gün bozuldu: ilk adım atıldı.'],
  firstDate: ['İlk buluşma geldi: ilk kıvılcımın, ilk gözlemin günü.', 'O gün ilk kez gerçekten baş başa kaldınız.', 'İlk buluşma: tanımaya değil, hissetmeye başladığınız gün.'],
  start: ['İlişki adını koydu ve resmen başladı.', 'O gün “biz” demeye başladınız.', 'Belirsizlik bitti: ilişki adını aldı.'],
  breakup: ['Ve ayrılık geldi.', 'Hikâyenin kırıldığı gün geldi.', 'O gün yollar ayrıldı.'],
  reunion: ['Yollar yeniden kesişti.', 'Kapanan kapı yeniden aralandı.', 'Bir süre sonra yeniden birbirinizi buldunuz.'],
};
const hash = (s: string) => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

/** Perdenin açılış cümleleri: olay türüne göre giriş (kişiye göre değişen varyant), iki kişinin yaşı,
 *  günün adı ve okuyan kişinin o yaştaki profeksiyon yılı (doğum saati biliniyorsa) */
export function actOpening(type: string, date: Date, me: P, partner: P | null, timedMe: boolean, seen: Set<string> = new Set()): { lines: string[]; note: string } {
  const opts = INTRO[type] ?? INTRO.meet;
  const intro = opts[hash(me.name + date.toISOString().slice(0, 10)) % opts.length];
  const age = (c: Chart) => Math.floor((date.getTime() - c.utc.getTime()) / YEAR);
  const a = age(me.chart), b = partner ? age(partner.chart) : null;
  const local = new Date(date.getTime() + 3 * 3600e3);
  const when = `${MON[local.getUTCMonth()].charAt(0).toLocaleUpperCase('tr') + MON[local.getUTCMonth()].slice(1)} ayında bir ${DAY[local.getUTCDay()]} günüydü`;
  const ages = a >= 0 ? (b !== null && b >= 0 ? `; sen ${a} yaşındaydın, ${partner!.name} ${b}.` : `; ${a} yaşındaydın.`) : '.';
  const lines = [intro, when + ages];
  let note = '';
  if (a >= 0 && timedMe) {
    const h = a % 12, hb = b !== null && b >= 0 ? b % 12 : -1;
    note = `Profeksiyon: ${a} yaş → ${h + 1}. ev yılı${hb >= 0 ? `; ${partner!.name} ${b} yaş → ${hb + 1}. ev yılı` : ''}`;
    const key = `${h}|${hb}`;
    if (seen.has(key)) lines.push('Hâlâ aynı yılın, aynı temanın içindeydiniz; önceki perdede açılan soru hâlâ cevap bekliyordu.');
    else if (seen.has('me' + h) && hb >= 0) {
      seen.add(key);
      lines.push(`Senin yılın değişmemişti; ${partner!.name} için ise yeni bir yıl başlamıştı: ${PROF3[hb]}.`);
    } else {
      seen.add(key); seen.add('me' + h);
      lines.push(PROF[h]);
      if (hb >= 0 && hb !== h) lines.push(`${partner!.name} için ise ${PROF3[hb]}.`);
      else if (hb === h) lines.push(`${partner!.name}${'aıou'.includes([...partner!.name.toLocaleLowerCase('tr')].reverse().find(ch => 'aıoueiöü'.includes(ch)) ?? 'e') ? ' da' : ' de'} aynı temalı bir yılın içindeydi; ikiniz de aynı soruyu yaşıyordunuz.`);
    }
  }
  return { lines, note };
}

// ---------------- daha derin kişisel katmanlar ----------------
/** Doğum Mars'ı: o anda nasıl davrandı, nasıl adım attı ya da nasıl kavga etti. [başlangıç, ayrılık, barışma] × [o, sen] */
const MARS: [string, string][][] = [
  /* Koç */ [['Beklemedi, ilk adımı kendisi attı; kararsızlık ona göre değildi.', 'Beklemedin, ilk adımı sen attın; kararsızlık sana göre değildi.'], ['Kavgada sesini yükseltti, kapıyı hızla kapattı; ama öfkesi de aynı hızla söndü.', 'Kavgada sesini yükselttin, kapıyı hızla kapattın; ama öfken de aynı hızla söndü.'], ['Dönüş adımını da o attı; geçmişi uzun uzun konuşmak yerine ileri bakmak istedi.', 'Dönüş adımını da sen attın; geçmişi uzun uzun konuşmak yerine ileri bakmak istedin.']],
  /* Boğa */ [['Acele etmedi ama bir kez istediğinde sabırla ve inatla peşinden gitti.', 'Acele etmedin ama bir kez istediğinde sabırla ve inatla peşinden gittin.'], ['Uzun süre sustu, idare etti; sonunda geri dönüşü olmayan, taş gibi bir kararla durdu.', 'Uzun süre sustun, idare ettin; sonunda geri dönüşü olmayan, taş gibi bir kararla durdun.'], ['Geri dönmek için somut bir güvence istedi; sözle değil davranışla ikna oldu.', 'Geri dönmek için somut bir güvence istedin; sözle değil davranışla ikna oldun.']],
  /* İkizler */ [['İlgisini espriyle, sorularla, durmadan yazışarak gösterdi; adım attığını bile hafif tuttu.', 'İlgini espriyle, sorularla, durmadan yazışarak gösterdin; adım attığını bile hafif tuttun.'], ['Kavgayı kelimelerle yaptı: keskin cümleler, uzun mesajlar, sonra ani bir sessizlik.', 'Kavgayı kelimelerle yaptın: keskin cümleler, uzun mesajlar, sonra ani bir sessizlik.'], ['Dönüş bir mesajla, bir bahaneyle başladı; ağır konuşmayı hep sonraya bıraktı.', 'Dönüş bir mesajla, bir bahaneyle başladı; ağır konuşmayı hep sonraya bıraktın.']],
  /* Yengeç */ [['Doğrudan adım atmak yerine yakın durdu, ilgilendi, karşı tarafın gelmesini bekledi.', 'Doğrudan adım atmak yerine yakın durdun, ilgilendin, karşı tarafın gelmesini bekledin.'], ['Öfkesini açıkça göstermedi; küstü, geri çekildi, sitemini dolaylı yoldan söyledi.', 'Öfkeni açıkça göstermedin; küstün, geri çekildin, sitemini dolaylı yoldan söyledin.'], ['Dönerken kırgınlığını yanında getirdi; bir sonraki tartışmada eski defterler yeniden açıldı.', 'Dönerken kırgınlığını yanında getirdin; bir sonraki tartışmada eski defterler yeniden açıldı.']],
  /* Aslan */ [['Kendinden emin, gösterişli bir ilgiyle yaklaştı; fark edilmek için bir şey yaptı.', 'Kendinden emin, gösterişli bir ilgiyle yaklaştın; fark edilmek için bir şey yaptın.'], ['Gururu incinince sertleşti; geri adım atmak ona yenilgi gibi geldi.', 'Gururun incinince sertleştin; geri adım atmak sana yenilgi gibi geldi.'], ['Dönmek için karşı tarafın gelmesini, değer verildiğini göstermesini bekledi.', 'Dönmek için karşı tarafın gelmesini, değer verildiğini göstermesini bekledin.']],
  /* Başak */ [['Planlı ve dikkatli yaklaştı; ilgisini yardım ederek, işe yarayarak gösterdi.', 'Planlı ve dikkatli yaklaştın; ilgini yardım ederek, işe yarayarak gösterdin.'], ['Öfkesi eleştiriye döndü: neyin yanlış gittiğini tek tek saydı, kusurları listeledi.', 'Öfken eleştiriye döndü: neyin yanlış gittiğini tek tek saydın, kusurları listeledin.'], ['Dönüşü şartlara bağladı: neyin değişeceğini net duymak istedi.', 'Dönüşü şartlara bağladın: neyin değişeceğini net duymak istedin.']],
  /* Terazi */ [['Doğrudan değil, nazik ve dolaylı yaklaştı; ilk adımı karşı tarafın atmasını tercih etti.', 'Doğrudan değil, nazik ve dolaylı yaklaştın; ilk adımı karşı tarafın atmasını tercih ettin.'], ['Kavgadan kaçtı, kararı erteledi; ayrılık bu yüzden uzadı ve net bir son konuşma yapılmadı.', 'Kavgadan kaçtın, kararı erteledin; ayrılık bu yüzden uzadı ve net bir son konuşma yapılmadı.'], ['Barışmayı huzur için istedi; çözülmemiş sorunların üstünü örtmeye razıydı.', 'Barışmayı huzur için istedin; çözülmemiş sorunların üstünü örtmeye razıydın.']],
  /* Akrep */ [['Ne istediğini belli etmeden, sessizce ve stratejik yaklaştı; ama gözünü ayırmadı.', 'Ne istediğini belli etmeden, sessizce ve stratejik yaklaştın; ama gözünü ayırmadın.'], ['Öfkesini bağırmadan, soğuk ve kesin bir şekilde gösterdi; bitirdiğinde gerçekten bitirdi.', 'Öfkeni bağırmadan, soğuk ve kesin bir şekilde gösterdin; bitirdiğinde gerçekten bitirdin.'], ['Döndü ama kontrolü elinde tutmak istedi; ilk kırgınlıkta eski yara yeniden açıldı.', 'Döndün ama kontrolü elinde tutmak istedin; ilk kırgınlıkta eski yara yeniden açıldı.']],
  /* Yay */ [['Açık sözlü ve cesur yaklaştı; ilgisini saklamadı, hızla yakınlaştı.', 'Açık sözlü ve cesur yaklaştın; ilgini saklamadın, hızla yakınlaştın.'], ['Kavgada fazla dobra konuştu, kırıcı bir cümleyle kapıyı kapattı; sonra uzaklaşarak rahatladı.', 'Kavgada fazla dobra konuştun, kırıcı bir cümleyle kapıyı kapattın; sonra uzaklaşarak rahatladın.'], ['İyimser bir dönüş yaptı; sorunları konuşmadan “boş ver” diyerek geçmeye çalıştı.', 'İyimser bir dönüş yaptın; sorunları konuşmadan “boş ver” diyerek geçmeye çalıştın.']],
  /* Oğlak */ [['Temkinli ve ciddi yaklaştı; adım attığında bunun bir karşılığı olmasını istedi.', 'Temkinli ve ciddi yaklaştın; adım attığında bunun bir karşılığı olmasını istedin.'], ['Duygusunu kontrol edip mantıklı, kesin bir kararla bitirdi; dışarıdan soğuk göründü.', 'Duygunu kontrol edip mantıklı, kesin bir kararla bitirdin; dışarıdan soğuk göründün.'], ['Geri dönüşü tarttı, şartlarını koydu; bu kez yarım iş istemedi.', 'Geri dönüşü tarttın, şartlarını koydun; bu kez yarım iş istemedin.']],
  /* Kova */ [['Arkadaşça, beklenmedik bir yoldan yaklaştı; ilgisini klasik flört gibi göstermedi.', 'Arkadaşça, beklenmedik bir yoldan yaklaştın; ilgini klasik flört gibi göstermedin.'], ['Kavga yerine soğuk bir mesafe koydu; aniden ve kendi kararıyla çekildi.', 'Kavga yerine soğuk bir mesafe koydun; aniden ve kendi kararıyla çekildin.'], ['Kendi şartlarıyla, kendi zamanında döndü; zorlanınca yine uzaklaşmaya hazırdı.', 'Kendi şartlarınla, kendi zamanında döndün; zorlanınca yine uzaklaşmaya hazırdın.']],
  /* Balık */ [['Doğrudan değil, işaretlerle, ima ederek yaklaştı; karşı tarafın anlamasını bekledi.', 'Doğrudan değil, işaretlerle, ima ederek yaklaştın; karşı tarafın anlamasını bekledin.'], ['Öfkesini gösteremedi; geri çekildi, kayboldu, vedalaşmadan uzaklaştı.', 'Öfkeni gösteremedin; geri çekildin, kayboldun, vedalaşmadan uzaklaştın.'], ['Kolayca geri döndü; olanları konuşmak yerine unutmayı seçti.', 'Kolayca geri döndün; olanları konuşmak yerine unutmayı seçtin.']],
];
export function marsLine(p: P, kind: Kind, you: boolean): string { return MARS[p.chart.positions.mars.sign][KI[kind]][you ? 1 : 0]; }

const houseOf = (c: Chart, lon: number): number => { for (let i = 0; i < 12; i++) { const a = c.cusps[i], b = c.cusps[(i + 1) % 12]; const d = norm(lon - a), w = norm(b - a); if (d < w) return i + 1; } return 1; };
const timed = (c: Chart) => c.asc !== null && c.cusps.length === 12;
/** Sinastri ev bindirmesi: diğer kişinin gezegeni okuyan kişinin hangi evine düşüyor */
const OV_PLANET: Record<string, string> = { mercury: 'konuşma ve düşünme biçimi', jupiter: 'cömertliği ve iyimserliği', sun: 'varlığı', moon: 'duyguları', venus: 'sevgisi ve çekiciliği', mars: 'arzusu ve öfkesi', saturn: 'ciddiyeti ve sınırları', pluto: 'yoğunluğu ve kontrol isteği' };
const OV_HOUSE: string[] = [
  'kendini görme biçimini ve dışarıya gösterdiğin yüzü', 'güven duygunu, paranı ve kendi değerini', 'konuşmalarını, mesajlarını ve gündelik düşüncelerini', 'evini, aile duygunu ve en korunaklı yerini',
  'aşkı, flörtü, keyfi ve oyun tarafını', 'gündelik düzenini, rutinlerini ve bedenini', 'ciddi ilişki ve ortaklık beklentini', 'en derin, en mahrem yerini: güveni, yakınlığı ve bırakamamayı',
  'inançlarını, ufkunu ve hayata bakışını', 'hedeflerini, kariyerini ve toplumdaki yerini', 'arkadaşlıklarını ve geleceğe dair umutlarını', 'bilinçaltını, kimseye anlatmadığın iç dünyanı',
];
const OV_EFFECT: Record<string, string> = {
  mercury: 'O bu alanda seninle en çok konuştu: aklını bu konularda meşgul etti, sözleri burada iz bıraktı.',
  jupiter: 'O bu alanı büyüttü ve cesaretlendirdi: yanında burada daha umutlu, daha geniş hissettin; ama bazen fazla vaat de bu alandan geldi.',
  sun: 'O bu alanı aydınlattı: onun yanında bu yanın görünür oldu, ama ilişkinin merkezine de onun varlığı yerleşti.',
  moon: 'O bu alana duygusal olarak yerleşti: burada onun ruh hâlini kendi ruh hâlin gibi taşıdın.',
  venus: 'O bu alanı ısıttı ve tatlandırdı: çekim en çok buradan geldi, onu en çok burada özledin.',
  mars: 'O bu alanı ateşledi: burada hem arzu hem sürtüşme vardı; kavgalarınız da en çok bu konudan çıktı.',
  saturn: 'O bu alana ağırlık ve sınır getirdi: burada kendini sınanmış, kısıtlanmış, yetersiz hissettin; ama bağ da en çok burada ciddileşti.',
  pluto: 'O bu alanı derinden sarstı: burada kontrol, kıskançlık ve bırakamama hissi doğdu; bu alan onunla tamamen değişti.',
};
const OV_FOR: Record<Kind, string[]> = { start: ['venus', 'sun', 'moon', 'mars', 'jupiter', 'mercury', 'saturn', 'pluto'], breakup: ['saturn', 'pluto', 'mars', 'moon', 'mercury', 'sun', 'venus', 'jupiter'], reunion: ['moon', 'venus', 'jupiter', 'sun', 'mercury', 'mars', 'saturn', 'pluto'] };
const NMG: Record<string, string> = { mercury: 'Merkür’ü', jupiter: 'Jüpiter’i', sun: 'Güneş’i', moon: 'Ay’ı', venus: 'Venüs’ü', mars: 'Mars’ı', saturn: 'Satürn’ü', pluto: 'Plüton’u' };
const gen = (w: string) => { if (!/[aıoueiöüâîû]/i.test(w)) return w + '’nin'; const v = [...w.toLocaleLowerCase('tr')].reverse().find(ch => 'aıoueiöü'.includes(ch)) ?? 'e'; const h = ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' } as Record<string, string>)[v]; return w + '’' + ('aıoueiöü'.includes(w[w.length - 1].toLocaleLowerCase('tr')) ? 'n' : '') + h + 'n'; };
/** Okuyan kişinin evlerine diğer kişinin gezegenleri: olay türüne uygun, daha önce kullanılmamış en anlamlı bindirme */
export function overlayLine(me: P, other: P, kind: Kind, used: Set<string>): { text: string; note: string } | null {
  if (!timed(me.chart)) return null;
  for (const pl of OV_FOR[kind]) {
    if (used.has(pl)) continue;
    const h = houseOf(me.chart, other.chart.positions[pl as BodyId].lon);
    if (used.has('h' + h)) continue; // aynı evi iki kez anlatma
    used.add(pl); used.add('h' + h);
    return { text: `${gen(other.name)} ${OV_PLANET[pl]} senin haritanda ${h}. evine düşüyor; bu ev ${OV_HOUSE[h - 1]} anlatır. ${OV_EFFECT[pl]}`, note: `Ev bindirmesi: ${gen(other.name)} ${NMG[pl]} ${gen(me.name)} ${h}. evinde` };
  }
  return null;
}
/** Okuyanın Alçalanı (aradığı partner tipi) ile diğer kişinin ana noktaları örtüşüyor mu */
export function dscMatch(me: P, other: P): { text: string; note: string } | null {
  if (!timed(me.chart)) return null;
  const d = Math.floor(norm(me.chart.asc! + 180) / 30);
  const pts: [string, number][] = [['Güneşi', other.chart.positions.sun.sign], ['Ayı', other.chart.positions.moon.sign], ['Venüsü', other.chart.positions.venus.sign], ...(timed(other.chart) ? [['Yükseleni', Math.floor(other.chart.asc! / 30)] as [string, number]] : [])];
  const hit = pts.find(x => x[1] === d);
  const sg = SIGNS[d].tr;
  if (hit) return { text: `İlişkilerde aradığın kişi tipi haritanda ${sg} tarzında biri; ${gen(other.name)} ${hit[0]} de tam bu burçta. Yani onu ilk gördüğünde tanıdık bir şey hissetmen tesadüf değildi: aradığın tipe birebir uyuyordu.`, note: `Alçalan ${sg} = ${gen(other.name)} ${hit[0]} ${sg}` };
  return { text: `İlişkilerde aradığın kişi tipi haritanda ${sg} tarzında biri; ${other.name} bu tarife doğrudan uymuyordu. Seni ona çeken şey “aradığın tip” değil, başka bir eksikti; bu da ilişkinin neden hem çekici hem zorlayıcı olduğunu açıklar.`, note: `Alçalan ${sg}; ${gen(other.name)} Güneş/Ay/Venüs${timed(other.chart) ? '/Yükselen' : ''} bu burçta değil` };
}

const HOUSE3 = ['benlik ve dış görünüş', 'güven, para ve öz değer', 'iletişim ve gündelik düşünce', 'ev, aile ve iç güvenlik', 'aşk, flört ve keyif', 'gündelik düzen ve beden', 'ciddi ilişki ve ortaklık', 'derin bağ, mahremiyet ve kriz', 'inanç ve ufuk', 'kariyer ve toplumdaki yer', 'arkadaşlık ve gelecek umutları', 'bilinçaltı ve gizli iç dünya'];
const EFFECT3: Record<string, string> = { mercury: 'Bu alanda en çok konuşulur, akıl burada meşgul olur.', jupiter: 'Bu alanı büyütür, umut verir; bazen fazla vaat de buradan gelir.', sun: 'Bu alanı aydınlatır, görünür kılar.', moon: 'Bu alana duygusal olarak yerleşir.', venus: 'Bu alanı ısıtır; çekim en çok buradan gelir.', mars: 'Bu alanı ateşler; arzu da sürtüşme de buradan çıkar.', saturn: 'Bu alana ağırlık ve sınır getirir; burada sınanmışlık hissi doğar.', pluto: 'Bu alanı derinden sarsar; kontrol ve bırakamama burada başlar.' };
/** Ayrıntılı rapor için üçüncü şahıs, kısa ev bindirmesi */
export function overlayLine3(me: P, other: P, kind: Kind): { tech: string; text: string } | null {
  if (!timed(me.chart)) return null;
  const pl = OV_FOR[kind][0];
  const h = houseOf(me.chart, other.chart.positions[pl as BodyId].lon);
  return { tech: `Ev bindirmesi: ${gen(other.name)} ${NMG[pl]} ${gen(me.name)} ${h}. evinde`, text: `${gen(other.name)} ${OV_PLANET[pl]}, ${gen(me.name)} ${HOUSE3[h - 1]} alanına düşüyor. ${EFFECT3[pl]}` };
}
