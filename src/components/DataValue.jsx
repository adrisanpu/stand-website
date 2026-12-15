import { ArrowRight, BarChart3, ClipboardList, Database, Gift, UserRound } from 'lucide-react'
import { useI18n } from '../i18n/useI18n.js'

const FEATURES = [
  { key: 'registration', Icon: UserRound },
  { key: 'crm', Icon: Database },
  { key: 'questionnaire', Icon: ClipboardList },
  { key: 'analytics', Icon: BarChart3 },
  { key: 'rewards', Icon: Gift },
]

export default function DataValue() {
  const { messages } = useI18n()
  const copy = messages.dataValue

  return (
    <section id="data-value" className="border-y border-brand-line bg-brand-raised">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">{copy.kicker}</p>
          <h2 className="section-title">{copy.title}</h2>
          <p className="body-copy mt-5">{copy.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ key, Icon }) => (
            <article key={key} className={`rounded-card border border-brand-line bg-brand-surface p-6 ${key === 'rewards' ? 'lg:col-span-2' : ''}`}>
              <Icon size={26} className="text-brand-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold">{copy.features[key].title}</h3>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">{copy.features[key].description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-relaxed text-brand-muted">{copy.note}</p>
          <a href="#contact" className="button-primary shrink-0">
            {copy.cta} <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
