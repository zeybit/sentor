// Uyum matrisi: 22 enerjinin ilişkide ayrıntılı anlatımı ("siz" dili). Kural tabanlı; eğilim anlatır.
import { L } from './base';
import type { CoupleDeep } from './deepTypes';
const l = (tr: string, en: string): L => ({ tr, en });
export const COUPLE_DEEP: Record<number, CoupleDeep> = {
  1: {
    daily: l('Birlikteyken konuşma hiç bitmez: bir film izlerken bile durdurup “biz de bunu yapabiliriz” diye yeni bir fikir çıkarırsınız. Telefon notlarınız yarım kalmış ortak planlarla doludur; biriniz başlatır, diğeriniz hemen bir ekleme yapar.', 'With you two the conversation never ends: even while watching a film you pause it to say “we could do this too” and a new idea is born. Your phone notes are full of half-finished joint plans; one of you starts, the other instantly adds something.'),
    conflict: l('Tartışma genelde bir fikri savunurken başlar: biriniz önerisinin eleştirildiğini duyunca daha ikna edici olmaya çalışır, diğeriniz daha keskin karşı argümanlar bulur. Kısa sürede asıl konu unutulur ve mesele kimin daha zeki ya da haklı olduğuna döner.', 'Arguments usually start while defending an idea: one of you hears criticism and tries harder to persuade, the other finds sharper counterarguments. Soon the real topic is forgotten and it becomes about who is smarter or right.'),
    repair: l('Barışmak için önce “Şu kısmı gerçekten iyi düşünmüşsün” gibi tek bir somut takdir cümlesi kurun; bu, ikinizdeki savunmayı hemen indirir. Ardından konuyu kazanılacak bir tartışma olarak değil, birlikte çözülecek bir problem olarak yeniden masaya koyun.', 'To make up, start with one concrete line of appreciation such as “You really thought that part through”; it lowers both your guards at once. Then put the topic back on the table as a problem to solve together, not a debate to win.'),
    steps: [
      l('Yarım kalmış fikirlerinizden birini seçip bu ay bitirin', 'Pick one of your unfinished ideas and complete it this month'),
      l('Tartışırken söz kesmeden önce karşınızdakinin cümlesini tekrar edin', 'In arguments, repeat the other’s point before you reply'),
      l('Ayda bir “fikir akşamı” yapın; sadece hayal kurun, eleştirmeyin', 'Hold an “idea night” once a month; only dream, no criticism'),
    ],
  },
  2: {
    daily: l('Biriniz kapıdan girdiğinde diğeriniz yüz ifadesinden günün nasıl geçtiğini anlar; çoğu zaman soru sormaya bile gerek kalmaz. Aynı odada saatlerce konuşmadan kitap okumak ya da müzik dinlemek size huzur verir.', 'When one of you walks through the door, the other reads the day from their face; often no question is needed. Spending hours in the same room reading or listening to music without talking gives you peace.'),
    conflict: l('Sorun genelde söylenmeyen bir kırgınlıkla başlar: biriniz susup içine kapanır, diğeriniz “Bir şey mi oldu?” diye sorduğunda “Yok bir şey” cevabını alır. Bu sessizlik günlerce sürebilir ve ikiniz de karşınızdakinin ne düşündüğünü kafanızda kurgulamaya başlarsınız.', 'Trouble usually begins with an unspoken hurt: one of you goes quiet, and when the other asks “Is something wrong?” the answer is “Nothing.” The silence can last for days while both of you start inventing what the other is thinking.'),
    repair: l('Onarmanın yolu tahmin yerine soru sormaktır: “Şunu yaptığımda seni kırdım mı?” gibi net bir cümle buzu kırar. Konuşmak zor geliyorsa duygularınızı bir mesaj ya da kısa bir notla yazmak da işe yarar.', 'The way back is asking instead of guessing: a clear sentence like “Did I hurt you when I did that?” breaks the ice. If talking feels hard, writing your feelings in a message or a short note works too.'),
    steps: [
      l('Her akşam günün en zor anını birbirinize tek cümleyle anlatın', 'Each evening, tell each other the hardest moment of your day in one sentence'),
      l('Kırgınlıkları 24 saatten fazla bekletmeyin', 'Do not let a hurt sit for more than 24 hours'),
      l('Haftada bir sessiz ama birlikte geçen bir saat ayırın', 'Set aside one quiet but shared hour every week'),
    ],
  },
  3: {
    daily: l('Biriniz hastalandığında diğeriniz çorba yapar, battaniye getirir; ilişkinizde bakım kendiliğinden akar. Hafta sonu kahvaltısı, evi çiçeklerle süslemek ya da birlikte yeni bir tarif denemek sizin için küçük bayramlardır.', 'When one of you is ill, the other makes soup and brings a blanket; care flows naturally in your bond. A weekend breakfast, filling the home with flowers or trying a new recipe together are little celebrations for you.'),
    conflict: l('Gerginlik genelde emeğin görülmediği hissiyle başlar: biriniz “Bunu da ben hazırladım” diye söylenir, diğeriniz bunu suçlama olarak duyar. Konu kısa sürede bulaşıktan çıkıp kimin ilişkiye daha çok verdiğine dönüşür.', 'Tension usually starts with the feeling that effort goes unseen: one of you mutters “I made this too,” the other hears it as blame. Soon it is no longer about the dishes but about who gives more to the relationship.'),
    repair: l('Barışmak için önce emeği adıyla anın: “Dün akşam yemeği hazırlaman çok iyi geldi” demek uzun bir özürden daha etkilidir. Ardından yükü somut olarak paylaşın ve kimin neyi üstleneceğini o gün belirleyin.', 'To make up, name the effort first: “It meant a lot that you cooked last night” works better than a long apology. Then share the load concretely and decide that same day who takes on what.'),
    steps: [
      l('Ev işlerini bir listeye yazıp dönüşümlü paylaşın', 'Write household tasks on a list and rotate them'),
      l('Ayda bir gün birinizi tamamen şımartın, sonra sırayı değiştirin', 'Once a month fully pamper one of you, then swap turns'),
      l('Birlikte bir bitki ya da küçük bir bahçe yetiştirin', 'Grow a plant or a small garden together'),
    ],
  },
  4: {
    daily: l('Takviminiz ortak, bütçeniz bellidir; tatil planı aylar öncesinden bir tabloda hazırdır. Biriniz “Faturaları ödedin mi?” diye sorduğunda bu ilgisizlik değil, sizin güven dilinizdir.', 'Your calendar is shared and your budget is clear; the holiday plan sits in a spreadsheet months ahead. When one of you asks “Did you pay the bills?” it is not coldness but your language of trust.'),
    conflict: l('Tartışma genelde düzenin bozulduğu anda başlar: biriniz plansız bir harcama yapar ya da haber vermeden geç kalır, diğeriniz bunu kurallara saygısızlık olarak görür. Ses tonu sertleşir ve konuşma “Neden haber vermedin?” sorusu etrafında dönen bir sorguya dönüşür.', 'Arguments usually start the moment order breaks: one of you makes an unplanned purchase or is late without warning, and the other sees it as disrespect for the rules. The tone hardens and the talk turns into an interrogation circling “Why didn’t you tell me?”'),
    repair: l('Onarmak için kuralın arkasındaki duyguyu söyleyin: “Haber vermeyince endişeleniyorum” demek, “Kurala uymadın” demekten çok daha yumuşak karşılanır. Sonra kuralı birlikte yeniden yazın; tek taraflı konan kurallar bu ilişkide en çok sürtünme yaratan şeydir.', 'To repair, say the feeling behind the rule: “I worry when I don’t hear from you” lands far softer than “You broke the rule.” Then rewrite the rule together; one-sided rules cause the most friction in this bond.'),
    steps: [
      l('Takvime her ay hiçbir şey planlanmayan bir gün koyun', 'Put one completely unplanned day in the calendar each month'),
      l('Ortak bütçenin yanında ikinizin de serbest harcama payı olsun', 'Next to the shared budget, give each of you a free spending allowance'),
      l('Kararları “ben karar verdim” yerine “birlikte karar verelim” diye açın', 'Open decisions with “let’s decide together” instead of “I’ve decided”'),
    ],
  },
  5: {
    daily: l('Bayramları, doğum günlerini ve küçük ritüelleri önemsersiniz; pazar kahvaltısı ya da her yıl aynı yere gitmek size aidiyet verir. Birlikte bir kitap okuyup üzerine konuşmak, bir kursa yazılmak ya da birbirinize yeni bir şey öğretmek bağınızı besler.', 'You care about holidays, birthdays and small rituals; a Sunday breakfast or going to the same place every year gives you a sense of belonging. Reading a book and discussing it, signing up for a course or teaching each other something new feeds your bond.'),
    conflict: l('Gerilim genelde “Doğrusu böyle” cümlesiyle başlar: biriniz bir konuda bildiğini anlatırken diğeriniz kendini küçümsenmiş hisseder. Tartışma kısa sürede iki ailenin alışkanlıklarına, “Bizim evde böyle yapılmazdı” karşılaştırmasına kayar.', 'Tension usually starts with “This is the right way”: one of you explains what they know and the other feels talked down to. The argument soon slides into family habits and comparisons like “We never did it that way at home.”'),
    repair: l('Onarmak için öğüt yerine merak gösterin: “Sizde bu nasıl yapılırdı, anlatsana” diye sormak savunmayı yumuşatır. Sonra iki gelenekten birer parça alıp ikinize ait yeni bir yol belirleyin.', 'To repair, show curiosity instead of advice: asking “How did your family do this? Tell me” softens defences. Then take a piece from each tradition and shape a new way that belongs to you both.'),
    steps: [
      l('İkinize özel bir yıllık gelenek başlatın', 'Start a yearly tradition that is just yours'),
      l('Akıl vermeden önce “Fikrimi ister misin?” diye sorun', 'Before giving advice, ask “Do you want my opinion?”'),
      l('Birlikte yeni bir şey öğrenin; bir dil, bir kurs ya da bir zanaat', 'Learn something new together: a language, a course or a craft'),
    ],
  },
  6: {
    daily: l('Küçük seçimler bile sizin için anlam taşır: hangi filmi izleyeceğinize karar verirken birbirinizin zevkini gerçekten önemsersiniz. Gün içinde atılan “Seni düşündüm” mesajları ve birbirinize gösterdiğiniz özen ilişkinizin havasını belirler.', 'Even small choices mean something to you: deciding which film to watch, you genuinely care about each other’s taste. The “thought of you” messages during the day and the attention you pay each other set the tone of your bond.'),
    conflict: l('Sorun genelde bir kararsızlık anında başlar: biriniz fikir sorar, diğeriniz “Bilmem, sen seç” der ve seçim kötü çıkınca suçlama başlar. Başka insanlarla ilgili küçük bir kıskançlık da kolayca “Beni gerçekten seçiyor musun?” sorusuna büyüyebilir.', 'Trouble usually starts in a moment of indecision: one of you asks for an opinion, the other says “I don’t know, you choose,” and when the choice goes wrong the blaming begins. A small jealousy about other people can also quickly grow into “Do you really choose me?”'),
    repair: l('Barışmak için güvence verin: “Seninle olmayı seçiyorum” duygusunu hem sözle hem küçük bir davranışla göstermek bu ilişkide en hızlı iyileştiren şeydir. Kararsızlığı yük olmaktan çıkarmak için seçenekleri ikiye indirip birlikte karar verin.', 'To make up, offer reassurance: showing “I choose to be with you” in both words and a small gesture heals fastest here. To stop indecision becoming a burden, narrow the options to two and decide together.'),
    steps: [
      l('Önemli kararlarda ikiniz de önce kendi tercihinizi açıkça söyleyin', 'In big decisions, each of you state your own preference clearly first'),
      l('Haftada bir, birbirinizin seçtiği bir etkinliğe katılın', 'Once a week, join an activity the other has chosen'),
      l('Kıskançlık hissettiğinizde suçlamadan “Şu an güvensiz hissediyorum” deyin', 'When jealous, say “I feel insecure right now” instead of accusing'),
    ],
  },
  7: {
    daily: l('Bir hedef koyduğunuzda ikiniz de motor gibi çalışırsınız: taşınma, yeni bir iş ya da bir yolculuk planı haftalar içinde gerçeğe dönüşür. Arabada ya da yolda geçen saatler en iyi sohbetlerinizin yapıldığı yerdir.', 'Once you set a goal you both run like engines: a move, a new job or a trip becomes real within weeks. Hours in the car or on the road are where your best conversations happen.'),
    conflict: l('Tartışma genelde direksiyonu kimin tutacağıyla başlar: biriniz hızla ilerlemek isterken diğeriniz yavaşlamak ister ve bu “Beni frenliyorsun” duygusuna dönüşür. Yorgunluk biriktiğinde hedefe odaklanan taraf diğerinin duygularını ertelenebilecek bir ayrıntı gibi görmeye başlar.', 'Arguments usually start over who holds the wheel: one of you wants to speed ahead, the other wants to slow down, and it becomes “You’re holding me back.” As fatigue builds, the goal-focused one starts treating the other’s feelings as a detail that can wait.'),
    repair: l('Onarmak için önce durun: konuşmayı koşuştururken değil, oturup göz göze yapın ve “Ne kadar hızlı gidiyoruz?” sorusunu birlikte cevaplayın. Sonra kimin hangi alanda öne geçeceğini açıkça bölüşün.', 'To repair, first stop: talk sitting face to face, not on the run, and answer “How fast are we going?” together. Then clearly divide who leads in which area.'),
    steps: [
      l('Her hedefin sonunda küçük bir kutlama planlayın', 'Plan a small celebration at the end of every goal'),
      l('Ayda bir “Nereye gidiyoruz?” sohbeti yapıp ortak rotanızı güncelleyin', 'Have a monthly “Where are we heading?” talk and update your shared route'),
      l('Yılda en az bir kez birlikte yeni bir yere gidin', 'Travel somewhere new together at least once a year'),
    ],
  },
  8: {
    daily: l('Hesabı bölüşmek, ev işlerini paylaşmak ya da kimin hangi akşam yemek yapacağı sizde netlikle belirlenir. Biriniz bir söz verdiğinde diğeriniz bunun tutulacağını bilir; bu öngörülebilirlik size güven verir.', 'Splitting the bill, sharing chores or who cooks which evening is clearly settled between you. When one of you makes a promise, the other knows it will be kept; that predictability gives you security.'),
    conflict: l('Tartışma genelde “Geçen sefer ben yapmıştım” cümlesiyle başlar ve hızla geçmişteki eşitsizliklerin listesine dönüşür. İkiniz de haklı olduğunuzu kanıtlamak için örnek sıralarken asıl duygu, yani yorgunluk ya da görülme isteği, kaybolur.', 'Arguments usually begin with “I did it last time” and quickly become a list of past imbalances. While you both line up examples to prove you are right, the real feeling, tiredness or the wish to be seen, gets lost.'),
    repair: l('Onarmak için puan tablosunu kapatın: “Kim ne yaptı” yerine “Şu an neye ihtiyacın var?” diye sorun. Bir hatayı kabul ederken gerekçe eklemeden sadece “Haklısın, düzelteceğim” demek bu ilişkide çok güçlü bir onarımdır.', 'To repair, close the scoreboard: ask “What do you need right now?” instead of “Who did what.” Admitting a mistake with a plain “You’re right, I’ll fix it” and no excuses is a powerful repair in this bond.'),
    steps: [
      l('Ayda bir sorumlulukları gözden geçirip yeniden dengeleyin', 'Review and rebalance responsibilities once a month'),
      l('Haftada bir karşılık beklemeden küçük bir iyilik yapın', 'Do one small kindness a week without expecting anything back'),
      l('Tartışırken geçmişten örnek vermek yerine bugüne odaklanın', 'In arguments, focus on today instead of citing the past'),
    ],
  },
  9: {
    daily: l('Kalabalık bir davetten sonra ikiniz de eve dönüp sessizce çay içmeyi dört gözle beklersiniz. Uzun yürüyüşler, gece yarısı derin sohbetler ve kimsenin rahatsız etmediği hafta sonları sizi birbirinize yaklaştırır.', 'After a crowded gathering you both look forward to going home and quietly drinking tea. Long walks, deep midnight talks and undisturbed weekends bring you closer.'),
    conflict: l('Sorun genelde biriniz kendi dünyasına çekildiğinde başlar; diğeriniz bunu ilgisizlik ya da soğuma olarak okur. Yakınlaşmak isteyen taraf üsteledikçe diğeri daha da geri çekilir ve aranızda görünmez bir duvar oluşur.', 'Trouble usually starts when one of you withdraws into their own world and the other reads it as indifference or cooling. The more the one seeking closeness pushes, the further the other retreats, and an invisible wall forms between you.'),
    repair: l('Onarmak için çekilmeyi sözle haber verin: “Biraz yalnız kalmaya ihtiyacım var, akşam konuşalım” demek sessizliğin terk edilme gibi algılanmasını önler. Geri döndüğünüzde ilk adımı siz atın ve o sürede neler düşündüğünüzü paylaşın.', 'To repair, announce the retreat in words: “I need a little time alone, let’s talk tonight” keeps the silence from feeling like abandonment. When you come back, take the first step and share what you were thinking.'),
    steps: [
      l('Yalnız kalma ihtiyacınızı ortak bir kod kelimeyle haber verin', 'Agree on a code word for “I need some alone time”'),
      l('Ayda bir doğada telefonsuz bir gün geçirin', 'Spend one phone-free day in nature each month'),
      l('Haftada bir hayallerinizi ve anlam arayışınızı konuştuğunuz bir sohbet yapın', 'Once a week, talk about your dreams and what gives life meaning'),
    ],
  },
  10: {
    daily: l('Hayatınız dönemler hâlinde akar: bir ay her şey yolunda giderken ertesi ay iş değişikliği, taşınma ya da beklenmedik bir haber gündemi değiştirir. Aranızda tesadüfler sık yaşanır; aynı anda birbirinizi aramak ya da aynı şarkıyı düşünmek gibi.', 'Your life moves in phases: one month everything runs smoothly, the next a job change, a move or unexpected news changes the agenda. Coincidences are common between you, like calling each other at the same moment or thinking of the same song.'),
    conflict: l('Gerilim genelde dış koşullar zorlaştığında başlar: biriniz stresini diğerine yansıtır, diğeriniz “Neden hep böyle oluyor?” diye karamsarlaşır. Zor dönem uzadıkça birbirinizi suçlamak, koşulları suçlamaktan daha kolay gelir.', 'Tension usually starts when outside conditions get tough: one of you takes the stress out on the other, and the other turns gloomy with “Why does this always happen?” The longer the hard phase lasts, the easier it feels to blame each other rather than the circumstances.'),
    repair: l('Onarmak için “Bu dönem geçecek” cümlesini birlikte kurun ve sorunu birbirinizin değil, koşulların bir parçası olarak tanımlayın. Ardından kontrol edebildiğiniz tek bir küçük şey seçip onun üzerinde birlikte çalışın.', 'To repair, say “This phase will pass” together and define the problem as part of the circumstances, not of each other. Then pick one small thing you can control and work on it together.'),
    steps: [
      l('İyi dönemlerde zor günler için maddi ve duygusal bir yedek oluşturun', 'In good times, build a financial and emotional reserve for hard days'),
      l('Her mevsim başında birlikte kısa bir değerlendirme yapın', 'Do a short review together at the start of every season'),
      l('Gelen fırsatları tek başınıza değil, birlikte tartıp karar verin', 'Weigh and decide on new opportunities together, not alone'),
    ],
  },
  11: {
    daily: l('Enerjiniz yüksektir: birlikte spor yapmak, zorlu bir yürüyüşe çıkmak ya da bir hafta sonunda evi baştan düzenlemek size iyi gelir. Biriniz zor bir döneme girdiğinde diğeriniz güçlü bir duvar gibi yanında durur.', 'Your energy runs high: working out together, a tough hike or reorganising the whole home in one weekend does you good. When one of you hits a hard time, the other stands beside them like a solid wall.'),
    conflict: l('Tartışma genelde ikinizin de geri adım atmamasıyla başlar: biriniz sesini yükseltince diğeriniz daha da yükseltir. Kısa sürede konu önemini yitirir ve mesele kimin önce pes edeceğine dönüşür.', 'Arguments usually start with neither of you backing down: one raises their voice, the other raises it higher. Soon the topic loses importance and it becomes about who gives in first.'),
    repair: l('Onarmak için önce bedeni sakinleştirin: on dakika ara verip yürümek ya da su içmek, sonra konuşmaya dönmek bu ilişkide çok işe yarar. İlk geri adımı atan tarafın zayıf değil, güçlü olduğunu ikiniz de kabul edin.', 'To repair, calm the body first: a ten-minute break to walk or drink water, then returning to the talk, works wonders here. Both of you agree that the one who steps back first is the strong one, not the weak one.'),
    steps: [
      l('Tartışma kızışınca “mola” deyip on dakika ara verin', 'When things heat up, call a “time out” and pause for ten minutes'),
      l('Haftada en az bir kez birlikte fiziksel bir etkinlik yapın', 'Do a physical activity together at least once a week'),
      l('Ortak ve zorlu bir hedef seçin; bir yarış, bir tırmanış ya da bir proje', 'Choose a shared, demanding goal: a race, a climb or a project'),
    ],
  },
  12: {
    daily: l('Birbiriniz için planlarınızı değiştirmeye hazırsınız: biriniz yorgunsa diğeriniz davete gitmekten vazgeçer, kendi işini erteler. Olaylara farklı açılardan bakmayı seversiniz; biriniz bir sorunu anlatırken diğeriniz bambaşka bir yorum getirir.', 'You are ready to change plans for each other: if one is tired, the other skips the invitation or postpones their own work. You like seeing things from new angles; while one describes a problem, the other offers a completely different take.'),
    conflict: l('Sorun genelde sessiz fedakârlıkların birikmesiyle başlar: biriniz uzun süre “Sorun değil” deyip kendinden vazgeçer, sonra küçük bir anda patlar. Diğeriniz hiçbir şeyden haberi olmadığı için şaşırır ve kendini haksız yere suçlanmış hisseder.', 'Trouble usually starts as silent sacrifices pile up: one of you keeps saying “It’s fine” and giving things up, then bursts over something small. The other, unaware of it all, is caught off guard and feels unfairly blamed.'),
    repair: l('Onarmak için fedakârlığı görünür kılın: “Bunu senin için yaptım ve bazen yoruluyorum” demek birikmiş kırgınlığı dağıtır. Diğer tarafın da teşekkür edip bir sonraki seferde dengeyi kendisinin kurması gerekir.', 'To repair, make the sacrifice visible: “I did this for you and sometimes it wears me out” dissolves stored-up hurt. The other then needs to say thank you and take their turn at balancing things next time.'),
    steps: [
      l('Bir şeyden vazgeçtiğinizde bunu açıkça söyleyin', 'When you give something up, say so openly'),
      l('Takıldığınız bir konuda bir hafta bekleyip sonra yeniden bakın', 'When stuck on an issue, wait a week and then look at it again'),
      l('Ayda bir “Bu ay ne istedin, ne aldın?” sohbeti yapın', 'Once a month, talk about “What did you want this month, and what did you get?”'),
    ],
  },
  13: {
    daily: l('Birlikte olduğunuz süre boyunca ikiniz de belirgin şekilde değişirsiniz: alışkanlıklar, iş, şehir ya da arkadaş çevresi zamanla yenilenir. Eski fotoğraflarınıza bakınca “Ne kadar değişmişiz” dersiniz ve bu değişimin çoğunda birbirinizin izi vardır.', 'Over your time together you both change noticeably: habits, jobs, cities or friendship circles renew over time. Looking at old photos you say “How much we’ve changed,” and much of that change carries each other’s mark.'),
    conflict: l('Gerilim genelde biriniz değişirken diğerinin geride kaldığını hissetmesiyle başlar; “Sen eskiden böyle değildin” cümlesi en tipik kıvılcımdır. Değişimden çekinen taraf kontrol etmeye, değişen taraf ise uzaklaşmaya yönelebilir.', 'Tension usually starts when one of you is changing and the other feels left behind; “You didn’t used to be like this” is the classic spark. The one wary of change may try to control, while the one changing may drift away.'),
    repair: l('Onarmak için değişimi birlikte adlandırın: “Ben şunu bırakıyorum, bu süreçte yanımda olur musun?” diye sormak korkuyu ortaklığa çevirir. Kapanan bir dönemi küçük bir ritüelle uğurlamak, örneğin eski bir alışkanlığa veda yemeği yapmak, yeni sayfayı kolaylaştırır.', 'To repair, name the change together: asking “I’m letting go of this, will you stand by me through it?” turns fear into partnership. Marking the end of a phase with a small ritual, like a farewell dinner for an old habit, makes the new page easier.'),
    steps: [
      l('Yılda bir kez işe yaramayan bir alışkanlığı birlikte bırakın', 'Once a year, drop a habit that no longer serves you, together'),
      l('“Eskiden” ile başlayan cümleler yerine “Artık” ile başlayan cümleler kurun', 'Swap sentences starting with “You used to” for ones starting with “Now”'),
      l('Önemli bir değişimden sonra yeni bir ortak gelenek başlatın', 'After a big change, start a new shared tradition'),
    ],
  },
  14: {
    daily: l('Biriniz gergin geldiğinde diğerinin sakin sesi ortamı hemen yumuşatır. Ortak bir ritminiz vardır: aynı saatte uyanmak, birlikte yemek hazırlamak ya da akşamları aynı diziyi izlemek ikinize de huzur verir.', 'When one of you comes home tense, the other’s calm voice softens the mood at once. You share a rhythm: waking at the same time, cooking together or watching the same series in the evening brings you both peace.'),
    conflict: l('Sorun genelde açık bir kavga değil, ertelenen bir konudur: biriniz rahatsızlığını dile getirmek yerine “Boş ver, önemli değil” der. Aylar sonra küçük bir şey biriken konuları yüzeye çıkarır ve ikiniz de bunun neden bu kadar büyüdüğünü anlamakta zorlanırsınız.', 'The problem is usually not an open fight but a postponed topic: one of you says “Never mind, it’s not important” instead of voicing discomfort. Months later something small brings it all to the surface and you both struggle to see why it grew so big.'),
    repair: l('Onarmak için sakinliğinizi kaçmak için değil, konuşmak için kullanın: rahat bir anda “Şunu konuşmak istiyorum, acelesi yok” diye başlayın. İki tarafın ihtiyacını da kapsayan orta yolu bulmak sizin doğal yeteneğinizdir; çözümü tek cümleyle yazıp birlikte onaylayın.', 'To repair, use your calm for talking, not for avoiding: in a relaxed moment, open with “I’d like to talk about this, no rush.” Finding the middle path that meets both needs is your natural gift; write the solution in one sentence and agree on it together.'),
    steps: [
      l('Haftada bir “Ertelediğimiz bir konu var mı?” diye sorun', 'Once a week, ask “Is there anything we’ve been putting off?”'),
      l('Ayda bir rutini bozacak yeni bir şey deneyin', 'Try something new once a month to break the routine'),
      l('Gerildiğinizde birlikte nefes egzersizi ya da kısa bir yürüyüş yapın', 'When tense, do a breathing exercise or a short walk together'),
    ],
  },
  15: {
    daily: l('Aranızda güçlü bir çekim vardır: birlikteyken zaman su gibi akar, ayrı geçen bir gün bile uzun gelir. İyi yemek, güzel mekânlar ve birlikte kurduğunuz maddi hedefler bağınızı daha da yoğunlaştırır.', 'There is a strong pull between you: time flies when you are together and even a day apart feels long. Good food, beautiful places and the material goals you build together make your bond even more intense.'),
    conflict: l('Gerilim genelde sahiplenmeyle başlar: biriniz diğerinin kiminle mesajlaştığını ya da neden geç kaldığını sorgular. Sorgulanan taraf kendini kısıtlanmış hisseder, uzaklaştıkça diğerinin kaygısı artar ve döngü güçlenir.', 'Tension usually starts with possessiveness: one of you questions who the other is texting or why they were late. The questioned one feels restricted, pulls away, the other’s anxiety grows, and the cycle tightens.'),
    repair: l('Onarmak için kontrol yerine ihtiyacı söyleyin: “Nerede olduğunu bilmek istiyorum çünkü seni özlüyorum” demek sorgudan çok farklı karşılanır. Her birinizin ayrı arkadaşlarına ve uğraşlarına alan açtığınızda bağınız zayıflamaz, aksine güvene dönüşür.', 'To repair, state the need instead of controlling: “I want to know where you are because I miss you” is received very differently from an interrogation. When each of you makes room for separate friends and pursuits, your bond does not weaken; it turns into trust.'),
    steps: [
      l('Her biriniz haftada bir akşamı kendi arkadaşlarına ya da hobisine ayırın', 'Each of you keep one evening a week for your own friends or hobby'),
      l('Kıskançlık hissettiğinizde soru sormadan önce duygunuzu söyleyin', 'When jealous, name your feeling before asking questions'),
      l('Ortak harcama ve keyif alışkanlıklarınızı ayda bir birlikte gözden geçirin', 'Review your shared spending and indulgence habits together monthly'),
    ],
  },
  16: {
    daily: l('İlişkinizde sürprizler eksik olmaz: sıradan bir akşam ansızın taşınma, iş değiştirme ya da hayatı değiştiren bir karar konuşulabilir. Birbirinize karşı çok dürüstsünüz; biriniz rahatsız olduğu bir şeyi dolandırmadan, bazen fazla doğrudan söyler.', 'Your bond is never short of surprises: on an ordinary evening a move, a job change or a life-altering decision may suddenly come up. You are very honest with each other; one of you says what bothers them without detours, sometimes too bluntly.'),
    conflict: l('Tartışma genelde küçük bir kıvılcımla ani bir patlamaya dönüşür: biriniz uzun süre tuttuğu bir şeyi tek cümlede söyler ve diğeri hazırlıksız yakalanır. O anda sözler sertleşir ve “Zaten hep böylesin” gibi genellemeler ortaya çıkar.', 'Arguments usually turn from a small spark into a sudden blow-up: one of you blurts out in one sentence something held in for a long time, and the other is caught unprepared. Words harden and generalisations like “You’re always like this” appear.'),
    repair: l('Onarmak için patlamadan sonra bir gece bekleyin ve ertesi gün sakin bir kafayla “Dün söylediğimin altında ne vardı?” diye konuşun. Kriz anlarında yıkılanı değil ortaya çıkan gerçeği konuşmak, ilişkinizi her seferinde daha sağlam bir zemine taşır.', 'To repair, let a night pass after the blow-up and the next day, with a calm head, talk about “What was underneath what I said yesterday?” Discussing the truth a crisis reveals, rather than what it broke, moves your bond onto firmer ground each time.'),
    steps: [
      l('Rahatsızlıkları biriktirmeden haftalık kısa bir dürüstlük sohbeti yapın', 'Hold a short weekly honesty talk so grievances don’t pile up'),
      l('Öfkeliyken büyük karar almayın; en az bir gün bekleyin', 'Make no big decisions while angry; wait at least a day'),
      l('Beklenmedik durumlar için birlikte bir B planı hazırlayın', 'Prepare a plan B together for the unexpected'),
    ],
  },
  17: {
    daily: l('Biriniz bir hayalini anlattığında diğeriniz “Neden olmasın?” der ve hemen nasıl yapılabileceğini düşünmeye başlar. Gece gökyüzüne bakmak, birlikte müzik dinlemek ya da yaratıcı bir şey üretmek size iyi gelir.', 'When one of you shares a dream, the other says “Why not?” and starts working out how to make it happen. Looking at the night sky, listening to music together or creating something does you good.'),
    conflict: l('Sorun genelde beklentiyle gerçek çarpıştığında başlar: biriniz diğerinden hep ilham verici olmasını bekler ve yorgun, sıradan bir gün hayal kırıklığı yaratır. Hayal kırıklığına uğrayan taraf soğur, diğeri ise yetersiz kaldığını hisseder.', 'Trouble usually starts when expectation meets reality: one of you expects the other to always be inspiring, and a tired, ordinary day brings disappointment. The disappointed one cools off and the other feels they are not enough.'),
    repair: l('Onarmak için birbirinizin sıradan hâlini de sevdiğinizi söyleyin: “Bugün yorgun olsan da seninle olmak bana iyi geliyor” demek iyileştiricidir. Ardından büyük hayalinizi bu haftaya ait küçük bir adıma indirip birlikte atın.', 'To repair, say you love each other’s ordinary self too: “Even when you’re tired, being with you does me good” is healing. Then shrink your big dream into one small step for this week and take it together.'),
    steps: [
      l('Ortak bir hayal panosu hazırlayın ve her ay bir adım atın', 'Make a shared vision board and take one step each month'),
      l('Birlikte yaratıcı bir şey üretin; bir resim, bir şarkı listesi ya da bir yazı', 'Create something together: a painting, a playlist or a piece of writing'),
      l('Birbirinizden beklentilerinizi yılda bir açıkça konuşun', 'Talk openly about your expectations of each other once a year'),
    ],
  },
  18: {
    daily: l('Birbirinizin ruh hâlini uzaktan bile sezersiniz: biriniz mesajın sonuna tek bir nokta koyduğunda diğeriniz bir şeylerin ters gittiğini anlar. Gece geç saatlerdeki sohbetler, rüyalarınızı paylaşmak ve loş, sakin akşamlar bağınızı derinleştirir.', 'You sense each other’s mood even from afar: when one of you ends a message with a single full stop, the other knows something is off. Late-night talks, sharing your dreams and dim, quiet evenings deepen your bond.'),
    conflict: l('Gerilim genelde belirsiz bir durumla başlar: geç gelen bir cevap ya da yarım bırakılmış bir cümle birinizin aklında en kötü senaryolara dönüşür. Kuşkuyla sorulan sorular diğerinde savunma yaratır ve gerçekte olmayan bir sorun büyür.', 'Tension usually starts with something unclear: a late reply or a half-finished sentence turns into worst-case scenarios in one of your minds. Suspicious questions make the other defensive, and a problem that doesn’t really exist grows.'),
    repair: l('Onarmak için hayal edileni değil olanı konuşun: “Aklımdan şu geçti, doğru mu?” diye sormak kaygıyı hemen küçültür. Diğer tarafın da sabırla net bilgi vermesi ve “Buradayım” güvencesini tekrarlaması gerekir.', 'To repair, talk about what happened, not what was imagined: asking “This went through my mind, is it true?” shrinks the anxiety at once. The other needs to patiently give clear information and repeat the reassurance “I’m here.”'),
    steps: [
      l('Kaygılandığınızda tahmin yürütmek yerine doğrudan sorun', 'When anxious, ask directly instead of guessing'),
      l('Plan değişikliklerini birbirinize kısa bir mesajla haber verin', 'Let each other know about plan changes with a quick message'),
      l('Haftada bir duygularınızı paylaştığınız sakin bir akşam ayırın', 'Set aside a calm evening each week to share your feelings'),
    ],
  },
  19: {
    daily: l('Birlikteyken kahkahalarınız odayı doldurur; arkadaş buluşmalarında en neşeli ikili genelde siz olursunuz. Güneşli bir günde dışarıda kahvaltı, piknik ya da birlikte oyun oynamak en sevdiğiniz anlardır.', 'Together your laughter fills the room; at gatherings you are usually the most cheerful pair. Breakfast outdoors on a sunny day, a picnic or playing games together are your favourite moments.'),
    conflict: l('Sorun genelde ilginin paylaşılamadığı anlarda başlar: bir davette biriniz hikâye anlatırken diğerinin araya girmesi ya da bir başarının yeterince kutlanmaması kırgınlık yaratır. Kırılan taraf bunu “Beni görmüyorsun” diye yorumlar ve ego çekişmesi başlar.', 'Trouble usually starts when attention cannot be shared: at a gathering, one cuts in while the other is telling a story, or a success goes uncelebrated, and it hurts. The hurt one reads it as “You don’t see me” and an ego tug-of-war begins.'),
    repair: l('Onarmak için içtenlikle övün: “Bugün çok parladın, seninle gurur duydum” demek bu ilişkide en hızlı barıştırıcıdır. Sonra sahneyi sırayla paylaşmayı konuşun ve kimin hangi alanda öne çıkacağını birlikte belirleyin.', 'To repair, praise sincerely: “You really shone today, I was proud of you” is the fastest peacemaker here. Then talk about taking turns in the spotlight and decide together who shines in which area.'),
    steps: [
      l('Birbirinizin başarılarını küçük bir kutlamayla işaretleyin', 'Mark each other’s successes with a small celebration'),
      l('Haftada bir sadece eğlenmek için bir şey yapın; oyun, dans ya da piknik', 'Once a week do something purely for fun: a game, dancing or a picnic'),
      l('Arkadaş ortamında birbirinizin hikâyesini bitirmesine alan açın', 'In company, let each other finish their stories'),
    ],
  },
  20: {
    daily: l('Aileler hayatınızda önemli bir yer tutar: pazar yemekleri, bayram ziyaretleri ve aile grubundaki mesajlar gündeminizin bir parçasıdır. Birlikte geçmişinizi konuşur, çocukluk hikâyelerinizi paylaşır ve birbirinizi bu sayede daha iyi anlarsınız.', 'Families hold a big place in your life: Sunday dinners, holiday visits and the family group chat are part of your routine. You talk about your past, share childhood stories and understand each other better through them.'),
    conflict: l('Gerilim genelde bir aile meselesiyle başlar: biriniz kendi ailesinin bir sözünü savunurken diğeriniz kendini dışarıda kalmış hisseder. Ya da biriniz farkında olmadan ebeveyninin bir davranışını tekrarlar ve diğeri “Aynı annen ya da baban gibi konuştun” diyerek tartışmayı alevlendirir.', 'Tension usually starts with a family matter: one of you defends something their family said and the other feels left out. Or one unknowingly repeats a parent’s behaviour and the other fans the flames with “You sound just like your mother or father.”'),
    repair: l('Onarmak için önce birbirinizin yanında olduğunuzu gösterin: “Önceliğim biziz” cümlesi aile kaynaklı her gerilimde güven verir. Sonra o eski kalıbın nereden geldiğini suçlamadan konuşun ve ikinizin bunu nasıl farklı yapmak istediğine karar verin.', 'To repair, first show you are on each other’s side: “We come first” brings security in any family-related tension. Then talk without blame about where that old pattern comes from and decide how you two want to do it differently.'),
    steps: [
      l('Aile ziyaretlerinin sıklığını ve sınırlarını birlikte belirleyin', 'Agree together on how often you visit family and where the limits are'),
      l('Çocukluğunuzdan bir anıyı paylaşıp ondan ne öğrendiğinizi konuşun', 'Share a childhood memory and talk about what it taught you'),
      l('Kendi evinize ait küçük bir gelenek oluşturun', 'Create a small tradition that belongs to your own home'),
    ],
  },
  21: {
    daily: l('Biriniz “Şu ülkeyi hiç görmedik” dediğinde diğeriniz çoktan bilet fiyatlarına bakmaya başlamıştır. Farklı mutfaklar denemek, yabancı filmler izlemek ve farklı çevrelerden insanlarla tanışmak ilişkinizi canlı tutar.', 'When one of you says “We’ve never seen that country,” the other is already checking ticket prices. Trying different cuisines, watching foreign films and meeting people from different circles keeps your bond alive.'),
    conflict: l('Sorun genelde bağlılık ile özgürlük dengesinde başlar: biriniz tek başına bir seyahat ya da yeni bir fırsat planlar, diğeriniz bundan son anda haberdar olur. Haber alan taraf “Ben senin planlarının neresindeyim?” diye sorar ve tartışma ilişkinin geleceğine kayar.', 'Trouble usually starts in the balance between commitment and freedom: one of you plans a solo trip or a new opportunity and the other hears about it at the last minute. The one left out asks “Where do I fit in your plans?” and the argument shifts to the future of the relationship.'),
    repair: l('Onarmak için büyük planları erkenden paylaşın ve diğerinin de söz hakkı olduğunu gösterin. Ayrı geçen zamanın ardından ortak bir “eve dönüş” ritüeli, örneğin birlikte yemek yiyip anlatma akşamı, bağınızı tazeler.', 'To repair, share big plans early and show the other has a say too. After time apart, a shared “homecoming” ritual, like an evening of dinner and catching up, refreshes your bond.'),
    steps: [
      l('Yılda bir yeni bir yeri birlikte keşfedin', 'Explore a new place together once a year'),
      l('Kişisel planlarınızı karar vermeden önce birbirinizle konuşun', 'Talk personal plans through with each other before deciding'),
      l('Evinizde ikinize ait bir köşe ya da ritüel oluşturun', 'Create a corner or a ritual at home that belongs to you both'),
    ],
  },
  22: {
    daily: l('Bir cumartesi sabahı “Hadi bir yere gidelim” deyip haritaya bakmadan yola çıkabilirsiniz. Birlikteyken saçma şakalar yapar, birbirinizi güldürür ve sıradan bir market alışverişini bile maceraya çevirirsiniz.', 'On a Saturday morning you might say “Let’s go somewhere” and set off without checking the map. Together you make silly jokes, crack each other up and turn even ordinary grocery shopping into an adventure.'),
    conflict: l('Sorun genelde ciddi bir konunun ertelenmesiyle başlar: biriniz kira, para ya da gelecek planını konuşmak istediğinde diğeriniz şakayla geçiştirir. Konuşmak isteyen taraf yalnız kaldığını, diğeri ise kısıtlandığını hisseder.', 'Trouble usually starts when a serious topic gets postponed: one of you wants to talk about rent, money or future plans and the other brushes it off with a joke. The one who wants to talk feels alone, the other feels hemmed in.'),
    repair: l('Onarmak için ciddi konuyu hafif bir çerçevede açın: bir kahve eşliğinde yarım saatlik bir “plan saati” belirlemek konuyu ağırlaştırmadan çözer. Şaka yapan taraf da bir kez “Tamam, bunu gerçekten konuşalım” diyerek güven verir.', 'To repair, open serious topics in a light frame: setting a half-hour “planning time” over coffee solves things without weighing them down. The joker, in turn, builds trust by saying once, “Okay, let’s really talk about this.”'),
    steps: [
      l('Ayda bir plansız bir macera günü yapın', 'Have an unplanned adventure day once a month'),
      l('Haftada yarım saatlik bir “ciddi konular” zamanı belirleyin', 'Set a half-hour “serious topics” slot every week'),
      l('Küçük, eğlenceli ortak hedefler koyun; birlikte doldurulan bir gezi kumbarası gibi', 'Set small, fun shared goals, like a travel jar you fill together'),
    ],
  },
};
