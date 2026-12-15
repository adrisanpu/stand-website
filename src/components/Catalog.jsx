import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import GamePreviewDialog from './GamePreviewDialog'
import { useI18n } from '../i18n/useI18n.js'

const GAMES = [
  { index: 1, image: 'games/ruleta', previewType: 'RULETA', screenshot: true },
  { index: 9, image: 'games/drive', previewType: 'DRIVE', screenshot: true },
  { index: 8, image: 'games/basket', previewType: 'BASKET', screenshot: true },
  { index: 2, image: 'games/t1mer', previewType: 'T1MER', screenshot: true },
  { index: 7, image: 'games/stack', previewType: 'STACK', screenshot: true },
  { index: 0, image: 'games/l3tras', previewType: 'L3TRAS', screenshot: true },
  { index: 6, image: 'games/infocards', previewType: 'INFOCARDS', screenshot: true },
  { index: 3, image: 'games/empareja2', previewType: 'EMPAREJA2', screenshot: true },
  { index: 10, image: 'impostor-logo', previewType: null },
  { index: 4, image: 'cupido-logo', previewType: 'CUPIDO' },
  { index: 5, image: 'semaforo-logo', previewType: 'SEMAFORO' },
]

export default function Catalog() {
  const { messages, locale } = useI18n()
  const copy = messages.catalog
  const [previewGame, setPreviewGame] = useState(null)
  const railRef = useRef(null)

  const scrollGames = (direction) => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.85,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <section id="catalog" className="section-shell">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">{copy.kicker}</p>
          <h2 id="catalog-title" className="section-title">{copy.title1} <span className="text-brand-accent">{copy.title2}</span></h2>
          <p className="body-copy mt-5">{copy.subtitle}</p>
        </div>
      </div>

      <div className="mb-5 mt-10 flex items-center justify-between gap-4">
        <p id="catalog-scroll-hint" className="text-sm text-brand-muted">{copy.scrollHint}</p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => scrollGames(-1)} aria-label={copy.scrollPrevious} aria-controls="catalog-games"
            className="button-secondary !px-3">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollGames(1)} aria-label={copy.scrollNext} aria-controls="catalog-games"
            className="button-secondary !px-3">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="catalog-games" ref={railRef} role="region" aria-labelledby="catalog-title" aria-describedby="catalog-scroll-hint" tabIndex={0}
        className="catalog-rail flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-1 pb-5 pt-1">
        {GAMES.map(({ index, image, previewType, screenshot }) => {
          const game = copy.games[index]
          return (
            <article key={game.title} className="flex w-[85%] min-w-0 shrink-0 snap-start flex-col overflow-hidden rounded-card border border-brand-line bg-brand-surface sm:w-80">
              <div className={`flex h-80 items-center justify-center overflow-hidden border-b border-brand-line bg-brand-raised ${screenshot ? '' : 'p-6'}`}>
                <img src={`/images/${image}.webp`} alt="" width={screenshot ? 480 : 320} height={screenshot ? 740 : 320} loading="lazy" decoding="async"
                  className={screenshot ? 'h-full w-full object-contain' : 'h-48 w-48 object-contain'} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-3 text-xs font-semibold text-brand-muted">{game.tag}</p>
                <h3 className="font-display text-xl font-bold">{game.title}</h3>
                <p className="mb-5 mt-3 flex-1 text-base leading-relaxed text-brand-muted">{game.description}</p>
                {previewType ? (
                  <button type="button" onClick={() => setPreviewGame({ title: game.title, previewType })}
                    className="button-secondary mb-2 w-full">
                    <Play size={16} aria-hidden="true" /> {copy.tryGame}
                  </button>
                ) : (
                  <p className="mb-2 flex min-h-12 items-center justify-center text-sm font-semibold text-brand-muted">{copy.previewUnavailable}</p>
                )}
              </div>
            </article>
          )
        })}
      </div>
      <GamePreviewDialog game={previewGame} locale={locale} onClose={() => setPreviewGame(null)} />
    </section>
  )
}
