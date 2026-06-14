import { useState } from 'react'
import { motion } from 'framer-motion'
import GalleryCard from '../GalleryCard/GalleryCard'

const items = [
  { id: 1, category: 'Cejas', label: 'Powder Brows', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80' },
  { id: 2, category: 'Labios', label: 'Lip Blush', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80' },
  { id: 3, category: 'Pestañas', label: 'Extensión de Volumen', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80' },
  { id: 4, category: 'Antes y Después', label: 'Diseño completo', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80' },
  { id: 5, category: 'Cejas', label: 'Microblading', image: 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?auto=format&fit=crop&w=900&q=80' },
]

const filters = ['Todas', 'Cejas', 'Labios', 'Pestañas', 'Antes y Después']

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')

  const filtered = selectedCategory === 'Todas' ? items : items.filter((item) => item.category === selectedCategory)

  return (
    <section className="portfolio-section">
      <div className="text-center mb-4">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`btn btn-outline-secondary btn-sm me-2 mb-2 ${selectedCategory === filter ? 'active' : ''}`}
            onClick={() => setSelectedCategory(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="portfolio-grid">
        {filtered.map((item) => (
          <motion.div key={item.id} whileHover={{ scale: 1.02 }}>
            <GalleryCard item={item} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
