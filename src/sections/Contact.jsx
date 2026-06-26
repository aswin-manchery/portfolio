function Contact() {
  return (
    <section id="contact">
      <div className="contact-container">

        <div className="contact-left">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="contact-desc">
            I am just getting started in Cyber Security and I am
            always open to connecting with people in the field.
            Whether you want to share resources, collaborate, or
            just say hello — my inbox is always open!
          </p>
          <div className="contact-items">
            <a href="mailto:aswinsasi484@gmail.com" className="contact-item">
              <span className="contact-item-icon">📧</span>
              <div className="contact-item-info">
                <span className="contact-item-label">Email</span>
                <span className="contact-item-value">aswinsasi484@gmail.com</span>
              </div>
            </a>
            <a href="https://github.com/aswin-manchery" target="_blank" rel="noreferrer" className="contact-item">
              <span className="contact-item-icon">🐙</span>
              <div className="contact-item-info">
                <span className="contact-item-label">GitHub</span>
                <span className="contact-item-value">github.com/aswin-manchery</span>
              </div>
            </a>
            <div className="contact-item">
              <span className="contact-item-icon">📍</span>
              <div className="contact-item-info">
                <span className="contact-item-label">Location</span>
                <span className="contact-item-value">Ponnani, Kerala, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-card">
            <h3 className="contact-card-title">Send a Message</h3>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input type="text" className="form-input" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Your Email</label>
              <input type="email" className="form-input" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input form-textarea" placeholder="Hey Aswin, I wanted to connect..."></textarea>
            </div>
            <button className="btn-primary contact-btn">
              Send Message
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact