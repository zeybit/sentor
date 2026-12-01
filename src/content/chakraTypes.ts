// Kader matrisi enerji haritası (çakralar): yorum şablonları.
import { L } from './base';
import type { Chakra } from '../engine/matrix';
export type { Chakra };

/** Her çakra için bir kez: satırın neyi anlattığı */
export interface ChakraInfo {
  /** Matris geleneğinde bu merkezin yönettiği alan; somut, gündelik hayattan örnekli 2 cümle ("sen" dili) */
  role: L;
  /** Geleneksel olarak ilişkilendirilen beden bölgeleri; 1 cümle, tıbbi tavsiye değil */
  body: L;
  /** Bu merkez zayıfladığında gündelik hayatta görülen özgül işaretler; 2 cümle ("sen" dili) */
  imbalance: L;
  /** Uyum matrisinde bu satır ilişkide neyi gösterir; 2 cümle ("siz" dili) */
  couple: L;
}

/** Çakra × arkana (1–22): bir sayının o merkezdeki anlamı */
export interface ChakraArc {
  /** Fizik sütununda bu sayı: bedende ve gündelik davranışta nasıl görünür; somut 2 cümle ("sen" dili) */
  phys: L;
  /** Enerji sütununda bu sayı: zihinsel ve ruhsal tarafta nasıl çalışır; somut 2 cümle ("sen" dili) */
  mind: L;
  /** Duygu sütununda (toplam) bu sayı: merkezin duygusal tonu; 1–2 cümle, kişi zamiri YOK (çiftlere de uyar) */
  feel: L;
  /** Bu sayı bu merkezde tıkandığında: özgül, sosyal medyada bulunmayan, dürüst işaret; 1–2 cümle ("sen" dili) */
  block: L;
  /** Tek somut uygulama; emir kipi, en çok 14 kelime */
  fix: L;
}
