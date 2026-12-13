// Replace with the client's WhatsApp number (country code, no + sign)
export const BUSINESS_PHONE = '91XXXXXXXXXX'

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