import { projects } from '../data'

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            {project.status === 'in-progress' && (
              <span className="badge">In progress · Dec 2026</span>
            )}
            <h3>{project.title}</h3>
            <p>{project.problem}</p>
            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">Demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects