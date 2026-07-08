const cats = [
  { label: 'Women', tag: 'New', img: 'https://images.unsplash.com/photo-1616847220575-31b062a4cd05?w=600&h=800&fit=crop&auto=format', alt: 'Woman in street fashion' },
  { label: 'Men', tag: 'Hot', img: 'https://images.unsplash.com/photo-1532332248682-206cc786359f?w=600&h=800&fit=crop&auto=format', alt: 'Man in urban fashion' },
  { label: 'Hoodies', tag: '', img: 'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=600&h=800&fit=crop&auto=format', alt: 'Grey hoodie fashion' },
  { label: 'Collab', tag: 'Limited', img: 'https://images.unsplash.com/photo-1572251328767-e59f06f13ba1?w=600&h=800&fit=crop&auto=format', alt: 'Group street fashion collab' },
]

export default function Categories({ onNavigate }: { onNavigate?: (path?: string) => void }) {
  return (
    <section style={{ padding: '80px 24px', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#c8ff00', marginBottom: 8 }}>Browse By</p>
          <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 'clamp(36px, 5vw, 60px)', color: '#f5f5f5', textTransform: 'uppercase', lineHeight: 1 }}>Category</h2>
        </div>
        <a href="/shop" onClick={e => { e.preventDefault(); onNavigate?.('/shop') }} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2, color: 'rgba(245,245,245,0.5)', textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(245,245,245,0.2)', paddingBottom: 2 }}>View All</a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {cats.map(cat => (
          <a key={cat.label} href={cat.label === 'Men' ? '/men' : cat.label === 'Women' ? '/women' : cat.label === 'Hoodies' ? '/hoodies' : cat.label === 'Collab' ? '/collab' : '/shop'} onClick={e => { e.preventDefault(); const p = cat.label === 'Men' ? '/men' : cat.label === 'Women' ? '/women' : cat.label === 'Hoodies' ? '/hoodies' : cat.label === 'Collab' ? '/collab' : '/shop'; onNavigate?.(p) }} style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', backgroundColor: '#111', aspectRatio: '3/4', textDecoration: 'none' }}
            onMouseEnter={e => {
              const img = e.currentTarget.querySelector('img') as HTMLImageElement
              if (img) img.style.transform = 'scale(1.06)'
            }}
            onMouseLeave={e => {
              const img = e.currentTarget.querySelector('img') as HTMLImageElement
              if (img) img.style.transform = 'scale(1)'
            }}
          >
            <img src={cat.img} alt={cat.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 50%)' }} />
            {cat.tag && (
              <div style={{ position: 'absolute', top: 16, left: 16, padding: '3px 10px', background: cat.tag === 'Limited' ? '#ff2d78' : '#c8ff00', color: '#080808', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>{cat.tag}</div>
            )}
            <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
              <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 28, color: '#f5f5f5', textTransform: 'uppercase', marginBottom: 4 }}>{cat.label}</h3>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 12, color: 'rgba(245,245,245,0.5)', letterSpacing: 2, textTransform: 'uppercase' }}>Shop Now →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
