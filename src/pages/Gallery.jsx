import { useEffect, useMemo, useState } from 'react'
import '../styles/home.css'
import '../styles/services.css'
import '../styles/gallery.css'

const categories = ['All', 'Bridal', 'Hair', 'Skin & Spa', 'Nails']

// To add real photos later: put the file in src/assets/gallery/ and set image: the imported file.
const items = [
  { title: 'Traditional South Indian Bridal Glow', category: 'Bridal', image: null },
  { title: 'Soft Layered Blowout & Gloss', category: 'Hair', image: null },
  { title: 'Botanical Rose & Saffron Facial', category: 'Skin & Spa', image: null },
  { title: 'Minimalist Blush & Gold Nail Art', category: 'Nails', image: null },
  { title: 'Soft Glam Reception Look', category: 'Bridal', image: null },
  { title: 'Botanical Hair Spa Treatment', category: 'Hair', image: null },
  { title: 'Warm Aromatherapy Relaxation', category: 'Skin & Spa', image: null },
  { title: 'Luxury Studio Hair & Beauty Care', category: 'Nails', image: null },
]

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const [openIndex, setOpenIndex] = useState(null)

  const visible = useMemo(
    () => items.filter((item) => category === 'All' || item.category === category),
    [category],
  )

  const current = openIndex !== null ? visible[openIndex] : null

  useEffect(() => {
    if (openIndex === null) return

    function onKey(e) {
      if (e.key === 'Escape') setOpenIndex(null)
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % visible.length)
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + visible.length) % visible.length)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIndex, visible.length])

  function changeCategory(c) {
    setCategory(c)
    setOpenIndex(null)
  }

  return (
    <>
      <section className="gallery-hero">
        <div className="gallery-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Our Portfolio</p>
          <h1 className="gallery-title">Studio Lookbook &amp; Gallery</h1>
          <p className="section-text">
            Click any photo to view it full-screen. Filter by Hair, Bridal, Skin &amp; Spa, or Nails.
          </p>
        </div>
      </section>

      <div className="gallery-main">
        <div className="chip-row" role="tablist" aria-label="Gallery categories">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${c === category ? 'active' : ''}`}
              onClick={() => changeCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="menu-empty">No photos in this category yet.</p>
        ) : (
          <div className="gallery-grid">
            {visible.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className="gallery-tile"
                onClick={() => setOpenIndex(i)}
                aria-label={`View ${item.title}`}
              >
                {item.image && <img src={item.image} alt={item.title} />}
                <span className="gallery-caption">{item.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpenIndex(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              {current.image && <img src={current.image} alt={current.title} />}
            </div>
            <p className="lightbox-caption">{current.title}</p>

            <button type="button" className="lightbox-close" onClick={() => setOpenIndex(null)} aria-label="Close">
              ×
            </button>
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() => setOpenIndex((i) => (i - 1 + visible.length) % visible.length)}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => setOpenIndex((i) => (i + 1) % visible.length)}
              aria-label="Next photo"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  )
}