import { Link } from 'react-router-dom'
import '../styles/footer.css'
import iconInstagram from '../assets/home/icon-instagram.svg'
import iconFacebook from '../assets/home/icon-facebook.svg'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-heading">Glow Studio Beauty Parlour</h3>
            <p className="footer-text">
              Glow Naturally, Since 2015. Your serene beauty sanctuary in the heart of Coimbatore.
            </p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <img src={iconInstagram} alt="" />
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <img src={iconFacebook} alt="" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/services">Services Menu</Link></li>
              <li><Link to="/book">Book Appointment</Link></li>
              <li><Link to="/products">Beauty Products</Link></li>
              <li><Link to="/gallery">Our Gallery</Link></li>
              <li><Link to="/about">About &amp; Team</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Opening Hours</h3>
            <p className="footer-small">
              Mon–Sat: 10 AM – 8 PM
              <br />
              Sunday: Closed
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Contact Us</h3>
            <p className="footer-small">
              12, Gandhipuram Main Road,
              <br />
              Coimbatore, Tamil Nadu 641012
            </p>
            <p className="footer-small">
              <a href="tel:+919000000000" className="footer-link-inline">+91 90000 00000</a>
              <br />
              <a href="mailto:hello@glowstudio.example" className="footer-link-inline">hello@glowstudio.example</a>
            </p>
          </div>
        </div>

        <div className="footer-copy">© {new Date().getFullYear()} Glow Studio Beauty Parlour. All rights reserved.</div>
      </div>
    </footer>
  )
}