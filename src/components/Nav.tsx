import { useState } from 'react'

interface NavProps {
  cartCount: number
  onCartOpen: () => void
  onNavigate?: (path?: string) => void
}

export default function Nav({ cartCount, onCartOpen, onNavigate }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = ['Home', 'New Drops', 'Men', 'Women', 'Hoodies', 'Collab', 'Sale']

  const toPath = (label: string) => {
    if (label === 'Home') return '/'
    if (label === 'Men') return '/men'
    if (label === 'Women') return '/women'
    if (label === 'Hoodies') return '/hoodies'
    if (label === 'Collab') return '/collab'
    if (label === 'New Drops') return '/shop'
    return '#'
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      backgroundColor: 'rgba(8,8,8,0.92)',
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate?.('/') }} style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 2 }}>
          <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#c8ff00', letterSpacing: 1 }}>TREND</span>
          <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#f5f5f5', letterSpacing: 1 }}> N </span>
          <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#ff2d78', letterSpacing: 1 }}>VIBE</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }} className="hidden-mobile">
          {navItems.map(link => (
            <a key={link} href={toPath(link)} onClick={(e) => { if (link !== 'Sale') { e.preventDefault(); onNavigate?.(toPath(link)) } }} style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 15,
              color: link === 'Sale' ? '#ff2d78' : 'rgba(245,245,245,0.7)',
              textDecoration: 'none', letterSpacing: 1, textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => { if (link !== 'Sale') (e.target as HTMLElement).style.color = '#c8ff00' }}
              onMouseLeave={e => { if (link !== 'Sale') (e.target as HTMLElement).style.color = 'rgba(245,245,245,0.7)' }}
            >{link}</a>
          ))}
        </div>

        {/* Right icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.7)', padding: 4 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button onClick={onCartOpen} style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.7)', padding: 4 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: -4, right: -4,
                width: 16, height: 16, borderRadius: '50%',
                background: '#c8ff00', color: '#080808',
                fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'DM Sans', sans-serif",
              }}>{cartCount}</span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.7)', padding: 4, display: 'none' }}
            className="show-mobile"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {navItems.map(link => (
            <a key={link} href={toPath(link)} onClick={(e) => { if (link !== 'Sale') { e.preventDefault(); onNavigate?.(toPath(link)) } }} style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 18,
              color: link === 'Sale' ? '#ff2d78' : '#f5f5f5',
              textDecoration: 'none', letterSpacing: 1, textTransform: 'uppercase',
            }}>{link}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
