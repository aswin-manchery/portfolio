function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <span className="footer-logo">
            Aswin<span className="nav-logo-dot">.</span>
          </span>
          <p className="footer-tagline">
            Aspiring Cyber Security Professional
          </p>
        </div>

        <div className="footer-center">
          <p className="footer-copy">Built with React + Vite</p>
          <p className="footer-copy">2025 Aswin. All rights reserved.</p>
        </div>

        <div className="footer-right">
          <a href="https://github.com/aswin-manchery" target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
          <a href="mailto:aswinsasi484@gmail.com" className="footer-link">Email</a>
        </div>

      </div>
    </footer>
  )
}

export default Footer