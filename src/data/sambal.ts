export type FlavorId =
  | 'smoky'
  | 'green'
  | 'citrus'
  | 'sweet'
  | 'herbal'
  | 'spicy'
  | 'fresh'

export interface FlavorTag {
  id: FlavorId
  label: string
  labelEn: string
  note: string
  noteEn: string
}

export interface LocalizedCopy {
  id: string
  en: string
}

export interface SambalProduct {
  id: string
  jarKey: 'ijo' | 'roa' | 'andaliman' | 'bajak' | 'matah'
  name: LocalizedCopy
  origin: LocalizedCopy
  island: LocalizedCopy
  subtitle: LocalizedCopy
  description: LocalizedCopy
  culinaryNote: LocalizedCopy
  story: LocalizedCopy
  serving: LocalizedCopy
  benefits: LocalizedCopy[]
  flavorProfile: FlavorId[]
  heatLevel: 1 | 2 | 3 | 4 | 5
  heatLabel: LocalizedCopy
  ingredients: LocalizedCopy[]
  image: string
  jarImage: string
  texture: string
  accent: string
  soft: string
  featured?: boolean
  price: number | null
  weight: string
  packaging: LocalizedCopy
  available: boolean | null
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

export const brandConfig = {
  name: 'Dapur Laras',
  instagramHandle: '@dapurlaras.id',
  instagramUrl: 'https://instagram.com/dapurlaras.id',
  whatsappNumber: '123456',
  map: {
    locationName: 'Yogyakarta',
    query: 'Yogyakarta, Indonesia',
    embedUrl:
      'https://maps.google.com/maps?q=Yogyakarta%2C%20Indonesia&z=13&output=embed',
    linkUrl:
      'https://www.google.com/maps/search/?api=1&query=Yogyakarta%2C%20Indonesia',
  },
}

export function buildWhatsAppUrl(message: string) {
  const number = brandConfig.whatsappNumber.replace(/\D/g, '')
  if (number.length < 10 || number.length > 15) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const flavorTags: FlavorTag[] = [
  {
    id: 'smoky',
    label: 'Asap gurih',
    labelEn: 'Smoky & savoury',
    note: 'Ikan asap yang dipadu minyak cabai',
    noteEn: 'Smoked fish wrapped in chilli oil',
  },
  {
    id: 'green',
    label: 'Hijau segar',
    labelEn: 'Fresh green',
    note: 'Cabai hijau, tomat muda, dan bawang',
    noteEn: 'Green chilli, young tomato, and shallot',
  },
  {
    id: 'citrus',
    label: 'Getir sitrus',
    labelEn: 'Citrus tingle',
    note: 'Aroma andaliman yang unik dan tajam',
    noteEn: 'The unmistakable brightness of andaliman',
  },
  {
    id: 'sweet',
    label: 'Manis lembut',
    labelEn: 'Gentle sweetness',
    note: 'Karamel gula aren dan asam jawa',
    noteEn: 'Palm-sugar caramel and tamarind',
  },
  {
    id: 'herbal',
    label: 'Rempah hangat',
    labelEn: 'Warm spice',
    note: 'Bawang sangrai dan racikan tradisional',
    noteEn: 'Roasted shallot and traditional spice',
  },
  {
    id: 'spicy',
    label: 'Pedas berlapis',
    labelEn: 'Layered heat',
    note: 'Sengatan cabai yang membuka selera',
    noteEn: 'A red-chilli heat that wakes the palate',
  },
  {
    id: 'fresh',
    label: 'Segar mentah',
    labelEn: 'Fresh & bright',
    note: 'Irisan serai, bawang merah, dan jeruk limau',
    noteEn: 'Lemongrass, shallot, and kaffir lime',
  },
]

export const sambalProducts: SambalProduct[] = [
  {
    id: 'sambal-ijo',
    jarKey: 'ijo',
    name: { id: 'Sambal Ijo', en: 'Sambal Ijo' },
    origin: { id: 'Sumatera Barat', en: 'West Sumatra' },
    island: { id: 'Minangkabau', en: 'Minangkabau' },
    subtitle: {
      id: 'Cabai hijau keriting & tomat muda',
      en: 'Curly green chilli & young tomato',
    },
    description: {
      id: 'Cabai hijau keriting dan tomat muda ditumbuk kasar lalu dimasak perlahan hingga gurihnya terbuka. Rasanya ramah, segar, dan selalu membuat nasi hangat cepat habis.',
      en: 'Curly green chillies and young tomatoes are crushed coarse and cooked slowly until their savoury depth opens up. A friendly, fresh sambal that makes warm rice disappear quickly.',
    },
    culinaryNote: {
      id: 'Pasangan alami nasi hangat, ayam pop, telur balado, dan sayur rebus.',
      en: 'A natural match for warm rice, ayam pop, telur balado, and blanched vegetables.',
    },
    story: {
      id: 'Di dapur Minangkabau, sambal hijau tidak berteriak. Ia datang dengan wangi bawang, warna hijau yang tenang, dan rasa gurih yang tinggal di lidah.',
      en: 'In a Minangkabau kitchen, sambal ijo does not shout. It arrives with the fragrance of shallot, a calm green colour, and a savoury finish that lingers.',
    },
    serving: {
      id: 'Sajikan dengan nasi hangat, ayam pop, atau telur mata sapi. Tambahkan irisan timun untuk keseimbangan.',
      en: 'Serve with warm rice, ayam pop, or fried egg. Add cucumber slices for a fresh contrast.',
    },
    benefits: [
      { id: 'Segar dari cabai hijau pilihan', en: 'Made with selected green chillies' },
      { id: 'Tekstur ditumbuk kasar yang khas', en: 'Signature coarse-pounded texture' },
      { id: 'Pedas ramah untuk lidah pemula', en: 'A gentle heat for newer spice lovers' },
    ],
    flavorProfile: ['green', 'herbal'],
    heatLevel: 2,
    heatLabel: { id: 'Sedang', en: 'Medium' },
    ingredients: [
      { id: 'Cabai hijau keriting', en: 'Curly green chilli' },
      { id: 'Cabai rawit hijau', en: 'Green bird’s-eye chilli' },
      { id: 'Tomat hijau muda', en: 'Young green tomato' },
      { id: 'Bawang merah', en: 'Shallot' },
      { id: 'Bawang putih', en: 'Garlic' },
    ],
    image: '/images/sambal-ijo.jpg',
    jarImage: '/3d/botol-ijo.webp',
    texture: '/jar-sambal-ijo.webp',
    accent: '#5C7043',
    soft: '#E3E8D7',
    featured: true,
    price: null,
    weight: '±220 g',
    packaging: {
      id: 'Jar kaca dengan penutup rapat, dibungkus gelembung & kardus pelindung',
      en: 'Glass jar with a tight lid, bubble wrap and protective carton',
    },
    available: null,
  },
  {
    id: 'sambal-roa',
    jarKey: 'roa',
    name: { id: 'Sambal Roa', en: 'Sambal Roa' },
    origin: { id: 'Sulawesi Utara', en: 'North Sulawesi' },
    island: { id: 'Manado', en: 'Manado' },
    subtitle: {
      id: 'Ikan roa asap & cabai rawit merah',
      en: 'Smoked roa fish & red bird’s-eye chilli',
    },
    description: {
      id: 'Ikan roa asap dihaluskan bersama cabai rawit merah, bawang, dan tomat. Aromanya berasap, rasanya dalam, dan pedasnya hangat — seperti pelabuhan Manado dalam satu suapan.',
      en: 'Smoked roa fish is blitzed with red bird’s-eye chilli, shallot, and tomato. Smoky on the nose, deep on the palate, warmly hot — like the Manado waterfront in a single spoonful.',
    },
    culinaryNote: {
      id: 'Nikmat bersama bubur manado, pisang goreng, atau nasi putih hangat.',
      en: 'Excellent with bubur manado, fried banana, or simply warm white rice.',
    },
    story: {
      id: 'Roa adalah ikan asap dari perairan Sulawesi Utara. Dapur Laras membawanya ke atas api kecil bersama cabai, membiarkan aroma asapnya berbicara lebih dulu.',
      en: 'Roa is a smoked fish from the waters of North Sulawesi. Dapur Laras coaxes it over low heat with chilli, letting its smoke speak first.',
    },
    serving: {
      id: 'Sendokkan di atas nasi hangat atau bubur, lalu tambahkan perasan jeruk nipis jika menyukai rasa yang lebih cerah.',
      en: 'Spoon over warm rice or porridge, and finish with a squeeze of lime for a brighter edge.',
    },
    benefits: [
      { id: 'Aroma asap khas pesisir Manado', en: 'Distinct coastal Manado smoke' },
      { id: 'Kaya gurih dari ikan roa', en: 'Deep savouriness from roa fish' },
      { id: 'Sengatan pedas yang hangat', en: 'A bold, lingering heat' },
    ],
    flavorProfile: ['smoky', 'spicy', 'herbal'],
    heatLevel: 5,
    heatLabel: { id: 'Sangat pedas', en: 'Very hot' },
    ingredients: [
      { id: 'Ikan roa asap', en: 'Smoked roa fish' },
      { id: 'Cabai rawit merah', en: 'Red bird’s-eye chilli' },
      { id: 'Bawang merah', en: 'Shallot' },
      { id: 'Bawang putih', en: 'Garlic' },
      { id: 'Tomat merah', en: 'Red tomato' },
    ],
    image: '/images/sambal-roa.jpg',
    jarImage: '/3d/botol-roa.webp',
    texture: '/jar-sambal-roa.webp',
    accent: '#8B472E',
    soft: '#F0E1D6',
    featured: true,
    price: null,
    weight: '±220 g',
    packaging: {
      id: 'Jar kaca dengan penutup rapat, dibungkus gelembung & kardus pelindung',
      en: 'Glass jar with a tight lid, bubble wrap and protective carton',
    },
    available: null,
  },
  {
    id: 'sambal-andaliman',
    jarKey: 'andaliman',
    name: { id: 'Sambal Andaliman', en: 'Andaliman Sambal' },
    origin: { id: 'Sumatera Utara', en: 'North Sumatra' },
    island: { id: 'Tanah Batak', en: 'Batak highlands' },
    subtitle: {
      id: 'Getir sitrus andaliman & cabai rawit',
      en: 'Citrus-tingling andaliman & bird’s-eye chilli',
    },
    description: {
      id: 'Buah andaliman memberi kejutan getir dan aroma sitrus yang sulit dilupakan. Dipadu cabai rawit dan kemiri sangrai, sambal ini tegas dengan jejak rempah dataran tinggi.',
      en: 'Andaliman berries bring a tingle and citrus perfume you do not forget. Paired with bird’s-eye chilli and roasted candlenut, this sambal is confident, with a highland spice signature.',
    },
    culinaryNote: {
      id: 'Cocok untuk ayam goreng, ikan bakar, dan nasi hangat dengan irisan daun kemangi.',
      en: 'Great with fried chicken, grilled fish, and warm rice with a handful of basil.',
    },
    story: {
      id: 'Andaliman hanya tumbuh di dataran tinggi Sumatera Utara. Sensasi getirnya bukan pedas biasa — ia seperti kilatan jeruk di antara rempah hutan.',
      en: 'Andaliman grows only in the highlands of North Sumatra. Its tingle is not ordinary heat — it is like a flash of citrus between forest spices.',
    },
    serving: {
      id: 'Teteskan di atas ayam goreng panas atau ikan bakar. Sajikan dengan irisan tomat dan kemangi.',
      en: 'Spoon over hot fried chicken or grilled fish. Serve with tomato wedges and basil.',
    },
    benefits: [
      { id: 'Andaliman dari dataran tinggi', en: 'Highland-grown andaliman' },
      { id: 'Aroma sitrus yang unik', en: 'A singular citrus aroma' },
      { id: 'Kemiri sangrai untuk rasa gurih', en: 'Roasted candlenut for savoury depth' },
    ],
    flavorProfile: ['citrus', 'herbal', 'spicy'],
    heatLevel: 4,
    heatLabel: { id: 'Pedas', en: 'Hot' },
    ingredients: [
      { id: 'Buah andaliman segar', en: 'Fresh andaliman berries' },
      { id: 'Cabai rawit hijau & merah', en: 'Green & red bird’s-eye chilli' },
      { id: 'Bawang merah', en: 'Shallot' },
      { id: 'Kemiri sangrai', en: 'Roasted candlenut' },
      { id: 'Perasan jeruk nipis', en: 'Lime juice' },
    ],
    image: '/images/sambal-andaliman.jpg',
    jarImage: '/3d/botol-andaliman.webp',
    texture: '/jar-sambal-andaliman.webp',
    accent: '#A75E2C',
    soft: '#F3E2C9',
    price: null,
    weight: '±220 g',
    packaging: {
      id: 'Jar kaca dengan penutup rapat, dibungkus gelembung & kardus pelindung',
      en: 'Glass jar with a tight lid, bubble wrap and protective carton',
    },
    available: null,
  },
  {
    id: 'sambal-bajak',
    jarKey: 'bajak',
    name: { id: 'Sambal Bajak', en: 'Sambal Bajak' },
    origin: { id: 'Jawa Tengah', en: 'Central Java' },
    island: { id: 'Dapur Jawa', en: 'Javanese kitchen' },
    subtitle: {
      id: 'Tumisan karamel bawang & asam jawa',
      en: 'Caramelised shallot & tamarind',
    },
    description: {
      id: 'Racikan klasik Jawa yang dimasak perlahan bersama gula aren dan asam jawa. Pedas, manis, dan gurih bertemu dalam warna merah pekat yang mengilap.',
      en: 'A Javanese classic slowly cooked with palm sugar and tamarind. Heat, sweetness, and savouriness meet in a glossy, deep-red spoonful.',
    },
    culinaryNote: {
      id: 'Pendamping sempurna untuk nasi liwet, urap, tempe goreng, dan sate ayam.',
      en: 'The ideal companion to nasi liwet, urap, fried tempeh, and chicken satay.',
    },
    story: {
      id: 'Bajak berarti membajak: menumis bumbu di minyak panas hingga harum dan berkaramel. Kesabaran itulah yang membuat warna merahnya pekat dan aromanya mengundang.',
      en: 'Bajak means to till: stir-frying the spice paste in hot oil until fragrant and caramelised. That patience gives the sambal its deep colour and irresistible aroma.',
    },
    serving: {
      id: 'Sajikan bersama nasi liwet, lontong, atau sate. Oleskan tipis di atas roti panggang untuk sentuhan modern.',
      en: 'Serve with nasi liwet, lontong, or satay. Spread thinly on toast for a modern twist.',
    },
    benefits: [
      { id: 'Dimasak perlahan sampai karamel', en: 'Slow-cooked to a caramel finish' },
      { id: 'Keseimbangan pedas, manis, asam', en: 'Balanced heat, sweetness, and tang' },
      { id: 'Aroma bawang goreng yang hangat', en: 'Warm roasted-shallot aroma' },
    ],
    flavorProfile: ['sweet', 'herbal', 'spicy'],
    heatLevel: 3,
    heatLabel: { id: 'Pedas sedang', en: 'Medium-hot' },
    ingredients: [
      { id: 'Cabai merah besar', en: 'Large red chilli' },
      { id: 'Cabai rawit', en: 'Bird’s-eye chilli' },
      { id: 'Bawang merah & putih', en: 'Shallot & garlic' },
      { id: 'Asam jawa', en: 'Tamarind' },
      { id: 'Gula aren', en: 'Palm sugar' },
    ],
    image: '/images/sambal-bajak.jpg',
    jarImage: '/3d/botol-bajak.webp',
    texture: '/jar-sambal-bajak.webp',
    accent: '#8F201B',
    soft: '#F0DDD5',
    price: null,
    weight: '±220 g',
    packaging: {
      id: 'Jar kaca dengan penutup rapat, dibungkus gelembung & kardus pelindung',
      en: 'Glass jar with a tight lid, bubble wrap and protective carton',
    },
    available: null,
  },
  {
    id: 'sambal-matah',
    jarKey: 'matah',
    name: { id: 'Sambal Matah', en: 'Sambal Matah' },
    origin: { id: 'Bali', en: 'Bali' },
    island: { id: 'Pulau Dewata', en: 'Island of the Gods' },
    subtitle: {
      id: 'Irisan serai, bawang merah & jeruk limau',
      en: 'Sliced lemongrass, shallot & kaffir lime',
    },
    description: {
      id: 'Sambal mentah khas Bali: irisan cabai rawit, serai, bawang merah, dan daun jeruk disiram minyak kelapa panas. Wanginya segar, rasanya tajam, dan pedasnya jujur — khas meja makan Bali.',
      en: 'The raw sambal of Bali: sliced bird’s-eye chilli, lemongrass, shallot, and kaffir lime leaves dressed with hot coconut oil. Fragrant, bright, and honestly hot — the taste of a Balinese table.',
    },
    culinaryNote: {
      id: 'Pasangan sempurna ayam betutu, sate lilit, ikan bakar, dan nasi hangat.',
      en: 'The perfect partner to ayam betutu, sate lilit, grilled fish, and warm rice.',
    },
    story: {
      id: 'Matah berarti mentah. Di Bali, sambal ini diiris tipis, bukan ditumbuk — lalu disiram minyak kelapa panas hingga wangi serai dan daun jeruk bangun seketika.',
      en: 'Matah means raw. In Bali this sambal is sliced fine, never pounded — then shocked with hot coconut oil so the lemongrass and kaffir lime wake up at once.',
    },
    serving: {
      id: 'Sajikan di suhu ruang bersama ayam betutu, sate lilit, ikan bakar, atau nasi panas dengan irisan timun.',
      en: 'Serve at room temperature with ayam betutu, sate lilit, grilled fish, or hot rice and cucumber slices.',
    },
    benefits: [
      { id: 'Diiris segar, bukan ditumbuk', en: 'Freshly sliced, never pounded' },
      { id: 'Aroma serai & jeruk limau', en: 'Lemongrass and kaffir lime aroma' },
      { id: 'Minyak kelapa panas untuk rasa gurih', en: 'Hot coconut oil for savoury depth' },
    ],
    flavorProfile: ['fresh', 'citrus', 'spicy'],
    heatLevel: 4,
    heatLabel: { id: 'Pedas', en: 'Hot' },
    ingredients: [
      { id: 'Cabai rawit merah', en: 'Red bird’s-eye chilli' },
      { id: 'Serai', en: 'Lemongrass' },
      { id: 'Bawang merah', en: 'Shallot' },
      { id: 'Daun jeruk purut', en: 'Kaffir lime leaves' },
      { id: 'Minyak kelapa', en: 'Coconut oil' },
      { id: 'Jeruk limau', en: 'Kaffir lime juice' },
    ],
    image: '/images/sambal-matah.jpg',
    jarImage: '/3d/botol-matah.webp',
    texture: '/3d/jar-matah.webp',
    accent: '#B2522E',
    soft: '#F2DEC9',
    price: null,
    weight: '±220 g',
    packaging: {
      id: 'Jar kaca dengan penutup rapat, dibungkus gelembung & kardus pelindung',
      en: 'Glass jar with a tight lid, bubble wrap and protective carton',
    },
    available: null,
  },
]

export const navItems = [
  { id: 'koleksi', idLabel: 'Koleksi', enLabel: 'Collection' },
  { id: 'cerita', idLabel: 'Cerita', enLabel: 'Story' },
  { id: 'keunggulan', idLabel: 'Keunggulan', enLabel: 'Why us' },
  { id: 'lokasi', idLabel: 'Lokasi', enLabel: 'Location' },
]

export const mapInfo = {
  title: { id: 'Dari Yogyakarta untuk Nusantara', en: 'From Yogyakarta to the archipelago' },
  description: {
    id: 'Dapur Laras menghadirkan sambal khas Nusantara dari Yogyakarta. Hubungi kami untuk informasi pemesanan dan pengiriman.',
    en: 'Dapur Laras brings the flavours of Nusantara to your table from Yogyakarta. Contact us for ordering and delivery information.',
  },
}
