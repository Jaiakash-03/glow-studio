import { useMemo, useState } from 'react'
import '../styles/home.css'
import '../styles/services.css'
import serviceHaircut from '../assets/home/service-haircut.png'
import serviceHairSpa from '../assets/home/service-hairspa.png'
import serviceFacial from '../assets/home/service-facial.png'
import iconDuration from '../assets/home/icon-duration.svg'
import iconAdd from '../assets/home/icon-add.svg'

const categories = ['All', 'Hair', 'Skin', 'Makeup', 'Bridal', 'Nails', 'Spa & Massage']

const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹500', min: 0, max: 499 },
  { label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { label: '₹1,500 – ₹3,000', min: 1501, max: 3000 },
  { label: 'Above ₹3,000', min: 3001, max: Infinity },
]

// Only three photos came through the Figma export. Other cards show a plain background until photos are added.
const services = [
  { title: 'Haircut', category: 'Hair', price: 300, duration: '45 min', image: serviceHaircut,
    description: 'Precision consultation, relaxing hair wash, tailored layered or classic cut, and blow-dry finish.' },
  { title: 'Hair Spa', category: 'Hair', price: 900, duration: '60 min', image: serviceHairSpa,
    description: 'Deep-conditioning botanical mask, soothing scalp acupressure massage, and steam therapy for silky shine.' },
  { title: 'Keratin Smoothening', category: 'Hair', price: 2500, duration: '120 min',
    description: 'Frizz-control keratin infusion that restores softness, manageability, and mirror-like gloss.' },
  { title: 'Facial', category: 'Skin', price: 1200, duration: '60 min', image: serviceFacial,
    description: 'Signature rose & saffron glow facial with gentle exfoliation, lymphatic massage, and hydrating mask.' },
  { title: 'De-Tan Cleanup', category: 'Skin', price: 650, duration: '45 min',
    description: 'Brightening milk-and-honey pack with gentle steam and blackhead extraction for fresh, even-toned skin.' },
  { title: 'Hydra Glow Facial', category: 'Skin', price: 1800, duration: '75 min',
    description: 'Intensive moisture-infusion therapy designed to plump, soothe, and illuminate tired skin.' },
  { title: 'Party Makeup', category: 'Makeup', price: 2000, duration: '90 min',
    description: 'Soft-glam, long-wear makeup tailored to your outfit and skin tone, complete with hairstyling.' },
  { title: 'HD Glam Makeup', category: 'Makeup', price: 3200, duration: '90 min',
    description: 'Camera-ready high-definition base, sculpted glow, faux lashes, and waterproof finish.' },
  { title: 'Engagement Makeup', category: 'Makeup', price: 4500, duration: '120 min',
    description: 'Luminous, romantic engagement look with custom eye artistry, hairdo, and dupatta/saree pinning.' },
  { title: 'Bridal Makeup', category: 'Bridal', price: 8000, duration: '180 min',
    description: 'Complete luxury bridal transformation with HD/airbrush finish, floral hairstyling, lashes, and saree draping.' },
  { title: 'Pre-Bridal Glow Package', category: 'Bridal', price: 4999, duration: '150 min',
    description: 'Gold radiance facial, full-body polishing, spa manicure-pedicure, and hair spa for bridal prep.' },
  { title: 'Saree Draping & Hair Styling', category: 'Bridal', price: 1200, duration: '60 min',
    description: 'Crisp traditional or contemporary saree pleating paired with classic braids or soft romantic waves.' },
  { title: 'Manicure', category: 'Nails', price: 350, duration: '40 min',
    description: 'Warm rose-water soak, cuticle care, gentle hand scrub, relaxing massage, and glossy polish.' },
  { title: 'Spa Pedicure', category: 'Nails', price: 450, duration: '45 min',
    description: 'Heel smoothing, mineral salt soak, foot massage, and nail shaping with your choice of shade.' },
  { title: 'Gel Nail Art', category: 'Nails', price: 900, duration: '60 min',
    description: 'Chip-resistant UV gel polish with custom minimalist, French, or gold-foil accent art.' },
  { title: 'Full Body Massage', category: 'Spa & Massage', price: 1500, duration: '60 min',
    description: 'Restorative Swedish & aromatherapy massage using warm herbal oils to melt away tension.' },
  { title: 'Aromatherapy Head & Shoulder', category: 'Spa & Massage', price: 500, duration: '30 min',
    description: 'Soothing lavender and rosemary oil massage targeting neck, shoulder, and scalp stress points.' },
  { title: 'Herbal Body Polish', category: 'Spa & Massage', price: 1800, duration: '75 min',
    description: 'Sandalwood, turmeric, and almond exfoliation followed by a nourishing shea butter wrap.' },
]

export default function Services() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [priceIndex, setPriceIndex] = useState(0)

  const visible = useMemo(() => {
    const range = priceRanges[priceIndex]
    const q = query.trim().toLowerCase()

    return services.filter(
      (s) =>
        (category === 'All' || s.category === category) &&
        s.price >= range.min &&
        s.price <= range.max &&
        (q === '' || s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)),
    )
  }, [category, query, priceIndex])

  return (
    <>
      <section className="menu-hero">
        <div className="menu-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Our Menu</p>
          <h1 className="section-title menu-title">Services &amp; Transparent Pricing</h1>
          <p className="section-text">
            Filter by category, search by treatment, or sort by budget. Add services directly to your booking list.
          </p>
        </div>
      </section>

      <div className="menu-main">
        <div className="menu-controls">
          <div className="chip-row" role="tablist" aria-label="Service categories">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${c === category ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="search-row">
            <input
              type="search"
              className="search-input"
              placeholder="Search services (e.g., Facial, Bridal, Hair Spa)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="price-select"
              value={priceIndex}
              onChange={(e) => setPriceIndex(Number(e.target.value))}
            >
              {priceRanges.map((r, i) => (
                <option key={r.label} value={i}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="menu-count">
          Showing {visible.length} of {services.length} services
        </p>

        {visible.length === 0 ? (
          <p className="menu-empty">No services match your filters. Try another category or search term.</p>
        ) : (
          <div className="menu-grid">
            {visible.map((s) => (
              <article className="service-card" key={s.title}>
                <div className="service-image">
                  {s.image && <img src={s.image} alt={`${s.title} service at Glow Studio`} />}
                  <span className="service-tag">{s.category}</span>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="service-meta">
                    <span className="service-price">₹{s.price.toLocaleString('en-IN')}</span>
                    <span className="service-duration">
                      <img src={iconDuration} alt="" width="14" />
                      {s.duration}
                    </span>
                  </div>
                  {/* Wired to the booking cart in Step 13 */}
                  <button type="button" className="btn btn-primary btn-block">
                    <img src={iconAdd} alt="" width="13" />
                    Add to Booking
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}