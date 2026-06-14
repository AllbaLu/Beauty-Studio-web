import { createContext, useContext, useEffect, useState } from 'react'
import { getServices } from '../services/serviceService'

const ServicesContext = createContext(null)

const initialServices = [
  {
    id: 1,
    name: 'Powder Brows',
    category: 'Maquillaje Permanente',
    description: 'Efecto suave y natural para cejas definidas con acabado polvado.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    name: 'Ombre Brows',
    category: 'Maquillaje Permanente',
    description: 'Cejas llenas y modernas con gradiente cuidadosamente sombreado.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1543353071-087092ec393b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    name: 'Volumen',
    category: 'Extensiones de Pestañas',
    description: 'Pestañas ligeras de volumen para un efecto glamoroso y duradero.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  },
]

export function ServicesProvider({ children }) {
  const [services, setServices] = useState(initialServices)
  const [isLoading, setIsLoading] = useState(false)
  const [featuredCategory, setFeaturedCategory] = useState('Maquillaje Permanente')

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      try {
        const response = await getServices()
        if (response?.length) setServices(response)
      } catch (error) {
        console.warn('No se pudo cargar servicios desde API, usando datos locales.', error)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  return (
    <ServicesContext.Provider value={{ services, isLoading, featuredCategory, setFeaturedCategory }}>
      {children}
    </ServicesContext.Provider>
  )
}

export function useServicesContext() {
  const context = useContext(ServicesContext)
  if (!context) throw new Error('useServicesContext debe usarse dentro de ServicesProvider')
  return context
}
