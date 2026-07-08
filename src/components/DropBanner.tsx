import { useState, useEffect } from 'react'

export default function DropBanner() {
  const [time, setTime] = useState({ h: 11, m: 43, s: 22 })

  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        s -= 1
        if (s < 0) { s = 59; m -= 1 }
        if (m < 0) { m = 59; h -= 1 }
        if (h < 0) { h = 0; m = 0; s = 0 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section style={{
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, #0f1a00 0%, #080808 50%, #1a000d 100%)',
      borderTop: '1px solid rgba(200,255,0,0.1)', borderBottom: '1px solid rgba(200,255,0,0.1)',
    }}>
      {/* Background text */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(80px, 15vw, 200px)', color: 'rgba(200,255,0,0.03)', whiteSpace: 'nowrap', letterSpacing: 10, textTransform: 'uppercase' }}>
          &nbsp;DROP INCOMING &nbsp; DROP INCOMING &nbsp; DROP INCOMING
        </div>
      </div>

      <div style={{ position: 'relative', maxWidth: 1400, margin: '0 auto', padding: '80px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '4px 12px', background: '#ff2d78', color: '#fff', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20 }}>Limited Drop</span>
          <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(40px, 6vw, 80px)', color: '#f5f5f5', textTransform: 'uppercase', lineHeight: 0.95, marginBottom: 20 }}>
            NEON<br />
            <span style={{ color: '#c8ff00' }}>AURA</span><br />
            COLLAB
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: 'rgba(245,245,245,0.55)', lineHeight: 1.7, maxWidth: 380, marginBottom: 32 }}>
            The Neon Aura collaboration drops once. 32 pieces only. Handcrafted details, zero restocks.
          </p>
          <button style={{
            padding: '14px 36px', background: '#c8ff00', color: '#080808',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            fontSize: 15, letterSpacing: 2, textTransform: 'uppercase',
            border: 'none', cursor: 'pointer',
            transition: 'transform 0.15s',
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >Notify Me</button>
        </div>

        {/* Countdown */}
        <div>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(245,245,245,0.4)', marginBottom: 24 }}>Drop Countdown</p>
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            {[['Hours', pad(time.h)], ['Minutes', pad(time.m)], ['Seconds', pad(time.s)]].map(([label, val]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: "'Anton', sans-serif", fontSize: 'clamp(48px, 7vw, 88px)',
                  color: '#c8ff00', lineHeight: 1, letterSpacing: 2,
                  minWidth: 100, textAlign: 'center',
                  borderBottom: '1px solid rgba(200,255,0,0.2)', paddingBottom: 8,
                }}>{val}</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.3)', letterSpacing: 3, textTransform: 'uppercase', marginTop: 8 }}>{label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, padding: '20px', border: '1px solid rgba(200,255,0,0.12)', backgroundColor: 'rgba(200,255,0,0.03)' }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.5)', marginBottom: 12 }}>Get early access — drop your email</p>
            <div style={{ display: 'flex', gap: 0 }}>
              <input type="email" placeholder="your@email.com" style={{
                flex: 1, padding: '12px 16px', background: 'rgba(245,245,245,0.06)',
                border: '1px solid rgba(245,245,245,0.1)', borderRight: 'none',
                color: '#f5f5f5', fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                outline: 'none',
              }} />
              <button style={{
                padding: '12px 20px', background: '#c8ff00', color: '#080808',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: 13, letterSpacing: 2, textTransform: 'uppercase',
                border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              }}>Notify</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
