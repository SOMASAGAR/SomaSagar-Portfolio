function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certificates", href: "#certificates" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
  ]

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/SOMASAGAR",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/soma-sagar-kadimpati-5a0a11298/",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/iam_somasagar/",
    },
    {
      name: "Email",
      href: "mailto:somasaagar2@gmail.com",
    },
  ]

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              SOMA SAGAR<span>.</span>
            </a>

            <p>
              Python Full Stack Developer focused on building
              modern, responsive and practical web applications.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-links">
            <h4>Quick Links</h4>

            {quickLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="footer-socials">
            <h4>Connect With Me</h4>

            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.name === "Email" ? undefined : "_blank"}
                rel={link.name === "Email" ? undefined : "noopener noreferrer"}
              >
                {link.name} {link.name === "Email" ? "↗" : "↗"}
              </a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Soma Sagar Kadimpati. All rights reserved.
          </p>

          <a href="#home">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer