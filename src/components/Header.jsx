import { Link, NavLink } from 'react-router-dom'
import '../styles/header.css'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">G</span>
          <span className="logo-text">
            <span className="logo-name">Glow Studio</span>
            <span className="logo-sub">Beauty Parlour</span>
          </span>
        </Link>

        <nav className="main-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/book" className="book-btn">Book Now</Link>
        </nav>
      </div>
    </header>
  )
}