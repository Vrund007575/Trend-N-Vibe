import { useState } from 'react'
import type { CartItem } from '../App'
import ProductDetailModal from './ProductDetailModal'

interface Props {
  addToCart: (item: Omit<CartItem, 'qty'>) => void
  onNavigate?: (path?: string) => void
}

// Prices converted to Indian Rupee (approx. 1 USD = 83 INR)
const products = [
  { id: 1, name: 'Phantom Cargo Pants', price: 7387, originalPrice: 9960, badge: 'Bestseller', img: 'https://images.unsplash.com/photo-1574427797991-b086946fa9e7?w=600&h=720&fit=crop&auto=format', alt: 'Cargo pants street fashion', sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'Ultra-versatile cargo pants with multiple pockets for a streetwear look. Built for comfort, durability, and everyday styling.' },
  { id: 2, name: 'Eclipse Oversized Tee', price: 3735, originalPrice: null, badge: 'New', img: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&h=720&fit=crop&auto=format', alt: 'Oversized hoodie urban', sizes: ['XS', 'S', 'M', 'L'], description: 'A relaxed oversized tee made for effortless layering. The soft cotton blend keeps it breathable and easy to style.' },
  { id: 3, name: 'Rebel Bomber Jacket', price: 12367, originalPrice: 16600, badge: 'Limited', img: 'https://images.unsplash.com/photo-1507553532144-b9df5e38c8d1?w=600&h=720&fit=crop&auto=format', alt: 'Bomber jacket couple', sizes: ['S', 'M', 'L', 'XL'], description: 'A statement bomber jacket with a polished silhouette and premium finish. Great for cool evenings and elevated casual outfits.' },
  { id: 4, name: 'Signal Crop Hoodie', price: 6225, originalPrice: null, badge: '', img: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=600&h=720&fit=crop&auto=format', alt: 'Woman in park streetwear', sizes: ['XS', 'S', 'M', 'L'], description: 'A trendy cropped hoodie with a cozy fleece interior and flattering fit. Pair it with high-waisted bottoms for a chic look.' },
]

function ProductCard({ product, addToCart, onSelectProduct }: { product: typeof products[0]; addToCart: Props['addToCart']; onSelectProduct: (product: typeof products[0]) => void }) {
  const [selectedSize, setSelectedSize] = useState('')
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (!selectedSize) return
    addToCart({ id: product.id, name: product.name, price: product.price, size: selectedSize, image: product.img })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div style={{ backgroundColor: '#111', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
      onMouseEnter={e => {
        const img = e.currentTarget.querySelector('.prod-img') as HTMLElement
        if (img) img.style.transform = 'scale(1.04)'
      }}
      onMouseLeave={e => {
        const img = e.currentTarget.querySelector('.prod-img') as HTMLElement
        if (img) img.style.transform = 'scale(1)'
      }}
    >
      {/* Image */}
      <div
        onClick={() => onSelectProduct(product)}
        style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#1a1a1a', aspectRatio: '5/6', cursor: 'pointer' }}
      >
        <img className="prod-img" src={product.img} alt={product.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }} />
        {product.badge && (
          <div style={{ position: 'absolute', top: 14, left: 14, padding: '3px 10px', background: product.badge === 'Limited' ? '#ff2d78' : product.badge === 'Bestseller' ? '#c8ff00' : '#f5f5f5', color: '#080808', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>{product.badge}</div>
        )}
        <div style={{ position: 'absolute', left: 10, bottom: 10, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 8px', fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, borderRadius: 4 }}>{product.name}</div>
      </div>

      {/* Info */}
      <div style={{ padding: '16px 16px 20px' }}>
        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 18, color: '#f5f5f5', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{product.name}</h3>
        <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', marginBottom: 14 }}>
          <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 20, color: '#c8ff00' }}>₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.35)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>}
        </div>

        {/* Sizes */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
          {product.sizes.map(s => (
            <button key={s} onClick={() => setSelectedSize(s)} style={{
              width: 36, height: 36, border: selectedSize === s ? '1px solid #c8ff00' : '1px solid rgba(245,245,245,0.15)',
              background: selectedSize === s ? '#c8ff00' : 'transparent',
              color: selectedSize === s ? '#080808' : 'rgba(245,245,245,0.6)',
              fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 12, cursor: 'pointer',
              transition: 'all 0.15s', letterSpacing: 0.5,
            }}>{s}</button>
          ))}
        </div>

        <button onClick={handleAdd} style={{
          width: '100%', padding: '12px 0',
          background: added ? '#22c55e' : selectedSize ? '#c8ff00' : 'rgba(200,255,0,0.15)',
          color: added ? '#fff' : selectedSize ? '#080808' : 'rgba(200,255,0,0.4)',
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
          fontSize: 14, letterSpacing: 2, textTransform: 'uppercase',
          border: 'none', cursor: selectedSize ? 'pointer' : 'default',
          transition: 'all 0.2s',
        }}>
          {added ? '✓ Added' : selectedSize ? 'Add to Cart' : 'Select Size'}
        </button>
      </div>
    </div>
  )
}

export default function FeaturedProducts({ addToCart, onNavigate }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)

  return (
    <>
    <section id="products" style={{ padding: '80px 24px', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#ff2d78', marginBottom: 8 }}>Just Dropped</p>
          <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(36px, 5vw, 60px)', color: '#f5f5f5', textTransform: 'uppercase', lineHeight: 1 }}>Featured Fits</h2>
        </div>
        <a href="/shop" onClick={e => { e.preventDefault(); onNavigate?.('/shop') }} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2, color: 'rgba(245,245,245,0.5)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(245,245,245,0.2)', paddingBottom: 2 }}>All Products</a>
      </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
        {products.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} onSelectProduct={setSelectedProduct} />)}
      </div>
    </section>

    <ProductDetailModal
      product={selectedProduct}
      onClose={() => setSelectedProduct(null)}
      addToCart={addToCart}
    />
    </>
  )
}
