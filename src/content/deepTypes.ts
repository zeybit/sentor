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

/** Kişisel matris: "acı gerçekler" — dürüst, özgül, genel geçer olmayan anlatım ("sen" dili) */
export interface Truth {
  /** İç ses: bu enerjinin kişinin içinden geçirdiği, kendine söylediği cümle; tırnaksız, 4–9 kelime */
  voice: L;
  /** Görünen yüz: insanların ilk izlenimde gördüğü hâl; ad öbeği, 3–7 kelime ("güçlü, hiç yorulmayan biri") */
  facade: L;
  /** Gizli öz: içeride gerçekte olan; ad öbeği, 4–10 kelime ("onay almadan rahatlayamayan biri") */
  core: L;
  /** Kişilik (A): insanların sana söylemediği ama düşündüğü acı gerçek; 2 cümle */
  truthA: L;
  /** Merkez (E): konfor alanının karanlık tarafı, rahatlık sandığın ama seni durduran şey; 2 cümle */
  truthE: L;
  /** Karmik görev (D, kuyruk): dersin gerçek yüzü; hangi davranışla dersi tekrar tekrar kendine çağırırsın; 2 cümle */
  truthTask: L;
  /** Aşk: ilişkilerde tekrar eden, kişinin görmek istemediği kalıp; 2 cümle, kalıbın geçici olmadığını söyler */
  truthLove: L;
  /** Aşk senaryosu: tipik ilişkinin zaman çizelgesi (ilk aylar → bir yıl sonra → kriz anı); 2–3 cümle */
  patternLove: L;
  /** Para: paranın tam olarak nereden kaçtığı / kendi kendini sabote etme biçimi; 2 cümle */
  truthMoney: L;
}

/** Uyum matrisi: ilişkinin "acı gerçekleri" ("siz" dili; "biriniz / diğeriniz") */
export interface CoupleTruth {
  /** İlişkinin ortak, söylenmeyen cümlesi; tırnaksız, 4–9 kelime ("Konuşursak her şey bozulur") */
  voice: L;
  /** Bu ilişki hakkında kimsenin yüzünüze söylemediği gerçek; 2 cümle, kalıbın kendiliğinden geçmediğini söyler */
  truth: L;
  /** İlişkinin zaman çizelgesi: İlk aylar → bir yıl dolmadan → kriz anı; 2–3 cümle, somut davranışlarla */
  pattern: L;
  /** Güç dengesi: biriniz ne yapar, diğeriniz ne yapar; kim daha çok verir, kim önce geri çekilir; 2 cümle */
  power: L;
  /** Bu ilişki biterse en olası nedeni; 2 cümle, dürüst ama kaderci değil */
  end: L;
}
