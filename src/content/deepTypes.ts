// Kader matrisi: ayrıntılı yorum şablonları (kişisel ve uyum).
import { L } from './base';

/** Kişisel matris: bir enerjinin konuma göre ayrıntılı anlatımı ("sen" dili) */
export interface Deep {
  /** 2–3 cümle: enerjinin özü ve kartın sembolünün anlattığı */
  essence: L;
  /** 4–5 kısa madde (2–5 kelime): dengede görülen özellikler */
  plusList: L[];
  /** 4–5 kısa madde (2–5 kelime): dengesizlikte görülen özellikler */
  minusList: L[];
  /** A, kişilik: insanlar seni nasıl görür; somut örnekli 2–3 cümle */
  look: L;
  /** B ve yetenek kanalı: doğuştan yetenek, seni besleyen şeyler; 2–3 cümle */
  gift: L;
  /** C, maddi dünya: parayla ve işle ilişki tarzı; 2–3 cümle */
  world: L;
  /** D ve karmik kuyruk: bu hayatta öğrenmen gereken, hangi durumlarla sınanırsın; 2–3 cümle */
  task: L;
  /** E, konfor alanı: seni ne toparlar, enerjin nasıl dolar; somut etkinliklerle 2–3 cümle */
  rest: L;
  /** Aşk noktası: nasıl seversin, sana iyi gelen partner, tekrar eden ilişki sorunu; 3 cümle */
  love: L;
  /** Amaç noktaları: bu enerjiyle hayatta nasıl iz bırakılır; 2 cümle */
  purpose: L;
  /** Soy çizgileri: aileden gelen güç ve yük; 2 cümle */
  family: L;
  /** 3 somut adım: artı hâli açmak için (emir kipi, kısa) */
  steps: L[];
  /** Geleneksel olarak ilişkilendirilen beden bölgesi ve dikkat; 1 cümle, tıbbi tavsiye değil */
  body: L;
}

/** Uyum matrisi: bir enerjinin ilişkideki ayrıntılı anlatımı ("siz" dili) */
export interface CoupleDeep {
  /** Gündelik hayatta bu enerji ilişkinizde nasıl görünür; somut örnekli 2–3 cümle */
  daily: L;
  /** Tipik çatışma senaryosu: kavga nasıl başlar, nasıl büyür; 2 cümle */
  conflict: L;
  /** Çatışmayı onarmanın yolu; 2 cümle */
  repair: L;
  /** 3 somut ortak adım (emir kipi, "-in/-ın" çoğul) */
  steps: L[];
}
