import { useEffect, useState } from 'react'
import type { CartItem } from '../App'

interface Props {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onRemove: (id: number, size: string) => void
}

type CheckoutStep = 'cart' | 'checkout' | 'confirm' | 'success'
type PaymentMethod = 'upi' | 'cod'

const emptyForm = {
  name: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
}

export default function Cart({ open, onClose, items, onRemove }: Props) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const [step, setStep] = useState<CheckoutStep>('cart')
  const [form, setForm] = useState(emptyForm)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi')

  useEffect(() => {
    if (!open) {
      setStep('cart')
      setForm(emptyForm)
      setPaymentMethod('upi')
    }
  }, [open])

  const isFormValid = Boolean(form.name && form.phone && form.address && form.city && form.pincode)

  const handleInput = (field: keyof typeof emptyForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleReview = (event: React.FormEvent) => {
    event.preventDefault()
    if (isFormValid) {
      setStep('confirm')
    }
  }

  const handlePlaceOrder = async () => {
    try {
      await fetch('http://localhost:5000/api/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
          pincode: form.pincode,
          paymentMethod,
          total,
        }),
      })
      setStep('success')
    } catch (error) {
      console.error('Failed to save address', error)
      setStep('success')
    }
  }

  const resetAndClose = () => {
    setStep('cart')
    setForm(emptyForm)
    setPaymentMethod('upi')
    onClose()
  }

  return (
    <>
      {open && <div onClick={resetAndClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 200, backdropFilter: 'blur(4px)' }} />}

      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 201,
        width: 390, maxWidth: '100vw',
        backgroundColor: '#0e0e0e', borderLeft: '1px solid rgba(255,255,255,0.07)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, color: '#f5f5f5', textTransform: 'uppercase' }}>
              {step === 'cart' ? 'Your Cart' : step === 'checkout' ? 'Delivery Details' : step === 'confirm' ? 'Confirm Order' : 'Order Placed'}
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(245,245,245,0.4)' }}>
              {step === 'cart' ? `${items.length} item${items.length !== 1 ? 's' : ''}` : 'Secure checkout in a few taps'}
            </p>
          </div>
          <button onClick={resetAndClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.5)', padding: 4 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {step === 'cart' && (
          <>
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
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.4)', marginBottom: 8 }}>Size: {item.size} · Qty: {item.qty}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 18, color: '#c8ff00' }}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                      <button onClick={() => onRemove(item.id, item.size)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,245,245,0.3)', fontFamily: "'DM Sans', sans-serif", fontSize: 12, textDecoration: 'underline' }}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)' }}>Total</span>
                  <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, color: '#c8ff00' }}>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => setStep('checkout')}
                  style={{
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
                <button onClick={resetAndClose} style={{ width: '100%', padding: '12px 0', background: 'transparent', color: 'rgba(245,245,245,0.4)', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>Continue Shopping</button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
            <form onSubmit={handleReview}>
              <div style={{ display: 'grid', gap: 12, marginBottom: 16 }}>
                <input value={form.name} onChange={e => handleInput('name', e.target.value)} placeholder="Full name" style={inputStyle} />
                <input value={form.phone} onChange={e => handleInput('phone', e.target.value)} placeholder="Phone number" style={inputStyle} />
                <textarea value={form.address} onChange={e => handleInput('address', e.target.value)} placeholder="Address" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                <input value={form.city} onChange={e => handleInput('city', e.target.value)} placeholder="City" style={inputStyle} />
                <input value={form.pincode} onChange={e => handleInput('pincode', e.target.value)} placeholder="Pincode" style={inputStyle} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)', marginBottom: 8 }}>Payment</p>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', border: paymentMethod === 'upi' ? '1px solid #c8ff00' : '1px solid rgba(255,255,255,0.08)', borderRadius: 8, marginBottom: 8, cursor: 'pointer' }}>
                  <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                  <span style={{ color: '#f5f5f5' }}>UPI</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', border: paymentMethod === 'cod' ? '1px solid #c8ff00' : '1px solid rgba(255,255,255,0.08)', borderRadius: 8, cursor: 'pointer' }}>
                  <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <span style={{ color: '#f5f5f5' }}>Cash on Delivery</span>
                </label>
              </div>

              <button type="submit" style={{
                width: '100%', padding: '14px 0',
                background: isFormValid ? '#c8ff00' : 'rgba(200,255,0,0.4)',
                color: '#080808', border: 'none', cursor: isFormValid ? 'pointer' : 'not-allowed',
                fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: 2, textTransform: 'uppercase',
              }}>
                Review Order
              </button>
            </form>
          </div>
        )}

        {step === 'confirm' && (
          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ padding: 18, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, backgroundColor: '#121212' }}>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)', marginBottom: 8 }}>Order Summary</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#f5f5f5', marginBottom: 6 }}><strong>Name:</strong> {form.name}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#f5f5f5', marginBottom: 6 }}><strong>Phone:</strong> {form.phone}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#f5f5f5', marginBottom: 6 }}><strong>Address:</strong> {form.address}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#f5f5f5', marginBottom: 6 }}><strong>Payment:</strong> {paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(245,245,245,0.5)' }}>Total</span>
                <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 20, color: '#c8ff00' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button onClick={handlePlaceOrder} style={{ marginTop: 16, width: '100%', padding: '14px 0', background: '#c8ff00', color: '#080808', border: 'none', cursor: 'pointer', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: 2, textTransform: 'uppercase' }}>
              Confirm Order
            </button>
            <button onClick={() => setStep('checkout')} style={{ marginTop: 10, width: '100%', padding: '12px 0', background: 'transparent', color: 'rgba(245,245,245,0.4)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>
              Edit Details
            </button>
          </div>
        )}

        {step === 'success' && (
          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 36, color: '#c8ff00', marginBottom: 12 }}>ORDER CONFIRMED</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: 'rgba(245,245,245,0.7)', lineHeight: 1.6 }}>
              Your order is placed successfully. We will send the tracking details to your phone shortly.
            </p>
            <button onClick={resetAndClose} style={{ marginTop: 20, width: '100%', padding: '14px 0', background: '#c8ff00', color: '#080808', border: 'none', cursor: 'pointer', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: 2, textTransform: 'uppercase' }}>
              Close
            </button>
          </div>
        )}
      </div>
    </>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  backgroundColor: '#121212',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  color: '#f5f5f5',
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 14,
  outline: 'none',
}
