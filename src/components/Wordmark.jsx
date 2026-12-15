export default function Wordmark({ className = '' }) {
  return (
    <span aria-label="Stand" className={`inline-block whitespace-nowrap font-display font-bold leading-none tracking-[-0.045em] text-brand-ink ${className}`}>
      <span aria-hidden="true">stand<span className="text-brand-orange">.</span></span>
    </span>
  )
}
