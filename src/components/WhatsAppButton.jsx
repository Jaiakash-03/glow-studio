import '../styles/footer.css'

const PHONE = '91XXXXXXXXXX' // client's number, with country code, no + sign
const MESSAGE = 'Hi, I would like to know more about your services.'

export default function WhatsAppButton() {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      💬
    </a>
  )
}