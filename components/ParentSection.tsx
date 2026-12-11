import type { ReactNode } from 'react'

const BOLT = 'M13 0L3 16h6L4 30 16 13h-6z'

// The busy parents section on each pillar page (CONTENT-BIBLE.md, Section 5, since 11 December 2026).
export default function ParentSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div style={{ padding: '64px 0 0' }}>
      <div className="brand-tag" style={{ marginBottom: 18 }}>
        <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
        For Busy Parents
      </div>
      <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
        {heading}
      </h2>
      <div className="parent-section-body" style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.85, maxWidth: 640 }}>
        {children}
      </div>
    </div>
  )
}
