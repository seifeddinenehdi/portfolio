import { experience } from '../data'

function Experience() {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>
      {experience.map((job) => (
        <div key={job.role} className="job">
          <div className="job-header">
            <h3>{job.role}</h3>
            <span className="job-dates">{job.dates}</span>
          </div>
          <p className="job-company">
            {job.company} · {job.location}
          </p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Experience