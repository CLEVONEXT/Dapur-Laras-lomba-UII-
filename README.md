# 🍽️ Kedai Mama Liya

Website landing page untuk **Kedai Mama Liya**, sebuah usaha kuliner yang menyediakan berbagai hidangan khas rumahan seperti Tahu Tek, Rujak, Gado-Gado, serta aneka minuman segar.

Website ini dikembangkan sebagai media informasi dan pemesanan digital untuk memudahkan pengunjung mengenal produk, melihat daftar menu, dan melakukan pemesanan secara praktis melalui WhatsApp.

## ✨ Fitur Utama

- **Landing Page** — Tampilan utama yang memperkenalkan Kedai Mama Liya.
- **Daftar Menu** — Menampilkan pilihan makanan dan minuman beserta harga dan deskripsinya.
- **Filter Kategori** — Memudahkan pengunjung menemukan menu berdasarkan kategori.
- **Keranjang Belanja** — Menambahkan menu, mengatur jumlah pesanan, dan menghitung total harga secara otomatis.
- **Checkout WhatsApp** — Mengirimkan daftar pesanan melalui WhatsApp dengan pesan yang sudah terisi otomatis.
- **Informasi Kedai** — Menampilkan informasi alamat, jam operasional, dan kontak.
- **Responsive Design** — Tampilan menyesuaikan berbagai ukuran layar, baik desktop maupun perangkat mobile.

## 🛠️ Teknologi yang Digunakan

- [React](https://react.dev/) — Library untuk membangun antarmuka pengguna.
- [Vite](https://vite.dev/) — Build tool dan development server.
- TypeScript — Menambahkan sistem tipe pada JavaScript.
- CSS — Mengatur tampilan dan responsivitas website.
- WhatsApp Integration — Menghubungkan proses pemesanan dengan WhatsApp.
- [Vercel](https://vercel.com/) — Platform deployment website.

## 🚀 Menjalankan Project

Pastikan Node.js sudah terpasang di komputer sebelum menjalankan project.

**1. Clone repository**

```bash
git clone [URL_REPOSITORY]
```

**2. Masuk ke direktori project**

```bash
cd kedai-mama-liya
```

**3. Install dependencies**

```bash
npm install
```

**4. Jalankan development server**

```bash
npm run dev
```

Buka alamat lokal yang muncul di terminal, biasanya:

```text
http://localhost:5173
```

### Perintah lainnya

```bash
npm run build
npm run preview
```

- `npm run build` — Membuat versi produksi website.
- `npm run preview` — Menjalankan pratinjau hasil build.

## ⚙️ Pengelolaan Data Website

Data website dapat disesuaikan melalui file konfigurasi yang digunakan dalam project.

Beberapa informasi yang dapat dikelola meliputi:

| Data | Keterangan |
|---|---|
| Nomor WhatsApp | Nomor tujuan pemesanan |
| Informasi Kedai | Alamat dan jam operasional |
| Daftar Menu | Nama, deskripsi, kategori, dan harga |
| Gambar Produk | Foto makanan dan minuman |
| Informasi Tambahan | Kontak dan informasi pendukung lainnya |

Sesuaikan data dengan informasi aktual Kedai Mama Liya sebelum website dipublikasikan.

## 📁 Struktur Project

```text
kedai-mama-liya/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

*Catatan: Struktur di atas merupakan gambaran umum. Sesuaikan dengan struktur folder aktual repository.*

## 🌐 Deployment

Website dapat dipublikasikan menggunakan Vercel.

1. Push repository project ke GitHub.
2. Buka [Vercel](https://vercel.com/).
3. Pilih **Add New → Project**.
4. Import repository Kedai Mama Liya.
5. Gunakan konfigurasi berikut:

| Pengaturan | Nilai |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

6. Klik **Deploy** dan tunggu hingga proses selesai.

Setelah deployment berhasil, website dapat diakses melalui domain yang diberikan Vercel.

## 📌 Informasi Project

**Nama Project:** Kedai Mama Liya  
**Kategori:** Website Landing Page Kuliner  
**Tujuan:** Media informasi dan pemesanan produk secara digital  
**Platform:** Web Application  

---

Dikembangkan sebagai bagian dari proyek pengembangan website untuk kompetisi.

**Kedai Mama Liya — Sajian Rumahan, Rasa yang Punya Asal.**
