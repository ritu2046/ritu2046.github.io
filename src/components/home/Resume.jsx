import '../../styles/resume.css'
import { resumeHref } from '../../utils/paths.js'

export default function Resume() {
  return (
    <section id="resume" className="resume-section" aria-labelledby="resume-heading">
      <div className="container container--focused">
        <div className="resume-panel">
          <div className="resume-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="M12 4h16l8 8v32H12z" />
              <path d="M28 4v9h8M18 23h12M18 29h12M18 35h8" />
            </svg>
          </div>
          <div className="resume-content">
            <p className="resume-eyebrow">PROFESSIONAL RÉSUMÉ</p>
            <h2 id="resume-heading">Professional Résumé</h2>
            <p className="resume-description">
              Download my résumé for a concise overview of my clinical nursing experience, Nursing Informatics education, clinical leadership responsibilities, professional competencies, and selected informatics projects.
            </p>
            <p className="resume-meta">PDF version available for recruiters and hiring managers.</p>
            <div className="resume-actions">
              <a className="resume-action resume-action--primary" href={resumeHref()} download>Download Résumé</a>
              <a className="resume-action resume-action--secondary" href="https://www.linkedin.com/in/ritu-adhikari1/">View LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
