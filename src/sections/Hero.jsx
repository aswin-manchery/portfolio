function Hero() {
  return (
    <section id="hero">
      <div className="hero-container">

        <div className="hero-badge">
          <span className="badge-dot"></span>
          Open to opportunities - Ponnani, Kerala
        </div>

        <h1 className="hero-name">
          Hi, I am <span className="highlight">Aswin</span>
        </h1>

        <h2 className="hero-role">
          Aspiring Cyber Security Professional
        </h2>

        <p className="hero-description">
          Just started my journey into the world of Cyber Security.
          Currently learning the fundamentals, networking, ethical hacking,
          and how to protect systems from real world threats.
          Follow my journey as I grow from beginner to professional.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">
            Get in Touch
          </a>
          <a 
            href="https://github.com/aswin-manchery"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            GitHub Profile
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">1</span>
            <span className="stat-label">Week In</span>
          </div>
          <div className="stat">
            <span className="stat-number">1</span>
            <span className="stat-label">Course Active</span>
          </div>
          <div className="stat">
            <span className="stat-number">Many</span>
            <span className="stat-label">To Learn</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero