import { useState } from 'react'

function Contact() {
  const [status, setStatus] = useState('')
  const [isSending, setIsSending] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()

    setIsSending(true)
    setStatus('Sending your message...')

    const form = event.target
    const formData = new FormData(form)

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setStatus('Configuration error. Please try again later.')
      setIsSending(false)
      return
    }

    formData.set('access_key', accessKey)

    const userSubject = formData.get('subject')
    formData.set('subject', `Portfolio Contact: ${userSubject}`)

    formData.set('from_name', 'Soma Sagar Portfolio')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('Message sent successfully! Thank you for contacting me.')
        form.reset()
      } else {
        setStatus(
          result.message || 'Message could not be sent. Please try again.'
        )
      }
    } catch (error) {
      setStatus('Network error. Please check your connection and try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="section-heading">
          <span className="text-accent">GET IN TOUCH</span>

          <h2>
            Let's Work <span className="text-accent">Together.</span>
          </h2>

          <p>
            Have a project idea or an opportunity? Feel free to contact me.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Connect</h3>

            <p>
              I'm interested in Python Full Stack Development opportunities
              and building practical web applications.
            </p>

            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:somasaagar2@gmail.com">
                  somasaagar2@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">☎</span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+918179926882">
                  +91 8179926882
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">⌖</span>
              <div>
                <h4>Location</h4>
                <p>Tirupati, Andhra Pradesh, India</p>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://www.linkedin.com/in/soma-sagar-kadimpati-5a0a11298/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/SOMASAGAR"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3>Send a Message</h3>

            <form className="contact-form" onSubmit={onSubmit}>

              <input
                type="checkbox"
                name="botcheck"
                style={{ display: 'none' }}
                tabIndex="-1"
              />

              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  maxLength="80"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                maxLength="150"
                required
              />

              <textarea
                name="message"
                placeholder="Write your message..."
                rows="6"
                maxLength="5000"
                required
              ></textarea>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSending}
              >
                {isSending ? 'Sending...' : 'Send Message →'}
              </button>

              {status && (
                <p
                  className="form-status"
                  role="status"
                  aria-live="polite"
                >
                  {status}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact