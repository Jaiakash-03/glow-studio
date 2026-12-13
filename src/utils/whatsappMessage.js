// Replace with the client's WhatsApp number (country code, no + sign)
export const BUSINESS_PHONE = '91XXXXXXXXXX'

export function formatDate(iso) {
  const [year, month, day] = iso.split('-')
  return `${day}/${month}/${year}`
}

export function generateOrderRef() {
  return 'GS' + Date.now().toString().slice(-6)
}

export function buildWhatsAppLink(order) {
  const lines = [
    `Order Ref: ${order.ref}`,
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    '',
    'Items:',
    ...order.items.map((i) => `- ${i.name} x${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`),
    '',
    `Total: ₹${order.total.toLocaleString('en-IN')}`,
    '',
    'Please confirm availability and share payment details.',
  ]
  return `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function generateBookingRef() {
  return 'BK' + Date.now().toString().slice(-6)
}

export function buildBookingLink(booking) {
  const lines = [
    `Booking Ref: ${booking.ref}`,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    ...(booking.email ? [`Email: ${booking.email}`] : []),
    `Date: ${formatDate(booking.date)}`,
    `Time: ${booking.time}`,
    `Staff: ${booking.staff}`,
    `Service Type: ${booking.serviceType}`,
    '',
    'Services:',
    ...booking.services.map((s) => `- ${s.name} (${s.minutes} min) = ₹${s.price.toLocaleString('en-IN')}`),
    '',
    `Total Duration: ${booking.totalMinutes} min`,
    ...(booking.homeFee > 0 ? [`Home service fee: ₹${booking.homeFee}`] : []),
    `Estimated Total: ₹${booking.total.toLocaleString('en-IN')}`,
    ...(booking.notes ? ['', `Notes: ${booking.notes}`] : []),
    '',
    'Please confirm this appointment.',
  ]
  return `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`
}