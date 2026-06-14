import { motion } from 'framer-motion'
import useBlogs from '../../hooks/useBlogs'
import BlogCard from '../BlogCard/BlogCard'

export default function BeautyTips({ compact = false }) {
  const { posts, isLoading } = useBlogs()

  return (
    <section className={`beauty-tips-section ${compact ? 'compact' : ''}`}>
      <div className="container">
        <div className="row gy-4">
          {isLoading ? (
            <div className="col-12 text-center">Cargando consejos...</div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className={compact ? 'col-12 col-md-6' : 'col-12 col-md-4'}>
                <motion.div whileHover={{ y: -6 }}>
                  <BlogCard post={post} />
                </motion.div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
