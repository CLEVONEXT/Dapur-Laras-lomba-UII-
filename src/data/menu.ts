/**
 * ============================================================
 *  KONFIGURASI DAPUR LARAS — EDIT FILE INI SAJA
 * ============================================================
 * Semua data yang tampil di website (menu, nomor WhatsApp,
 * alamat, jam buka, testimoni) ada di file ini.
 * Kamu tidak perlu mengubah komponen di App.tsx untuk
 * mengganti isi website.
 *
 * ⚠️  SEMUA DATA DI BAWAH MASIH PLACEHOLDER (contoh).
 *     Ganti dengan data asli Dapur Laras sebelum lomba.
 * ============================================================
 */

export interface MenuItem {
  id: string
  nama: string
  deskripsi: string
  /** Harga dalam Rupiah, tulis angka saja. Contoh: 25000 */
  harga: number
  kategori: string
  /** Emoji sebagai pengganti foto. Nanti bisa diganti foto asli. */
  emoji: string
  /** Tandai true untuk menu paling laris (dapat label "Terlaris") */
  terlaris?: boolean
}

export const config = {
  namaUsaha: 'Dapur Laras',
  tagline: 'Masakan rumahan hangat, dibuat segar setiap hari.',
  deskripsiSingkat:
    'Dapur Laras menghadirkan cita rasa rumahan yang hangat dan akrab — dimasak segar setiap hari dari bahan pilihan, seperti masakan ibu di rumah.',

  /**
   * Nomor WhatsApp untuk pemesanan.
   * Format: kode negara + nomor, TANPA tanda +, spasi, atau strip.
   * Contoh nomor Indonesia 0812-3456-7890 ditulis "6281234567890".
   * TODO: ganti dengan nomor WhatsApp asli Dapur Laras.
   */
  whatsapp: '6281234567890',

  instagram: '@dapurlaras', // TODO: ganti dengan username Instagram asli
  instagramUrl: 'https://instagram.com/', // TODO: ganti dengan link Instagram asli

  alamat: 'Jl. Contoh No. 12, Sleman, Daerah Istimewa Yogyakarta', // TODO: alamat asli
  areaLayanan: 'Sleman & Kota Yogyakarta', // TODO: area layanan asli
  /** Link Google Maps ke lokasi. TODO: ganti dengan link lokasi asli. */
  mapsUrl: 'https://maps.google.com/?q=Yogyakarta',

  jamBuka: [
    { hari: 'Senin – Jumat', jam: '08.00 – 20.00 WIB' },
    { hari: 'Sabtu', jam: '08.00 – 21.00 WIB' },
    { hari: 'Minggu', jam: '09.00 – 20.00 WIB' },
  ],
}

export const keunggulan = [
  {
    emoji: '🌿',
    judul: 'Bahan Segar Pilihan',
    teks: 'Sayur, daging, dan bumbu dipilih segar setiap pagi dari pasar lokal.',
  },
  {
    emoji: '🍳',
    judul: 'Dimasak Saat Dipesan',
    teks: 'Tidak ada makanan yang menginap. Semua dimasak fresh setelah pesanan masuk.',
  },
  {
    emoji: '🏠',
    judul: 'Resep Rumahan',
    teks: 'Bumbu diracik sendiri dengan resep keluarga — rasanya akrab seperti di rumah.',
  },
  {
    emoji: '💛',
    judul: 'Harga Bersahabat',
    teks: 'Porsi mengenyangkan dengan harga yang ramah untuk pelajar dan keluarga.',
  },
]

/**
 * Daftar menu. Tambah / ubah / hapus item di sini,
 * halaman akan menyesuaikan otomatis (termasuk filter kategori).
 * TODO: ganti dengan menu dan harga asli.
 */
export const menuItems: MenuItem[] = [
  {
    id: 'nasi-ayam-geprek',
    nama: 'Nasi Ayam Geprek',
    deskripsi: 'Ayam crispy digeprek sambal bawang pedas, nasi pulen, lalapan segar.',
    harga: 18000,
    kategori: 'Makanan Berat',
    emoji: '🍗',
    terlaris: true,
  },
  {
    id: 'nasi-rendang',
    nama: 'Nasi Rendang Sapi',
    deskripsi: 'Rendang sapi empuk dimasak perlahan dengan santan dan rempah pilihan.',
    harga: 28000,
    kategori: 'Makanan Berat',
    emoji: '🍛',
    terlaris: true,
  },
  {
    id: 'mie-goreng-rumahan',
    nama: 'Mie Goreng Rumahan',
    deskripsi: 'Mie goreng telur dan sayur dengan bumbu kecap manis gurih khas rumahan.',
    harga: 16000,
    kategori: 'Makanan Berat',
    emoji: '🍜',
  },
  {
    id: 'soto-ayam',
    nama: 'Soto Ayam Bening',
    deskripsi: 'Kuah soto bening gurih, suwiran ayam, soun, telur, dan taburan bawang goreng.',
    harga: 15000,
    kategori: 'Makanan Berat',
    emoji: '🍲',
  },
  {
    id: 'tempe-mendoan',
    nama: 'Tempe Mendoan',
    deskripsi: 'Tempe tipis berbalut adonan gurih, digoreng setengah matang, sambal kecap.',
    harga: 10000,
    kategori: 'Camilan',
    emoji: '🧆',
  },
  {
    id: 'pisang-goreng',
    nama: 'Pisang Goreng Madu',
    deskripsi: 'Pisang kepok goreng renyah dengan lelehan madu dan taburan keju.',
    harga: 12000,
    kategori: 'Camilan',
    emoji: '🍌',
  },
  {
    id: 'es-teh',
    nama: 'Es Teh Manis',
    deskripsi: 'Teh melati diseduh pekat, manisnya pas, menyegarkan.',
    harga: 5000,
    kategori: 'Minuman',
    emoji: '🧋',
  },
  {
    id: 'es-jeruk',
    nama: 'Es Jeruk Peras',
    deskripsi: 'Jeruk peras asli tanpa pemanis buatan, segar asam-manis.',
    harga: 8000,
    kategori: 'Minuman',
    emoji: '🍊',
    terlaris: true,
  },
]

/** Testimoni pelanggan. TODO: ganti dengan testimoni asli. */
export const testimoni = [
  {
    nama: 'Rina — Pelanggan (placeholder)',
    teks: 'Rasanya persis masakan rumahan. Ayam gepreknya juara, sambalnya nendang tapi tetap nagih!',
    bintang: 5,
  },
  {
    nama: 'Budi — Pelanggan (placeholder)',
    teks: 'Sudah langganan buat makan siang di kantor. Porsinya pas, harga bersahabat, pengiriman cepat.',
    bintang: 5,
  },
  {
    nama: 'Sari — Pelanggan (placeholder)',
    teks: 'Rendangnya empuk banget dan bumbunya medok. Berasa makan di rumah sendiri.',
    bintang: 5,
  },
]

/** Galeri: tile gradien + emoji sebagai pengganti foto (placeholder). */
export const galeri = [
  { emoji: '🍗', label: 'Ayam Geprek', gradien: 'linear-gradient(135deg, #f6c177, #e07a3f)' },
  { emoji: '🍛', label: 'Rendang Sapi', gradien: 'linear-gradient(135deg, #d98e5f, #a34a24)' },
  { emoji: '🍜', label: 'Mie Goreng', gradien: 'linear-gradient(135deg, #f2d492, #dd9b4d)' },
  { emoji: '🍲', label: 'Soto Ayam', gradien: 'linear-gradient(135deg, #b7d39a, #6f9e57)' },
  { emoji: '🍌', label: 'Pisang Goreng', gradien: 'linear-gradient(135deg, #f7dc8a, #e0a83f)' },
  { emoji: '🍊', label: 'Es Jeruk', gradien: 'linear-gradient(135deg, #ffc98a, #ef7d3c)' },
]
