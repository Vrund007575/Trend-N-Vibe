import type { CartItem } from '../App'
import { products } from '../data/products'
import { useState } from 'react'
import ProductDetailModal from '../components/ProductDetailModal'

interface Props { addToCart: (item: Omit<CartItem, 'qty'>) => void }

export default function Men({ addToCart }: Props) {
  const men = products.filter(p => p.category === 'men')
  const [selectedSize, setSelectedSize] = useState<Record<number, string>>({})
  const [selectedProduct, setSelectedProduct] = useState<typeof men[0] | null>(null)

  return (
    <>
      <section id="men" style={{ marginTop: 40, marginBottom: 40 }}>
        <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#f5f5f5', textTransform: 'uppercase', marginBottom: 16 }}>Men</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {men.map(p => (
            <div key={p.id} style={{ backgroundColor: '#0e0e0e', overflow: 'hidden' }}>
              <div style={{ aspectRatio: '5/6', backgroundColor: '#1a1a1a', position: 'relative', overflow: 'hidden', cursor: 'pointer' }} onClick={() => setSelectedProduct(p)}>
                <img src={p.img} alt={p.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', left: 8, bottom: 8, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 8px', fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, borderRadius: 4 }}>{p.name}</div>
              </div>
              <div style={{ padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, color: '#f5f5f5' }}>{p.name}</div>
                  <div style={{ fontFamily: "'Anton', sans-serif", color: '#c8ff00' }}>₹{p.price.toLocaleString('en-IN')}</div>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  {p.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(prev => ({ ...prev, [p.id]: s }))} style={{ width: 30, height: 30, border: selectedSize[p.id] === s ? '1px solid #c8ff00' : '1px solid rgba(255,255,255,0.06)', background: selectedSize[p.id] === s ? '#c8ff00' : 'transparent', color: selectedSize[p.id] === s ? '#080808' : '#f5f5f5' }}>{s}</button>
                  ))}
                </div>
                <button onClick={() => selectedSize[p.id] && addToCart({ id: p.id, name: p.name, price: p.price, size: selectedSize[p.id], image: p.img })} style={{ marginTop: 10, width: '100%', padding: '10px 0', background: '#c8ff00', color: '#080808', border: 'none' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} addToCart={addToCart} />
    </>
  )
}
