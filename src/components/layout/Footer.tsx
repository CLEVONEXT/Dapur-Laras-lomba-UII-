import { brandConfig } from '../../data/sambal'
import { BrandMark } from '../ui/BrandMark'
import { navItems } from './Navbar'

const mapEmbedUrl =
  'https://maps.google.com/maps?q=-7.797%2C110.370&z=14&output=embed'
const mapLinkUrl =
  'https://www.google.com/maps/search/?api=1&query=-7.797%2C110.370'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ivory/25 bg-chili pt-16 pb-28 text-ivory md:pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/25 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-4">
            <a href="#beranda" className="inline-flex items-center gap-3 mb-4">
              <BrandMark className="w-9 h-9" variant="light" />
              <span className="font-display text-3xl font-medium text-ivory">
                {brandConfig.name}
              </span>
            </a>
            <p className="mb-3 font-display text-lg italic text-ivory/90">
              “{brandConfig.tagline}”
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-ivory/80 sm:text-sm">
              Merayakan keragaman sambal daerah Indonesia dengan bahan pilihan, racikan otentik,
              dan kisah kuliner Nusantara.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-ivory/85 transition-colors hover:text-sand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory">
              Terhubung
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/85">
              <li>Instagram: {brandConfig.instagramHandle}</li>
              <li className="text-xs leading-relaxed text-ivory/75">
                {brandConfig.whatsappDisplay}
              </li>
            </ul>
          </div>
          <section aria-labelledby="footer-map-title" className="lg:col-span-3">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/70">
              Simulasi · Yogyakarta
            </p>
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2 id="footer-map-title" className="font-display text-xl font-medium text-ivory">
                Temukan Kami
              </h2>
              <a
                href={mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[10px] font-semibold text-ivory underline decoration-ivory/50 underline-offset-4 transition-colors hover:text-sand"
              >
                Buka di Maps
              </a>
            </div>
            <div className="aspect-square overflow-hidden border border-ivory/25 bg-white">
              <iframe
                title="Google Maps simulasi Yogyakarta"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full w-full border-0"
              />
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-ivory/65">
              Lokasi simulasi, bukan alamat resmi.
            </p>
          </section>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-ivory/75 sm:flex-row">
          <p>
            &copy; {year} {brandConfig.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="tracking-wide">Modern Nusantara Editorial · Sambal Autentik Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
