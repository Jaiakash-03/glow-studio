import { useState } from 'react'
import '../styles/home.css'
import '../styles/products.css'
import '../styles/contact.css'
import iconSendWa from '../assets/home/icon-wa-send.svg'
import iconWhiteWa from '../assets/home/icon-wa-white.svg'
import iconCall from '../assets/home/icon-call-white.svg'
import iconPin from '../assets/home/icon-contact-pin.svg'
import iconClock from '../assets/home/icon-contact-clock.svg'
import iconPhone from '../assets/home/icon-contact-phone.svg'
import iconMail from '../assets/home/icon-contact-mail.svg'
import { BUSINESS_PHONE } from '../utils/whatsappMessage'

// Replace these with the client's real details
const PHONE_DISPLAY = '+91 90000 00000'
const EMAIL = 'hello@glowstudio.example'
const ADDRESS = '12, Gandhipuram Main Road, Coimbatore, Tamil Nadu 641012'
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`

const PHONE_PATTERN = /^\d{10}$/

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [showErrors, setShowErrors] = useState(false)

  const errors = {
    name: form.name.trim() ? '' : 'Please enter your name.',
    phone: PHONE_PATTERN.test(form.phone) ? '' : 'Enter a 10-digit WhatsApp number.',
    message: form.message.trim() ? '' : 'Please write a message.',
  }
  const isValid = Object.values(errors).every((e) => !e)

  function sendMessage() {
    setShowErrors(true)
    if (!isValid) return

    const lines = [
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone}`,
      ...(form.email.trim() ? [`Email: ${form.email.trim()}`] : []),
      '',
      form.message.trim(),
    ]
    const link = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`

    const win = window.open(link, '_blank')
    if (!win) window.location.href = link
  }

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Get in Touch</p>
          <h1 className="contact-title">Visit or Message Glow Studio</h1>
          <p className="section-text">
            Have a bridal consultation question or need directions? Call us, message on WhatsApp, or drop by our
            Gandhipuram studio.
          </p>
        </div>
      </section>

      <div className="contact-layout">
        <section className="contact-card">
          <h2>Send a WhatsApp Inquiry</h2>
          <p>Fill in your details and we will open WhatsApp with your message pre-filled.</p>

          <div className="contact-form">
            <div className="field">
              <label htmlFor="contact-name">
                Full Name <span>*</span>
              </label>
              <input
                id="contact-name"
                className="field-input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {showErrors && errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email (Optional)</label>
              <input
                id="contact-email"
                type="email"
                className="field-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-phone">
                WhatsApp / Phone Number (10-digit) <span>*</span>
              </label>
              <input
                id="contact-phone"
                className="field-input"
                inputMode="numeric"
                placeholder="9876543210"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                }
              />
              {showErrors && errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="field">
              <label htmlFor="contact-message">
                Message <span>*</span>
              </label>
              <textarea
                id="contact-message"
                className="field-input"
                rows={4}
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {showErrors && errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button type="button" className="send-btn" onClick={sendMessage}>
              <img src={iconSendWa} alt="" width="13" />
              Send Message on WhatsApp
            </button>
          </div>
        </section>

        <div className="contact-right">
          <section className="contact-card">
            <h2>Studio Details</h2>

            <div className="info-list">
              <div className="info-row">
                <img src={iconPin} alt="" />
                <span>
                  <strong>Address:</strong> {ADDRESS}
                </span>
              </div>
              <div className="info-row">
                <img src={iconClock} alt="" />
                <span>
                  <strong>Hours:</strong> Mon–Sat 10 AM – 8 PM, Sun closed
                </span>
              </div>
              <div className="info-row">
                <img src={iconPhone} alt="" />
                <span>
                  <strong>Phone:</strong> {PHONE_DISPLAY}
                </span>
              </div>
              <div className="info-row">
                <img src={iconMail} alt="" />
                <span>
                  <strong>Email:</strong> {EMAIL}
                </span>
              </div>
            </div>

            <div className="info-actions">
              <a href={`tel:+${BUSINESS_PHONE}`} className="btn btn-primary">
                <img src={iconCall} alt="" width="15" />
                Click to Call
              </a>
              <a href={`https://wa.me/${BUSINESS_PHONE}`} target="_blank" rel="noreferrer" className="btn btn-wa">
                <img src={iconWhiteWa} alt="" width="13" />
                Chat on WhatsApp
              </a>
            </div>
          </section>

          <div className="map-frame">
            <iframe
              title="Glow Studio location on Google Maps"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </>
  )
}