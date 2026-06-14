import ContactSection from '../components/ContactSection/ContactSection'

export default function ContactPage() {
  return (
    <section className="page-section" id="contact-page">
      <div className="container py-5">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Contacto</span>
          <h2 className="section-title">Conecta con nosotros</h2>
          <p className="section-copy">
            Estamos listos para ayudarte a reservar tu cita de maquillaje permanente o extensión de pestañas.
          </p>
        </div>
        <ContactSection full />
      </div>
    </section>
  )
}
