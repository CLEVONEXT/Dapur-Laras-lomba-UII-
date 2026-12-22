# 🍲 Dapur Laras

Website landing page untuk **Dapur Laras** — masakan rumahan hangat yang dibuat segar setiap hari.
Dibuat untuk lomba di UII. Pengunjung bisa melihat menu, memasukkan menu ke keranjang, lalu
checkout lewat WhatsApp dengan pesan yang sudah terisi rapi.

> ⚠️ **Catatan:** Semua data saat ini masih **placeholder** (contoh) — menu, harga, nomor
> WhatsApp, alamat, jam buka, dan testimoni. Ganti dengan data asli sebelum lomba, caranya
> ada di bagian [Mengedit Data](#mengedit-data-menu-nomor-wa-alamat) di bawah.

## Teknologi

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- CSS biasa (tanpa library UI), responsif untuk HP dan desktop
- Siap deploy ke [Vercel](https://vercel.com)

## Menjalankan di Komputer Sendiri

Pastikan [Node.js](https://nodejs.org) sudah terinstall, lalu:

```bash
# 1. Install dependencies (cukup sekali)
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).
Setiap kali file disimpan, halaman akan refresh otomatis.

Perintah lain:

```bash
npm run build    # build versi produksi ke folder dist/
npm run preview  # pratinjau hasil build secara lokal
```

## Mengedit Data (Menu, Nomor WA, Alamat)

**Semua isi website ada di satu file: [`src/data/menu.ts`](src/data/menu.ts).**
Kamu tidak perlu mengubah file lain untuk mengganti isi website.

Di file itu kamu bisa mengubah:

| Yang mau diubah | Bagian di `menu.ts` |
| --- | --- |
| Nomor WhatsApp pemesanan | `config.whatsapp` — format `62812...` tanpa `+`, spasi, atau strip |
| Alamat, area layanan, link Google Maps | `config.alamat`, `config.areaLayanan`, `config.mapsUrl` |
| Jam buka | `config.jamBuka` |
| Instagram | `config.instagram` dan `config.instagramUrl` |
| Daftar menu & harga | `menuItems` — tambah/ubah/hapus item, filter kategori menyesuaikan otomatis |
| Testimoni pelanggan | `testimoni` |
| Galeri | `galeri` |

Contoh menambah menu baru — salin satu blok di `menuItems` lalu ubah isinya:

```ts
{
  id: 'nasi-liwet',              // unik, huruf kecil, pakai tanda -
  nama: 'Nasi Liwet',
  deskripsi: 'Nasi gurih santan dengan ayam suwir dan sambal terasi.',
  harga: 20000,                  // Rupiah, angka saja
  kategori: 'Makanan Berat',     // kategori baru akan muncul di filter otomatis
  emoji: '🍚',
  terlaris: true,                // opsional: tampilkan label "Terlaris"
},
```

## Struktur Project

```
dapur-laras/
├── index.html          # judul, meta description, Open Graph
├── src/
│   ├── main.tsx        # titik masuk aplikasi
│   ├── App.tsx         # semua tampilan & logika keranjang
│   ├── styles.css      # gaya visual (warna, layout, responsif)
│   └── data/
│       └── menu.ts     # ⭐ EDIT FILE INI untuk ganti isi website
├── package.json
└── vite.config.ts
```

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Buka [vercel.com](https://vercel.com), login, lalu klik **Add New → Project**.
3. Pilih repository ini. Vercel otomatis mengenali Vite — biarkan pengaturan bawaan:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Selesai — setiap kali kamu push ke branch `main`,
   Vercel akan deploy ulang otomatis.

Setelah dapat domain aslinya, jangan lupa ganti `og:url` di `index.html`
dengan URL domain tersebut supaya preview link saat dibagikan tampil benar.

## Fitur

- Hero dengan tombol **Pesan via WhatsApp** dan **Lihat Menu**
- Bagian keunggulan, menu unggulan dengan filter kategori
- Keranjang belanja: tambah/kurang jumlah, total otomatis
- Checkout WhatsApp: pesan terformat rapi berisi daftar menu, total, nama, dan catatan
- Tombol WhatsApp melayang
- Cara pesan 3 langkah, testimoni, galeri, lokasi & jam buka
- Responsif penuh, harga terformat Rupiah (`Rp18.000`)
