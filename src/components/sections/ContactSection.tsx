import { AtSign, Clock, MapPin, MessageCircle } from 'lucide-react'
import { brandConfig } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'

export function ContactSection() {
  const hasWhatsapp = Boolean(brandConfig.whatsappNumber)
  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(
        `Halo ${brandConfig.name}, saya ingin menanyakan koleksi sambal Nusantara yang tersedia.`
      )}`
    : undefined

  return (
    <section id="kontak" className="section-padding border-t border-gold/25 bg-ivory">
      <div className="site-container">
        <div className="grid grid-cols-1 overflow-hidden bg-sand/65 lg:grid-cols-12">
          {/* Left Conversion Copy */}
          <div className="px-7 py-9 sm:px-10 sm:py-12 lg:col-span-7 lg:px-14 lg:py-16">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-3">
                Pemesanan &amp; Informasi Resmi
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.02] tracking-tight text-charcoal mb-4">
                Temukan Sambal Favoritmu.
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed max-w-xl mb-8">
                Jelajahi kekayaan rasa Nusantara dan nikmati sambal pilihan dari Dapur Laras.
                Hubungi kami untuk informasi ketersediaan varian, pilihan kemasan, serta pemesanan
                langsung.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-chili text-ivory text-sm font-semibold tracking-wide hover:bg-terracotta transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Pesan Sekarang
                  </a>
                ) : (
                  <a
                    href="#jelajahi"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-chili text-ivory text-sm font-semibold tracking-wide hover:bg-terracotta transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Jelajahi Koleksi
                  </a>
                )}

                <span className="text-xs text-charcoal/65">
                  {hasWhatsapp
                    ? 'Terhubung langsung ke WhatsApp resmi Dapur Laras'
                    : 'Nomor WhatsApp resmi akan ditautkan setelah konfirmasi pemilik usaha'}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Metadata */}
          <div className="border-t border-charcoal/15 bg-ivory px-7 py-9 text-charcoal sm:px-10 sm:py-12 lg:col-span-5 lg:border-l lg:border-t-0 lg:px-10 lg:py-14">
            <Reveal delay={0.12}>
              <dl className="space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                      WhatsApp
                    </dt>
                    <dd className="text-charcoal">{brandConfig.whatsappDisplay}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <AtSign
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                      Media Sosial
                    </dt>
                    <dd className="text-charcoal">{brandConfig.instagramHandle}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                      Lokasi
                    </dt>
                    <dd className="leading-relaxed text-charcoal">{brandConfig.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                      Jam Operasional
                    </dt>
                    <dd className="leading-relaxed text-charcoal">{brandConfig.hours}</dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
