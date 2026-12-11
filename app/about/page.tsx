import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/SiteNav'
import { SKOOL_URL, YOUTUBE_URL } from '@/lib/links'

export const metadata: Metadata = {
  title: 'About Harry | A Dad Who Got Stuck and Found a Way Back',
  description: 'Six stuck years as a busy parent: stressed, low and snapping at the people I love. What got me out, and why I give it all away for free.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.thecatalystmethod.co.uk/about' },
  openGraph: {
    type: 'website',
    url: 'https://www.thecatalystmethod.co.uk/about',
    title: 'About Harry | A Dad Who Got Stuck and Found a Way Back',
    description: 'Six stuck years as a busy parent, what got me out, and why I give it all away for free.',
    images: [{ url: 'https://www.thecatalystmethod.co.uk/harry.png' }],
    siteName: 'The Catalyst Method',
  },
}

const BOLT = 'M13 0L3 16h6L4 30 16 13h-6z'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.thecatalystmethod.co.uk/#person',
      name: 'Harry',
      email: 'hey@thecatalystmethod.co.uk',
      image: 'https://www.thecatalystmethod.co.uk/harry.png',
      sameAs: [YOUTUBE_URL, SKOOL_URL],
      description: 'A UK dad of two who shares free help for busy parents on confidence, self-belief and letting go of the thoughts that keep people stuck, drawn from his own experience with inner work rather than formal training.',
    },
    {
      '@type': 'AboutPage',
      '@id': 'https://www.thecatalystmethod.co.uk/about',
      url: 'https://www.thecatalystmethod.co.uk/about',
      name: 'About Me',
      inLanguage: 'en-GB',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.thecatalystmethod.co.uk/' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.thecatalystmethod.co.uk/about' },
      ],
    },
  ],
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p style={{
      fontFamily: "'Montserrat', sans-serif",
      fontSize: '11px', fontWeight: 700,
      letterSpacing: '0.18em', textTransform: 'uppercase',
      color: '#FFD700', marginBottom: '16px',
    }}>
      {children}
    </p>
  )
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="hero hero-blog">
        <SiteNav />
        <div className="bolts-bg" aria-hidden="true">
          {[1,2,3,4,5,6,7].map(n => (
            <svg key={n} className={`bolt b${n}`} viewBox="0 0 18 30">
              <path fill="currentColor" d={BOLT} />
            </svg>
          ))}
        </div>
        <div className="hero-inner">
          <div className="brand-tag">
            <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
            About Me
          </div>
          <h1>Why I&apos;m Doing This.</h1>
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'rgba(255,255,255,0.72)',
            lineHeight: 1.65,
            maxWidth: '580px',
            margin: '0 auto',
            fontFamily: "'Open Sans', sans-serif",
          }}>
            This isn&apos;t a business built to sell you something. Here&apos;s the real story.
          </p>
        </div>
      </section>

      {/* ── Photo + The Story ─────────────────────────── */}
      <section style={{ padding: '72px 24px 0', maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/harry.png"
            alt="Harry, The Catalyst Method"
            style={{ width: 140, height: 140, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,215,0,0.35)' }}
          />
        </div>

        <div style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, fontFamily: "'Open Sans', sans-serif" }}>
          <p style={{ marginBottom: 24 }}>
            Before I had kids, my wife and I got married. Then we both quit our jobs and went travelling for six months.
          </p>
          <p style={{ marginBottom: 24 }}>
            We had no real plan. It was a big leap of faith, and we took it together.
          </p>
          <p style={{ marginBottom: 24 }}>
            Somewhere in those six months, meditation and looking inward instead of outward changed how I saw everything. I came home wanting to experience life, not just live it.
          </p>
          <p style={{ marginBottom: 24 }}>
            Then my first was born, and about three years later my second. I threw myself into being a parent, and the inner work, the meditation, the yoga, all of it, fell away.
          </p>
          <p style={{ marginBottom: 24 }}>
            For the six years since my first was born, the practice was gone, and I was stuck. Stressed and overwhelmed. A busy brain I didn&apos;t know how to clear. Low, doubting myself, not sleeping well. I snapped at my wife and took it out on the kids. I was further from the person I&apos;d become while travelling than I realised.
          </p>
          <p style={{ marginBottom: 24 }}>
            I don&apos;t think that was a lack of willpower. Two kids under school age is a real limit on what you have left, and the practice was the first thing to go. It&apos;s only now we&apos;re out of the toddler years that I&apos;ve had the room to take real action again.
          </p>
          <p style={{ marginBottom: 24 }}>
            So I went back to it. Back to meditation and looking inward, trying to reach a higher level of happiness, get back to enjoying life, and let go of the ego that had built back up.
          </p>
          <p style={{ marginBottom: 24 }}>
            That&apos;s when I read <em>Letting Go</em>. It changed my whole perspective on life. Then <em>Truth vs Falsehood</em>, which put me properly back on the path of working on myself.
          </p>
          <p style={{ marginBottom: 24 }}>
            Meditation, letting go and a few positive daily habits are what got it sorted. I&apos;m much happier and calmer now. I&apos;m present with the kids, and I often feel joy at the small things. I&apos;m still doing the work, every day.
          </p>
        </div>
      </section>

      {/* ── Why this exists ───────────────────────────── */}
      <section style={{ padding: '64px 24px 0', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: 'rgba(255,215,0,0.06)',
          border: '1.5px solid rgba(255,215,0,0.28)',
          borderRadius: '16px',
          padding: '44px 40px',
        }}>
          <SectionLabel>Why This Site Exists</SectionLabel>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.85, marginBottom: 20, fontFamily: "'Open Sans', sans-serif" }}>
            The more I do this work, the more I want to give instead of take.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.85, marginBottom: 20, fontFamily: "'Open Sans', sans-serif" }}>
            That&apos;s why this site is here. I want to help as many people as I can, for free. No sales pitch, ever. This is part of my own journey, and helping you is part of how I help myself.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.85, fontFamily: "'Open Sans', sans-serif" }}>
            If you find any of this useful, please share it with someone else who might need it. That&apos;s the only way it reaches more people. No ad budget, just word of mouth.
          </p>
        </div>
      </section>

      {/* ── Honest disclosure ──────────────────────────── */}
      <section style={{ padding: '48px 24px 0', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderLeft: '4px solid rgba(255,255,255,0.25)',
          borderRadius: '0 14px 14px 0',
          padding: '32px 36px',
        }}>
          <p style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.8, fontFamily: "'Open Sans', sans-serif", marginBottom: 16 }}>
            One honest thing before you read anything else here: I can only help you through the lens of what has actually helped me, from my own journey. If that is useful to you, use it. If you need trained professional support, please seek that out too.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, fontFamily: "'Open Sans', sans-serif" }}>
            For context: I hold a BSc in Sports Therapy and an MEd (Masters in Education). Neither is a coaching or counselling qualification, and I don&apos;t practise as either here. Everything on this site comes from my own personal experience, not clinical training.
          </p>
        </div>
      </section>

      {/* ── What's here ────────────────────────────────── */}
      <section style={{ padding: '72px 24px 0', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <SectionLabel>What&apos;s Here</SectionLabel>
          <h2 style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(1.6rem, 3.8vw, 2.4rem)',
            fontWeight: 900, lineHeight: 1.12,
            letterSpacing: '-0.03em', color: '#FFFFFF',
          }}>
            Three Ways to Get It.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {[
            { title: 'Free Weekly Tips', body: 'The most personal one. Stories and practices from my own journey, straight to your inbox. No sales pitch, ever.' },
            { title: 'The Blog', body: 'Longer pieces I’ve researched or learned, written to help you go deeper on the things that come up most.' },
            { title: 'Email', body: 'If you want to talk something through directly, email me. I reply myself.' },
          ].map(({ title, body }) => (
            <div key={title} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '14px',
              padding: '28px 26px',
            }}>
              <h3 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', marginBottom: 10 }}>
                {title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.72, fontFamily: "'Open Sans', sans-serif" }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section style={{ padding: '72px 24px 80px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,215,0,0.2)',
          borderRadius: '16px',
          padding: '52px 40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(255,215,0,0.06) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />
          <h2 style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
            fontWeight: 900, lineHeight: 1.15,
            letterSpacing: '-0.03em', color: '#FFFFFF',
            marginBottom: 16, position: 'relative',
          }}>
            Start With One Free Tip.
          </h2>
          <p style={{
            fontSize: '1rem', color: 'rgba(255,255,255,0.6)',
            lineHeight: 1.7, maxWidth: '480px',
            margin: '0 auto 36px',
            fontFamily: "'Open Sans', sans-serif",
            position: 'relative',
          }}>
            No product to buy, no funnel to sit through. Just free, practical help, and a real person to talk to when you want one.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
            <a href={SKOOL_URL} className="cta-btn" style={{ padding: '16px 32px' }} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
              Start Your 30 Day Challenge
            </a>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.55)', marginTop: 22, marginBottom: 0, position: 'relative' }}>
            Rather just send me a message? <Link href="/contact" style={{ color: 'var(--gold)', fontWeight: 600, textDecoration: 'none' }}>I reply myself →</Link>
          </p>
        </div>
      </section>
    </>
  )
}
