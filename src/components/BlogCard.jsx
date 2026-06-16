import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/post/${post.id}`} className="card-image-link">
        <div className="card-image-wrapper">
          <img src={post.image} alt={post.title} className="card-image" loading="lazy" />
          <span className="card-category">{post.category}</span>
        </div>
      </Link>
      <div className="card-body">
        <div className="card-meta">
          <span className="card-date">{post.date}</span>
          <span className="meta-dot">·</span>
          <span className="card-read-time">{post.readTime}</span>
        </div>
        <Link to={`/post/${post.id}`} className="card-title-link">
          <h2 className="card-title">{post.title}</h2>
        </Link>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-footer">
          <div className="card-author">
            <div className="author-avatar">
              {post.author.charAt(0)}
            </div>
            <span className="author-name">{post.author}</span>
          </div>
          <Link to={`/post/${post.id}`} className="read-more">
            Read →
          </Link>
        </div>
      </div>
    </article>
  );
}