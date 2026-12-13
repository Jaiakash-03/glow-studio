import { useMemo, useState } from 'react'
import '../styles/home.css'
import '../styles/products.css'
import iconWhiteWa from '../assets/home/icon-wa-white.svg'
import iconOutlineWa from '../assets/home/icon-wa-outline.svg'
import iconSendWa from '../assets/home/icon-wa-send.svg'
import { buildWhatsAppLink, generateOrderRef } from '../utils/whatsappMessage'

const products = [
  { id: 'rose-serum', name: 'Rose Face Serum', size: '30 ml', price: 450, inStock: true,
    description: 'Lightweight damask rose & hyaluronic acid serum for dewy, hydrated radiance.' },
  { id: 'herbal-hair-oil', name: 'Herbal Hair Oil', size: '100 ml', price: 280, inStock: true,
    description: 'Cold-pressed coconut, bhringraj, and hibiscus infusion for stronger, shinier roots.' },
  { id: 'matte-lipstick', name: 'Matte Lipstick', size: '4.2 g', price: 350, inStock: true,
    description: 'Velvety, non-drying rosewood matte pigment enriched with vitamin E and jojoba oil.' },
  { id: 'sunscreen', name: 'Sunscreen SPF 50', size: '50 ml', price: 520, inStock: true,
    description: 'Broad-spectrum PA+++ matte gel sunscreen with zero white cast for humid Indian weather.' },
  { id: 'kumkumadi-oil', name: 'Kumkumadi Face Oil', size: '15 ml', price: 699, inStock: true,
    description: 'Traditional Kashmiri saffron & sandalwood night elixir for luminous, even-toned skin.' },
  { id: 'aloe-gel', name: 'Aloe Vera Gel', size: '150 g', price: 199, inStock: false,
    description: '99% pure soothing aloe gel with cucumber extract for instant cooling and hydration.' },
]

const PHONE_PATTERN = /^\d{10}$/

export default function Products() {
  const [bag, setBag] = useState([])
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [showErrors, setShowErrors] = useState(false)

  const total = useMemo(() => bag.reduce((sum, item) => sum + item.price * item.qty, 0), [bag])

  const errors = {
    name: form.name.trim() === '' ? 'Please enter your name.' : '',
    phone: PHONE_PATTERN.test(form.phone) ? '' : 'Enter a 10-digit WhatsApp number.',
    address: form.address.trim() === '' ? 'Please enter your delivery address.' : '',
  }
  const formValid = !errors.name && !errors.phone && !errors.address
  const canSend = bag.length > 0 && formValid

  function addToBag(product) {
    setBag((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }]
    })
  }

  function changeQty(id, delta) {
    setBag((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item)).filter((item) => item.qty > 0),
    )
  }

  function removeItem(id) {
    setBag((prev) => prev.filter((item) => item.id !== id))
  }

  function sendOrder() {
    setShowErrors(true)
    if (!canSend) return

    const order = {
      ref: generateOrderRef(),
      name: form.name.trim(),
      phone: form.phone,
      address: form.address.trim(),
      items: bag,
      total,
    }
    window.open(buildWhatsAppLink(order), '_blank', 'noopener')
  }

  return (
    <>
      <section className="products-hero">
        <div className="products-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Botanical Apothecary</p>
          <h1 className="products-title">Salon-Grade Beauty Products</h1>
          <p className="section-text">
            Add your favourite skincare and haircare essentials to your bag and place your order directly on WhatsApp.
          </p>
        </div>
      </section>

      <div className="products-layout">
        <div className="products-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <span className="product-size">{product.size}</span>
              </div>
              <div className="product-body">
                <div className="product-head">
                  <h3>{product.name}</h3>
                  <span className={`stock-pill ${product.inStock ? 'in' : 'out'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <p>{product.description}</p>
                <div className="product-meta">
                  <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                </div>
                {product.inStock ? (
                  <button type="button" className="btn btn-primary btn-block" onClick={() => addToBag(product)}>
                    <img src={iconWhiteWa} alt="" width="13" />
                    Order on WhatsApp
                  </button>
                ) : (
                  <button type="button" className="btn btn-block product-unavailable" disabled>
                    <img src={iconOutlineWa} alt="" width="13" />
                    Currently Unavailable
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <aside className="order-bag">
          <h2>Your Order Bag</h2>

          {bag.length === 0 ? (
            <p className="bag-empty">Your order bag is empty. Click "Order on WhatsApp" on any product to add it.</p>
          ) : (
            <ul className="bag-items">
              {bag.map((item) => (
                <li className="bag-item" key={item.id}>
                  <span>{item.name}</span>
                  <div className="bag-qty">
                    <button type="button" onClick={() => changeQty(item.id, -1)} aria-label="Decrease quantity">
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => changeQty(item.id, 1)} aria-label="Increase quantity">
                      +
                    </button>
                  </div>
                  <span>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                  <button type="button" className="bag-remove" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="bag-total">
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>

          <div className="order-form">
            <div className="field">
              <label htmlFor="cust-name">
                Full Name <span>*</span>
              </label>
              <input
                id="cust-name"
                className="field-input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {showErrors && errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="cust-phone">
                WhatsApp Number (10-digit) <span>*</span>
              </label>
              <input
                id="cust-phone"
                className="field-input"
                inputMode="numeric"
                placeholder="9876543210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
              />
              {showErrors && errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="field">
              <label htmlFor="cust-address">
                Delivery Address <span>*</span>
              </label>
              <textarea
                id="cust-address"
                className="field-input"
                rows={3}
                placeholder="Full delivery address with pincode..."
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              {showErrors && errors.address && <span className="field-error">{errors.address}</span>}
            </div>

            <button type="button" className="send-btn" onClick={sendOrder} disabled={bag.length === 0}>
              <img src={iconSendWa} alt="" width="13" />
              Send Order on WhatsApp
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}