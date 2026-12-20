function Projects() {
  const projects = [
    {
      number: "01",
      name: "EntertainmentHub",
      category: "Full Stack Web Application",
      status: "COMPLETED",
      description:
        "A movie and TV discovery and review platform where users can explore entertainment, write reviews, rate titles, comment and create collections.",
      technologies: [
        "Python",
        "Django",
        "PostgreSQL",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      live: "https://entertainmenthub-5asn.onrender.com",
      github: "https://github.com/SOMASAGAR/EntertainmentHub",
    },
    {
      number: "02",
      name: "E-Commerce Platform",
      category: "Full Stack E-Commerce Application",
      status: "UPCOMING",
      description:
        "A modern e-commerce application focused on product presentation, shopping experience, user accounts and order management.",
      technologies: [
        "Python",
        "Django",
        "React",
        "PostgreSQL",
      ],
      live: null,
      github: null,
    },
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">MY RECENT WORK</span>

          <h2>
            Featured <span className="text-accent">Projects.</span>
          </h2>

          <p>
            A selection of projects showcasing my development
            skills and practical experience.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-top">
                <span>{project.number}</span>
                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {!project.live && (
                  <span>Coming Soon</span>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Projects