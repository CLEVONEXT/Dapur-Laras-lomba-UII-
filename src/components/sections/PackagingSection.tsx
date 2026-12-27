import { Package, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function PackagingSection() {
  const { t } = useLanguage()

  const steps = [
    { title: t('packaging.stepOneTitle'), body: t('packaging.stepOneBody') },
    { title: t('packaging.stepTwoTitle'), body: t('packaging.stepTwoBody') },
    { title: t('packaging.stepThreeTitle'), body: t('packaging.stepThreeBody') },
  ]

  return (
    <section
      id="pengiriman"
      className="section-padding relative overflow-hidden bg-chili text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 -top-36 h-96 w-96 rounded-full bg-[#d9865d]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -right-24 h-[28rem] w-[28rem] rounded-full border border-white/10"
      />

      <div className="site-container relative">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <SlideReveal direction="left" distance={52} className="relative">
            <div className="relative mx-auto aspect-[4/5] max-w-[500px] overflow-hidden rounded-[1.8rem_1.8rem_1.8rem_5rem] bg-[#b34a31] sm:aspect-[5/6] sm:rounded-[2.8rem_2.8rem_2.8rem_7rem]">
              <img
                src="/images/story-nusantara.jpg"
                alt={t('packaging.imageAlt')}
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chili-dark/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                <div className="glass-dark rounded-2xl p-4">
                  <Package className="mb-3 h-5 w-5 text-[#efc792]" aria-hidden="true" />
                  <p className="font-display text-2xl leading-none">
                    {t('packaging.stepOneTitle')}
                  </p>
                </div>
                <div className="glass-dark hidden rounded-full p-3 sm:block">
                  <ShieldCheck className="h-5 w-5 text-[#efc792]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </SlideReveal>

          <SlideReveal direction="right" distance={52} delay={0.08}>
            <p className="eyebrow !text-[#efc792]">{t('packaging.eyebrow')}</p>
            <h2 className="editorial-title mt-4 max-w-[620px] text-paper">
              {t('packaging.title')}{' '}
              <em className="!text-[#efc792]">{t('packaging.titleAccent')}</em>
            </h2>
            <p className="mt-6 max-w-[560px] text-sm leading-7 text-paper/72">
              {t('packaging.body')}
            </p>

            <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="grid grid-cols-[3.5rem_1fr] gap-3 py-5 sm:grid-cols-[4.5rem_1fr]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-[#efc792]">
                    {index === 0 ? (
                      <Package className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl leading-none">{step.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-paper/68">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-xs leading-5 text-paper/70">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#efc792]" aria-hidden="true" />
              {t('packaging.note')}
            </p>
          </SlideReveal>
        </div>
      </div>
    </section>
  )
}
