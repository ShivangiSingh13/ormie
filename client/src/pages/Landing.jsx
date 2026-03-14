import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="landing">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to FormieSync 💬</h1>
        <p>
          A modern community platform where people share ideas,
          ask questions and grow together.
        </p>

        <div className="hero-buttons">
          <Link to="/register" className="primary-btn">Get Started</Link>
          <Link to="/login" className="secondary-btn">Login</Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <h3>📝 Create Posts</h3>
          <p>Share knowledge, links and images with community.</p>
        </div>

        <div className="feature-card">
          <h3>💬 Discussions</h3>
          <p>Comment, vote and engage with others.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Save & Follow</h3>
          <p>Bookmark posts and track activity easily.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        © 2026 FormieSync — Built with MERN Stack 🚀
      </footer>

    </div>
  );
}
