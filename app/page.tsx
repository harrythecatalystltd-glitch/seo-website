import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/SiteNav'
import BioBlock from '@/components/BioBlock'
import { SKOOL_URL, YOUTUBE_URL } from '@/lib/links'
import { getRelevantArticles } from '@/lib/get-relevant-articles'
import { manualPosts } from '@/lib/manual-posts'

// The busy parents hub post. Linked from the homepage only once the parent run has published it.
const PARENT_HUB = manualPosts.find(p => p.slug === 'overwhelmed-as-a-parent')

export const metadata: Metadata = {
  title: 'Confidence & Calm for Busy Parents | The Catalyst Method',
  description: 'Stressed, overwhelmed, snapping more than you want to? Free confidence and self-belief help for busy mums and dads, from a dad who has been there.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.thecatalystmethod.co.uk/' },
  openGraph: {
    type: 'website',
    url: 'https://www.thecatalystmethod.co.uk/',
    title: 'Confidence & Calm for Busy Parents | The Catalyst Method',
    description: 'Free confidence and self-belief help for busy mums and dads, from a dad who has been there. A free 30 Day Challenge, no sales pitch.',
    images: [{ url: 'https://www.thecatalystmethod.co.uk/og', width: 1200, height: 630, alt: 'The Catalyst Method, confidence and calm for busy parents' }],
    siteName: 'The Catalyst Method',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Confidence & Calm for Busy Parents | The Catalyst Method',
    description: 'Free confidence and self-belief help for busy mums and dads, from a dad who has been there. A free 30 Day Challenge, no sales pitch.',
    images: ['https://www.thecatalystmethod.co.uk/og'],
  },
}

const BOLT = 'M13 0L3 16h6L4 30 16 13h-6z'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.thecatalystmethod.co.uk/#organization',
      name: 'The Catalyst Method',
      url: 'https://www.thecatalystmethod.co.uk',
      logo: { '@type': 'ImageObject', url: 'https://www.thecatalystmethod.co.uk/mainlogo.png' },
      email: 'hey@thecatalystmethod.co.uk',
      description: 'Free confidence and self-belief help for busy parents who feel stressed, overwhelmed and stuck.',
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      sameAs: [YOUTUBE_URL, SKOOL_URL],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.thecatalystmethod.co.uk/#website',
      url: 'https://www.thecatalystmethod.co.uk',
      name: 'The Catalyst Method',
      publisher: { '@id': 'https://www.thecatalystmethod.co.uk/#organization' },
    },
  ],
}

export default async function HomePage() {
  const posts = (await getRelevantArticles()).slice(0, 3)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="hero hero-home" style={{ paddingBottom: 72 }}>
        <SiteNav />
        <div className="bolts-bg" aria-hidden="true">
          {[1,2,3,4,5,6,7,8].map(n => (
            <svg key={n} className={`bolt b${n}`} viewBox="0 0 18 30">
              <path fill="currentColor" d={BOLT} />
            </svg>
          ))}
        </div>

        <div className="hero-inner">
          <div className="brand-tag">
            <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
            Confidence &amp; Self-Belief for Busy Parents
          </div>

          <h1>Confidence &amp; Calm for Busy Parents Who Feel <em>Stretched Thin.</em></h1>
          <p className="subtitle" style={{ marginBottom: 38 }}>
            For six years after my first was born I was stressed, doubting myself, snapping at my wife and taking it out on the kids. This is what helped me. Start with my free 30 Day Challenge, twenty minutes a day.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <a href={SKOOL_URL} className="cta-btn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
              Start Your Free 30 Day Challenge
            </a>
          </div>

          <div className="input-meta" style={{ marginTop: 28 }}>
            <span className="input-meta-item">Free 30 Day Challenge</span>
            <span className="input-meta-item">For mums and dads</span>
            <span className="input-meta-item">No sales pitch</span>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 24px' }}>

        {/* ── 30 DAY CHALLENGE ── */}
        <div id="challenge" style={{ padding: '76px 0 0', scrollMarginTop: 100 }}>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1.5px solid rgba(255,215,0,0.22)',
            borderRadius: 20,
            padding: '48px 40px',
            textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 40px rgba(255,215,0,0.06)',
          }}>
            <div className="brand-tag" style={{ marginBottom: 22 }}>
              <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
              Free 30 Day Challenge
            </div>
            <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
              Start The Catalyst Method 30 Day Challenge
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.82, maxWidth: 560, margin: '0 auto 32px' }}>
              Twenty minutes a day, every day, for thirty days. It is free, and it runs in my Skool group, with other parents doing it too. Each step comes with a short video and a guide.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <a href={SKOOL_URL} className="cta-btn" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
                Start Your Free 30 Day Challenge
              </a>
            </div>
            <div style={{ marginTop: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 8 }}>
                {[1,2,3,4,5].map(n => (
                  <svg key={n} width="13" viewBox="0 0 24 24" style={{ fill: 'var(--gold)' }} aria-hidden="true">
                    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77l-6.18 3.23L7 14.14 2 9.27l7.1-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,215,0,0.55)', lineHeight: 1.7, maxWidth: 420, margin: '0 auto', fontStyle: 'italic' }}>
                &ldquo;Great content, really helpful to me personally in a time when I felt stuck and low. Can&apos;t thank them enough, and all for free!&rdquo;
              </p>
              <p style={{ fontSize: '0.72rem', color: 'rgba(255,215,0,0.4)', marginTop: 6 }}>
                Stresslessedu Education, Google Review
              </p>
            </div>
          </div>
        </div>

        {/* ── PROBLEM ── */}
        <div style={{ padding: '76px 0 0' }}>
          <div className="brand-tag" style={{ marginBottom: 22 }}>
            <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
            Sound Familiar?
          </div>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Why It All Feels <em>So Heavy Right Now.</em>
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.82, maxWidth: 560, marginBottom: 44 }}>
            Here&apos;s what I actually think is going on, based on my own six stuck years as a parent. Not a diagnosis, just my honest read on it.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { n: '01', title: 'Your Head Never Switches Off', text: 'Every decision, from what is for tea to the school form, gets turned over again and again. I think this is your mind needing to be certain and needing to be right, rather than actually weighing the choice. That need is a feeling you haven’t let go of yet, not a fact about the decision. I had a busy brain I didn’t know how to clear.', href: '/overthinking-and-decision-coaching' },
              { n: '02', title: 'You Doubt Yourself as a Parent', text: 'I think self-doubt is a false reality, a leftover perspective built from old fears rather than evidence about who you are. The feeling that you are getting it all wrong is loud, but loud is not the same as true. You are enough as you are. You start to feel that once you let the doubt go instead of arguing with it.', href: '/overcome-self-doubt-coaching' },
              { n: '03', title: 'You Feel Stuck, Not Lost', text: 'When my kids were small, the meditation and everything that kept me steady was the first thing to go. Stuck followed. Small feelings I never let go of stacked up until they were running the show. That is a full life, not a flaw in you, and drift is reversible.', href: '/self-belief-coaching' },
            ].map(c => (
              <div key={c.n} style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 14, padding: '28px 22px' }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 14 }}>{c.n}</div>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.92rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 10, lineHeight: 1.2 }}>{c.title}</div>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.78, marginBottom: 14 }}>{c.text}</p>
                <Link href={c.href} style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 700, textDecoration: 'none' }}>Read more →</Link>
              </div>
            ))}
          </div>
        </div>

        {/* ── PARENT HUB (shows once published) ── */}
        {PARENT_HUB && (
          <div style={{ padding: '40px 0 0' }}>
            <Link href={`/blog/${PARENT_HUB.slug}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit', background: 'rgba(255,215,0,0.06)', border: '1.5px solid rgba(255,215,0,0.32)', borderRadius: 14, padding: '24px 22px' }}>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10 }}>Start here if you&apos;re a parent</div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.3, marginBottom: 8 }}>{PARENT_HUB.title}</div>
              <span style={{ fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 700 }}>Read it →</span>
            </Link>
          </div>
        )}

        {/* ── FLAGSHIP: 3 BOOKS ── */}
        <div style={{ padding: '76px 0 0' }}>
          <Link
            href="/blog/3-books-that-changed-my-life"
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              position: 'relative',
              background: 'linear-gradient(135deg, rgba(0,43,69,0.95), rgba(0,60,95,0.7))',
              border: '1.5px solid rgba(255,215,0,0.45)',
              borderRadius: 22,
              padding: '4px',
              boxShadow: '0 24px 70px rgba(0,0,0,0.45), 0 0 60px rgba(255,215,0,0.14)',
            }}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 260px) 1fr',
              gap: 32,
              alignItems: 'center',
              padding: '32px',
            }}
            className="flagship-grid"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/3-books-changed-my-life.jpg"
                alt="3 Books That Pulled Me Out of Feeling Stuck"
                style={{ width: '100%', borderRadius: 14, display: 'block', boxShadow: '0 12px 32px rgba(0,0,0,0.4)' }}
              />
              <div>
                <div className="brand-tag" style={{ marginBottom: 16 }}>
                  <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
                  Where It Actually Started
                </div>
                <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.4rem,3vw,1.9rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 14 }}>
                  3 Books That Pulled Me Out of Feeling Stuck.
                </h2>
                <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.62)', lineHeight: 1.82, marginBottom: 18 }}>
                  Six years stuck, low mood, going through the motions. Three books changed how I see everything: <strong style={{ color: '#fff' }}>Letting Go</strong>, <strong style={{ color: '#fff' }}>Truth vs Falsehood</strong>, and <strong style={{ color: '#fff' }}>The 5am Club</strong>. Everything on this site comes from what they taught me.
                </p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--gold)', fontWeight: 800, fontFamily: "'Montserrat',sans-serif" }}>
                  Read the Full Story
                  <svg width="12" viewBox="0 0 18 30" style={{ fill: 'var(--gold)' }}><path d={BOLT} /></svg>
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* ── ABOUT ME ── */}
        <div style={{ padding: '76px 0 0' }}>
          <BioBlock reason="When my kids were small I got stuck. Stressed, low, short with the people I love. Meditation, letting go and a few positive daily habits got it sorted, and I&apos;m still doing the work. This site is what came out of it. Free, always, because giving this away is part of my own journey too." />
        </div>

        {/* ── HOW I CAN HELP ── */}
        <div style={{ padding: '76px 0 0' }}>
          <div className="brand-tag" style={{ marginBottom: 22 }}>
            <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
            How I Can Help
          </div>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Two Ways to <em>Get Started.</em>
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.82, maxWidth: 560, marginBottom: 44 }}>
            No products to buy and no pressure. Start the free challenge with other parents, or just send me a message.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
            <div style={{ background: 'rgba(255,215,0,0.06)', border: '1.5px solid rgba(255,215,0,0.32)', borderRadius: 18, padding: '34px 30px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10 }}>Free</div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '1.4rem', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>The 30 Day Challenge</div>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.78, marginBottom: 20 }}>
                One small thing every day for thirty days, in my free Skool group, built for busy parents. Practical steps you can use the same day, not theory.
              </p>
              <ul style={{ listStyle: 'none', margin: '0 0 26px', padding: 0, flex: 1 }}>
                {['Twenty minutes a day', 'A short video and guide for each step', 'Free, with no sales pitch, ever'].map(f => (
                  <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.84rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5, padding: '7px 0' }}>
                    <svg width="11" viewBox="0 0 18 30" style={{ fill: 'var(--gold)', flexShrink: 0, marginTop: 3 }}><path d={BOLT} /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href={SKOOL_URL} className="cta-btn" style={{ width: '100%', justifyContent: 'center' }} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
                Start Your Free 30 Day Challenge
              </a>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.12)', borderRadius: 18, padding: '34px 30px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>Direct</div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: '1.4rem', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Talk It Through With Me</div>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.78, marginBottom: 20 }}>
                If you&apos;d rather not join anything, send me a message and I&apos;ll reply myself, usually within one business day. Already in the Skool group? DM me there.
              </p>
              <ul style={{ listStyle: 'none', margin: '0 0 26px', padding: 0, flex: 1 }}>
                {['A real reply, not a funnel', 'We figure out what’s actually blocking you', 'No pressure, no obligation'].map(f => (
                  <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.84rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5, padding: '7px 0' }}>
                    <svg width="11" viewBox="0 0 18 30" style={{ fill: 'var(--gold)', flexShrink: 0, marginTop: 3 }}><path d={BOLT} /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" style={{ fontSize: '0.88rem', color: 'var(--gold)', fontWeight: 700, textDecoration: 'none', textAlign: 'center' }}>
                Send me a message →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── BLOG ── */}
      {posts.length > 0 && (
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
            <div>
              <div className="brand-tag" style={{ marginBottom: 18 }}>
                <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
                From the Blog
              </div>
              <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 'clamp(1.5rem,3.5vw,2.3rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                Free Confidence &amp; <em>Self-Belief Guides.</em>
              </h2>
            </div>
            <Link href="/blog" style={{ fontSize: '0.85rem', color: 'var(--gold)', fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>View all articles →</Link>
          </div>

          <div className="blog-grid">
            {posts.map(article => (
              <Link key={article.slug} href={`/blog/${article.slug}`} className="blog-card">
                {article.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="blog-card-img" src={article.image} alt={article.title} />
                )}
                <div className="blog-card-body">
                  {article.category && <div className="blog-card-category">{article.category}</div>}
                  <div className="blog-card-title">{article.title}</div>
                  {article.description && <div className="blog-card-excerpt">{article.description}</div>}
                  <div className="blog-card-meta">
                    {article.readingTime && `${article.readingTime} min read`}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ── FINAL CTA ── */}
      <div style={{ padding: '76px 24px 100px', background: 'radial-gradient(ellipse at 50% 100%, rgba(0,85,133,0.25) 0%, transparent 65%)' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <div className="cta-block" style={{ marginTop: 0 }}>
            <svg className="cta-bolt-l" viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
            <svg className="cta-bolt-r" viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
            <div className="cta-block-inner" style={{ textAlign: 'center' }}>
              <div className="brand-tag" style={{ marginBottom: 20 }}>
                <svg viewBox="0 0 18 30"><path fill="currentColor" d={BOLT} /></svg>
                Ready When You Are
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem,3.5vw,2.1rem)' }}>
                Start With Twenty Minutes.<br />See Where It Takes You.
              </h2>
              <p>
                No product to buy, no funnel to sit through. Just free, practical help, and a real person to talk to when you want one.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
                <a href={SKOOL_URL} className="cta-btn" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 18 30" aria-hidden="true"><path d={BOLT} /></svg>
                  Start Your Free 30 Day Challenge
                </a>
              </div>
              <p style={{ fontSize: '0.85rem', marginTop: 18, marginBottom: 0 }}>
                Rather just send me a message? <Link href="/contact" style={{ color: 'var(--gold)', fontWeight: 600, textDecoration: 'none' }}>I reply myself →</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
