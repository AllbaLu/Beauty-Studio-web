import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-5 text-center">
        <div className="footer-brand mb-4">
          <span>Studio</span>
          <strong>Élégance</strong>
        </div>
        <div className="footer-grid">
          <div>
            <h5>Redes Sociales</h5>
            <div className="social-links">
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="TikTok">
                <FaTiktok />
              </a>
              <a href="https://wa.me/1234567890" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>
          <div>
            <h5>Horario</h5>
            <p>Lun - Vie: 10:00 - 19:00</p>
            <p>Sáb: 10:00 - 15:00</p>
          </div>
        </div>
        <p className="footer-copy mt-4">© {new Date().getFullYear()} Studio Élégance. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
