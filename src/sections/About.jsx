function About() {
  return (
    <section id="about" className="about-section">

      <div className="container">

        <div className="section-heading">
          <span className="hero-label">GET TO KNOW ME</span>
          <h2>About <span className="text-accent">Me.</span></h2>
          <p>A little about my journey, skills and ambitions.</p>
        </div>

        <div className="about-container">

          <div className="about-content">

            <h3>
              I'm Soma Sagar Kadimpati,
              <span className="text-accent">
                {" "}a Developer & Entrepreneur.
              </span>
            </h3>

            <p>
              I'm a Python Full Stack Developer interested in
              building modern web applications and practical
              software solutions.
            </p>

            <p>
              My technical journey includes HTML, CSS, Bootstrap,
              JavaScript, ReactJS, Python and Django. I enjoy
              combining frontend design with backend development
              to create functional digital products.
            </p>

            <p>
              I believe in continuous learning, problem-solving
              and turning ideas into real-world applications.
              My long-term ambition is to build innovative
              technology products and businesses.
            </p>

          </div>

          <div className="about-highlights">

            <div className="about-card">
              <h3>01</h3>
              <h4>Full Stack Development</h4>
              <p>Building frontend and backend applications.</p>
            </div>

            <div className="about-card">
              <h3>02</h3>
              <h4>Creative Problem Solving</h4>
              <p>Turning concepts into practical solutions.</p>
            </div>

            <div className="about-card">
              <h3>03</h3>
              <h4>Entrepreneurial Mindset</h4>
              <p>Exploring technology, innovation and products.</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About