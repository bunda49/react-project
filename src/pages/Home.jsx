import { useState } from "react";
import Navbar from "../components/Navbar";
import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";
import { posts } from "../data/posts";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filteredPosts;

  return (
    <>
      <Navbar onCategoryChange={setActiveCategory} activeCategory={activeCategory} />

      <main className="home-main">
        {/* Hero / Featured Post */}
        {featured && activeCategory === "All" && (
          <section className="hero">
            <div className="hero-inner">
              <div className="hero-text">
                <span className="hero-label">Featured</span>
                <h1 className="hero-title">{featured.title}</h1>
                <p className="hero-excerpt">{featured.excerpt}</p>
                <div className="hero-meta">
                  <div className="author-avatar large">{featured.author.charAt(0)}</div>
                  <div>
                    <p className="hero-author">{featured.author}</p>
                    <p className="hero-date">
                      {featured.date} · {featured.readTime}
                    </p>
                  </div>
                </div>
                <a href={`/post/${featured.id}`} className="hero-cta">
                  Read article →
                </a>
              </div>
              <div className="hero-image-wrap">
                <img src={featured.image} alt={featured.title} className="hero-image" />
                <span className="hero-category-badge">{featured.category}</span>
              </div>
            </div>
          </section>
        )}

        {/* Posts Grid */}
        <section className="posts-section">
          <div className="posts-section-inner">
            <h2 className="section-heading">
              {activeCategory === "All" ? "Latest posts" : activeCategory}
            </h2>
            {filteredPosts.length === 0 ? (
              <p className="no-posts">No posts in this category yet.</p>
            ) : (
              <div className="posts-grid">
                {(activeCategory === "All" ? rest : filteredPosts).map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}