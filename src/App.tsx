import './App.css'
import About from './components/About'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  return (
    <main>
      <section className="hero">
        <p className="hello">Hi, I'm</p>
        <h1>Seif Eddine Nehdi</h1>
        <h2>IT Professional · Networking · Security · Cloud</h2>
        <p className="certs">CCNA · Security+</p>
        <p className="tagline">
          I fix systems, secure networks, and build tools with Python and React.
        </p>
        <div className="buttons">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn">Resume</a>
          <a
            href="https://www.linkedin.com/in/seifeddinenehdim"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <About />
      <Certifications />
      <Projects />
      <Experience />
      <Contact />
    </main>
  )
}

export default App