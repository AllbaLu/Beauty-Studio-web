import Portfolio from '../components/Portfolio/Portfolio'

export default function PortfolioPage() {
  return (
    <section className="page-section" id="portfolio-page">
      <div className="container py-5">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Portfolio</span>
          <h2 className="section-title">Nuestros resultados reales</h2>
          <p className="section-copy">
            Inspírate con nuestro portfolio de cejas, labios, pestañas y transformaciones antes y después.
          </p>
        </div>
        <Portfolio />
      </div>
    </section>
  )
}
