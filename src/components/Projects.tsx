import { projects, type Project } from '../data'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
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
  )
}

function Projects() {
  const completed = projects.filter((p) => p.status === 'done')
  const inProgress = projects.filter((p) => p.status === 'in-progress')

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <h3 className="group-title">Completed</h3>
      <div className="project-grid">
        {completed.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <h3 className="group-title">In Progress</h3>
      <div className="project-grid">
        {inProgress.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects