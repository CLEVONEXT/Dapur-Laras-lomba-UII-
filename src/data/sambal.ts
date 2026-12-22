export type FlavorTag =
  | 'Pedas menyengat'
  | 'Pedas segar'
  | 'Gurih'
  | 'Aromatik'
  | 'Asam segar'
  | 'Kaya rempah'

export interface SambalProduct {
  id: string
  name: string
  origin: string
  island: string
  subtitle: string
  description: string
  culinaryNote: string
  flavorProfile: FlavorTag[]
  heatLevel: 1 | 2 | 3 | 4 | 5
  ingredients: string[]
  image: string
  featured?: boolean
  /** Diisi apabila pemilik usaha sudah mengonfirmasi data resmi */
  price: string | null
  weight: string | null
  packaging: string | null
  available: boolean | null
}

export const SIMULATED_PRICE = 68000

export function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

export interface RegionalStory {
  id: string
  region: string
  island: string
  title: string
  excerpt: string
  ingredientHighlight: string
  technique: string
  image: string
  layout: 'image-left' | 'image-right'
}

export interface BrandValue {
  id: string
  number: string
  title: string
  description: string
}

export interface GalleryItem {
  id: string
  title: string
  caption: string
  regionLabel: string
  image: string
  span: 'tall' | 'wide' | 'square'
}

export const brandConfig = {
  name: 'Dapur Laras',
  tagline: 'Ragam Rasa Nusantara, Satu Cerita di Setiap Sambal.',
  altTagline: 'Menjelajah Nusantara Lewat Setiap Rasa.',
  heroHeadline: 'Indonesia Punya Banyak Cerita. Setiap Sambal Punya Rasa.',
  heroSubcopy:
    'Dari kekayaan rempah dan tradisi kuliner berbagai daerah, Dapur Laras menghadirkan ragam sambal autentik yang membawa cita rasa Nusantara ke meja makan Anda.',
  /** Placeholder kontak — perbarui dengan data resmi Dapur Laras */
  whatsappNumber: null as string | null,
  whatsappDisplay: 'Menunggu konfirmasi kontak resmi Dapur Laras',
  instagramHandle: '@dapurlaras.id',
  instagramUrl: '#kontak',
  address: 'Alamat dapur produksi akan diperbarui setelah konfirmasi pemilik usaha.',
  hours: 'Jam operasional akan diperbarui setelah konfirmasi pemilik usaha.',
}

export const flavorTags: { id: FlavorTag; label: string; note: string }[] = [
  { id: 'Pedas segar', label: 'Pedas Segar', note: 'Cabai mentah berpadu jeruk & serai' },
  { id: 'Aromatik', label: 'Aromatik', note: 'Wangi daun jeruk, kecombrang, atau andaliman' },
  { id: 'Gurih', label: 'Gurih', note: 'Kedalaman rasa umami & tumisan bawang' },
  { id: 'Pedas menyengat', label: 'Pedas Menyengat', note: 'Rawit pilihan dengan sengatan hangat' },
  { id: 'Kaya rempah', label: 'Kaya Rempah', note: 'Racikan bumbu Nusantara berlapis' },
  { id: 'Asam segar', label: 'Asam Segar', note: 'Sentuhan asam jawa atau perasan jeruk' },
]

export const sambalProducts: SambalProduct[] = [
  {
    id: 'sambal-matah',
    name: 'Sambal Matah',
    origin: 'Bali',
    island: 'Kepulauan Sunda Kecil',
    subtitle: 'Irisan Segar & Minyak Kelapa Aromatik',
    description:
      'Terinspirasi dari tradisi kuliner Bali yang mengutamakan kesegaran bahan mentah. Irisan bawang merah, cabai rawit, serai, dan daun jeruk purut disiram minyak kelapa hangat yang membangkitkan aroma seketika.',
    culinaryNote:
      'Tidak diulek hingga halus—teksturnya tetap renyah dan cerah, cocok mendampingi hidangan laut maupun lauk panggangan.',
    flavorProfile: ['Pedas segar', 'Aromatik', 'Asam segar'],
    heatLevel: 3,
    ingredients: [
      'Cabai rawit merah',
      'Bawang merah iris',
      'Batang serai muda',
      'Daun jeruk purut',
      'Perasan jeruk limau',
      'Minyak kelapa',
    ],
    image: '/images/sambal-matah.jpg',
    featured: true,
    price: null,
    weight: null,
    packaging: null,
    available: null,
  },
  {
    id: 'sambal-ijo',
    name: 'Sambal Ijo',
    origin: 'Sumatra Barat',
    island: 'Sumatra',
    subtitle: 'Cabai Hijau Keriting & Tomat Muda',
    description:
      'Mengangkat karakter lembut namun mendalam dari dapur Minangkabau. Cabai hijau keriting dan tomat hijau ditumbuk kasar lalu dimasak perlahan hingga menghasilkan rasa gurih yang ramah di lidah.',
    culinaryNote:
      'Tingkat pedasnya bersahabat dengan warna hijau alami yang menenangkan, menjadi pasangan klasik nasi hangat dan lauk berbumbu santan.',
    flavorProfile: ['Gurih', 'Aromatik'],
    heatLevel: 2,
    ingredients: [
      'Cabai hijau keriting',
      'Cabai rawit hijau',
      'Tomat hijau muda',
      'Bawang merah',
      'Bawang putih',
    ],
    image: '/images/sambal-ijo.jpg',
    price: null,
    weight: null,
    packaging: null,
    available: null,
  },
  {
    id: 'sambal-roa',
    name: 'Sambal Roa',
    origin: 'Sulawesi Utara',
    island: 'Sulawesi',
    subtitle: 'Ikan Roa Asap & Cabai Rawit Pilihan',
    description:
      'Menggambarkan kekayaan pesisir Manado melalui perpaduan ikan roa asap yang dihaluskan bersama cabai rawit merah dan bawang. Menghadirkan aroma smokey yang khas dan gurih mendalam.',
    culinaryNote:
      'Tekstur serat ikan asapnya menyatu dengan minyak cabai, nikmat disantap bersama bubur, pisang goreng, maupun nasi putih hangat.',
    flavorProfile: ['Pedas menyengat', 'Gurih', 'Kaya rempah'],
    heatLevel: 5,
    ingredients: [
      'Ikan roa asap',
      'Cabai rawit merah',
      'Bawang merah',
      'Bawang putih',
      'Tomat merah',
    ],
    image: '/images/sambal-roa.jpg',
    price: null,
    weight: null,
    packaging: null,
    available: null,
  },
  {
    id: 'sambal-andaliman',
    name: 'Sambal Andaliman',
    origin: 'Sumatra Utara',
    island: 'Sumatra',
    subtitle: 'Sensasi Getir Rempah Tanah Batak',
    description:
      'Dikenal dengan keunikan buah andaliman yang memberikan sensasi getir ringan serta aroma sitrus alami. Dipadukan dengan cabai rawit dan kemiri sangrai untuk karakter rasa yang tegas.',
    culinaryNote:
      'Andaliman hanya tumbuh subur di dataran tinggi Sumatra Utara, memberi jejak rasa yang tak tergantikan oleh lada biasa.',
    flavorProfile: ['Pedas segar', 'Aromatik', 'Kaya rempah'],
    heatLevel: 4,
    ingredients: [
      'Buah andaliman segar',
      'Cabai rawit hijau & merah',
      'Bawang merah',
      'Kemiri sangrai',
      'Perasan jeruk nipis',
    ],
    image: '/images/sambal-andaliman.jpg',
    price: null,
    weight: null,
    packaging: null,
    available: null,
  },
  {
    id: 'sambal-bajak',
    name: 'Sambal Bajak',
    origin: 'Jawa',
    island: 'Jawa',
    subtitle: 'Tumisan Karamelisasi Bawang & Asam Jawa',
    description:
      'Racikan klasik dapur Jawa yang dimasak perlahan bersama gula aren dan asam jawa. Menghasilkan keseimbangan rasa pedas, manis lembut, dan gurih yang hangat.',
    culinaryNote:
      'Proses pemasakan yang sabar membuat warna merahnya pekat mengilap dengan aroma bawang goreng yang mengundang selera.',
    flavorProfile: ['Gurih', 'Kaya rempah', 'Asam segar'],
    heatLevel: 3,
    ingredients: [
      'Cabai merah besar',
      'Cabai rawit',
      'Bawang merah & putih',
      'Asam jawa',
      'Gula aren',
    ],
    image: '/images/sambal-bajak.jpg',
    price: null,
    weight: null,
    packaging: null,
    available: null,
  },
]

export const regionalStories: RegionalStory[] = [
  {
    id: 'story-rempah',
    region: 'Kepulauan Nusantara',
    island: 'Dari Sabang hingga Sulawesi',
    title: 'Satu Cabai, Seribu Bahasa Rasa',
    excerpt:
      'Di Indonesia, sambal bukan sekadar pelengkap pedas—ia adalah penanda geografi dan tradisi. Kesegaran serai dan limau di Bali bertutur tentang iklim pesisir, sementara andaliman di dataran tinggi Toba membawa kehangatan rempah hutan.',
    ingredientHighlight: 'Cabai rawit, bawang merah, serai, andaliman, daun jeruk',
    technique: 'Diiris mentah, ditumbuk kasar di atas batu vulkanik, atau ditanak perlahan',
    image: '/images/story-nusantara.jpg',
    layout: 'image-left',
  },
  {
    id: 'story-cobek',
    region: 'Tradisi Pengolahan',
    island: 'Dapur Nusantara',
    title: 'Kesabaran di Balik Ulekan Batu',
    excerpt:
      'Tekstur sambal menentukan bagaimana rasa melepas aromanya di lidah. Mengulek dengan cobek batu memecah sel minyak cabai dan bawang secara alami, menciptakan harmoni rasa yang berbeda dari penghalusan mekanis.',
    ingredientHighlight: 'Cobek batu vulkanik, bahan segar harian, racikan terukur',
    technique: 'Pengolahan bertahap untuk menjaga warna, tekstur, dan aroma asli',
    image: '/images/gallery-jar.jpg',
    layout: 'image-right',
  },
]

export const brandValues: BrandValue[] = [
  {
    id: 'val-heritage',
    number: '01',
    title: 'Kekayaan Kuliner Nusantara',
    description:
      'Setiap varian merujuk pada karakter rasa khas daerah di Indonesia—menghormati akar tradisi tanpa kehilangan sentuhan masa kini.',
  },
  {
    id: 'val-ingredients',
    number: '02',
    title: 'Pemilihan Bahan Segar',
    description:
      'Cabai, bawang, dan rempah dipilih dengan perhatian pada kesegaran serta aroma alaminya agar karakter tiap daerah tetap terjaga.',
  },
  {
    id: 'val-craft',
    number: '03',
    title: 'Pengolahan Penuh Perhatian',
    description:
      'Setiap racikan diolah dalam porsi terkendali untuk menjaga keseimbangan tekstur—antara tumbukan kasar, irisan segar, dan tumisan matang.',
  },
  {
    id: 'val-warmth',
    number: '04',
    title: 'Kehangatan di Meja Makan',
    description:
      'Lebih dari sekadar pendamping lauk, Dapur Laras hadir untuk menyatukan cerita dan selera di tengah kebersamaan keluarga.',
  },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Racikan Batu Vulkanik',
    caption: 'Tekstur cabai segar yang baru ditumbuk di atas cobek batu.',
    regionLabel: 'Proses Tradisional',
    image: '/images/gallery-jar.jpg',
    span: 'tall',
  },
  {
    id: 'gal-2',
    title: 'Kemasan Kaca Artisanal',
    caption: 'Dikemas rapi untuk menjaga aroma rempah tetap segar hingga ke meja makan.',
    regionLabel: 'Kemasan Dapur Laras',
    image: '/images/gallery-jar.jpg',
    span: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Kesegaran Bahan Pilihan',
    caption: 'Perpaduan cabai, bawang merah, serai, dan daun jeruk purut pilihan.',
    regionLabel: 'Bahan Nusantara',
    image: '/images/story-nusantara.jpg',
    span: 'square',
  },
  {
    id: 'gal-4',
    title: 'Pesona Sambal Matah',
    caption: 'Irisan tipis penuh warna dengan kilau minyak kelapa dan perasan limau.',
    regionLabel: 'Inspirasi Bali',
    image: '/images/sambal-matah.jpg',
    span: 'square',
  },
]
