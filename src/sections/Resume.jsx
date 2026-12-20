function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="container">

        <div className="section-heading">
          <span className="text-accent">MY RESUME</span>

          <h2>
            Professional <span className="text-accent">Profile.</span>
          </h2>

          <p>
            My educational background, technical capabilities and
            professional journey.
          </p>
        </div>

        <div className="resume-content">

          <div className="resume-intro">
            <span className="resume-label">
              PYTHON FULL STACK DEVELOPER
            </span>

            <h3>Soma Sagar Kadimpati</h3>

            <p>
              Python Full Stack Developer with a foundation in Python,
              Django, ReactJS and modern web technologies. Experienced
              in developing responsive web applications and database-driven
              projects. Interested in building practical software products
              and scalable digital solutions.
            </p>

            <div className="resume-contact">
              <span>📍 Tirupati, Andhra Pradesh, India</span>
              <span>✉ somasaagar2@gmail.com</span>
              <span>☎ +91 8179926882</span>
            </div>

            <div className="resume-actions">

              <a
                href="/resume/SomaSagar_ATS_Resume.pdf"
                download="somasagar_ATS_resume.pdf"
                className="btn btn-primary"
              >
                Download Resume ↓
              </a>

              <a
                href="https://github.com/SOMASAGAR"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                GitHub Profile ↗
              </a>

              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>

            </div>
          </div>

          <div className="resume-highlights">

            <div className="resume-highlight-card">
              <span className="resume-number">01</span>
              <div>
                <h4>Education</h4>
                <p>
                  B.Tech CSE — Artificial Intelligence & Machine Learning.
                </p>
              </div>
            </div>

            <div className="resume-highlight-card">
              <span className="resume-number">02</span>
              <div>
                <h4>Technical Skills</h4>
                <p>
                  Python, Django, ReactJS, JavaScript, PostgreSQL and Git.
                </p>
              </div>
            </div>

            <div className="resume-highlight-card">
              <span className="resume-number">03</span>
              <div>
                <h4>Projects</h4>
                <p>
                  EntertainmentHub — Full Stack Movie & TV Review Platform.
                </p>
              </div>
            </div>

            <div className="resume-highlight-card">
              <span className="resume-number">04</span>
              <div>
                <h4>Achievement</h4>
                <p>
                  First Prize — Paper Presentation, SIDDHARTH QUEST-2K25.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Resume;