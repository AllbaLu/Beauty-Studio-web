import { createContext, useContext, useEffect, useState } from 'react'
import { getReviews } from '../services/reviewService'

const ReviewsContext = createContext(null)

const initialReviews = [
  {
    id: 1,
    client_name: 'Isabella M.',
    comment: 'El resultado es impecable: cejas perfectas, atención detallada y ambiente premium.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    client_name: 'Sofía G.',
    comment: 'El tratamiento de pestañas se ve natural y elegante. Me encantó el servicio VIP.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
]

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(initialReviews)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      try {
        const response = await getReviews()
        if (response?.length) setReviews(response)
      } catch (error) {
        console.warn('No se pudo cargar reseñas desde API, usando datos locales.', error)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  return <ReviewsContext.Provider value={{ reviews, isLoading }}>{children}</ReviewsContext.Provider>
}

export function useReviewsContext() {
  const context = useContext(ReviewsContext)
  if (!context) throw new Error('useReviewsContext debe usarse dentro de ReviewsProvider')
  return context
}
