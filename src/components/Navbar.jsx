import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const categories = ["All", "Engineering", "Design", "React", "CSS", "Career", "Productivity"];

export default function Navbar({ onCategoryChange, activeCategory }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-mark">&#9632;</span>
          <span className="logo-text">Devlog</span>
        </Link>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar-nav ${menuOpen ? "open" : ""}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <a href="#about" className="nav-link" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </nav>
      </div>

      {isHome && (
        <div className="category-bar">
          <div className="category-inner">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => onCategoryChange && onCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}