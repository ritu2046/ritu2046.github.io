import '../../styles/hero.css'
import portrait from '../../assets/images/ritu-adhikari-portrait.png'
import { homeHref, resumeHref } from '../../utils/paths.js'

const professionalFocus = [
  {
    title: 'Clinical Expertise',
    description:
      'Neuro ICU nursing, clinical judgment, charge nursing and preceptorship.',
  },
  {
    title: 'Clinical Systems & Informatics',
    description:
      'Clinical workflows, EHR usability, documentation and health IT evaluation.',
  },
  {
    title: 'Patient Safety & Clinical Quality',
    description:
      'Documentation accuracy, interdisciplinary collaboration and safe technology use.',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-heading"
    >
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">
            NURSING &amp; HEALTHCARE PROFESSIONAL
          </p>

          <h1 id="hero-heading" className="hero-title">
            Ritu Adhikari, MSN, RN
          </h1>

          <p className="hero__headline">
            Nursing Informatics · Clinical Systems · Neuro ICU
          </p>

          <div className="hero__introduction">
            <p>
              Experienced Registered Nurse with 16+ years of
              clinical experience, including more than seven years in Neuro
              ICU, and an MSN specializing in Nursing Informatics. Combines
              frontline clinical expertise, clinical leadership, and Epic
              EHR experience with graduate preparation in clinical workflow
              analysis and healthcare technology evaluation.
            </p>

            <p>
              Explore selected informatics projects demonstrating workflow
              analysis, EHR usability, technology evaluation, and
              implementation planning, with a focus on clinical documentation
              quality and patient safety.
            </p>
          </div>

          <div className="hero__actions">
            <a
              className="hero__action hero__action--primary"
              href={homeHref('projects')}
            >
              View Projects
            </a>

            <a
              className="hero__action hero__action--secondary"
              href={resumeHref()}
              download
            >
              Download Résumé
            </a>
          </div>

          <a
            className="hero__linkedin"
            href="https://www.linkedin.com/in/ritu-adhikari1/"
          >
            LinkedIn
          </a>

          <p className="hero__location">
            North Carolina, United States
          </p>
        </div>

        <div className="hero__profile">
          <div className="hero__portrait">
            <div className="hero__portrait-clip">
              <img
                className="hero__portrait-image"
                src={portrait}
                alt="AI-assisted portrait of Ritu Adhikari in graduation attire."
                width={560}
                height={560}
              />
            </div>
          </div>

          <section
            className="hero__focus"
            aria-labelledby="hero-focus-heading"
          >
            <h2
              id="hero-focus-heading"
              className="hero__focus-heading"
            >
              PROFESSIONAL FOCUS
            </h2>

            <div className="hero__focus-items">
              {professionalFocus.map(({ title, description }) => (
                <div className="hero__focus-item" key={title}>
                  <h3 className="hero__focus-title">{title}</h3>

                  <p className="hero__focus-description">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
