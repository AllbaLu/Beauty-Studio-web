import { motion } from 'framer-motion'
import useReviews from '../../hooks/useReviews'
import ReviewCard from '../ReviewCard/ReviewCard'

export default function Reviews() {
  const { reviews, isLoading } = useReviews()

  return (
    <section className="page-section reviews-section bg-light">
      <div className="container">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Reseñas</span>
          <h2 className="section-title">Lo que dicen nuestras clientas</h2>
          <p className="section-copy">Experiencias reales con resultados premium y atención personalizada.</p>
        </div>
        <div className="row g-4">
          {isLoading ? (
            <div className="col-12 text-center">Cargando reseñas...</div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="col-12 col-md-6">
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  <ReviewCard review={review} />
                </motion.div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
