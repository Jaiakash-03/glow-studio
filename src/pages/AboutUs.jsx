import { Link } from 'react-router-dom'
import '../styles/home.css'
import '../styles/about.css'
import iconCert1 from '../assets/home/icon-cert-1.svg'
import iconCert2 from '../assets/home/icon-cert-2.svg'
import iconCert3 from '../assets/home/icon-cert-3.svg'

// Replace with real photos and details from the client
const specialists = [
  {
    name: 'Priya',
    role: 'Senior Stylist',
    bio: '11+ years specializing in precision haircuts, keratin smoothening, and botanical hair spa.',
  },
  {
    name: 'Anitha',
    role: 'Makeup Artist',
    bio: 'Bridal and HD glam specialist celebrated for luminous, skin-like finishes and traditional saree draping.',
  },
  {
    name: 'Kavya',
    role: 'Skin Specialist',
    bio: 'Dermal therapist trained in hydra facials, herbal de-tan treatments, and gentle holistic skincare.',
  },
]

const certifications = [
  {
    icon: iconCert1,
    title: 'CIDESCO & Pivot Point',
    text: 'Certified training in international hair design, skin aesthetics, and salon sanitation protocols.',
  },
  {
    icon: iconCert2,
    title: 'Coimbatore Bridal Choice 2024',
    text: 'Recognized by local wedding planners for punctual, calm, and long-lasting bridal artistry.',
  },
  {
    icon: iconCert3,
    title: '100% Hygiene Audited',
    text: 'UV-sterilized tools, single-use wax applicators, and cruelty-free botanical formulations.',
  },
]

export default function AboutUs() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Glow Naturally, Since 2015</p>
          <h1 className="about-title">Our Story &amp; Specialists</h1>
          <p className="section-text">
            Over a decade of warm hospitality, gentle botanical rituals, and modern beauty craftsmanship in Coimbatore.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-photo" />

        <div className="about-story-text">
          <p className="eyebrow eyebrow-line">Founded in 2015</p>
          <h2>A Quiet Sanctuary for Natural Radiance</h2>
          <p>
            Glow Studio Beauty Parlour began on Gandhipuram Main Road with a simple promise: beauty care should feel
            restorative, unhurried, and honest. Rather than harsh chemicals or rushed appointments, we pair clinical
            hygiene with time-tested herbal infusions.
          </p>
          <p>
            Whether you are stepping in for a quick 45-minute haircut, a relaxing Sunday-prep spa session, or your
            wedding-day bridal transformation, our specialists listen first and tailor every step to your comfort.
          </p>
          <Link to="/book" className="btn btn-primary">
            Book With Our Team
          </Link>
        </div>
      </section>

      <section className="about-team">
        <div className="about-section-inner">
          <div className="section-head">
            <p className="eyebrow eyebrow-center">Meet the Experts</p>
            <h2 className="section-title">Our Certified Specialists</h2>
            <p className="section-text">Choose any of our specialists when booking your appointment.</p>
          </div>

          <div className="team-grid">
            {specialists.map((person) => (
              <article className="team-card" key={person.name}>
                <div className="team-photo" />
                <div className="team-body">
                  <h3>{person.name}</h3>
                  <span className="team-role">{person.role}</span>
                  <p className="team-bio">{person.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-certs">
        <div className="section-head">
          <p className="eyebrow eyebrow-center">Credentials</p>
          <h2 className="section-title">Certifications &amp; Recognition</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((c) => (
            <article className="cert-card" key={c.title}>
              <div className="cert-icon">
                <img src={c.icon} alt="" />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}