export default function BlogCard({ post }) {
  return (
    <article className="blog-card shadow-sm">
      <div className="blog-image" style={{ backgroundImage: `url(${post.image})` }} />
      <div className="blog-body">
        <span className="blog-category">Consejos</span>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
      </div>
    </article>
  )
}
