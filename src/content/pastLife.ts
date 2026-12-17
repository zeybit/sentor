// Geçmiş yaşam okuması: güney ay düğümü burcu (eski rol), kuzey ay düğümü (bu yaşamın görevi) ve güney düğümün evi (eski refleksin döndüğü alan).
// Astrolojide güney düğüm "kolay gelen, tanıdık geri dönüş", kuzey düğüm "zor gelen ama büyüten yön" olarak okunur. Eğlence ve düşünme amaçlıdır.
import type { L } from './base';
const l = (tr: string, en: string): L => ({ tr, en });

/** Güney düğümün burcuna göre: eski rolün + bu yaşama taşıdığın refleks */
export const SN_SIGN: { role: L; habit: L }[] = [
  { role: l('Önde giden, kendi savaşını kendi veren biriydin. Kimseye muhtaç olmamak hayatta kalma yöntemiydi.', 'You were the one out front, fighting your own battles. Needing no one was how you survived.'),
    habit: l('Her şeyi tek başına halletmek, tartışmayı kazanmak, sabırsızlanmak.', 'Doing everything alone, winning the argument, impatience.') },
  { role: l('Sahip olduklarınla güvende hisseden biriydin: toprak, para, konfor, değişmeyen bir düzen.', 'You felt safe through what you owned: land, money, comfort, a routine that never changed.'),
    habit: l('Değişimden kaçmak, tanıdık olana yapışmak, ödün vermemek.', 'Avoiding change, clinging to the familiar, never compromising.') },
  { role: l('Haberci, tüccar, çok şey bilen ama hiçbirine derinlemesine bağlanmayan biriydin.', 'A messenger and trader who knew a little of everything and committed deeply to none of it.'),
    habit: l('Yüzeyde kalmak, her şeye bir cevap hazırlamak, bağlanmadan konuşmak.', 'Staying on the surface, having an answer for everything, talking without committing.') },
  { role: l('Aileyi, evi ve bakımı sırtlayan; herkesin duygusunu taşıyan biriydin.', 'You carried the family, the home and the caring; everyone’s feelings were yours to hold.'),
    habit: l('Duygusal bağımlılık, geçmişe tutunmak, incinince kabuğuna çekilmek.', 'Emotional dependence, clinging to the past, retreating into your shell when hurt.') },
  { role: l('Sahnedeydin, takdir toplayan ve merkez olan biriydin. Sevilmek alkışa bağlıydı.', 'You were on stage, the centre of attention. Being loved depended on applause.'),
    habit: l('İlgi beklemek, gururu sevginin önüne koymak, görülmediğinde küsmek.', 'Waiting for attention, putting pride before love, sulking when unseen.') },
  { role: l('Hizmet eden, düzelten, işi kusursuz yapmaya çalışan biriydin.', 'You served, fixed and tried to do the work perfectly.'),
    habit: l('Kendini eleştirmek, herkes için çalışıp kendine hiçbir şey bırakmamak.', 'Self-criticism, working for everyone and leaving nothing for yourself.') },
  { role: l('İlişkiyle var olan, uyum için kendinden vazgeçen biriydin.', 'You existed through relationships and gave yourself up to keep the peace.'),
    habit: l('İkili bağlara bağımlılık, çatışmayı yutmak, karar vermek için başkasının onayını beklemek.', 'Depending on pairs, swallowing conflict, waiting for someone else’s approval to decide.') },
  { role: l('Tutkuyu, sırrı ve krizi yaşamış; ihanetle ya da kayıpla sınanmış biriydin.', 'You lived passion, secrecy and crisis; you were tested by betrayal or loss.'),
    habit: l('Kontrol etmek, kıskançlık, her şeyi ya hep ya hiç yaşamak, affetmemek.', 'Controlling, jealousy, living everything all-or-nothing, not forgiving.') },
  { role: l('Gezgin, inanç ve hakikat arayan; bağlanmadan yola çıkan biriydin.', 'A traveller and truth-seeker who set off without attachments.'),
    habit: l('Kaçmak, vaaz vermek, “özgürlük” diyerek sorumluluktan çekilmek.', 'Running away, preaching, calling it “freedom” to avoid responsibility.') },
  { role: l('Sorumluluğu, görevi ve ağır yükü taşıyan; duygularını işe gömen biriydin.', 'You carried duty and heavy loads, burying your feelings in work.'),
    habit: l('Soğukluk, her şeyi başarıya bağlamak, yumuşaklığı zayıflık saymak.', 'Coldness, tying everything to achievement, treating softness as weakness.') },
  { role: l('Toplumun kıyısında duran, grup için düşünen ama kimseye yaklaşmayan biriydin.', 'You stood at the edge of society, thinking for the group but never getting close to anyone.'),
    habit: l('Mesafe koymak, duygudan fikre sığınmak, hiçbir yere ait hissetmemek.', 'Keeping distance, hiding from feeling in ideas, belonging nowhere.') },
  { role: l('Rüyalar, fedakârlık ve şifa; ya da kendini kaybetmek. Kurtarıcıydın ya da kurban.', 'Dreams, sacrifice and healing, or losing yourself. You were the rescuer or the victim.'),
    habit: l('Kaçış (hayal, bağımlılık), sınır koyamamak, sorumluluktan sisle çekilmek.', 'Escape (fantasy, dependence), failing to set limits, slipping into fog to avoid responsibility.') },
];

/** Kuzey düğümün burcuna göre: bu yaşamın görevi */
export const NN_SIGN: L[] = [
  l('Kendi sesini çıkarmayı, ihtiyacını ilk söylemeyi ve tek başına ilerlemeyi öğreniyorsun. Herkesi memnun etme alışkanlığı eski hayattan kalma.', 'You are learning to speak up, state your needs first and move forward alone. The pleasing habit is left over from before.'),
  l('Dramı bırakıp sadeleşmeyi, bedenine ve paraya yatırım yapmayı, krizsiz huzuru tanımayı öğreniyorsun.', 'You are learning to drop the drama, simplify, invest in your body and money, and to know peace without crisis.'),
  l('Büyük hakikatler yerine küçük ve doğru sorular sormayı, dinlemeyi ve öğrendiğini somutlaştırmayı öğreniyorsun.', 'You are learning to ask small, true questions instead of announcing big truths, to listen, and to make what you learn concrete.'),
  l('Başarıdan önce duyguna yer açmayı, yakınlık ve yuva kurmayı, yardım istemeyi öğreniyorsun.', 'You are learning to make room for feeling before achievement, to build closeness and a home, and to ask for help.'),
  l('Kalabalıkta kaybolmak yerine kendi ışığını göstermeyi, yaratmayı ve sevilmeyi riske atmayı öğreniyorsun.', 'You are learning to show your own light instead of vanishing into the crowd, to create, and to risk being loved.'),
  l('Sise ve kaçışa karşı rutini, sınırı ve somut adımları; hizmet etmeyi ama kendini yok etmemeyi öğreniyorsun.', 'You are learning routine, limits and concrete steps against fog and escape: to serve without erasing yourself.'),
  l('Tek başına kazanma refleksinden çıkıp birlikte kazanmayı, uzlaşmayı ve ilişkiye yatırım yapmayı öğreniyorsun.', 'You are learning to stop winning alone, to win together, to compromise and to invest in a relationship.'),
  l('Konfor alanından çıkıp derinleşmeyi, kaybı ve dönüşümü göze almayı, paylaşmayı öğreniyorsun.', 'You are learning to leave your comfort zone, go deeper, risk loss and transformation, and share.'),
  l('Parçalı bilgiden bütüne geçmeyi, bir inanca ya da yola bağlanmayı, uzağa bakmayı öğreniyorsun.', 'You are learning to move from fragments to the whole, to commit to a belief or path, and to look far ahead.'),
  l('Duygusal güvenliği başkasından beklemek yerine kendi yapını, disiplinini ve otoriteni kurmayı öğreniyorsun.', 'You are learning to build your own structure, discipline and authority instead of waiting for others to make you feel safe.'),
  l('Alkış için değil topluluk ve ortak amaç için üretmeyi, egodan çıkıp arkadaşlık kurmayı öğreniyorsun.', 'You are learning to create for a community and shared purpose, not applause, and to build friendship beyond ego.'),
  l('Kontrolü ve eleştiriyi bırakıp güvenmeyi, sezgiye ve şefkate alan açmayı öğreniyorsun.', 'You are learning to let go of control and criticism, to trust, and to make room for intuition and compassion.'),
];

/** Güney düğümün evine göre: eski refleksin en çok döndüğü alan ve tuzağı */
export const SN_HOUSE: { area: L; trap: L }[] = [
  { area: l('kimlik ve görünüş', 'identity and appearance'), trap: l('Eski benliğine kolayca dönersin; “ben böyleyim” demek yeni olanı denememenin bahanesi olur.', 'You slip back into your old self easily; “that’s just me” becomes an excuse not to try anything new.') },
  { area: l('para, değer ve sahip olduklarının', 'money, values and possessions'), trap: l('Sahip olduklarınla kendini ölçersin; güvenlik hissi için gereğinden fazla tutunursun.', 'You measure yourself by what you own and hold on harder than you need to for a feeling of security.') },
  { area: l('konuşma, kardeşler ve yakın çevre', 'speech, siblings and your close circle'), trap: l('Konuşarak kaçarsın; her şeyi anlatırsın ama en önemli şeyi söylemezsin.', 'You escape by talking; you explain everything but the one thing that matters.') },
  { area: l('aile, ev ve kökler', 'family, home and roots'), trap: l('Aile kalıplarını ve geçmişi taşırsın; ev, hem sığınak hem kaçış olur.', 'You carry family patterns and the past; home is both refuge and escape.') },
  { area: l('aşk, yaratıcılık ve kendini gösterme', 'love, creativity and self-expression'), trap: l('Aşkta eski sahneyi tekrar oynarsın; takdir arayıp asıl yakınlığı kaçırırsın.', 'In love you replay the old scene; you chase admiration and miss real closeness.') },
  { area: l('iş, rutin ve sağlık', 'work, routine and health'), trap: l('Çalışarak kaçarsın; kendini işte tüketmek sana tanıdık ve güvenli gelir.', 'You escape through work; wearing yourself out at it feels familiar and safe.') },
  { area: l('ilişkiler ve ortaklıklar', 'relationships and partnerships'), trap: l('Tanıdık biçimde biriyle bağlanır, aynı döngüyü başka bir yüzle yaşarsın.', 'You bond in the familiar way and live the same loop with a different face.') },
  { area: l('yakınlık, paylaşılan kaynaklar ve krizler', 'intimacy, shared resources and crises'), trap: l('Krizleri tanıdık bulur, hatta farkında olmadan çekersin; derin bağ için yoğunluk aramak huzuru kaçırtır.', 'Crises feel familiar, and you may even draw them in; seeking intensity for closeness costs you peace.') },
  { area: l('inanç, yurtdışı ve öğrenim', 'belief, travel and learning'), trap: l('Kesin inançlara ve uzak yerlere sığınırsın; yakınında çözmen gereken şeyi görmezsin.', 'You shelter in certainties and faraway places and overlook what needs solving close by.') },
  { area: l('kariyer ve toplumdaki yer', 'career and public standing'), trap: l('Başarıyla kendini tanımlarsın; unvan düşünce kim olduğunu bilememek korkusu çıkar.', 'You define yourself by success; when the title drops, the fear of not knowing who you are appears.') },
  { area: l('arkadaşlar ve gruplar', 'friends and groups'), trap: l('Gruba ait görünür ama kimseye gerçekten açılmazsın; kalabalık içinde yalnızlık tanıdıktır.', 'You seem to belong but never truly open up; loneliness in a crowd is familiar.') },
  { area: l('yalnızlık, saklanma ve bilinçaltı', 'solitude, hiding and the subconscious'), trap: l('Yalnızlığa ve sessizliğe saklanırsın; yardım istemek yerine kaybolmayı seçersin.', 'You hide in solitude and silence; you choose disappearing over asking for help.') },
];

/** Kart başlığı için kısa rol adı (güney düğümün burcuna göre) */
export const SN_TITLE: L[] = [
  l('Savaşçı', 'The warrior'), l('Toprak sahibi', 'The keeper'), l('Haberci', 'The messenger'), l('Bakıcı', 'The caretaker'),
  l('Sahne insanı', 'The performer'), l('Hizmetkâr', 'The servant'), l('Arabulucu', 'The peacemaker'), l('Sır taşıyıcı', 'The secret-keeper'),
  l('Gezgin', 'The wanderer'), l('Yük taşıyıcı', 'The burden-bearer'), l('Yalnız düşünür', 'The outsider'), l('Rüya taşıyıcı', 'The dreamer'),
];
