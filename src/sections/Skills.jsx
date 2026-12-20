function Skills() {
  const skillCategories = [
    {
      number: "01",
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces.",
      skills: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "ReactJS"],
    },
    {
      number: "02",
      title: "Backend Development",
      description: "Developing server-side applications and business logic.",
      skills: ["Python", "Django"],
    },
    {
      number: "03",
      title: "Database Management",
      description: "Working with relational databases and data management.",
      skills: ["SQLite", "PostgreSQL"],
    },
    {
      number: "04",
      title: "Development Tools",
      description: "Tools used for development and version control.",
      skills: ["Git", "GitHub", "VS Code"],
    },
    {
      number: "05",
      title: "Application Development",
      description: "Building practical features and interactive application workflows.",
      skills: ["CRUD Operations", "Authentication", "Form Handling", "Validation"],
    },
    {
      number: "06",
      title: "Deployment & Hosting",
      description: "Publishing applications and managing source code.",
      skills: ["Render", "Git", "GitHub"],
    },
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-heading">
          <span className="hero-label">MY TECHNICAL EXPERTISE</span>

          <h2>
            Technical <span className="text-accent">Skills.</span>
          </h2>

          <p>Technologies and tools I use to build digital products.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.number}>
              <div className="skill-card-top">
                <span className="skill-number">{category.number}</span>
                <span className="skill-arrow">↗</span>
              </div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills