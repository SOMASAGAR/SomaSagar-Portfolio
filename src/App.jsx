import Navbar from './components/Navbar'

import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Certificates from './sections/certificates'
import Resume from './sections/Resume'
import Contact from './sections/Contact'
import Footer from './sections/footer'

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App