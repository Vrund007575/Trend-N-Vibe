export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#050505', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Top row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 40, marginBottom: 60, flexWrap: 'wrap' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, color: '#c8ff00', letterSpacing: 1 }}>TREND</span>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, color: '#f5f5f5', letterSpacing: 1 }}> N </span>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, color: '#ff2d78', letterSpacing: 1 }}>VIBE</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.4)', lineHeight: 1.7, maxWidth: 260, marginBottom: 24 }}>
              Drop-culture fashion for the generation that moves faster than trends. Wear your truth.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 12 }}>
              {['IG', 'TK', 'TW', 'YT'].map(s => (
                <button key={s} style={{
                  width: 36, height: 36, border: '1px solid rgba(255,255,255,0.12)',
                  background: 'transparent', color: 'rgba(245,245,245,0.5)',
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11,
                  cursor: 'pointer', letterSpacing: 0.5, transition: 'all 0.15s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8ff00'; e.currentTarget.style.color = '#c8ff00' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(245,245,245,0.5)' }}
                >{s}</button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Shop', links: ['New Drops', 'Men', 'Women', 'Collaborations', 'Sale'] },
            { title: 'Info', links: ['About Us', 'Sustainability', 'Size Guide', 'Careers'] },
            { title: 'Support', links: ['FAQ', 'Shipping & Returns', 'Track Order', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#f5f5f5', marginBottom: 20 }}>{col.title}</h4>
              <ul style={{ listStyle: 'none' }}>
                {col.links.map(link => (
                  <li key={link} style={{ marginBottom: 10 }}>
                    <a href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.4)', textDecoration: 'none', transition: 'color 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#c8ff00')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,245,245,0.4)')}
                    >{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Ticker */}
        <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '12px 0', marginBottom: 32 }}>
          <div style={{ display: 'flex', gap: 48, animation: 'none', whiteSpace: 'nowrap' }}>
            {Array(6).fill(null).map((_, i) => (
              <span key={i} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(245,245,245,0.2)' }}>
                FREE SHIPPING OVER $80 &nbsp; ✦ &nbsp; NEW DROPS EVERY FRIDAY &nbsp; ✦ &nbsp; 30-DAY RETURNS &nbsp; ✦
              </span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(245,245,245,0.25)' }}>© 2025 Trend N Vibe. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map(l => (
              <a key={l} href="#" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.25)', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
