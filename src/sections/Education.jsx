function Education() {
  const education = [
    {
      number: "01",
      qualification: "B.Tech – Computer Science & Engineering",
      institution:
        "Siddharth Institute of Engineering & Technology (Autonomous), Puttur",
      year: "December 2021 – April 2026",
      description:
        "Graduated with First Class and a CGPA of 7.30, specializing in Artificial Intelligence and Machine Learning.",
    },
    {
      number: "02",
      qualification: "Python Full Stack with Generative AI",
      institution: "E-Learn Infotech",
      year: "March 2026 – October 2026",
      description:
        "Completed professional training in HTML, CSS, Bootstrap, JavaScript, ReactJS, Python, Django and Generative AI.",
    },
  ]

  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="section-heading">
          <span className="hero-label">MY ACADEMIC BACKGROUND</span>

          <h2>
            Education & <span className="text-accent">Learning.</span>
          </h2>

          <p>
            My educational journey and professional development.
          </p>
        </div>

        <div className="education-grid">
          {education.map((item) => (
            <div className="education-card" key={item.number}>
              <span className="education-number">
                {item.number}
              </span>

              <h3>{item.qualification}</h3>

              <h4>{item.institution}</h4>

              <span className="education-year">
                {item.year}
              </span>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education