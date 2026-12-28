import { useMemo, useState } from 'react'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import {
  flavorTags,
  sambalProducts,
  type FlavorId,
  type SambalProduct,
} from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { HeatMeter } from '../ui/HeatMeter'

interface SambalFinderProps {
  onDetail: (product: SambalProduct) => void
}

const heatTargets = { gentle: 2, balanced: 3, strong: 5 } as const

const heatPreferences = [
  { id: 'gentle', label: 'finder.heatGentle' },
  { id: 'balanced', label: 'finder.heatBalanced' },
  { id: 'strong', label: 'finder.heatStrong' },
] as const

type HeatPreference = (typeof heatPreferences)[number]['id']

export function SambalFinder({ onDetail }: SambalFinderProps) {
  const { language, pick, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [heatPreference, setHeatPreference] = useState<HeatPreference>('balanced')
  const [flavorPreference, setFlavorPreference] = useState<FlavorId | null>(null)

  const recommendation = useMemo(() => {
    const targetHeat = heatTargets[heatPreference]

    return sambalProducts
      .map((product, index) => ({
        product,
        index,
        score:
          Math.abs(product.heatLevel - targetHeat) +
          (flavorPreference && !product.flavorProfile.includes(flavorPreference) ? 5 : 0),
      }))
      .sort((a, b) => a.score - b.score || a.index - b.index)[0]?.product
  }, [flavorPreference, heatPreference])

  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="sambal-finder-panel"
        onClick={() => setExpanded((current) => !current)}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-chili/25 bg-chili/5 px-4 text-xs font-bold text-chili transition-colors hover:bg-chili/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {t('finder.trigger')}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <div
        id="sambal-finder-panel"
        role="region"
        aria-labelledby="sambal-finder-title"
        hidden={!expanded}
        className="mt-4 rounded-2xl border border-brown/12 bg-sand/25 p-4 sm:p-5"
      >
        <div>
          <h3 id="sambal-finder-title" className="font-display text-2xl leading-tight text-charcoal">
            {t('finder.title')}
          </h3>
          <p className="mt-1 text-xs leading-5 text-brown">{t('finder.description')}</p>
        </div>

        <div className="mt-4 space-y-4">
          <fieldset>
            <legend className="mb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-brown">
              {t('finder.heatLabel')}
            </legend>
            <div className="flex flex-wrap gap-2">
              {heatPreferences.map((preference) => (
                <button
                  key={preference.id}
                  type="button"
                  aria-pressed={heatPreference === preference.id}
                  onClick={() => setHeatPreference(preference.id)}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2 ${
                    heatPreference === preference.id
                      ? 'border-chili bg-chili text-paper'
                      : 'border-brown/20 bg-paper text-brown hover:border-chili/40'
                  }`}
                >
                  {t(preference.label)}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-brown">
              {t('finder.flavorLabel')}
            </legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={flavorPreference === null}
                onClick={() => setFlavorPreference(null)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2 ${
                  flavorPreference === null
                    ? 'border-chili bg-chili text-paper'
                    : 'border-brown/20 bg-paper text-brown hover:border-chili/40'
                }`}
              >
                {t('finder.flavorAny')}
              </button>
              {flavorTags.map((flavor) => (
                <button
                  key={flavor.id}
                  type="button"
                  aria-pressed={flavorPreference === flavor.id}
                  onClick={() => setFlavorPreference(flavor.id)}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2 ${
                    flavorPreference === flavor.id
                      ? 'border-chili bg-chili text-paper'
                      : 'border-brown/20 bg-paper text-brown hover:border-chili/40'
                  }`}
                >
                  {language === 'id' ? flavor.label : flavor.labelEn}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {recommendation && (
          <article
            aria-live="polite"
            className="mt-5 flex items-center gap-4 rounded-xl border border-brown/10 bg-paper p-3 sm:p-4"
          >
            <div className="jar-stage h-24 w-20 shrink-0 sm:h-28 sm:w-24">
              <img
                src={recommendation.jarImage}
                alt={`${t('product.imageAlt')} ${pick(recommendation.name)}`}
                className="jar-image h-full w-full"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-terracotta">
                {t('finder.recommendation')}
              </p>
              <h4 className="mt-1 truncate font-display text-2xl leading-none text-charcoal">
                {pick(recommendation.name)}
              </h4>
              <p className="mt-1 truncate text-xs text-brown">{pick(recommendation.subtitle)}</p>
              <div className="mt-2">
                <HeatMeter product={recommendation} compact />
              </div>
              <button
                type="button"
                onClick={() => onDetail(recommendation)}
                className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-chili hover:text-chili-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2"
              >
                {t('finder.detail')}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  )
}
