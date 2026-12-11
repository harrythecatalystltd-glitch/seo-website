'use client'
import { usePathname } from 'next/navigation'
import { SKOOL_URL, YOUTUBE_URL } from '@/lib/links'

/* Routes that render as standalone landing pages: no nav, no footer. */
const NO_CHROME_ROUTES = new Set(['/self-belief-email-series'])

export default function ConditionalFooter() {
  const pathname = usePathname()
  if (pathname && NO_CHROME_ROUTES.has(pathname.replace(/\/$/, '') || '/')) return null

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.08)',
      padding: '28px 24px',
      textAlign: 'center',
      background: 'rgba(0,0,0,0.2)',
    }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' as const, marginBottom: '16px' }}>
          {([
            ['/self-belief-coaching', 'Self-Belief Coaching'],
            ['/overthinking-and-decision-coaching', 'Overthinking & Decision Coaching'],
            ['/confidence-coaching-at-work', 'Confidence at Work'],
            ['/overcome-self-doubt-coaching', 'Overcome Self-Doubt'],
          ] as [string, string][]).map(([href, label]) => (
            <a key={href} href={href} style={{ color: 'rgba(255,215,0,0.45)', textDecoration: 'none', fontSize: '0.74rem', fontWeight: 600, fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.04em' }}>
              {label}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' as const, marginBottom: '14px' }}>
          {([['/', 'Home'], ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact'], [SKOOL_URL, '30 Day Challenge'], [YOUTUBE_URL, 'YouTube']] as [string, string][]).map(([href, label]) => (
            <a key={href} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 600, fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>
              {label}
            </a>
          ))}
        </div>
        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.28)', marginBottom: '6px' }}>
          <a href="mailto:hey@thecatalystmethod.co.uk" style={{ color: 'rgba(255,215,0,0.55)', textDecoration: 'none' }}>hey@thecatalystmethod.co.uk</a>
        </p>
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)' }}>© 2026 The Catalyst Method · Confidence &amp; Self-Belief Coaching</p>
      </div>
    </footer>
  )
}
