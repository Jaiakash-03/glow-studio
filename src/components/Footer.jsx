import { Link } from 'react-router-dom'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand-name">Glow Studio</p>
          <p className="footer-brand-text">
            Beauty treatments and care for every occasion. Book your visit or reach out anytime.
          </p>
        </div>

        <div className="footer-links">
          <p className="footer-heading">Explore</p>
          <Link to="/services">Services</Link>
          <Link to="/products">Products</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About</Link>
        </div>

        <div className="footer-links">
          <p className="footer-heading">Contact</p>
          <Link to="/contact">Contact us</Link>
          <Link to="/book">Book an appointment</Link>
          <p>Coimbatore, Tamil Nadu</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Glow Studio. All rights reserved.
      </div>
    </footer>
  )
}