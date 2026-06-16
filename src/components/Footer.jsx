import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-mark">&#9632;</span>
            <span className="logo-text">Devlog</span>
          </Link>
          <p className="footer-tagline">
            Thoughtful writing for developers who care about their craft.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4 className="footer-col-title">Topics</h4>
            <Link to="/" className="footer-link">Engineering</Link>
            <Link to="/" className="footer-link">Design</Link>
            <Link to="/" className="footer-link">React</Link>
            <Link to="/" className="footer-link">Career</Link>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Site</h4>
            <Link to="/" className="footer-link">Home</Link>
            <a href="#about" className="footer-link">About</a>
            <a href="#newsletter" className="footer-link">Newsletter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© {year} Devlog. Built with React & Vite.</p>
      </div>
    </footer>
  );
}