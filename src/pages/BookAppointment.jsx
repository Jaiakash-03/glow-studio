import { useMemo, useState } from 'react'
import '../styles/home.css'
import '../styles/services.css'
import '../styles/products.css'
import '../styles/book.css'
import iconSalon from '../assets/home/icon-salon.svg'
import iconHome from '../assets/home/icon-home.svg'
import iconSendWa from '../assets/home/icon-wa-send.svg'
import { services, serviceCategories } from '../data/services'
import { buildBookingLink, formatDate, generateBookingRef } from '../utils/whatsappMessage'

const HOME_SERVICE_FEE = 200
// Replace these with the real staff names from the client
const staffOptions = ['Any available', 'Hair Specialist', 'Skin Specialist', 'Bridal Artist', 'Nail Technician']

function buildTimeSlots() {
  const slots = []
  for (let minutes = 10 * 60; minutes <= 19 * 60 + 30; minutes += 30) {
    const hours24 = Math.floor(minutes / 60)
    const mins = String(minutes % 60).padStart(2, '0')
    const period = hours24 >= 12 ? 'PM' : 'AM'
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
    slots.push(`${hours12}:${mins} ${period}`)
  }
  return slots
}

const timeSlots = buildTimeSlots()

function todayString() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export default function BookAppointment() {
  const [category, setCategory] = useState('All')
  const [selectedIds, setSelectedIds] = useState([])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [staff, setStaff] = useState(staffOptions[0])
  const [serviceType, setServiceType] = useState('At salon')
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [showErrors, setShowErrors] = useState(false)

  const visibleServices = useMemo(
    () => (category === 'All' ? services : services.filter((s) => s.category === category)),
    [category],
  )

  const selected = services.filter((s) => selectedIds.includes(s.id))
  const totalMinutes = selected.reduce((sum, s) => sum + s.minutes, 0)
  const servicesTotal = selected.reduce((sum, s) => sum + s.price, 0)
  const homeFee = serviceType === 'Home service' ? HOME_SERVICE_FEE : 0
  const total = servicesTotal + homeFee

  const isSunday = date !== '' && new Date(`${date}T00:00`).getDay() === 0

  const errors = {
    services: selected.length === 0 ? 'Choose at least one service.' : '',
    date: !date ? 'Please pick a date.' : isSunday ? 'We are closed on Sundays. Please pick another day.' : '',
    time: time ? '' : 'Please pick a time slot.',
    name: form.name.trim() ? '' : 'Please enter your name.',
    phone: /^\d{10}$/.test(form.phone) ? '' : 'Enter a 10-digit WhatsApp number.',
  }
  const isValid = Object.values(errors).every((e) => !e)

  function toggleService(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function sendBooking() {
    setShowErrors(true)
    if (!isValid) return

    const booking = {
      ref: generateBookingRef(),
      name: form.name.trim(),
      phone: form.phone,
      email: form.email.trim(),
      date,
      time,
      staff,
      serviceType,
      services: selected,
      totalMinutes,
      homeFee,
      total,
      notes: form.notes.trim(),
    }

    const link = buildBookingLink(booking)
    const win = window.open(link, '_blank')
    // If the browser blocked the pop-up, open the link in this tab instead
    if (!win) window.location.href = link
  }

  return (
    <>
      <section className="book-hero">
        <div className="book-hero-inner">
          <p className="eyebrow eyebrow-center eyebrow-line">Instant WhatsApp Booking</p>
          <h1 className="book-title">Book Your Appointment</h1>
          <p className="section-text">
            Complete the 5 quick steps below and send your confirmed summary directly to our WhatsApp desk.
          </p>
        </div>
      </section>

      <div className="book-layout">
        <div className="book-steps">
          {/* Step 1: services */}
          <section className="step-card">
            <div className="step-head">
              <span className="step-num">1</span>
              <div>
                <h2>Select Services</h2>
                <p>Add one or more treatments to your appointment.</p>
              </div>
            </div>

            <div className="chip-row" role="tablist" aria-label="Service categories">
              {serviceCategories.map((c) => (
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

            <div className="service-list">
              {visibleServices.map((s) => {
                const isSelected = selectedIds.includes(s.id)
                return (
                  <div className="service-row" key={s.id}>
                    <div className="service-row-info">
                      <strong>{s.name}</strong>
                      <span>
                        {s.category} • {s.minutes} min • <b>₹{s.price.toLocaleString('en-IN')}</b>
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`btn row-btn ${isSelected ? 'selected' : 'btn-primary'}`}
                      onClick={() => toggleService(s.id)}
                    >
                      {isSelected ? 'Remove' : '+ Add'}
                    </button>
                  </div>
                )
              })}
            </div>
            {showErrors && errors.services && <span className="field-error">{errors.services}</span>}
          </section>

          {/* Step 2: date & time */}
          <section className="step-card">
            <div className="step-head">
              <span className="step-num">2</span>
              <div>
                <h2>Preferred Date &amp; Time</h2>
                <p>Open Mon–Sat, 10 AM – 8 PM (Closed Sundays).</p>
              </div>
            </div>

            <div className="field">
              <label htmlFor="book-date">
                Preferred Date <span>*</span>
              </label>
              <input
                id="book-date"
                type="date"
                className="field-input"
                min={todayString()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {(showErrors || date) && errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            <div className="field">
              <label>
                Preferred Time Slot (30-min intervals) <span>*</span>
              </label>
              <div className="time-grid">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-slot ${time === slot ? 'active' : ''}`}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {showErrors && errors.time && <span className="field-error">{errors.time}</span>}
            </div>
          </section>

          {/* Step 3: staff */}
          <section className="step-card">
            <div className="step-head">
              <span className="step-num">3</span>
              <div>
                <h2>Staff Preference (Optional)</h2>
                <p>Choose a specialist or leave as Any available.</p>
              </div>
            </div>

            <div className="field">
              <label htmlFor="book-staff">Preferred Stylist / Specialist</label>
              <select
                id="book-staff"
                className="price-select"
                value={staff}
                onChange={(e) => setStaff(e.target.value)}
              >
                {staffOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Step 4: customer details */}
          <section className="step-card">
            <div className="step-head">
              <span className="step-num">4</span>
              <div>
                <h2>Your Details</h2>
                <p>We&apos;ll include these in your WhatsApp confirmation.</p>
              </div>
            </div>

            <div className="field-grid">
              <div className="field">
                <label htmlFor="book-name">
                  Full Name <span>*</span>
                </label>
                <input
                  id="book-name"
                  className="field-input"
                  placeholder="e.g., Ananya Karthik"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {showErrors && errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="book-phone">
                  WhatsApp Number (10-digit) <span>*</span>
                </label>
                <input
                  id="book-phone"
                  className="field-input"
                  inputMode="numeric"
                  placeholder="e.g., 9876543210"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                  }
                />
                {showErrors && errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="book-email">Email (Optional)</label>
              <input
                id="book-email"
                type="email"
                className="field-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="field">
              <label>
                Service Type <span>*</span>
              </label>
              <div className="type-row">
                <button
                  type="button"
                  className={`type-option ${serviceType === 'At salon' ? 'active' : ''}`}
                  onClick={() => setServiceType('At salon')}
                >
                  <img src={iconSalon} alt="" width="16" />
                  At salon
                </button>
                <button
                  type="button"
                  className={`type-option ${serviceType === 'Home service' ? 'active' : ''}`}
                  onClick={() => setServiceType('Home service')}
                >
                  <img src={iconHome} alt="" width="16" />
                  Home service (+₹{HOME_SERVICE_FEE})
                </button>
              </div>
            </div>

            <div className="field">
              <label htmlFor="book-notes">Notes / Special Requests (Optional)</label>
              <textarea
                id="book-notes"
                className="field-input"
                rows={3}
                placeholder="Allergies, bridal trial notes, or parking info..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </section>

          {/* Step 5: review & send */}
          <section className="step-card">
            <div className="step-head">
              <span className="step-num">5</span>
              <div>
                <h2>Review &amp; Confirm</h2>
                <p>Check your summary and send via WhatsApp.</p>
              </div>
            </div>

            <div className="summary-box">
              <p>
                <strong>Services:</strong> {selected.length ? selected.map((s) => s.name).join(', ') : 'None selected'}
              </p>
              <p>
                <strong>Date &amp; Time:</strong> {date ? formatDate(date) : 'Not selected'}
                {time ? ` at ${time}` : ''}
              </p>
              <p>
                <strong>Staff:</strong> {staff}
              </p>
              <p>
                <strong>Service Type:</strong> {serviceType}
              </p>
              {homeFee > 0 && (
                <p>
                  <strong>Home service fee:</strong> ₹{homeFee}
                </p>
              )}
              <p>
                <strong>Total Duration:</strong> {totalMinutes} min
              </p>
              <p>
                <strong>Estimated Total:</strong> ₹{total.toLocaleString('en-IN')}
              </p>
            </div>

            <button type="button" className="send-btn" onClick={sendBooking}>
              <img src={iconSendWa} alt="" width="13" />
              Send Booking on WhatsApp
            </button>
          </section>
        </div>

        <aside className="order-bag">
          <h2>Your Booking Cart</h2>

          {selected.length === 0 ? (
            <p className="bag-empty">No services selected yet. Choose one or more services in Step 1.</p>
          ) : (
            <ul className="bag-items">
              {selected.map((s) => (
                <li className="bag-item" key={s.id}>
                  <span>{s.name}</span>
                  <span>{s.minutes} min</span>
                  <span>₹{s.price.toLocaleString('en-IN')}</span>
                  <button type="button" className="bag-remove" onClick={() => toggleService(s.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className="book-aside-note">Total duration: {totalMinutes} min</p>
          {homeFee > 0 && <p className="book-aside-note">Home service fee: ₹{homeFee}</p>}

          <div className="bag-total">
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>
        </aside>
      </div>
    </>
  )
}