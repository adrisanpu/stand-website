import { ArrowRight, Link2, Monitor, QrCode, ScreenShare } from 'lucide-react'
import { useI18n } from '../i18n/useI18n.js'

const ACTIVATION_ICONS = [Link2, QrCode, Monitor, ScreenShare]

export default function HowItWorks() {
  const { messages } = useI18n()
  const copy = messages.howItWorks

  return (
    <section id="how-it-works" className="border-y border-brand-line bg-brand-surface">
      <span id="about" aria-hidden="true" />
      <div className="section-shell">
        <div>
          <div className="max-w-2xl">
            <p className="eyebrow">{copy.activation.kicker}</p>
            <h2 className="section-title">{copy.activation.title}</h2>
            <p className="body-copy mt-5">{copy.activation.description}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.activation.options.map((option, index) => {
              const Icon = ACTIVATION_ICONS[index]
              return (
                <li key={option.title} className="rounded-card border border-brand-line bg-brand-raised p-6">
                  <Icon size={24} className="text-brand-accent" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold">{option.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{option.description}</p>
                </li>
              )
            })}
          </ul>
          <a href="#contact" className="text-link mt-6 inline-flex">
            {copy.activation.contact} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
