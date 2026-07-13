import { useState } from 'react'
import type { CartItem } from '../App'

interface ProductDetailModalProps {
  product: {
    id: number
    name: string
    price: number
    img: string
    alt: string
    sizes: string[]
    description: string
  } | null
  onClose: () => void
  addToCart: (item: Omit<CartItem, 'qty'>) => void
}

export default function ProductDetailModal({ product, onClose, addToCart }: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('')
  const [added, setAdded] = useState(false)

  if (!product) return null

  const handleAdd = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }
    addToCart({ id: product.id, name: product.name, price: product.price, size: selectedSize, image: product.img })
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      onClose()
    }, 1500)
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px',
    }}>
      <div style={{
        backgroundColor: '#0e0e0e',
        borderRadius: '8px',
        maxWidth: '900px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      }}>
        {/* Image Section */}
        <div style={{
          position: 'relative',
          backgroundColor: '#1a1a1a',
          aspectRatio: '3/4',
        }}>
          <img
            src={product.img}
            alt={product.alt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        {/* Details Section */}
        <div style={{
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: '#c8ff00',
              border: 'none',
              width: '40px',
              height: '40px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#080808',
              fontWeight: 'bold',
            }}
          >
            ×
          </button>

          <div>
            {/* Product Name */}
            <h2 style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: '28px',
              color: '#f5f5f5',
              textTransform: 'uppercase',
              marginBottom: '12px',
              marginTop: '20px',
            }}>
              {product.name}
            </h2>

            {/* Price */}
            <div style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: '24px',
              color: '#c8ff00',
              marginBottom: '24px',
            }}>
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            {/* Description */}
            <div style={{
              backgroundColor: '#1a1a1a',
              padding: '16px',
              borderRadius: '6px',
              marginBottom: '24px',
              borderLeft: '3px solid #c8ff00',
            }}>
              <p style={{
                color: '#d0d0d0',
                lineHeight: '1.6',
                fontSize: '14px',
                margin: 0,
              }}>
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                color: '#f5f5f5',
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '12px',
                fontWeight: 700,
              }}>
                Select Size
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width: '45px',
                      height: '45px',
                      border: selectedSize === size ? '2px solid #c8ff00' : '1px solid rgba(255,255,255,0.2)',
                      background: selectedSize === size ? '#c8ff00' : '#1a1a1a',
                      color: selectedSize === size ? '#080808' : '#f5f5f5',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '14px',
                      borderRadius: '4px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAdd}
            style={{
              width: '100%',
              padding: '14px',
              background: added ? '#4caf50' : '#c8ff00',
              color: added ? '#fff' : '#080808',
              border: 'none',
              fontSize: '14px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
            }}
          >
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
