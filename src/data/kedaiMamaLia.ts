export type MenuCategory = 'makanan' | 'minuman'

export interface MenuProduct {
  id: string
  /** Product name (same in ID/EN) */
  name: string
  category: MenuCategory
  /** Region of origin shown as the eyebrow. Drinks have no documented origin. */
  origin: string | null
  /** Short subtitle written from the asset filename / existing product data */
  subtitle: string
  /** Existing product description preserved from the previous Kedai Mama Liya data */
  description: string
  /** Flavour notes kept generic and factual — no invented claims */
  flavourNotes: string[]
  /** Number of filled flavour pips (0–5) used as a simple taste indicator */
  intensity: number
  /** Serving style note, derived only from the product itself */
  serving: string
  /** Ordering copy: what to order at the stall */
  orderLabel: string
  /** Optional unit price in IDR (set null/undefined until confirmed by owner) */
  price?: number | null
  image: string
  /**
   * Visible bounding box of the transparent food PNG as fractions of the
   * 1414×2000 canvas (x, y, width, height). Used to frame each photo tightly
   * and identically on the stage instead of leaving baked-in transparent margins.
   */
  crop: { x: number; y: number; w: number; h: number }
  /** Dedicated wooden backdrop for this product (public/background_kayu_XX.png) */
  woodBg: string
  /** Additional body copy only shown in the expanded detail panel */
  detail: string
  /** Accent colour per product, used for rails & dots */
  accent: string
  /** English copy for the language switcher */
  en: {
    origin: string | null
    subtitle: string
    description: string
    flavourNotes: string[]
    serving: string
    orderLabel: string
    detail: string
  }
}

const ASSET = '/images/kedai-mama-lia'

export const menuProducts: MenuProduct[] = [
  {
    id: 'gado-gado',
    name: 'Gado-Gado',
    category: 'makanan',
    origin: 'Betawi',
    subtitle: 'Sayuran dan saus kacang',
    description: 'Sajian sayuran dengan saus kacang khas Betawi.',
    flavourNotes: ['Gurih', 'Kacang sangrai'],
    intensity: 2,
    serving: 'Sayuran rebus, lontong, dan saus kacang',
    orderLabel: 'Pesan Gado-Gado',
    price: 12000,
    image: `${ASSET}/gado-gado.png`,
    crop: { x: 0.1361, y: 0.2635, w: 0.7235, h: 0.516 },
    woodBg: '/background_kayu_01.png',
    accent: '#e0a261',
    detail:
      'Sayuran rebus ditata bersama lontong dan telur, lalu disiram saus kacang yang diulek kasar. Aduk rata di mangkuk sebelum suapan pertama.',
    en: {
      origin: 'Betawi',
      subtitle: 'Vegetables with peanut sauce',
      description: 'Vegetables served with the Betawi-style peanut sauce.',
      flavourNotes: ['Savory', 'Roasted peanut'],
      serving: 'Blanched vegetables, lontong, and peanut sauce',
      orderLabel: 'Order Gado-Gado',
      detail:
        'Blanched vegetables are arranged with lontong and egg, then dressed with coarsely ground peanut sauce. Toss well before the first bite.',
    },
  },
  {
    id: 'rujak-cingur',
    name: 'Rujak Cingur',
    category: 'makanan',
    origin: 'Surabaya',
    subtitle: 'Hidangan tradisional Jawa Timur',
    description: 'Rujak cingur, sajian asal Surabaya.',
    flavourNotes: ['Segar', 'Petis', 'Kacang'],
    intensity: 3,
    serving: 'Rujak sayur, cingur, dan bumbu petis',
    orderLabel: 'Pesan Rujak Cingur',
    price: 12000,
    image: `${ASSET}/rujak-cingur.png`,
    crop: { x: 0.1322, y: 0.247, w: 0.7355, h: 0.506 },
    woodBg: '/background_kayu_02.png',
    accent: '#cf5a33',
    detail:
      'Rujak cingur adalah hidangan khas Surabaya: sayuran, cingur, dan lontong disajikan dengan bumbu petis kacang. Aduk bumbu merata sebelum menikmati.',
    en: {
      origin: 'Surabaya',
      subtitle: 'A traditional East Java dish',
      description: 'Rujak cingur, a Surabaya specialty.',
      flavourNotes: ['Fresh', 'Petis', 'Peanut'],
      serving: 'Vegetables, cingur, and petis dressing',
      orderLabel: 'Order Rujak Cingur',
      detail:
        'Rujak cingur is a Surabaya classic: vegetables, cingur, and lontong served with peanut petis sauce. Mix the dressing evenly before enjoying.',
    },
  },
  {
    id: 'tahu-tek',
    name: 'Tahu Tek',
    category: 'makanan',
    origin: 'Surabaya',
    subtitle: 'Jajanan kaki lima Surabaya',
    description: 'Tahu tek dengan suasana jajanan jalanan Surabaya.',
    flavourNotes: ['Gurih', 'Petis', 'Kacang'],
    intensity: 3,
    serving: 'Tahu, telur, lontong, dan bumbu petis',
    orderLabel: 'Pesan Tahu Tek',
    price: 12000,
    image: `${ASSET}/tahu-tek.png`,
    crop: { x: 0.0569, y: 0.345, w: 0.8904, h: 0.415 },
    woodBg: '/background_kayu_03.png',
    accent: '#e08a3e',
    detail:
      'Tahu tek khas Surabaya: tahu dan telur ditata di atas lontong, lalu diguyur bumbu petis kacang yang kental. Biasanya dinikmati hangat sebagai jajanan jalanan.',
    en: {
      origin: 'Surabaya',
      subtitle: 'Surabaya street-side snack',
      description: 'Tahu tek with the feel of Surabaya street food.',
      flavourNotes: ['Savory', 'Petis', 'Peanut'],
      serving: 'Tofu, egg, lontong, and petis dressing',
      orderLabel: 'Order Tahu Tek',
      detail:
        'A Surabaya favorite: tofu and egg arranged over lontong and covered in a thick peanut petis sauce. Usually enjoyed warm as a street-side snack.',
    },
  },
  {
    id: 'marmie',
    name: 'Marmie',
    category: 'makanan',
    origin: 'Surabaya, Sidoarjo, dan Madura',
    subtitle: 'Disajikan bersama saus cocolan',
    description: 'Marmie dari Surabaya, Sidoarjo, dan Madura.',
    flavourNotes: ['Gurih', 'Saus cocolan'],
    intensity: 2,
    serving: 'Mi dengan saus cocolan',
    orderLabel: 'Pesan Marmie',
    price: 10000,
    image: `${ASSET}/marmie.png`,
    crop: { x: 0.1291, y: 0.216, w: 0.7546, h: 0.52 },
    woodBg: '/background_kayu_04.png',
    accent: '#d7a94f',
    detail:
      'Marmie adalah sajian mi yang lazim dijumpai di Surabaya, Sidoarjo, dan Madura. Disajikan bersama saus cocolan untuk dicelupkan sebelum dimakan.',
    en: {
      origin: 'Surabaya, Sidoarjo, and Madura',
      subtitle: 'Served with a dipping sauce',
      description: 'Marmie from Surabaya, Sidoarjo, and Madura.',
      flavourNotes: ['Savory', 'Dipping sauce'],
      serving: 'Noodles with dipping sauce',
      orderLabel: 'Order Marmie',
      detail:
        'Marmie is a noodle dish commonly found in Surabaya, Sidoarjo, and Madura. It is served with a dipping sauce to dunk each bite into.',
    },
  },
  {
    id: 'marsus',
    name: 'Marsus',
    category: 'makanan',
    origin: 'Gresik dan Madura',
    subtitle: 'Dari pesisir Jawa Timur',
    description: 'Marsus dari Gresik dan Madura.',
    flavourNotes: ['Hangat', 'Rempah'],
    intensity: 2,
    serving: 'Hidangan pesisir Jawa Timur',
    orderLabel: 'Pesan Marsus',
    price: 10000,
    image: `${ASSET}/marsus.png`,
    crop: { x: 0.069, y: 0.2815, w: 0.8338, h: 0.5195 },
    woodBg: '/background_kayu_05.png',
    accent: '#7fb6c0',
    detail:
      'Marsus berasal dari pesisir Gresik dan Madura. Hidangan berkuah ini dinikmati hangat, dicampur sedikit sambal sesuai selera.',
    en: {
      origin: 'Gresik and Madura',
      subtitle: 'From the East Java coast',
      description: 'Marsus from Gresik and Madura.',
      flavourNotes: ['Warm', 'Spiced'],
      serving: 'A coastal East Java dish',
      orderLabel: 'Order Marsus',
      detail:
        'Marsus comes from the coasts of Gresik and Madura. This soupy dish is enjoyed hot, with a touch of sambal to taste.',
    },
  },
  {
    id: 'es-cappuccino-cincau',
    name: 'Es Cappuccino Cincau',
    category: 'minuman',
    origin: null,
    subtitle: 'Kopi krim, cincau hitam, es',
    description: 'Cappuccino dingin dengan cincau hitam.',
    flavourNotes: ['Kopi', 'Krim', 'Manis'],
    intensity: 3,
    serving: 'Dingin, dengan cincau hitam dan es',
    orderLabel: 'Pesan Es Cappuccino Cincau',
    price: 5000,
    image: `${ASSET}/es-cappuccino-cincau.png`,
    crop: { x: 0.3419, y: 0.285, w: 0.3833, h: 0.434 },
    woodBg: '/background_kayu_06.png',
    accent: '#c08a5e',
    detail:
      'Cappuccino dingin berlapis krim dengan cincau hitam dan es. Lapisan paling manis ada di bawah — aduk perlahan sebelum diminum.',
    en: {
      origin: null,
      subtitle: 'Cream coffee, grass jelly, ice',
      description: 'Iced cappuccino with black grass jelly.',
      flavourNotes: ['Coffee', 'Cream', 'Sweet'],
      serving: 'Iced, with black grass jelly and ice',
      orderLabel: 'Order Es Cappuccino Cincau',
      detail:
        'Iced cappuccino layered with cream, black grass jelly, and ice. The sweetest layer is at the bottom — stir gently before drinking.',
    },
  },
  {
    id: 'es-cincau-susu',
    name: 'Es Cincau Susu',
    category: 'minuman',
    origin: null,
    subtitle: 'Susu, cincau hitam, es',
    description: 'Cincau hitam dengan susu dan es.',
    flavourNotes: ['Susu', 'Cincau', 'Manis'],
    intensity: 2,
    serving: 'Dingin, dengan susu dan es',
    orderLabel: 'Pesan Es Cincau Susu',
    price: 5000,
    image: `${ASSET}/es-cincau-susu.png`,
    crop: { x: 0.3313, y: 0.365, w: 0.3154, h: 0.3665 },
    woodBg: '/background_kayu_07.png',
    accent: '#d6b88c',
    detail:
      'Cincau hitam yang kenyal berpadu susu dan es. Cincau lalu susu lalu es — tiga lapisan dasar yang ringan dinikmati kapan saja.',
    en: {
      origin: null,
      subtitle: 'Milk, black grass jelly, ice',
      description: 'Black grass jelly with milk and ice.',
      flavourNotes: ['Milk', 'Grass jelly', 'Sweet'],
      serving: 'Iced, with milk and ice',
      orderLabel: 'Order Es Cincau Susu',
      detail:
        'Chewy black grass jelly with milk and ice. Grass jelly, milk, then ice — three simple layers, light and easy to enjoy any time.',
    },
  },
  {
    id: 'es-cincau',
    name: 'Es Cincau',
    category: 'minuman',
    origin: null,
    subtitle: 'Cincau hitam yang menyegarkan',
    description: 'Minuman dingin dengan cincau hitam.',
    flavourNotes: ['Segar', 'Cincau'],
    intensity: 1,
    serving: 'Dingin, dengan cincau hitam',
    orderLabel: 'Pesan Es Cincau',
    price: 4000,
    image: `${ASSET}/es-cincau.png`,
    crop: { x: 0.2868, y: 0.2875, w: 0.4384, h: 0.4935 },
    woodBg: '/background_kayu_08.png',
    accent: '#7fb3a4',
    detail:
      'Minuman dingin dengan cincau hitam. Tanpa tambahan susu, cocok sebagai penutup setelah makan.',
    en: {
      origin: null,
      subtitle: 'Refreshing black grass jelly',
      description: 'A cold drink with black grass jelly.',
      flavourNotes: ['Refreshing', 'Grass jelly'],
      serving: 'Iced, with black grass jelly',
      orderLabel: 'Order Es Cincau',
      detail:
        'A cold drink with black grass jelly. No milk added — a good way to close a meal.',
    },
  },
  {
    id: 'es-jeruk',
    name: 'Es Jeruk',
    category: 'minuman',
    origin: null,
    subtitle: 'Jeruk segar dan es',
    description: 'Minuman jeruk dingin.',
    flavourNotes: ['Asam', 'Segar'],
    intensity: 2,
    serving: 'Dingin, dengan perasan jeruk',
    orderLabel: 'Pesan Es Jeruk',
    price: 5000,
    image: `${ASSET}/es-jeruk.png`,
    crop: { x: 0.3278, y: 0.325, w: 0.3479, h: 0.393 },
    woodBg: '/background_kayu_09.png',
    accent: '#e6a64e',
    detail:
      'Perasan jeruk segar dengan es. Rasanya asam-manis dan cocok untuk menyeimbangkan hidangan berbumbu kacang atau petis.',
    en: {
      origin: null,
      subtitle: 'Fresh orange and ice',
      description: 'A cold orange drink.',
      flavourNotes: ['Sour', 'Refreshing'],
      serving: 'Iced, with fresh squeezed orange',
      orderLabel: 'Order Es Jeruk',
      detail:
        'Fresh-squeezed orange with ice. Sweet and tangy, a good balance for dishes with peanut or petis sauce.',
    },
  },
  {
    id: 'es-teh',
    name: 'Es Teh',
    category: 'minuman',
    origin: null,
    subtitle: 'Teh dingin',
    description: 'Es teh, teman makan sehari-hari.',
    flavourNotes: ['Teh', 'Segar'],
    intensity: 1,
    serving: 'Dingin, dengan es',
    orderLabel: 'Pesan Es Teh',
    price: 3000,
    image: `${ASSET}/es-teh.png`,
    crop: { x: 0.2663, y: 0.2255, w: 0.4957, h: 0.6055 },
    woodBg: '/background_kayu_10.png',
    accent: '#b98b5c',
    detail:
      'Teh seduh yang disajikan dingin dengan es. Teman makan sehari-hari untuk menemani hidangan apa pun di kedai.',
    en: {
      origin: null,
      subtitle: 'Iced tea',
      description: 'Iced tea, everyone’s everyday companion.',
      flavourNotes: ['Tea', 'Refreshing'],
      serving: 'Iced',
      orderLabel: 'Order Es Teh',
      detail:
        'Brewed tea served cold with ice. An everyday companion for any dish at the stall.',
    },
  },
]

export const productCount = menuProducts.length

/** Quick lookup used by keyboard shortcuts and the mobile bottom bar */
export const productIndexById = new Map(menuProducts.map((product, index) => [product.id, index]))

/** Product sub-fields localised into the active language */
export function localizedProduct(product: MenuProduct, lang: 'id' | 'en') {
  if (lang === 'id') {
    return {
      origin: product.origin,
      subtitle: product.subtitle,
      description: product.description,
      flavourNotes: product.flavourNotes,
      serving: product.serving,
      orderLabel: product.orderLabel,
      detail: product.detail,
    }
  }
  return product.en
}