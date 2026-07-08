interface HeroProps {
  onShop: (category?: string) => void
}

export default function Hero({ onShop }: HeroProps) {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', paddingTop: 64 }}>
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: '#111' }}>
        <img
          src="https://images.unsplash.com/photo-1721637635502-b0abaaa75edb?w=1600&h=900&fit=crop&auto=format"
          alt="Woman with skateboard in streetwear"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', opacity: 0.65 }}
        />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #080808 0%, rgba(8,8,8,0.5) 40%, transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,8,0.7) 0%, transparent 60%)' }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', maxWidth: 1400, margin: '0 auto', padding: '0 24px 80px', width: '100%' }}>
        {/* Tag */}
        <div style={{ marginBottom: 20 }}>
          <span style={{
            display: 'inline-block', padding: '4px 12px',
            background: '#c8ff00', color: '#080808',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
          }}>SS 2025 Drop</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: 'clamp(56px, 11vw, 140px)',
          lineHeight: 0.92, color: '#f5f5f5',
          textTransform: 'uppercase', letterSpacing: -1,
          maxWidth: 800, marginBottom: 24,
        }}>
          YOUR<br />
          <span style={{ color: '#c8ff00', WebkitTextStroke: '0px' }}>VIBE</span><br />
          YOUR<br />
          RULES
        </h1>

        {/* Subtext */}
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 300,
          color: 'rgba(245,245,245,0.65)', maxWidth: 420, lineHeight: 1.6, marginBottom: 40,
        }}>
          Drop-culture essentials. Street-ready fits. Built for those who set the tone, not follow it.
        </p>

        {/* CTA */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <button onClick={() => onShop('men')} style={{
            padding: '16px 40px',
            background: '#c8ff00', color: '#080808',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: 16, letterSpacing: 2, textTransform: 'uppercase',
            border: 'none', cursor: 'pointer',
            transition: 'transform 0.15s, background 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >Shop the Drop</button>

          <button style={{
            padding: '16px 40px',
            background: 'transparent', color: '#f5f5f5',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: 16, letterSpacing: 2, textTransform: 'uppercase',
            border: '1px solid rgba(245,245,245,0.3)', cursor: 'pointer',
            transition: 'border-color 0.15s, color 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff2d78'; e.currentTarget.style.color = '#ff2d78' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,245,245,0.3)'; e.currentTarget.style.color = '#f5f5f5' }}
          >Explore Collab</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 48, marginTop: 64 }}>
          {[['12K+', 'Happy Customers'], ['200+', 'Unique Pieces'], ['48hr', 'Fast Delivery']].map(([num, label]) => (
            <div key={num}>
              <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 28, color: '#c8ff00' }}>{num}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.5)', letterSpacing: 1, textTransform: 'uppercase' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Side label */}
      <div style={{
        position: 'absolute', right: 32, top: '50%', transform: 'translateY(-50%) rotate(90deg)',
        fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 600,
        color: 'rgba(245,245,245,0.3)', letterSpacing: 4, textTransform: 'uppercase',
      }}>Trend N Vibe &nbsp; / &nbsp; SS 2025</div>
    </section>
  )
}
