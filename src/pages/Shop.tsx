import { useState } from 'react'
import type { CartItem } from '../App'
import Men from './Men'
import Women from './Women'
import Hoodies from './Hoodies'
import Collab from './Collab'

interface Props {
  addToCart: (item: Omit<CartItem, 'qty'>) => void
}

export default function Shop({ addToCart }: Props) {
  return (
    <section id="shop" style={{ padding: '40px 24px', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#ff2d78', marginBottom: 8 }}>Shop</p>
        <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(28px, 4vw, 48px)', color: '#f5f5f5', textTransform: 'uppercase', lineHeight: 1 }}>Shop By Category</h2>
      </div>

      <Men addToCart={addToCart} />
      <Women addToCart={addToCart} />
      <Hoodies addToCart={addToCart} />
      <Collab addToCart={addToCart} />
    </section>
  )
}
