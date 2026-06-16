import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";
import { posts } from "../data/posts";

export default function Post() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  const related = posts.filter((p) => p.id !== Number(id) && p.category === post?.category).slice(0, 2);

  if (!post) {
    return (
      <div className="not-found">
        <Navbar />
        <div className="not-found-body">
          <h1>Post not found</h1>
          <Link to="/" className="back-link">← Back to home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="post-main">
        {/* Post Header */}
        <header className="post-header">
          <div className="post-header-inner">
            <Link to="/" className="back-link">← All posts</Link>
            <span className="post-category-label">{post.category}</span>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>
            <div className="post-byline">
              <div className="author-avatar large">{post.author.charAt(0)}</div>
              <div>
                <p className="byline-author">{post.author}</p>
                <p className="byline-date">{post.date} · {post.readTime}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="post-cover">
          <img src={post.image} alt={post.title} className="post-cover-image" />
        </div>

        {/* Article Body */}
        <article className="post-body">
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="related-section">
            <div className="related-inner">
              <h2 className="section-heading">More in {post.category}</h2>
              <div className="posts-grid narrow">
                {related.map((r) => (
                  <BlogCard key={r.id} post={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}