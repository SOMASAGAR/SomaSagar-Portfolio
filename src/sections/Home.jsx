function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">

        <div className="hero-content">

          <span className="hero-label">
            PYTHON FULL STACK DEVELOPER
          </span>

          <h1>
            Hello, I'm
            <br />
            <span
              className="text-accent"
              style={{ whiteSpace: "nowrap" }}
            >
              Soma Sagar.
            </span>
            <br />
            I Build Digital
            <br />
            Experiences.
          </h1>

          <p className="hero-description">
            I'm a Python Full Stack Developer passionate about
            building modern web applications and practical
            software solutions using technology.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn btn-primary">
              View My Projects →
            </a>

            <a
              href="/resume/SomaSagar_ATS_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              download="somasagar_ATS_resume.pdf"
            >
              Download Resume ↓
            </a>

          </div>

          <div className="hero-socials">
            <span>Explore my work</span>

            <a
              href="https://github.com/SOMASAGAR"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-glow"></div>

          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="visual-card">

            <span className="visual-code-label">
              DEVELOPER / 001
            </span>

            <div className="visual-symbol">
              &lt;/&gt;
            </div>

            <h2>BUILD.</h2>
            <h2 className="text-accent">CREATE.</h2>
            <h2>INNOVATE.</h2>

            <span className="visual-footer">
              PYTHON · DJANGO · REACT
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;