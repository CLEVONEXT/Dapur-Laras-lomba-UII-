import { Flame } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import type { SambalProduct } from '../../data/sambal'

interface HeatMeterProps {
  product: SambalProduct
  tone?: 'light' | 'dark'
  compact?: boolean
}

export function HeatMeter({ product, tone = 'light', compact = false }: HeatMeterProps) {
  const { t, pick } = useLanguage()
  return (
    <div
      className={`inline-flex min-w-0 max-w-full items-center gap-2.5 ${tone === 'dark' ? 'text-paper' : 'text-charcoal'
        }`}
      aria-label={`${t('collection.heat')}: ${pick(product.heatLabel)}`}
    >
      <span className="chili-count" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Flame
            key={index}
            className={index < product.heatLevel ? 'is-on' : 'is-off'}
            strokeWidth={1.8}
          />
        ))}
      </span>
      {!compact && (
        <span className="max-w-[6.5rem] truncate font-mono text-[9px] uppercase tracking-[0.13em] opacity-75">
          {pick(product.heatLabel)}
        </span>
      )}
    </div>
  )
}
