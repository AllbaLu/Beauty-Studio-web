import { motion } from 'framer-motion'

export default function AboutSection() {
  return (
    <section className="page-section about-section" id="about">
      <div className="container d-grid about-grid align-items-center">
        <motion.div className="about-image" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div className="image-frame" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <span className="eyebrow">Sobre nosotros</span>
          <h2>Un estudio premium de belleza para tratamientos profesionales</h2>
          <p>
            En Studio Élégance ofrecemos un ambiente íntimo y exclusivo donde cada detalle está pensado para
            realzar tu confianza y belleza natural.
          </p>
          <ul className="about-list">
            <li>Asesoría personalizada para tu diseño de cejas</li>
            <li>Protocolos sanitarios estrictos y atención de lujo</li>
            <li>Equipo certificado en maquillaje permanente y pestañas</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
