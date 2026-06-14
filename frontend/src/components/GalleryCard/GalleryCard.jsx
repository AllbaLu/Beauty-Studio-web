import { useState } from 'react'

export default function GalleryCard({ item }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <article className="gallery-card" onClick={() => setIsOpen(true)}>
        <div className="gallery-image" style={{ backgroundImage: `url(${item.image})` }} />
        <div className="gallery-meta">
          <span>{item.category}</span>
          <h3>{item.label}</h3>
        </div>
      </article>
      {isOpen && (
        <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="btn-close" aria-label="Close" onClick={() => setIsOpen(false)} />
            <img src={item.image} alt={item.label} />
            <div className="modal-description">
              <h3>{item.label}</h3>
              <p>{item.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
