// Kader matrisi: aynı enerjiyi taşıyan ünlüler. Yalnızca doğum tarihi kamuya açık ve tartışmasız bilinen kişiler.
// Matris değerleri (öz, aşk, para) burada yazılmaz; uygulamanın kendi hesabıyla doğum tarihinden üretilir.
import { L } from './base';
import { destinyMatrix } from '../engine/matrix';

const l = (tr: string, en: string): L => ({ tr, en });
export interface Celeb { name: string; d: number; m: number; y: number; what: L; tr?: boolean }
const c = (name: string, date: string, tr: string, en: string, turkish = false): Celeb => {
  const [d, m, y] = date.split('.').map(Number);
  return { name, d, m, y, what: l(tr, en), tr: turkish };
};

export const CELEBS: Celeb[] = [
  // Türkiye
  c('Tarkan', '17.10.1972', 'şarkıcı', 'singer', true),
  c('Sezen Aksu', '13.07.1954', 'şarkıcı, söz yazarı', 'singer-songwriter', true),
  c('Barış Manço', '02.01.1943', 'müzisyen', 'musician', true),
  c('Kemal Sunal', '11.11.1944', 'oyuncu', 'actor', true),
  c('Cem Yılmaz', '23.04.1973', 'komedyen, yönetmen', 'comedian, director', true),
  c('Zeki Müren', '06.12.1931', 'sanatçı', 'singer', true),
  c('Ajda Pekkan', '12.02.1946', 'şarkıcı', 'singer', true),
  c('Müslüm Gürses', '07.05.1953', 'şarkıcı', 'singer', true),
  c('Sertab Erener', '04.12.1964', 'şarkıcı', 'singer', true),
  c('Hadise', '22.10.1985', 'şarkıcı', 'singer', true),
  c('Türkan Şoray', '28.06.1945', 'oyuncu', 'actress', true),
  c('Cüneyt Arkın', '08.09.1937', 'oyuncu', 'actor', true),
  c('Haluk Bilginer', '05.06.1954', 'oyuncu', 'actor', true),
  c('Halit Ergenç', '30.04.1970', 'oyuncu', 'actor', true),
  c('Kenan İmirzalıoğlu', '18.06.1974', 'oyuncu', 'actor', true),
  c('Kıvanç Tatlıtuğ', '27.10.1983', 'oyuncu', 'actor', true),
  c('Beren Saat', '26.02.1984', 'oyuncu', 'actress', true),
  c('Burak Özçivit', '24.12.1984', 'oyuncu', 'actor', true),
  c('Engin Akyürek', '12.10.1981', 'oyuncu', 'actor', true),
  c('Tuba Büyüküstün', '05.07.1982', 'oyuncu', 'actress', true),
  c('Bergüzar Korel', '27.08.1982', 'oyuncu', 'actress', true),
  c('Fahriye Evcen', '04.06.1986', 'oyuncu', 'actress', true),
  c('Kerem Bürsin', '04.06.1987', 'oyuncu', 'actor', true),
  c('Hande Erçel', '24.11.1993', 'oyuncu', 'actress', true),
  c('Orhan Pamuk', '07.06.1952', 'Nobel ödüllü yazar', 'Nobel-winning author', true),
  c('Aziz Sancar', '08.09.1946', 'Nobel ödüllü bilim insanı', 'Nobel-winning scientist', true),
  c('Naim Süleymanoğlu', '23.01.1967', 'halterci', 'weightlifter', true),
  c('Hakan Çalhanoğlu', '08.02.1994', 'futbolcu', 'footballer', true),
  c('Arda Güler', '25.02.2005', 'futbolcu', 'footballer', true),
  // Dünya
  c('Albert Einstein', '14.03.1879', 'fizikçi', 'physicist'),
  c('Marie Curie', '07.11.1867', 'bilim insanı', 'scientist'),
  c('Nikola Tesla', '10.07.1856', 'mucit', 'inventor'),
  c('Charles Darwin', '12.02.1809', 'doğa bilimci', 'naturalist'),
  c('Stephen Hawking', '08.01.1942', 'fizikçi', 'physicist'),
  c('Vincent van Gogh', '30.03.1853', 'ressam', 'painter'),
  c('Pablo Picasso', '25.10.1881', 'ressam', 'painter'),
  c('Frida Kahlo', '06.07.1907', 'ressam', 'painter'),
  c('Coco Chanel', '19.08.1883', 'modacı', 'fashion designer'),
  c('Wolfgang Amadeus Mozart', '27.01.1756', 'besteci', 'composer'),
  c('Steve Jobs', '24.02.1955', 'Apple kurucusu', 'Apple co-founder'),
  c('Bill Gates', '28.10.1955', 'Microsoft kurucusu', 'Microsoft co-founder'),
  c('Elon Musk', '28.06.1971', 'girişimci', 'entrepreneur'),
  c('Mark Zuckerberg', '14.05.1984', 'Meta kurucusu', 'Meta founder'),
  c('Jeff Bezos', '12.01.1964', 'Amazon kurucusu', 'Amazon founder'),
  c('Oprah Winfrey', '29.01.1954', 'sunucu', 'TV host'),
  c('Nelson Mandela', '18.07.1918', 'lider', 'leader'),
  c('Barack Obama', '04.08.1961', 'ABD eski başkanı', 'former US president'),
  c('Prenses Diana', '01.07.1961', 'prenses', 'princess'),
  c('Kraliçe II. Elizabeth', '21.04.1926', 'kraliçe', 'queen'),
  c('Malala Yousafzai', '12.07.1997', 'Nobel ödüllü aktivist', 'Nobel-winning activist'),
  c('Marilyn Monroe', '01.06.1926', 'oyuncu', 'actress'),
  c('Audrey Hepburn', '04.05.1929', 'oyuncu', 'actress'),
  c('Elvis Presley', '08.01.1935', 'şarkıcı', 'singer'),
  c('John Lennon', '09.10.1940', 'müzisyen', 'musician'),
  c('Freddie Mercury', '05.09.1946', 'şarkıcı', 'singer'),
  c('Michael Jackson', '29.08.1958', 'şarkıcı', 'singer'),
  c('Madonna', '16.08.1958', 'şarkıcı', 'singer'),
  c('Bruce Lee', '27.11.1940', 'dövüş sanatçısı', 'martial artist'),
  c('Muhammad Ali', '17.01.1942', 'boksör', 'boxer'),
  c('Michael Jordan', '17.02.1963', 'basketbolcu', 'basketball player'),
  c('Kobe Bryant', '23.08.1978', 'basketbolcu', 'basketball player'),
  c('Serena Williams', '26.09.1981', 'tenisçi', 'tennis player'),
  c('Roger Federer', '08.08.1981', 'tenisçi', 'tennis player'),
  c('Usain Bolt', '21.08.1986', 'atlet', 'sprinter'),
  c('Cristiano Ronaldo', '05.02.1985', 'futbolcu', 'footballer'),
  c('Lionel Messi', '24.06.1987', 'futbolcu', 'footballer'),
  c('Tom Hanks', '09.07.1956', 'oyuncu', 'actor'),
  c('Meryl Streep', '22.06.1949', 'oyuncu', 'actress'),
  c('Johnny Depp', '09.06.1963', 'oyuncu', 'actor'),
  c('Brad Pitt', '18.12.1963', 'oyuncu', 'actor'),
  c('Keanu Reeves', '02.09.1964', 'oyuncu', 'actor'),
  c('Robert Downey Jr.', '04.04.1965', 'oyuncu', 'actor'),
  c('Nicole Kidman', '20.06.1967', 'oyuncu', 'actress'),
  c('Will Smith', '25.09.1968', 'oyuncu', 'actor'),
  c('Jennifer Aniston', '11.02.1969', 'oyuncu', 'actress'),
  c('Jennifer Lopez', '24.07.1969', 'şarkıcı, oyuncu', 'singer, actress'),
  c('Leonardo DiCaprio', '11.11.1974', 'oyuncu', 'actor'),
  c('Angelina Jolie', '04.06.1975', 'oyuncu', 'actress'),
  c('Shakira', '02.02.1977', 'şarkıcı', 'singer'),
  c('Ryan Gosling', '12.11.1980', 'oyuncu', 'actor'),
  c('Beyoncé', '04.09.1981', 'şarkıcı', 'singer'),
  c('Natalie Portman', '09.06.1981', 'oyuncu', 'actress'),
  c('Scarlett Johansson', '22.11.1984', 'oyuncu', 'actress'),
  c('Lady Gaga', '28.03.1986', 'şarkıcı', 'singer'),
  c('Rihanna', '20.02.1988', 'şarkıcı', 'singer'),
  c('Adele', '05.05.1988', 'şarkıcı', 'singer'),
  c('Emma Stone', '06.11.1988', 'oyuncu', 'actress'),
  c('Taylor Swift', '13.12.1989', 'şarkıcı', 'singer'),
  c('Emma Watson', '15.04.1990', 'oyuncu', 'actress'),
  c('Margot Robbie', '02.07.1990', 'oyuncu', 'actress'),
  c('Ed Sheeran', '17.02.1991', 'şarkıcı', 'singer'),
  c('Selena Gomez', '22.07.1992', 'şarkıcı, oyuncu', 'singer, actress'),
  c('Ariana Grande', '26.06.1993', 'şarkıcı', 'singer'),
  c('Harry Styles', '01.02.1994', 'şarkıcı', 'singer'),
  c('Justin Bieber', '01.03.1994', 'şarkıcı', 'singer'),
  c('Dua Lipa', '22.08.1995', 'şarkıcı', 'singer'),
  c('Timothée Chalamet', '27.12.1995', 'oyuncu', 'actor'),
  c('Zendaya', '01.09.1996', 'oyuncu', 'actress'),
  c('Billie Eilish', '18.12.2001', 'şarkıcı', 'singer'),
];

export type CelebKey = 'E' | 'love' | 'money';
let cache: (Celeb & { E: number; love: number; money: number })[] | null = null;
export function celebMatrix() {
  if (!cache) cache = CELEBS.map(x => { const mx = destinyMatrix(x.d, x.m, x.y); return { ...x, E: mx.E, love: mx.love, money: mx.money }; });
  return cache;
}
/** Aynı enerjiyi taşıyan ünlüler; Türkler önce, en fazla `max` kişi */
export function sameAs(key: CelebKey, n: number, max = 8) {
  return celebMatrix().filter(x => x[key] === n).sort((a, b) => Number(!!b.tr) - Number(!!a.tr)).slice(0, max);
}
