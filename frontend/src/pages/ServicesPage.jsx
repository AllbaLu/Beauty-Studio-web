import Services from '../components/Services/Services'

export default function ServicesPage() {
  return (
    <section className="page-section bg-light" id="services-page">
      <div className="container py-5">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Servicios</span>
          <h2 className="section-title">Belleza permanente con toque premium</h2>
          <p className="section-copy">
            Descubre nuestra oferta completa de maquillaje permanente, pestañas y depilación.
          </p>
        </div>
        <Services compact />
      </div>
    </section>
  )
}
