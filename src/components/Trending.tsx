import { useState } from 'react'
import type { CartItem } from '../App'

interface Props {
  addToCart: (item: Omit<CartItem, 'qty'>) => void
}

// Prices converted to Indian Rupee (approx. 1 USD = 83 INR)
const trending = [
  { id: 10, name: 'Static Joggers', price: 5644, img: 'https://images.unsplash.com/photo-1685328403755-de1d57e12e63?w=500&h=600&fit=crop&auto=format', alt: 'Joggers street style', tag: '#joggers', sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 11, name: 'Void Graphic Tee', price: 3486, img: 'https://images.unsplash.com/photo-1563879749063-046655493341?w=500&h=600&fit=crop&auto=format', alt: 'Graphic tee with bucket hat', tag: '#graphictee', sizes: ['XS', 'S', 'M', 'L'] },
  { id: 12, name: "Haze Puffer Vest", price: 7885, img: 'https://images.unsplash.com/photo-1624353656309-8be1a6c457be?w=500&h=600&fit=crop&auto=format', alt: 'Street fashion outfit', tag: '#puffer', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 13, name: 'Raw Denim Jacket', price: 10375, img: 'https://images.unsplash.com/photo-1559697242-a465f2578a95?w=500&h=600&fit=crop&auto=format', alt: 'Denim street fashion', tag: '#denim', sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { id: 14, name: 'Smoke Ribbed Set', price: 6806, img: 'https://images.unsplash.com/photo-1534404483017-8743b4e935cd?w=500&h=600&fit=crop&auto=format', alt: 'Ribbed matching set', tag: '#matchingset', sizes: ['XS', 'S', 'M'] },
  { id: 15, name: 'Glitch Cargo Shorts', price: 4814, img: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=500&h=600&fit=crop&auto=format', alt: 'Street style cargo shorts', tag: '#cargo', sizes: ['S', 'M', 'L', 'XL'] },
]

export default function Trending({ addToCart }: Props) {
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({})
  const [added, setAdded] = useState<Record<number, boolean>>({})

  const handleAdd = (p: typeof trending[0]) => {
    const size = selectedSizes[p.id]
    if (!size) return
    addToCart({ id: p.id, name: p.name, price: p.price, size, image: p.img })
    setAdded(prev => ({ ...prev, [p.id]: true }))
    setTimeout(() => setAdded(prev => ({ ...prev, [p.id]: false })), 1500)
  }

  return (
    <section style={{ padding: '80px 24px', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 40 }}>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#c8ff00', marginBottom: 8 }}>What's Hot Right Now</p>
        <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(36px, 5vw, 60px)', color: '#f5f5f5', textTransform: 'uppercase', lineHeight: 1 }}>Trending Now</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {trending.map(p => (
          <div key={p.id} style={{ position: 'relative', backgroundColor: '#0e0e0e', overflow: 'hidden' }}
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('.t-img') as HTMLElement
              if (img) img.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('.t-img') as HTMLElement
              if (img) img.style.transform = 'scale(1)'
            }}
          >
            <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#1a1a1a', aspectRatio: '5/6' }}>
              <img className="t-img" src={p.img} alt={p.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }} />
              <div style={{ position: 'absolute', bottom: 10, left: 10, padding: '2px 8px', background: 'rgba(8,8,8,0.8)', fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, color: '#c8ff00', letterSpacing: 1 }}>{p.tag}</div>
              <div style={{ position: 'absolute', right: 10, bottom: 10, padding: '4px 8px', background: 'rgba(0,0,0,0.6)', color: '#fff', fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, borderRadius: 4 }}>{p.name}</div>
            </div>
            <div style={{ padding: '14px 14px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, color: '#f5f5f5', textTransform: 'uppercase' }}>{p.name}</h3>
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 17, color: '#c8ff00' }}>₹{p.price.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', gap: 5, marginBottom: 12, flexWrap: 'wrap' }}>
                {p.sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSizes(prev => ({ ...prev, [p.id]: s }))} style={{
                    width: 30, height: 30, border: selectedSizes[p.id] === s ? '1px solid #c8ff00' : '1px solid rgba(245,245,245,0.12)',
                    background: selectedSizes[p.id] === s ? '#c8ff00' : 'transparent',
                    color: selectedSizes[p.id] === s ? '#080808' : 'rgba(245,245,245,0.5)',
                    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 11, cursor: 'pointer', transition: 'all 0.15s',
                  }}>{s}</button>
                ))}
              </div>
              <button onClick={() => handleAdd(p)} style={{
                width: '100%', padding: '10px 0',
                background: added[p.id] ? '#22c55e' : selectedSizes[p.id] ? '#c8ff00' : 'transparent',
                color: added[p.id] ? '#fff' : selectedSizes[p.id] ? '#080808' : 'rgba(200,255,0,0.3)',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                fontSize: 13, letterSpacing: 2, textTransform: 'uppercase',
                border: selectedSizes[p.id] ? 'none' : '1px solid rgba(200,255,0,0.15)', cursor: selectedSizes[p.id] ? 'pointer' : 'default',
                transition: 'all 0.2s',
              }}>
                {added[p.id] ? '✓ Added' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
