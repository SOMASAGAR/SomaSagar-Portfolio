import { useEffect, useRef, useState } from 'react'

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const sliderRef = useRef(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const startScrollLeft = useRef(0)

  const certificates = [
    {
      title: 'Python Full Stack with Generative AI',
      organization: 'E-Learn Infotech',
      year: '2026',
      image: '/certificates/python-fullstack-genai.jpg.jpeg',
      category: 'Professional Training',
    },
    {
      title: 'Introduction to Industry 4.0 and Industrial IoT',
      organization: 'NPTEL',
      year: '2025',
      image: '/certificates/nptel-industry-4.jpg.jpeg',
      category: 'Online Certification',
      score: '71%',
    },
    {
      title: 'First Prize — Paper Presentation',
      organization: 'SIDDHARTH QUEST-2K25',
      year: '2025',
      image: '/certificates/paper-presentation.jpg.jpeg',
      category: 'Achievement',
    },
    {
      title: 'Event Coordinator',
      organization: 'CSE Department Association',
      year: '2024',
      image: '/certificates/coordinator-2024.jpeg',
      category: 'Leadership',
    },
  ]


const moveSlider = (direction) => {
  const slider = sliderRef.current;

  if (!slider) return;

  const card = slider.querySelector('.certificate-card');

  if (!card) return;

  const gap = 25;
  const cardWidth = card.getBoundingClientRect().width;
  const distance = cardWidth + gap;

  slider.scrollBy({
    left: direction * distance,
    behavior: 'smooth',
  });
};

  // Automatic right-to-left movement
  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    let animationFrame
    let paused = false

    const animate = () => {
      if (!paused && !isDragging.current) {
        slider.scrollLeft += 0.6

        // Reset after the first set of cards for continuous movement
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0
        }
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    const pause = () => { paused = true }
    const resume = () => { paused = false }

    slider.addEventListener('mouseenter', pause)
    slider.addEventListener('mouseleave', resume)
    slider.addEventListener('focusin', pause)
    slider.addEventListener('focusout', resume)

    return () => {
      cancelAnimationFrame(animationFrame)
      slider.removeEventListener('mouseenter', pause)
      slider.removeEventListener('mouseleave', resume)
      slider.removeEventListener('focusin', pause)
      slider.removeEventListener('focusout', resume)
    }
  }, [])

  // Mouse drag
  const handleMouseDown = (event) => {
    const slider = sliderRef.current
    if (!slider) return

    isDragging.current = true
    startX.current = event.pageX
    startScrollLeft.current = slider.scrollLeft
    slider.classList.add('dragging')
  }

  const handleMouseMove = (event) => {
    const slider = sliderRef.current
    if (!isDragging.current || !slider) return

    event.preventDefault()
    const distance = (event.pageX - startX.current) * 1.5
    slider.scrollLeft = startScrollLeft.current - distance
  }

  const stopDragging = () => {
    isDragging.current = false
    sliderRef.current?.classList.remove('dragging')
  }

  // Keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      moveSlider(1)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      moveSlider(-1)
    }
  }
   

  // Duplicate cards for continuous automatic movement
  const repeatedCertificates = [...certificates, ...certificates]

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">

        <div className="section-heading">
          <span className="text-accent">MY ACHIEVEMENTS</span>
          <h2>Certificates & <span className="text-accent">Recognition.</span></h2>
          <p>Professional learning, technical achievements and leadership experiences.</p>
        </div>

      </div>

      <div className="certificate-slider-wrapper">

        <div
          className="certificates-slider"
          ref={sliderRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {repeatedCertificates.map((certificate, index) => (
            <article className="certificate-card" key={index}>

              <div
                className="certificate-image"
                onClick={() => setSelectedCertificate(certificate)}
              >
                <img src={certificate.image} alt={certificate.title} />
                <span className="certificate-view">View Certificate ↗</span>
              </div>

              <div className="certificate-info">
                <span className="certificate-category">
                  {certificate.category}
                </span>

                <h3>{certificate.title}</h3>
                <p>{certificate.organization}</p>

                <div className="certificate-meta">
                  <span>{certificate.year}</span>
                  {certificate.score && (
                    <span>{certificate.score} Score</span>
                  )}
                </div>
              </div>

            </article>
          ))}
        </div>


      </div>

      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
        >
          <button
            className="certificate-close"
            onClick={() => setSelectedCertificate(null)}
            aria-label="Close certificate preview"
          >
            ×
          </button>

          <img
            src={selectedCertificate.image}
            alt={selectedCertificate.title}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default Certificates