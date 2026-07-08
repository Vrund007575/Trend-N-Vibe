import type { CartItem } from '../App'

interface Props {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onRemove: (id: number, size: string) => void
}

export default function Cart({ open, onClose, items, onRemove }: Props) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <>
      {/* Backdrop */}
      {open && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 200, backdropFilter: 'blur(4px)' }} />}

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 201,
        width: 380, maxWidth: '100vw',
        backgroundColor: '#0e0e0e', borderLeft: '1px solid rgba(255,255,255,0.07)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#f5f5f5', textTransform: 'uppercase' }}>Your Cart</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(245,245,245,0.4)' }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.5)', padding: 4 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: 80 }}>
              <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 40, color: 'rgba(200,255,0,0.15)', marginBottom: 16 }}>EMPTY</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.3)' }}>Your cart is empty. Go add some vibes!</p>
            </div>
          ) : items.map(item => (
            <div key={`${item.id}-${item.size}`} style={{ display: 'flex', gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: 72, height: 88, backgroundColor: '#1a1a1a', flexShrink: 0, overflow: 'hidden' }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, color: '#f5f5f5', textTransform: 'uppercase', marginBottom: 4 }}>{item.name}</h4>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.4)', marginBottom: 8 }}>Size: {item.size} &nbsp;·&nbsp; Qty: {item.qty}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 18, color: '#c8ff00' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                  <button onClick={() => onRemove(item.id, item.size)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.3)', fontFamily: "'DM Sans', sans-serif", fontSize: 12, textDecoration: 'underline' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)' }}>Total</span>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, color: '#c8ff00' }}>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <button style={{
              width: '100%', padding: '16px 0',
              background: '#c8ff00', color: '#080808',
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
              fontSize: 16, letterSpacing: 2, textTransform: 'uppercase',
              border: 'none', cursor: 'pointer', marginBottom: 10,
              transition: 'transform 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >Checkout Now</button>
            <button onClick={onClose} style={{ width: '100%', padding: '12px 0', background: 'transparent', color: 'rgba(245,245,245,0.4)', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>Continue Shopping</button>
          </div>
        )}
      </div>
    </>
  )
}
