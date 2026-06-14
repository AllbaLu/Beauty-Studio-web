import BeautyTips from '../components/BeautyTips/BeautyTips'

export default function BlogPage() {
  return (
    <section className="page-section bg-light" id="blog-page">
      <div className="container py-5">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Consejos</span>
          <h2 className="section-title">Blog de belleza y cuidado profesional</h2>
          <p className="section-copy">
            Descubre artículos pensados para clientes de maquillaje permanente y extensiones de pestañas.
          </p>
        </div>
        <BeautyTips compact />
      </div>
    </section>
  )
}
