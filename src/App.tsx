import './App.css'
import Certifications from './components/Certifications'
import Projects from './components/Projects'

function App() {
  return (
    <main>
      <section className="hero">
        <p className="hello">Hi, I'm</p>
        <h1>Seif Eddine Nehdi</h1>
        <h2>IT Support & Network Security Technician</h2>
        <p className="certs">CCNA · Security+</p>
        <p className="tagline">
          I fix systems, secure networks, and build tools with Python and React.
        </p>
        <div className="buttons">
          <a href="#projects" className="btn primary">View Projects</a>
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

      <Certifications />
      <Projects />
    </main>
  )
}

export default App