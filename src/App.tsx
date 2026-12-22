import { useMemo, useState } from 'react'
import { config, galeri, keunggulan, menuItems, testimoni, type MenuItem } from './data/menu'

/** Format angka jadi Rupiah. Contoh: 18000 -> "Rp18.000" */
function formatRupiah(nilai: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(nilai)
}

/** Buat link WhatsApp dengan pesan yang sudah terisi. */
function linkWhatsApp(pesan: string): string {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(pesan)}`
}

type Keranjang = Record<string, number> // id menu -> jumlah

export default function App() {
  const [kategoriAktif, setKategoriAktif] = useState<string>('Semua')
  const [keranjang, setKeranjang] = useState<Keranjang>({})
  const [keranjangTerbuka, setKeranjangTerbuka] = useState(false)
  const [namaPemesan, setNamaPemesan] = useState('')
  const [catatan, setCatatan] = useState('')

  const kategoriList = useMemo(
    () => ['Semua', ...Array.from(new Set(menuItems.map((m) => m.kategori)))],
    [],
  )

  const menuTampil = useMemo(
    () =>
      kategoriAktif === 'Semua'
        ? menuItems
        : menuItems.filter((m) => m.kategori === kategoriAktif),
    [kategoriAktif],
  )

  const isiKeranjang = useMemo(
    () =>
      Object.entries(keranjang)
        .map(([id, jumlah]) => ({ item: menuItems.find((m) => m.id === id)!, jumlah }))
        .filter((baris) => baris.item && baris.jumlah > 0),
    [keranjang],
  )

  const totalItem = isiKeranjang.reduce((sum, b) => sum + b.jumlah, 0)
  const totalHarga = isiKeranjang.reduce((sum, b) => sum + b.item.harga * b.jumlah, 0)

  function ubahJumlah(item: MenuItem, delta: number) {
    setKeranjang((prev) => {
      const jumlahBaru = (prev[item.id] ?? 0) + delta
      const berikutnya = { ...prev }
      if (jumlahBaru <= 0) {
        delete berikutnya[item.id]
      } else {
        berikutnya[item.id] = jumlahBaru
      }
      return berikutnya
    })
  }

  function checkoutWhatsApp() {
    const barisMenu = isiKeranjang
      .map(
        (b, i) =>
          `${i + 1}. ${b.item.nama} x${b.jumlah} — ${formatRupiah(b.item.harga * b.jumlah)}`,
      )
      .join('\n')

    const pesan = [
      `Halo ${config.namaUsaha}! Saya mau pesan:`,
      '',
      barisMenu,
      '',
      `Total: ${formatRupiah(totalHarga)}`,
      namaPemesan.trim() ? `Nama: ${namaPemesan.trim()}` : null,
      catatan.trim() ? `Catatan: ${catatan.trim()}` : null,
      '',
      'Terima kasih!',
    ]
      .filter((baris) => baris !== null)
      .join('\n')

    window.open(linkWhatsApp(pesan), '_blank', 'noopener,noreferrer')
  }

  const pesanSapaan = `Halo ${config.namaUsaha}! Saya mau tanya-tanya / pesan menu hari ini.`

  return (
    <div className="app">
      {/* ---------- Header ---------- */}
      <header className="header">
        <a className="brand" href="#beranda">
          <span className="brand-emoji" aria-hidden="true">🍲</span>
          {config.namaUsaha}
        </a>
        <nav className="nav" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#menu">Menu</a>
          <a href="#cara-pesan">Cara Pesan</a>
          <a href="#lokasi">Lokasi</a>
        </nav>
        <button
          type="button"
          className="cart-button"
          onClick={() => setKeranjangTerbuka(true)}
          aria-label={`Buka keranjang, ${totalItem} item`}
        >
          🧺 Keranjang
          {totalItem > 0 && <span className="cart-badge">{totalItem}</span>}
        </button>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="beranda">
          <div className="hero-text">
            <p className="hero-eyebrow">🏠 Masakan Rumahan · {config.areaLayanan}</p>
            <h1>{config.namaUsaha}</h1>
            <p className="hero-tagline">{config.tagline}</p>
            <p className="hero-desc">{config.deskripsiSingkat}</p>
            <div className="hero-cta">
              <a
                className="btn btn-wa"
                href={linkWhatsApp(pesanSapaan)}
                target="_blank"
                rel="noreferrer"
              >
                💬 Pesan via WhatsApp
              </a>
              <a className="btn btn-outline" href="#menu">
                Lihat Menu
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-plate">🍲</div>
            <span className="hero-float hero-float-1">🍗</span>
            <span className="hero-float hero-float-2">🌶️</span>
            <span className="hero-float hero-float-3">🍊</span>
          </div>
        </section>

        {/* ---------- Tentang / Keunggulan ---------- */}
        <section className="section" id="tentang">
          <h2>Kenapa {config.namaUsaha}?</h2>
          <p className="section-subtitle">
            Kami percaya makanan enak tidak harus mahal — cukup segar, jujur, dan dimasak dengan
            hati.
          </p>
          <div className="grid grid-4">
            {keunggulan.map((k) => (
              <article className="card feature-card" key={k.judul}>
                <div className="feature-emoji" aria-hidden="true">{k.emoji}</div>
                <h3>{k.judul}</h3>
                <p>{k.teks}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Menu ---------- */}
        <section className="section section-alt" id="menu">
          <h2>Menu Unggulan</h2>
          <p className="section-subtitle">
            Pilih menu favoritmu, masukkan ke keranjang, lalu checkout lewat WhatsApp.
          </p>

          <div className="filter-row" role="tablist" aria-label="Filter kategori menu">
            {kategoriList.map((kategori) => (
              <button
                key={kategori}
                type="button"
                role="tab"
                aria-selected={kategoriAktif === kategori}
                className={`filter-chip${kategoriAktif === kategori ? ' active' : ''}`}
                onClick={() => setKategoriAktif(kategori)}
              >
                {kategori}
              </button>
            ))}
          </div>

          <div className="grid grid-menu">
            {menuTampil.map((item) => {
              const jumlah = keranjang[item.id] ?? 0
              return (
                <article className="card menu-card" key={item.id}>
                  <div className="menu-emoji" aria-hidden="true">
                    {item.emoji}
                    {item.terlaris && <span className="badge-terlaris">Terlaris</span>}
                  </div>
                  <div className="menu-body">
                    <p className="menu-kategori">{item.kategori}</p>
                    <h3>{item.nama}</h3>
                    <p className="menu-deskripsi">{item.deskripsi}</p>
                    <div className="menu-footer">
                      <span className="menu-harga">{formatRupiah(item.harga)}</span>
                      {jumlah === 0 ? (
                        <button
                          type="button"
                          className="btn btn-primary btn-small"
                          onClick={() => ubahJumlah(item, 1)}
                        >
                          + Keranjang
                        </button>
                      ) : (
                        <div className="qty-control" aria-label={`Jumlah ${item.nama}`}>
                          <button type="button" onClick={() => ubahJumlah(item, -1)} aria-label="Kurangi">
                            −
                          </button>
                          <span>{jumlah}</span>
                          <button type="button" onClick={() => ubahJumlah(item, 1)} aria-label="Tambah">
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ---------- Cara Pesan ---------- */}
        <section className="section" id="cara-pesan">
          <h2>Cara Pesan</h2>
          <p className="section-subtitle">Gampang banget, tiga langkah saja.</p>
          <ol className="steps">
            <li className="card step-card">
              <span className="step-number">1</span>
              <h3>Pilih Menu</h3>
              <p>Lihat menu unggulan di atas dan masukkan pilihanmu ke keranjang.</p>
            </li>
            <li className="card step-card">
              <span className="step-number">2</span>
              <h3>Checkout via WhatsApp</h3>
              <p>Klik checkout, pesananmu terkirim rapi ke WhatsApp kami. Tinggal kirim!</p>
            </li>
            <li className="card step-card">
              <span className="step-number">3</span>
              <h3>Makanan Meluncur</h3>
              <p>Kami masak segar lalu antar ke lokasimu, atau ambil sendiri di dapur kami.</p>
            </li>
          </ol>
        </section>

        {/* ---------- Testimoni ---------- */}
        <section className="section section-alt" id="testimoni">
          <h2>Kata Pelanggan</h2>
          <p className="section-subtitle">Testimoni contoh (placeholder) — akan diganti data asli.</p>
          <div className="grid grid-3">
            {testimoni.map((t) => (
              <figure className="card testimoni-card" key={t.nama}>
                <div className="stars" aria-label={`Rating ${t.bintang} dari 5`}>
                  {'★'.repeat(t.bintang)}
                  {'☆'.repeat(5 - t.bintang)}
                </div>
                <blockquote>“{t.teks}”</blockquote>
                <figcaption>{t.nama}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- Galeri ---------- */}
        <section className="section" id="galeri">
          <h2>Galeri</h2>
          <p className="section-subtitle">Foto asli menyusul — sementara pakai ilustrasi dulu ya.</p>
          <div className="grid grid-galeri">
            {galeri.map((g) => (
              <div className="galeri-tile" key={g.label} style={{ background: g.gradien }}>
                <span className="galeri-emoji" aria-hidden="true">{g.emoji}</span>
                <span className="galeri-label">{g.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Lokasi & Jam Buka ---------- */}
        <section className="section section-alt" id="lokasi">
          <h2>Lokasi &amp; Jam Buka</h2>
          <div className="grid grid-2">
            <div className="card info-card">
              <h3>📍 Alamat</h3>
              <p>{config.alamat}</p>
              <p className="info-muted">Area layanan: {config.areaLayanan}</p>
              <a className="btn btn-outline btn-small" href={config.mapsUrl} target="_blank" rel="noreferrer">
                Buka di Google Maps
              </a>
            </div>
            <div className="card info-card">
              <h3>🕗 Jam Buka</h3>
              <ul className="jam-list">
                {config.jamBuka.map((j) => (
                  <li key={j.hari}>
                    <span>{j.hari}</span>
                    <strong>{j.jam}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <p className="footer-brand">🍲 {config.namaUsaha}</p>
        <p>{config.tagline}</p>
        <p className="footer-links">
          <a href={linkWhatsApp(pesanSapaan)} target="_blank" rel="noreferrer">WhatsApp</a>
          {' · '}
          <a href={config.instagramUrl} target="_blank" rel="noreferrer">
            Instagram {config.instagram}
          </a>
          {' · '}
          <a href="#menu">Menu</a>
        </p>
        <p className="footer-copy">
          © {new Date().getFullYear()} {config.namaUsaha}. Dibuat dengan 💛 untuk lomba UII.
        </p>
      </footer>

      {/* ---------- Tombol WhatsApp melayang ---------- */}
      <a
        className="wa-float"
        href={linkWhatsApp(pesanSapaan)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp Dapur Laras"
      >
        💬
      </a>

      {/* ---------- Drawer Keranjang ---------- */}
      {keranjangTerbuka && (
        <div className="drawer-overlay" onClick={() => setKeranjangTerbuka(false)}>
          <aside
            className="drawer"
            role="dialog"
            aria-label="Keranjang belanja"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <h2>🧺 Keranjang</h2>
              <button
                type="button"
                className="drawer-close"
                onClick={() => setKeranjangTerbuka(false)}
                aria-label="Tutup keranjang"
              >
                ✕
              </button>
            </div>

            {isiKeranjang.length === 0 ? (
              <p className="drawer-empty">
                Keranjangmu masih kosong. Yuk, pilih menu favoritmu dulu!
              </p>
            ) : (
              <>
                <ul className="cart-list">
                  {isiKeranjang.map(({ item, jumlah }) => (
                    <li className="cart-row" key={item.id}>
                      <span className="cart-emoji" aria-hidden="true">{item.emoji}</span>
                      <div className="cart-info">
                        <strong>{item.nama}</strong>
                        <span>
                          {formatRupiah(item.harga)} × {jumlah} ={' '}
                          {formatRupiah(item.harga * jumlah)}
                        </span>
                      </div>
                      <div className="qty-control">
                        <button type="button" onClick={() => ubahJumlah(item, -1)} aria-label="Kurangi">
                          −
                        </button>
                        <span>{jumlah}</span>
                        <button type="button" onClick={() => ubahJumlah(item, 1)} aria-label="Tambah">
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-total">
                  <span>Total</span>
                  <strong>{formatRupiah(totalHarga)}</strong>
                </div>

                <label className="field">
                  Nama kamu (opsional)
                  <input
                    type="text"
                    value={namaPemesan}
                    onChange={(e) => setNamaPemesan(e.target.value)}
                    placeholder="Contoh: Rina"
                  />
                </label>
                <label className="field">
                  Catatan (opsional)
                  <textarea
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    placeholder="Contoh: tidak pedas, diantar jam 12 ya"
                    rows={2}
                  />
                </label>

                <button type="button" className="btn btn-wa btn-block" onClick={checkoutWhatsApp}>
                  💬 Checkout via WhatsApp
                </button>
                <p className="drawer-note">
                  Kamu akan diarahkan ke WhatsApp dengan pesan pesanan yang sudah terisi rapi.
                </p>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
