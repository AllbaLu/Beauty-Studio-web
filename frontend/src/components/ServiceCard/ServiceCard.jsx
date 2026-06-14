import { FaChevronRight } from 'react-icons/fa'

export default function ServiceCard({ service }) {
  return (
    <article className="service-card shadow-sm">
      <div className="service-card-image" style={{ backgroundImage: `url(${service.image})` }} />
      <div className="service-card-body">
        <span className="service-category">{service.category}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <div className="service-card-footer">
          <span className="service-price">${service.price}</span>
          <button type="button" className="btn btn-link">
            Ver detalles <FaChevronRight />
          </button>
        </div>
      </div>
    </article>
  )
}
