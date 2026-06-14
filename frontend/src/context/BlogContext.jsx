import { createContext, useContext, useEffect, useState } from 'react'
import { getBlogs } from '../services/blogService'

const BlogContext = createContext(null)

const initialPosts = [
  {
    id: 1,
    title: 'Cuidados esenciales para Powder Brows',
    slug: 'cuidados-powder-brows',
    summary: 'Aprende qué hacer después de tu sesión para mantener el color y la forma perfecta.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Prepara tus pestañas para una extensión ideal',
    slug: 'preparacion-pestanas',
    summary: 'Consejos profesionales para llegar lista a tu cita de pestañas y obtener el mejor resultado.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
  },
]

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      try {
        const response = await getBlogs()
        if (response?.length) setPosts(response)
      } catch (error) {
        console.warn('No se pudieron cargar posts desde API, usando datos locales.', error)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  return <BlogContext.Provider value={{ posts, isLoading }}>{children}</BlogContext.Provider>
}

export function useBlogContext() {
  const context = useContext(BlogContext)
  if (!context) throw new Error('useBlogContext debe usarse dentro de BlogProvider')
  return context
}
