import { projectCases } from '../../data/projectCases.js'
import { caseHref } from '../../utils/paths.js'
import '../../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects__heading">
          <p className="projects__eyebrow">APPLIED NURSING INFORMATICS</p>
          <h2 id="projects-heading">Featured Projects</h2>
          <div className="projects__introduction narrative">
            <p>Selected Nursing Informatics projects demonstrating the application of clinical knowledge and graduate informatics education to healthcare technology, clinical workflows, documentation quality, and patient safety.</p>
            <p>These case studies illustrate my approach to understanding clinical challenges, evaluating healthcare technology, proposing workflow improvements, and considering implementation readiness from a frontline nursing perspective.</p>
          </div>
        </div>
        <div className="projects__grid">
          {projectCases.map((project, index) => (
            <article className="project-card" key={project.id}>
              <p className="project-card__number">Project {String(index + 1).padStart(2, '0')}</p>
              <p className="project-card__context">{project.context}</p>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__summary">{project.summary}</p>
              <p className="project-card__focus">
                <strong>Focus areas:</strong> {project.focusAreas}
              </p>
              <a
                className="project-card__link"
                href={caseHref(project.slug)}
                aria-label={`View Case Study: ${project.title}`}
              >
                View Case Study
              </a>
            </article>
          ))}
        </div>
        <section className="projects__transparency" aria-labelledby="transparency-heading">
          <h3 id="transparency-heading">Portfolio Transparency</h3>
          <p>The case studies presented in this portfolio reflect graduate Nursing Informatics education, academic projects, simulations, and supervised practicum experience, as applicable. Each case study identifies its context, contribution, and scope, distinguishing proposed improvements and evaluation plans from actual implementation and measured outcomes.</p>
        </section>
      </div>
    </section>
  )
}
