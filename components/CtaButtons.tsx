import { SKOOL_URL } from '@/lib/links'

const BOLT = 'M13 0L3 16h6L4 30 16 13h-6z'

export default function CtaButtons() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
      <a href={SKOOL_URL} className="cta-btn" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
        Start Your Free 30 Day Challenge
      </a>
    </div>
  )
}
