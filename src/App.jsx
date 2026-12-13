import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Header />
      <main className="container" style={{ padding: '40px 20px', minHeight: '60vh' }}>
        <h1>Home page coming next</h1>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}