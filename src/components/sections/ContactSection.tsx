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
    <section id="kontak" className="py-20 sm:py-28 bg-ivory border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-sand/75 border border-gold/30 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Conversion Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-3">
                Pemesanan &amp; Informasi Resmi
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal mb-4">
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
                    Pesan Sekarang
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
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-gold/30 pt-8 lg:pt-0 lg:pl-10">
            <Reveal delay={0.12}>
              <dl className="space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold mb-0.5">
                      WhatsApp
                    </dt>
                    <dd className="text-charcoal/85">{brandConfig.whatsappDisplay}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <AtSign
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold mb-0.5">
                      Media Sosial
                    </dt>
                    <dd className="text-charcoal/85">{brandConfig.instagramHandle}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold mb-0.5">
                      Lokasi
                    </dt>
                    <dd className="text-charcoal/85 leading-relaxed">{brandConfig.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-chili shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold mb-0.5">
                      Jam Operasional
                    </dt>
                    <dd className="text-charcoal/85 leading-relaxed">{brandConfig.hours}</dd>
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
