// Venüs ile Yükseleni tek bir stil formülünde birleştirir: kesim ve saç Yükselen'den, renk, doku, makyaj ve aksesuar Venüs'ten.
import { SIGNS } from './base';
import { STYLE } from './style';

type L = { tr: string; en: string };
const EL_TR = ['ateş', 'toprak', 'hava', 'su'], EL_EN = ['fire', 'earth', 'air', 'water'];
const el = (s: number) => s % 4;
/** 0 aynı, 1 uyumlu (ateş-hava, toprak-su), 2 çatışan */
export const relation = (a: number, b: number) => (el(a) === el(b) ? 0 : (el(a) + el(b)) % 2 === 0 ? 1 : 2);

// Element çiftine göre kesim (yükselen) ile doku/renk (Venüs) nasıl tek parçada buluşur
const BRIDGE: Record<string, L> = {
  '0-1': { tr: 'Yükselenin hareket edebileceğin, net ve atılgan kesimler istiyor; Venüs’ün kaliteli, dokunması güzel kumaş istiyor. Çözüm: sade ve keskin bir kesim ama pahalı görünen dokuda; örneğin deri yerine süet, spor ceket yerine yün blazer.', en: 'Your Rising wants crisp, active cuts you can move in; your Venus wants quality fabric that feels good. Solution: a simple, sharp cut in a rich texture, like suede instead of leather, a wool blazer instead of a sports jacket.' },
  '0-3': { tr: 'Yükselenin iddialı ve net bir siluet istiyor; Venüs’ün yumuşak, akışkan ve duygusal parçalar istiyor. Çözüm: güçlü omuz ya da keskin bel çizgisi, ama ipek, saten ya da şifon kumaşta; sert parçayı tek tut, gerisini akıt.', en: 'Your Rising wants a bold, defined silhouette; your Venus wants soft, fluid, emotional pieces. Solution: a strong shoulder or sharp waistline in silk, satin or chiffon; keep one hard piece and let the rest flow.' },
  '1-0': { tr: 'Yükselenin yapılı, sade ve kaliteli kesim istiyor; Venüs’ün renk ve cesaret istiyor. Çözüm: klasik kesimin içine tek bir canlı renk ya da iddialı aksesuar; kırmızı ruj, renkli çanta ya da parlak bir ayakkabı yeter.', en: 'Your Rising wants structured, simple, quality cuts; your Venus wants colour and nerve. Solution: one bright colour or bold accessory inside a classic cut; a red lip, a coloured bag or a vivid shoe is enough.' },
  '1-2': { tr: 'Yükselenin oturaklı, zamansız parçalar istiyor; Venüs’ün oyun, hafiflik ve çeşitlilik istiyor. Çözüm: temel gardırop yükselenden, desen ve aksesuar Venüs’ten; düz pantolon ve gömleğe şaşırtıcı bir desen ya da katman ekle.', en: 'Your Rising wants grounded, timeless pieces; your Venus wants play, lightness and variety. Solution: the base wardrobe from your Rising, prints and accessories from your Venus; add a surprising print or layer to plain trousers and a shirt.' },
  '2-1': { tr: 'Yükselenin hafif, katmanlı ve modern çizgiler istiyor; Venüs’ün ağır, kaliteli ve dokunsal kumaşlar istiyor. Çözüm: rahat ve modern kesim ama kaşmir, keten ya da yün gibi doğal dokuda; renkleri Venüs’ün toprak tonlarından seç.', en: 'Your Rising wants light, layered, modern lines; your Venus wants rich, tactile fabrics. Solution: an easy modern cut in natural textures like cashmere, linen or wool, in your Venus’s earthy colours.' },
  '2-3': { tr: 'Yükselenin temiz, mesafeli ve düşünülmüş görünmek istiyor; Venüs’ün romantik ve yumuşak. Çözüm: kesimi sade ve geometrik tut, romantizmi kumaşa ve renge bırak; düz bir elbise ama sedefli ya da su tonlarında.', en: 'Your Rising wants to look clean, cool and considered; your Venus is romantic and soft. Solution: keep the cut simple and geometric and leave the romance to fabric and colour; a plain dress in pearly or watery tones.' },
  '3-0': { tr: 'Yükselenin yumuşak ve koruyucu bir siluet istiyor; Venüs’ün parlak ve cesur. Çözüm: akışkan, bedeni saran kesim ama Venüs’ün canlı renklerinde; cesareti renkte göster, kesimi yumuşak bırak.', en: 'Your Rising wants a soft, protective silhouette; your Venus is bright and bold. Solution: fluid, body-skimming cuts in your Venus’s vivid colours; show the nerve in colour, keep the cut soft.' },
  '3-2': { tr: 'Yükselenin akışkan, gizemli ve yumuşak bir görüntü istiyor; Venüs’ün hafif, eğlenceli ve değişken. Çözüm: dökümlü kesimler, ama desen, renk ve aksesuarla oyna; tek renk uzun elbisenin üstüne şaşırtıcı bir ceket.', en: 'Your Rising wants a fluid, mysterious, soft look; your Venus is light, playful and changeable. Solution: draped cuts, but play with print, colour and accessories; a surprising jacket over a one-colour maxi dress.' },
};

export function styleFormula(venus: number, asc: number | null): { title: L; signs: L; bridge: L } {
  if (asc === null || asc === venus) {
    const s = asc === null ? venus : asc;
    return {
      title: STYLE[s].aesthetic,
      signs: asc === null
        ? { tr: `Venüs ${SIGNS[venus].tr} · yükselen için doğum saati gerekli`, en: `Venus in ${SIGNS[venus].en} · Rising needs a birth time` }
        : { tr: `Venüs ve Yükselen ${SIGNS[s].tr}`, en: `Venus and Rising in ${SIGNS[s].en}` },
      bridge: asc === null
        ? { tr: 'Doğum saatin olmadığı için kesim önerileri de Venüs’ten geliyor; saatini eklersen siluetin yükselenine göre netleşir.', en: 'Without a birth time the cut advice also comes from Venus; add your time and your silhouette will follow your Rising.' }
        : { tr: 'Venüs’ün ile yükselenin aynı burçta: içinden geldiği gibi giyindiğinde dışarıya da tam olarak öyle görünürsün. Tarzın tek ve net; karıştırmana gerek yok.', en: 'Your Venus and Rising share a sign: dress as you feel and that is exactly how you come across. One clear style, nothing to reconcile.' },
    };
  }
  const r = relation(asc, venus);
  const bridge = r === 0
    ? { tr: `İkisi de ${EL_TR[el(asc)]} burcu, aynı dili konuşuyor: ${STYLE[asc].aesthetic.tr.toLocaleLowerCase('tr')} kesimler ve ${STYLE[venus].aesthetic.tr.toLocaleLowerCase('tr')} dokunuşlar birbirini tamamlar. Kesimi yükselenden, rengi ve dokuyu Venüs’ten al.`, en: `Both are ${EL_EN[el(asc)]} signs and speak the same language: ${STYLE[asc].aesthetic.en.toLowerCase()} cuts and ${STYLE[venus].aesthetic.en.toLowerCase()} touches complete each other. Take the cut from your Rising, colour and texture from your Venus.` }
    : r === 1
      ? { tr: `${EL_TR[el(asc)].replace(/^./, c => c.toLocaleUpperCase('tr'))} yükselen ile ${EL_TR[el(venus)]} Venüs birbirini besler: kesim ${STYLE[asc].aesthetic.tr.toLocaleLowerCase('tr')}, renk ve doku ${STYLE[venus].aesthetic.tr.toLocaleLowerCase('tr')}. Bu kural tek bir kombinde ikisini de taşır.`, en: `A ${EL_EN[el(asc)]} Rising and a ${EL_EN[el(venus)]} Venus feed each other: the cut is ${STYLE[asc].aesthetic.en.toLowerCase()}, colour and texture ${STYLE[venus].aesthetic.en.toLowerCase()}. This rule carries both in one outfit.` }
      : BRIDGE[`${el(asc)}-${el(venus)}`];
  return {
    title: { tr: `${STYLE[asc].aesthetic.tr}, ${STYLE[venus].aesthetic.tr.toLocaleLowerCase('tr')} dokunuşla`, en: `${STYLE[asc].aesthetic.en}, with a ${STYLE[venus].aesthetic.en.toLowerCase()} touch` },
    signs: { tr: `Kesim ve saç: Yükselen ${SIGNS[asc].tr} · Renk, doku ve makyaj: Venüs ${SIGNS[venus].tr}`, en: `Cut and hair: ${SIGNS[asc].en} Rising · Colour, texture and makeup: Venus in ${SIGNS[venus].en}` },
    bridge,
  };
}
