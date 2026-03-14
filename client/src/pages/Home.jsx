import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to FormieSync 💬</h1>
          <p>
            A modern community platform where people share ideas,
            ask questions and grow together.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="btn-primary">Get Started</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about">
        <h2>🌍 About the Community</h2>
        <p>
          FormieSync is built for students, developers and creators.
          Share posts, discuss ideas, ask doubts, and collaborate with others.
        </p>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>✨ Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>📝 Create Posts</h3>
            <p>Share thoughts, links and images.</p>
          </div>

          <div className="feature-card">
            <h3>💬 Discussions</h3>
            <p>Comment and interact with community.</p>
          </div>

          <div className="feature-card">
            <h3>⭐ Save Posts</h3>
            <p>Bookmark useful content.</p>
          </div>

          <div className="feature-card">
            <h3>👑 Admin Panel</h3>
            <p>Moderation and platform analytics.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to join the community?</h2>
        <Link to="/register" className="btn-primary big">
          Create Free Account
        </Link>
      </section>

    </div>
  );
}
