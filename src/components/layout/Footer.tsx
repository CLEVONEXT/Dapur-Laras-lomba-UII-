import { brandConfig } from '../../data/sambal'
import { BrandMark } from '../ui/BrandMark'
import { navItems } from './Navbar'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-sand pt-16 pb-28 md:pb-12 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gold/20">
          {/* Brand Statement */}
          <div className="md:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-3 mb-4">
              <BrandMark className="w-9 h-9" variant="light" />
              <span className="font-display text-2xl font-normal text-ivory">
                {brandConfig.name}
              </span>
            </a>
            <p className="font-display italic text-base text-gold mb-3">
              “{brandConfig.tagline}”
            </p>
            <p className="text-xs sm:text-sm text-sand/75 leading-relaxed max-w-sm">
              Merayakan keragaman sambal daerah Indonesia dengan bahan pilihan, racikan otentik,
              dan kisah kuliner Nusantara.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold font-semibold mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sand/80 hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold font-semibold mb-4">
              Terhubung
            </h3>
            <ul className="space-y-2.5 text-sm text-sand/80">
              <li>Instagram: {brandConfig.instagramHandle}</li>
              <li className="text-xs text-sand/65 leading-relaxed">
                {brandConfig.whatsappDisplay}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand/60">
          <p>
            &copy; {year} {brandConfig.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="tracking-wide">Modern Nusantara Editorial · Sambal Autentik Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
