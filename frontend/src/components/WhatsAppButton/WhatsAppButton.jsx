import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-button" href="https://wa.me/1234567890" target="_blank" rel="noreferrer" aria-label="WhatsApp">
      <FaWhatsapp />
      <span>Reservar</span>
    </a>
  )
}
