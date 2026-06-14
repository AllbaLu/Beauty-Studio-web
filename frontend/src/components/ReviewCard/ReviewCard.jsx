import { FaStar } from 'react-icons/fa'

export default function ReviewCard({ review }) {
  return (
    <article className="review-card shadow-sm">
      <div className="review-banner" style={{ backgroundImage: `url(${review.image})` }} />
      <div className="review-body">
        <div className="rating">
          {Array.from({ length: review.rating }, (_, index) => (
            <FaStar key={index} />
          ))}
        </div>
        <p>{review.comment}</p>
        <strong>{review.client_name}</strong>
      </div>
    </article>
  )
}
