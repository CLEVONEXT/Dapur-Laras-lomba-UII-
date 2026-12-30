# 🍽️ Kedai Mama Liya

**Nama Tim:** TokenkuLimit  
**Nama Sekolah:** SMKS Krian 1 Sidoarjo  
**Ketua Tim:** Noval Joeliawan  
**Anggota Tim:**
1. Noval Joeliawan
2. Moh Arsyil Afif Madani

**Guru Pendamping:** Eko Onny Nurcahyono, S. Kom.

---

## 📌 Tentang Proyek

**Kedai Mama Liya** merupakan website landing page untuk usaha kuliner yang menyediakan berbagai makanan khas rumahan, seperti Tahu Tek, Rujak, Gado-Gado, serta aneka minuman segar.

Website ini dirancang untuk membantu pelanggan mengenal Kedai Mama Liya, melihat daftar menu, memilih makanan dan minuman, serta melakukan pemesanan secara online melalui WhatsApp.

Tampilan website dibuat responsif agar dapat diakses dengan nyaman melalui komputer, tablet, maupun smartphone.

## ✨ Fitur Utama

- **Beranda:** Menampilkan informasi dan pengenalan Kedai Mama Liya.
- **Daftar Menu:** Menampilkan berbagai pilihan makanan dan minuman.
- **Kategori Menu:** Memudahkan pelanggan menemukan menu berdasarkan kategori.
- **Keranjang Belanja:** Menambahkan menu ke keranjang, mengatur jumlah pesanan, dan menghapus item.
- **Perhitungan Total:** Menghitung total harga pesanan secara otomatis.
- **Pemesanan WhatsApp:** Mengarahkan pelanggan ke WhatsApp dengan pesan pesanan yang telah disiapkan berdasarkan isi keranjang.
- **Informasi Kedai:** Menampilkan informasi mengenai kedai.
- **Tombol WhatsApp:** Memudahkan pelanggan menghubungi kedai.
- **Responsive Design:** Menyesuaikan tampilan dengan berbagai ukuran layar.

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React | Membangun antarmuka website |
| TypeScript | Menambahkan tipe data pada JavaScript |
| Vite | Development server dan build tool |
| CSS | Mengatur tampilan dan responsivitas |
| WhatsApp | Media komunikasi dan pemesanan |

## 📂 Struktur Proyek

```text
kedai-mama-liya/
├── public/
│   └── assets/
├── src/
│   ├── data/
│   │   └── menu.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Catatan: Struktur di atas merupakan gambaran umum. Sesuaikan dengan susunan file yang benar-benar ada di repository.*

## 🚀 Cara Menjalankan Proyek

Pastikan Node.js sudah terpasang di komputer.

**1. Clone repository**

```bash
git clone https://github.com/USERNAME/NAMA-REPOSITORY.git
```

**2. Masuk ke direktori proyek**

```bash
cd NAMA-REPOSITORY
```

**3. Instal dependensi**

```bash
npm install
```

**4. Jalankan development server**

```bash
npm run dev
```

**5. Buka website**

Buka alamat lokal yang muncul di terminal, biasanya:

```text
http://localhost:5173
```

## ⚙️ Pengaturan Data Menu

Data menu dapat dikelola melalui file:

```text
src/data/menu.ts
```

File tersebut digunakan untuk mengatur informasi menu yang ditampilkan pada website. Sesuaikan data menu, harga, dan informasi lainnya dengan kebutuhan Kedai Mama Liya.

## 📱 Pemesanan Melalui WhatsApp

Website menyediakan fitur pemesanan melalui WhatsApp.

Alur pemesanan:
1. Pelanggan memilih makanan atau minuman.
2. Menu yang dipilih dimasukkan ke keranjang.
3. Pelanggan dapat mengatur jumlah pesanan.
4. Sistem menghitung total harga secara otomatis.
5. Pelanggan menekan tombol pesan melalui WhatsApp.
6. WhatsApp terbuka dengan pesan berisi daftar pesanan dan total harga.

## 🌐 Deployment

Website dapat di-deploy menggunakan layanan hosting yang mendukung aplikasi Vite, salah satunya **Vercel**.

Langkah umum deployment:
1. Push repository ke GitHub.
2. Buka Vercel dan hubungkan akun GitHub.
3. Pilih repository Kedai Mama Liya.
4. Pastikan framework menggunakan Vite.
5. Jalankan proses deployment.
6. Website dapat diakses melalui domain yang diberikan Vercel.

## 🎯 Tujuan Pengembangan

Pengembangan website Kedai Mama Liya bertujuan untuk menghadirkan media informasi dan pemesanan digital yang sederhana, mudah digunakan, serta membantu pelanggan menemukan menu dan melakukan pemesanan dengan lebih praktis.

---

**Dikembangkan oleh Tim TokenkuLimit**  
SMKS Krian 1 Sidoarjo
