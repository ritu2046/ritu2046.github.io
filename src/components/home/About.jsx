import '../../styles/about.css'
const profileAreas = [
  {
    title: 'Frontline Clinical Experience',
    description:
      'Extensive nursing experience across diverse care settings, including high-acuity Neuro ICU practice, charge nursing, preceptorship, clinical documentation, and interdisciplinary collaboration.',
  },
  {
    title: 'Graduate Informatics Preparation',
    description:
      'Graduate education in nursing informatics, clinical information management, workflow analysis, EHR usability, health IT evaluation, and healthcare technology project planning.',
  },
  {
    title: 'Patient-Centered Technology',
    description:
      'A professional focus on connecting clinical judgment, documentation quality, workflow understanding, and healthcare technology to support safe and effective patient care.',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="about__value">
        <div className="container container--narrative">
          <p className="about__eyebrow">
            ONE CLINICAL PERSPECTIVE
          </p>

          <h2 className="about__value-heading">
            Clinical Expertise + Nursing Informatics
          </h2>

          <p className="about__value-description">
            Connecting frontline nursing experience with healthcare
            technology through clinical judgment, workflow understanding,
            and graduate informatics education to support safe, efficient,
            and patient-centered care.
          </p>
        </div>
      </div>

      <div className="about__main">
        <div className="container">
          <div className="about__heading">
            <p className="about__eyebrow">
              PROFESSIONAL PROFILE
            </p>

            <h2 id="about-heading">About Me</h2>
          </div>

          <div className="about__grid">
            <div className="about__biography">
              <h3 className="about__biography-heading">
                Bringing a Clinical Perspective to Nursing Informatics
              </h3>

              <div className="narrative">
                <p>
                  I am a Registered Nurse with 16+ years of
                  clinical nursing experience across critical care,
                  medical-surgical nursing, and long-term care. I currently
                  serve as a Clinical Nurse II in Neurosurgical Intensive
                  Care, with additional responsibilities as a Charge Nurse
                  and Preceptor.
                </p>

                <p>
                  My clinical experience has given me a firsthand
                  understanding of the importance of accurate documentation,
                  effective nursing workflows, interdisciplinary collaboration,
                  and timely access to clinical information. As a bedside
                  Epic EHR user, I understand how healthcare technology
                  intersects with everyday nursing practice and patient safety.
                </p>

                <p>
                  I earned my Master of Science in Nursing with a
                  specialization in Nursing Informatics in 2025, building
                  on my clinical foundation through graduate study in clinical
                  workflow analysis, health information management,
                  healthcare technology evaluation, and project planning.
                </p>

                <p>
                  My professional focus is applying this combination of
                  clinical experience and informatics education to Nursing
                  Informatics, Clinical Informatics, Clinical Systems, and
                  healthcare technology roles, with an emphasis on supporting
                  clinicians and improving the connection between technology
                  and patient care.
                </p>
              </div>
            </div>

            <section
              className="about__profile"
              aria-labelledby="about-profile-heading"
            >
              <h3 id="about-profile-heading">
                Clinical Informatics Profile
              </h3>

              <dl className="about__profile-areas">
                {profileAreas.map(({ title, description }) => (
                  <div className="about__profile-area" key={title}>
                    <dt>{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="about__focus">
            <p className="about__focus-label">
              PROFESSIONAL FOCUS AREAS
            </p>

            <p className="about__focus-description">
              Nursing Informatics · Clinical Informatics · Clinical Systems
              · Healthcare Technology
            </p>
          </div>

          <section className="about__focus" aria-labelledby="documentation-quality-heading">
            <h3 id="documentation-quality-heading">Clinical Documentation Quality and Patient Safety</h3>
            <div className="narrative">
              <p>My Neuro ICU nursing experience and graduate education in Nursing Informatics have shaped my understanding of clinical documentation quality, nursing workflows, and healthcare technology evaluation.</p>
              <p>I am particularly interested in the role of clinical judgment, human oversight, and documentation accuracy in the safe use of emerging healthcare technologies.</p>
            </div>
          </section>

          <section className="about__focus" aria-labelledby="documentation-workflow-heading">
            <h3 id="documentation-workflow-heading">Clinical Documentation Workflow and EHR Usability</h3>
            <div className="narrative">
              <p>My Neuro ICU experience and graduate Nursing Informatics education inform my approach to recurring nursing documentation tasks, EHR usability, and workflow improvement.</p>
              <p>I value evaluating proposed changes for documentation accuracy, usability, nurse acceptance, and patient safety.</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
