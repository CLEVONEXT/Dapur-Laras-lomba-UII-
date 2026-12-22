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
      className="border-y border-ivory/20 bg-chili py-5 text-ivory sm:py-6"
    >
      <div className="site-container">
        <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-ivory">
          <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Jejak Daerah &amp; Padu Padan Meja Makan</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {sambalProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSambal(item)}
              className="group border-l border-ivory/25 pl-3.5 text-left transition-colors hover:border-sand focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <span className="block text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                {item.origin}
              </span>
              <span className="block font-display text-base text-ivory transition-colors group-hover:text-sand">
                {item.name}
              </span>
              <span className="mt-0.5 block text-xs text-ivory/85">
                {PAIRINGS[item.id] ?? item.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
