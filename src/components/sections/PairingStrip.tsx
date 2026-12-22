import { UtensilsCrossed } from 'lucide-react'
import { sambalProducts, type SambalProduct } from '../../data/sambal'

interface PairingStripProps {
  onSelectSambal: (sambal: SambalProduct) => void
}

const PAIRINGS: Record<string, string> = {
  'sambal-matah': 'Ikan bakar & ayam suwir',
  'sambal-ijo': 'Nasi hangat & gulai santan',
  'sambal-roa': 'Ikan bakar & umbi goreng',
  'sambal-andaliman': 'Daging panggang & lalapan',
  'sambal-bajak': 'Tempe, tahu & ayam goreng',
}

export function PairingStrip({ onSelectSambal }: PairingStripProps) {
  return (
    <aside
      aria-label="Panduan daerah dan padu padan sambal"
      className="bg-terracotta text-ivory border-y border-gold/25 py-5 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-gold font-semibold mb-3">
          <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Jejak Daerah &amp; Padu Padan Meja Makan</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {sambalProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSambal(item)}
              className="group text-left border-l border-gold/30 pl-3.5 hover:border-ivory transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span className="block text-[10px] uppercase tracking-[0.2em] text-sand/75">
                {item.origin}
              </span>
              <span className="block font-display text-base text-ivory group-hover:text-sand transition-colors">
                {item.name}
              </span>
              <span className="block text-xs text-sand/80 mt-0.5">
                {PAIRINGS[item.id] ?? item.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
