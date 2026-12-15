import { ArrowRight, UsersRound } from 'lucide-react'
import { useI18n } from '../i18n/useI18n.js'

const GAME_COLUMNS = [
  ['ruleta', 'basket', 't1mer'],
  ['drive', 'empareja2', 'stack'],
  ['basket', 't1mer', 'drive'],
  ['empareja2', 'ruleta', 'stack'],
  ['t1mer', 'basket', 'empareja2'],
  ['stack', 'drive', 'ruleta'],
]

export default function Hero() {
  const { t } = useI18n()

  return (
    <section id="hero" className="relative pt-20">
      <div className="hero-stage relative isolate grid place-items-center overflow-hidden bg-brand-paper px-6 py-20 text-brand-ink sm:px-8 sm:py-24">
        <div className="hero-mosaic pointer-events-none absolute select-none" aria-hidden="true">
          {GAME_COLUMNS.map((games, columnIndex) => (
            <div key={columnIndex} className="hero-mosaic-column">
              {games.map((game, rowIndex) => (
                <img
                  key={game}
                  src={`/images/games/${game}.webp`}
                  alt=""
                  width="480"
                  height="740"
                  decoding="async"
                  fetchPriority={columnIndex === 0 && rowIndex === 0 ? 'high' : 'auto'}
                  className="block h-auto w-full rounded-card border border-white/10 bg-[#141419] shadow-2xl"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
            <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
            {t('hero.kicker')}
          </p>
          <h1 className="font-display text-[2.65rem] font-bold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            {t('hero.title1')}{' '}
            <span className="text-brand-accent">{t('hero.title2')}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">{t('hero.subtitle')}</p>
          <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <a href="#contact" className="button-primary">
              {t('hero.ctaContact')} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#catalog" className="button-secondary">
              {t('hero.ctaCatalog')}
            </a>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-brand-muted">{t('hero.microcopy')}</p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex items-center gap-4 border-y border-brand-line py-5">
          <UsersRound size={24} className="shrink-0" aria-hidden="true" />
          <p className="text-sm text-brand-muted">{t('hero.proof')}</p>
        </div>
      </div>
    </section>
  )
}
