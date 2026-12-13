import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Services from './pages/Services'
import BeautyProducts from './pages/BeautyProducts'
import Gallery from './pages/Gallery'
import BookAppointment from './pages/BookAppointment'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'

export default function App() {
  const { pathname } = useLocation()
  const isFullWidth = ['/', '/services', '/products', '/gallery', '/book', '/about', '/contact'].includes(pathname)

  return (
    <>
      <Header />
      <main className={isFullWidth ? 'home-main' : 'container page-main'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<BeautyProducts />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}