import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/home.css'
import heroStylist from '../assets/home/hero-stylist.png'
import serviceHaircut from '../assets/home/service-haircut.png'
import serviceHairSpa from '../assets/home/service-hairspa.png'
import serviceFacial from '../assets/home/service-facial.png'
import iconBook from '../assets/home/icon-book.svg'
import iconClock from '../assets/home/icon-clock.svg'
import iconPin from '../assets/home/icon-pin.svg'
import iconRating from '../assets/home/icon-rating.svg'
import iconStaff from '../assets/home/icon-staff.svg'
import iconHygiene from '../assets/home/icon-hygiene.svg'
import iconNatural from '../assets/home/icon-natural.svg'
import iconPrice from '../assets/home/icon-price.svg'
import iconDuration from '../assets/home/icon-duration.svg'
import iconAdd from '../assets/home/icon-add.svg'
import iconArrow from '../assets/home/icon-arrow.svg'
import iconArrowLeft from '../assets/home/icon-arrow-left.svg'
import iconArrowRight from '../assets/home/icon-arrow-right.svg'
import iconHours from '../assets/home/icon-hours.svg'

const WHATSAPP_LINK = 'https://wa.me/91XXXXXXXXXX' // replace with the client's number

const whyCards = [
  {
    icon: iconStaff,
    title: 'Experienced Staff',
    text: 'Certified hair stylists, bridal artists, and skin therapists with over a decade of hands-on mastery.',
  },
  {
    icon: iconHygiene,
    title: 'Hygienic Tools',
    text: 'Hospital-grade sterilization, fresh disposable linens, and sanitized brushes for every single guest.',
  },
  {
    icon: iconNatural,
    title: 'Natural Products',
    text: 'Gentle, paraben-free botanical blends enriched with saffron, rosewater, and herbal oils.',
  },
  {
    icon: iconPrice,
    title: 'Affordable Prices',
    text: 'Transparent salon pricing with zero hidden charges, plus convenient home-service options.',
  },
]

const services = [
  {
    tag: 'Hair',
    title: 'Haircut',
    text: 'Precision consultation, relaxing hair wash, tailored layered or classic cut, and blow-dry finish.',
    price: '₹300',
    duration: '45 min',
    image: serviceHaircut,
  },
  {
    tag: 'Hair',
    title: 'Hair Spa',
    text: 'Deep-conditioning botanical mask, soothing scalp acupressure massage, and steam therapy for silky shine.',
    price: '₹900',
    duration: '60 min',
    image: serviceHairSpa,
  },
  {
    tag: 'Skin',
    title: 'Facial',
    text: 'Signature rose & saffron glow facial with gentle exfoliation, lymphatic massage, and hydrating mask.',
    price: '₹1,200',
    duration: '60 min',
    image: serviceFacial,
  },
]

const reviews = [
  {
    quote:
      'Anitha did my bridal makeup and saree draping—it looked effortless, natural, and stayed flawless for 12 hours straight!',
    name: 'Divya Krishnan',
    role: 'Bridal Makeup • Coimbatore',
  },
]

function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      <p className="eyebrow eyebrow-center">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  )
}

export default function Home() {
  const [active, setActive] = useState(0)
  const total = reviews.length
  const review = reviews[active]

  const prev = () => setActive((i) => (i - 1 + total) % total)
  const next = () => setActive((i) => (i + 1) % total)

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow eyebrow-line">Glow Naturally, Since 2015</p>
            <h1 className="hero-title">
              Timeless Beauty,
              <br />
              Crafted With Gentle
              <br />
              Care
            </h1>
            <p className="hero-text">
              Welcome to Glow Studio Beauty Parlour in Gandhipuram, Coimbatore. From botanical facials and
              precision haircuts to radiant bridal artistry—book your visit or home service in seconds on WhatsApp.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn btn-primary">
                <img src={iconBook} alt="" width="13" />
                Book Appointment
              </Link>
              <Link to="/services" className="btn btn-outline">
                View Services
              </Link>
            </div>
            <div className="hero-info">
              <span>
                <img src={iconClock} alt="" width="14" />
                Mon–Sat: 10 AM – 8 PM
              </span>
              <span>
                <img src={iconPin} alt="" width="11" />
                Gandhipuram, Coimbatore
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <img src={heroStylist} alt="Stylist pampering a client at Glow Studio Beauty Parlour" />
            </div>
            <div className="hero-badge">
              <img src={iconRating} alt="" width="40" height="40" />
              <div>
                <strong>4.9 ★ Rated Studio</strong>
                <small>10+ Years in Coimbatore</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section">
        <div className="home-section-inner">
          <SectionHead
            eyebrow="Why Choose Us"
            title="Beauty Rituals You Can Trust"
            text="Every treatment blends clinical hygiene with botanical nourishment for visible, lasting radiance."
          />
          <div className="why-grid">
            {whyCards.map((card) => (
              <article className="why-card" key={card.title}>
                <div className="why-icon">
                  <img src={card.icon} alt="" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="home-section services-section">
        <div className="home-section-inner">
          <SectionHead
            eyebrow="Signature Treatments"
            title="Most-Loved Services"
            text="Handpicked favourites from our menu. Add any service directly to your WhatsApp booking."
          />
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-image">
                  <img src={service.image} alt={`${service.title} service at Glow Studio`} />
                  <span className="service-tag">{service.tag}</span>
                </div>
                <div className="service-body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <div className="service-meta">
                    <span className="service-price">{service.price}</span>
                    <span className="service-duration">
                      <img src={iconDuration} alt="" width="14" />
                      {service.duration}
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
          <div className="services-more">
            <Link to="/services" className="btn btn-outline">
              Explore All 18+ Services
              <img src={iconArrow} alt="" width="13" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-section">
        <div className="home-section-inner">
          <SectionHead eyebrow="Client Love" title="Words From Our Guests" />
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="quote">“{review.quote}”</p>
            <p className="testimonial-name">{review.name}</p>
            <p className="testimonial-role">{review.role}</p>
          </div>
          <div className="testimonial-controls">
            <button type="button" className="arrow-btn" onClick={prev} aria-label="Previous testimonial">
              <img src={iconArrowLeft} alt="" width="10" />
            </button>
            <div className="dots">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button type="button" className="arrow-btn" onClick={next} aria-label="Next testimonial">
              <img src={iconArrowRight} alt="" width="10" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA + opening hours */}
      <section className="home-section cta-section">
        <div className="home-section-inner">
          <div className="cta-card">
            <div>
              <p className="eyebrow eyebrow-line">Visit Us Today</p>
              <h2>Ready for Your Natural Glow?</h2>
              <p>
                Reserve your preferred stylist and time slot in under a minute. Available at our Gandhipuram salon or
                at your doorstep.
              </p>
              <div className="cta-actions">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-gold">
                  Book on WhatsApp
                </a>
                <a href="tel:+919000000000" className="btn btn-outline-light">
                  Call +91 90000 00000
                </a>
              </div>
            </div>

            <div className="hours-card">
              <h3>
                <img src={iconHours} alt="" width="18" />
                Opening Hours
              </h3>
              <div className="hours-row">
                <span>Monday – Saturday</span>
                <span>10:00 AM – 8:00 PM</span>
              </div>
              <div className="hours-row">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
              <div className="hours-row">
                <span>Home Service</span>
                <span>Mon–Sat (₹200)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}