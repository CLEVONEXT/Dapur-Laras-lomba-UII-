/**
 * Brand-level copy & contact details for Kedai Mama Liya.
 * Structure and regional facts live in `menuProducts` (kedaiMamaLia.ts).
 */
const ADDRESS_LINE = 'Perum Quality Garden Blok G5 No 20, Gamping, Krian, Sidoarjo, Jawa Timur'

const MAP_COORDS = '-7.411877,112.596107'

export const siteConfig = {
  name: 'Kedai Mama Liya',
  tagline: 'Rasa yang punya asal',
  /** Ordering number for WhatsApp (international format, no + / spaces) */
  whatsapp: '6285743295086',
  whatsappDisplay: '+62 857-4329-5086',
  /** Address shown on the contact card and in the WhatsApp message */
  address: ADDRESS_LINE,
  location: 'Krian, Sidoarjo, Jawa Timur',
  /** Opening hours (text) — confirm with the owner */
  hours: 'Setiap hari, 10.00–21.00 WIB',
  /** Google Maps embed (no API key needed), public link and the owner's shared short link */
  mapEmbed: `https://www.google.com/maps?q=${MAP_COORDS}&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${MAP_COORDS}`,
  mapShortLink: 'https://maps.app.goo.gl/1PyTVV58KMzMeu4P6',
}

export const whatsappHref = (message: string) =>
  siteConfig.whatsapp ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}` : null