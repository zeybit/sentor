// Gezegen kısayolu için "bu yerleşime sahip kişiler şuna yatkındır" dilinde ayrıntılı yorum.
// Kaynak metin: karakter kitabındaki burç/ev satırları (yöntem → zorlanınca → ders) ve kişiye özel "doz" cümleleri.
import type { BodyId, Chart } from '../engine/astro';
import type { Lang } from './base';
import { characterReading } from './character';
import { SUN, MOON, MERCURY, VENUS, MARS, JUPITER, Row, BodyDef } from './characterData1';
import { SATURN, URANUS, NEPTUNE, PLUTO, LILITH, CHIRON, NODE, JUNO } from './characterData2';

const DEF: Partial<Record<BodyId, BodyDef>> = {
  sun: SUN, moon: MOON, mercury: MERCURY, venus: VENUS, mars: MARS, jupiter: JUPITER, saturn: SATURN,
  uranus: URANUS, neptune: NEPTUNE, pluto: PLUTO, lilith: LILITH, chiron: CHIRON, node: NODE, juno: JUNO,
};

/** Türkçe iyelik: "Güneşi Boğa'da olan…" */
const POSS: Partial<Record<BodyId, string>> = {
  sun: 'Güneşi', moon: 'Ay’ı', mercury: 'Merkür’ü', venus: 'Venüs’ü', mars: 'Mars’ı', jupiter: 'Jüpiter’i', saturn: 'Satürn’ü',
  uranus: 'Uranüs’ü', neptune: 'Neptün’ü', pluto: 'Plüton’u', lilith: 'Lilith’i', chiron: 'Chiron’u', node: 'Kuzey Ay Düğümü', juno: 'Juno’su',
};
const EN_NAME: Partial<Record<BodyId, string>> = {
  sun: 'the Sun', moon: 'the Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn',
  uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto', lilith: 'Lilith', chiron: 'Chiron', node: 'the North Node', juno: 'Juno',
};
const LOC = ['Koç’ta', 'Boğa’da', 'İkizler’de', 'Yengeç’te', 'Aslan’da', 'Başak’ta', 'Terazi’de', 'Akrep’te', 'Yay’da', 'Oğlak’ta', 'Kova’da', 'Balık’ta'];
const SIGN_EN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const ord = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

type Lab = [string, string, string];
/** Üçüncü şahıs etiketler: [burç], [ev] — her biri [yöntem, zorlanınca, ders] */
const LAB_TR: Partial<Record<BodyId, { s: Lab; h: Lab }>> = {
  sun: { s: ['Kendilerini şöyle gerçekleştirirler', 'Zorlandıklarında', 'Öğrenmeleri gereken'], h: ['Parlamak istedikleri alan', 'Bu alanda zorlanınca', 'Bu alanın dersi'] },
  moon: { s: ['Güvende hissetmek için ihtiyaç duydukları', 'Duygusal olarak zorlanınca', 'Öğrenmeleri gereken'], h: ['Huzuru aradıkları yer', 'Bu alanda zorlanınca', 'Bu alanın dersi'] },
  mercury: { s: ['Düşünme ve konuşma biçimleri', 'Zorlandıklarında', 'Öğrenmeleri gereken'], h: ['Zihinlerinin en çok çalıştığı alan', 'Bu alanda zorlanınca', 'Bu alanın dersi'] },
  venus: { s: ['Sevme biçimleri', 'Sevgi karşılık bulmayınca', 'Öğrenmeleri gereken'], h: ['Sevgiyi buldukları yer', 'Bu alanda zorlanınca', 'Bu alanın dersi'] },
  mars: { s: ['İstediklerini alma biçimleri', 'Engellendiklerinde', 'Öğrenmeleri gereken'], h: ['Enerjilerini harcadıkları alan', 'Bu alanda zorlanınca', 'Bu alanın dersi'] },
  jupiter: { s: ['Şanslarının geldiği yer', 'Abarttıklarında', 'Öğrenmeleri gereken'], h: ['Bereketin olduğu alan', 'Abarttıklarında', 'Bu alanın dersi'] },
  saturn: { s: ['En derin korkuları', 'Korktuklarında', 'Zamanla kazandıkları'], h: ['Sınandıkları alan', 'Neler yaşarlar', 'Zamanla kazandıkları'] },
  uranus: { s: ['Kuşaklarının kırdığı kalıp', 'Aşırıya gidince', 'Ders'], h: ['Özgür olmak istedikleri alan', 'Aşırıya gidince', 'Bu alanın dersi'] },
  neptune: { s: ['Kuşaklarının idealize ettiği', 'Karışıklık yaşadıkları yer', 'Ders'], h: ['Hayal kurdukları alan', 'Bulanıklık olunca', 'Bu alanın dersi'] },
  pluto: { s: ['Kuşaklarının dönüştürdüğü', 'Gölge yanı', 'Ders'], h: ['Yoğun yaşadıkları alan', 'Kontrol etmeye çalışınca', 'Bu alanın dersi'] },
  lilith: { s: ['Korkuları', 'Bastırdıklarında', 'Çıkış yolu'], h: ['İsyan ettikleri alan', 'Neler yaşanır', 'Pratik öneri'] },
  chiron: { s: ['Yaraları', 'Yara acıyınca', 'Şifası'], h: ['Yaralarının olduğu alan', 'Yara acıyınca', 'Şifası'] },
  node: { s: ['Geçmişten gelen alışkanlıkları', 'Takılıp kaldıklarında', 'Onları büyüten yön'], h: ['Geçmişten gelen alışkanlıkları', 'Takılıp kaldıklarında', 'Onları büyüten yön'] },
  juno: { s: ['Evlilikte istedikleri', 'Bu karşılanmazsa', 'Öğrenmeleri gereken'], h: ['Evliliklerinin merkezi', 'Bu karşılanmazsa', 'Bu alanın dersi'] },
};
const LAB_EN: Partial<Record<BodyId, { s: Lab; h: Lab }>> = {
  sun: { s: ['How they shine', 'Under pressure', 'What they need to learn'], h: ['Where they want to shine', 'When it gets hard here', 'The lesson of this area'] },
  moon: { s: ['What makes them feel safe', 'When emotionally strained', 'What they need to learn'], h: ['Where they seek peace', 'When it gets hard here', 'The lesson of this area'] },
  mercury: { s: ['How they think and speak', 'Under pressure', 'What they need to learn'], h: ['Where their mind works most', 'When it gets hard here', 'The lesson of this area'] },
  venus: { s: ['How they love', 'When love isn’t returned', 'What they need to learn'], h: ['Where they find love', 'When it gets hard here', 'The lesson of this area'] },
  mars: { s: ['How they go after what they want', 'When blocked', 'What they need to learn'], h: ['Where their energy goes', 'When it gets hard here', 'The lesson of this area'] },
  jupiter: { s: ['Where their luck comes from', 'When overdone', 'What they need to learn'], h: ['Where abundance is', 'When overdone', 'The lesson of this area'] },
  saturn: { s: ['Their deepest fear', 'When afraid', 'What they gain with time'], h: ['Where they are tested', 'What they go through', 'What they gain with time'] },
  uranus: { s: ['What their generation breaks', 'When it goes too far', 'Lesson'], h: ['Where they need freedom', 'When it goes too far', 'The lesson of this area'] },
  neptune: { s: ['What their generation idealises', 'Where confusion lies', 'Lesson'], h: ['Where they dream', 'When things blur', 'The lesson of this area'] },
  pluto: { s: ['What their generation transforms', 'Its shadow', 'Lesson'], h: ['Where they are intense', 'When they try to control', 'The lesson of this area'] },
  lilith: { s: ['Their fear', 'When suppressed', 'The way out'], h: ['Where they rebel', 'What happens', 'Practical tip'] },
  chiron: { s: ['Their wound', 'When it hurts', 'Its healing'], h: ['Where the wound lies', 'When it hurts', 'Its healing'] },
  node: { s: ['Habits from the past', 'When stuck', 'Direction of growth'], h: ['Habits from the past', 'When stuck', 'Direction of growth'] },
  juno: { s: ['What they need in marriage', 'When it is not met', 'What they need to learn'], h: ['What their marriage centres on', 'When it is not met', 'The lesson of this area'] },
};
const GEN: BodyId[] = ['uranus', 'neptune', 'pluto'];

export interface TendencyGroup { title: string; items: { label: string; text: string }[] }
export interface Tendency { groups: TendencyGroup[]; extra: string[]; note?: string }

export function tendency(ch: Chart, id: BodyId, lang: Lang): Tendency | null {
  const d = DEF[id], p = ch.positions[id], lab = (lang === 'tr' ? LAB_TR : LAB_EN)[id];
  if (!d || !p || !lab) return null;
  const tr = lang === 'tr';
  const cell = (r: Row, i: 0 | 1 | 2) => r[tr ? i : i + 3];
  const groups: TendencyGroup[] = [];

  const s = d.signs[p.sign];
  groups.push({
    title: tr ? `${POSS[id]} ${LOC[p.sign]} olan kişiler şunlara yatkındır` : `People with ${EN_NAME[id]} in ${SIGN_EN[p.sign]} tend to show this`,
    items: [
      { label: tr ? 'Temel ihtiyaçları' : 'Core need', text: d.need[lang].charAt(0).toLocaleUpperCase(lang) + d.need[lang].slice(1) },
      { label: lab.s[0], text: cell(s, 0) },
      { label: lab.s[1], text: cell(s, 1) },
      { label: lab.s[2], text: cell(s, 2) },
    ],
  });
  const h = p.house && d.houses ? d.houses[p.house - 1] : null;
  if (h) groups.push({
    title: tr ? `${POSS[id]} ${p.house}. evde olanlar` : `People with ${EN_NAME[id]} in the ${ord(p.house)} house`,
    items: [0, 1, 2].map(i => ({ label: lab.h[i], text: cell(h, i as 0 | 1 | 2) })),
  });

  // Bu haritaya özel: açılar, burç yöneticisi, yığılma, geri hareket
  const extra = characterReading(ch, lang).find(c => c.key === id)?.dose ?? [];
  const note = GEN.includes(id)
    ? (tr ? 'Bu gezegen bir burçta yıllarca kaldığı için burcu bütün bir kuşağı anlatır; kişiye özel etki daha çok bulunduğu evden gelir.'
      : 'This planet stays in a sign for years, so the sign describes a whole generation; the personal effect comes mostly from its house.')
    : undefined;
  return { groups, extra, note };
}
