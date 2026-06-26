function Skills() {
  const skills = [
    {
      category: "Currently Learning",
      icon: "📚",
      items: [
        { name: "Network Security", level: 20 },
        { name: "Linux Fundamentals", level: 15 },
        { name: "Cyber Security Basics", level: 25 },
        { name: "Ethical Hacking Concepts", level: 10 },
      ]
    },
    {
      category: "Tools Exploring",
      icon: "🛠️",
      items: [
        { name: "Kali Linux", level: 10 },
        { name: "Wireshark", level: 5 },
        { name: "Nmap", level: 5 },
        { name: "VirtualBox", level: 20 },
      ]
    },
    {
      category: "Coming Soon",
      icon: "🎯",
      items: [
        { name: "Penetration Testing", level: 0 },
        { name: "Metasploit", level: 0 },
        { name: "Python for Security", level: 0 },
        { name: "CTF Challenges", level: 0 },
      ]
    }
  ]

  return (
    <section id="skills">
      <div className="skills-container">
        <span className="section-tag">What I Know</span>
        <h2 className="section-title">Skills</h2>
        <p className="skills-subtitle">
          Honest progress bars — tracking my journey from zero to professional.
        </p>
        <div className="skills-grid">
          {skills.map(function(group) {
            return (
              <div key={group.category} className="skill-card">
                <div className="skill-card-header">
                  <span className="skill-icon">{group.icon}</span>
                  <h3 className="skill-category">{group.category}</h3>
                </div>
                <div className="skill-items">
                  {group.items.map(function(skill) {
                    return (
                      <div key={skill.name} className="skill-item">
                        <div className="skill-info">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-percent">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div
                            className="skill-fill"
                            style={{ width: skill.level + "%" }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills