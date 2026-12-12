import { certs } from '../data'

function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <h2>Certifications</h2>
      <div className="cert-grid">
        {certs.map((cert) => (
          <div key={cert.name} className={`cert-card ${cert.status}`}>
            <span className="cert-status">
              {cert.status === 'earned' ? '✅ Earned' : '🔄 In progress'}
            </span>
            <h3>{cert.name}</h3>
            <p>{cert.issuer}</p>
            <p className="cert-date">{cert.date}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Certifications