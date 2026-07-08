import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Categories from './components/Categories'
import FeaturedProducts from './components/FeaturedProducts'
import DropBanner from './components/DropBanner'
import Trending from './components/Trending'
import Shop from './pages/Shop'
import Men from './pages/Men'
import Women from './pages/Women'
import Hoodies from './pages/Hoodies'
import Collab from './pages/Collab'
import Footer from './components/Footer'
import Cart from './components/Cart'

export interface CartItem {
  id: number
  name: string
  price: number
  size: string
  image: string
  qty: number
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = (item: Omit<CartItem, 'qty'>) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === item.id && i.size === item.size)
      if (exists) return prev.map(i => i.id === item.id && i.size === item.size ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...item, qty: 1 }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (id: number, size: string) => {
    setCartItems(prev => prev.filter(i => !(i.id === id && i.size === size)))
  }

  const totalItems = cartItems.reduce((s, i) => s + i.qty, 0)

  const [route, setRoute] = useState(window.location.pathname || '/')

  const navigate = (path?: string) => {
    const to = path || '/'
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to)
    }
    setRoute(to)
  }

  // listen to back/forward
  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <div style={{ backgroundColor: '#080808', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      <Nav cartCount={totalItems} onCartOpen={() => setCartOpen(true)} onNavigate={navigate} />

      {route === '/' && (
        <>
          <Hero onShop={(category) => navigate(category ? `/${category}` : '/shop')} />
          <Categories onNavigate={navigate} />
          <FeaturedProducts addToCart={addToCart} onNavigate={navigate} />
          <DropBanner />
          <Trending addToCart={addToCart} />
          <Shop addToCart={addToCart} />
        </>
      )}

      {route === '/men' && <Men addToCart={addToCart} />}
      {route === '/women' && <Women addToCart={addToCart} />}
      {route === '/hoodies' && <Hoodies addToCart={addToCart} />}
      {route === '/collab' && <Collab addToCart={addToCart} />}
      {route === '/shop' && <Shop addToCart={addToCart} />}

      <Footer />
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} items={cartItems} onRemove={removeFromCart} />
    </div>
  )
}
