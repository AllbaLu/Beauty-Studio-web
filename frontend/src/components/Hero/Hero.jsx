import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="eyebrow">Maquillaje permanente & belleza premium</span>
          <h1>Realza tu belleza natural con resultados elegantes y duraderos</h1>
          <p className="hero-copy">
            Cejas, pestañas y maquillaje permanente diseñados para una apariencia sofisticada y sin esfuerzo.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Reservar Cita
            </Link>
            <Link to="/services" className="btn btn-outline-light btn-lg">
              Ver Servicios
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
