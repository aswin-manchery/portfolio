function About() {
  return (
    <section id="about">
      <div className="about-container">
        <div className="about-left">
          <div className="about-image-wrapper">
            <img src="/profile.webp" alt="Aswin" className="about-image" />
          </div>
          <div className="about-links">
            <a href="https://github.com/aswin-manchery" target="_blank" rel="noreferrer" className="about-social">GitHub</a>
            <a href="mailto:aswinsasi484@gmail.com" className="about-social">Email</a>
          </div>
        </div>
        <div className="about-right">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Who I Am</h2>
          <p className="about-text">
            Hey! I am Aswin, from Ponnani, Kerala. I recently took
            my first step into the world of Cyber Security and I am
            loving every bit of it.
          </p>
          <p className="about-text">
            I started my cyber security course just a week ago, and
            I am already fascinated by how systems work, how attacks
            happen, and most importantly how to defend against them.
          </p>
          <p className="about-text">
            This portfolio is my public learning journal. Every
            skill I pick up, every project I build, every milestone
            I hit. I believe in learning in public and growing every single day.
          </p>
          <div className="about-facts">
            <div className="fact">
              <span className="fact-icon">📍</span>
              <span>Ponnani, Kerala, India</span>
            </div>
            <div className="fact">
              <span className="fact-icon">🎯</span>
              <span>Goal: Cyber Security Professional</span>
            </div>
            <div className="fact">
              <span className="fact-icon">📚</span>
              <span>Currently: Cyber Security Fundamentals</span>
            </div>
            <div className="fact">
              <span className="fact-icon">💡</span>
              <span>Interested in: Ethical Hacking, Network Security</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About