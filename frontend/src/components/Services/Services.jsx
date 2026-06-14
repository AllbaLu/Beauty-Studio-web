import { useMemo } from 'react'
import { motion } from 'framer-motion'
import useServices from '../../hooks/useServices'
import ServiceCard from '../ServiceCard/ServiceCard'

const categories = ['Maquillaje Permanente', 'Extensiones de Pestañas', 'Depilación con Cera', 'Servicios Especiales']

export default function Services({ compact = false }) {
  const { services, featuredCategory, setFeaturedCategory, isLoading } = useServices()

  const filteredServices = useMemo(
    () => services.filter((service) => service.category === featuredCategory),
    [services, featuredCategory],
  )

  return (
    <section className="services-section">
      {!compact && (
        <div className="service-tabs mb-4 text-center">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`btn btn-light btn-sm me-2 ${featuredCategory === category ? 'active' : ''}`}
              onClick={() => setFeaturedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="row g-4">
        {isLoading ? (
          <div className="col-12 text-center">Cargando servicios...</div>
        ) : (
          filteredServices.map((service) => (
            <div key={service.id} className="col-12 col-md-6 col-lg-4">
              <motion.div whileHover={{ y: -8 }}>
                <ServiceCard service={service} />
              </motion.div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
