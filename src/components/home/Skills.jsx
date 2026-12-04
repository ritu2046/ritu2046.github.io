import '../../styles/career.css'

export default function Skills() {
  return (
    <section id="skills" className="career-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="career-section__heading">
          <p className="career-eyebrow">{"CLINICAL & INFORMATICS CAPABILITIES"}</p>
          <h2 id="skills-heading">{"Skills & Competencies"}</h2>
          <div className="career-introduction narrative"><p>{"My professional nursing experience and graduate education in Nursing Informatics provide a strong foundation for connecting clinical practice with healthcare technology. I bring a frontline nursing perspective to clinical workflows, electronic health records, documentation quality, technology evaluation, and patient safety."}</p><p>{"My competencies combine established clinical expertise with graduate-level knowledge and skills relevant to clinical informatics, clinical systems, and healthcare technology roles."}</p></div>
        </div>
        <div className="career-category"><h3>{"Professional Clinical Competencies"}</h3>
          <div className="career-skill-grid">
            <article className="career-card career-skill career-skill--clinical">
              <h4 className="career-card-title">{"Clinical Nursing & Critical Care"}</h4>
              <p>{"Extensive registered nursing experience across neurosurgical intensive care, medical-surgical nursing, and long-term care, with a strong emphasis on clinical assessment, clinical judgment, and safe, patient-centered care."}</p>
              <ul className="career-list career-skill-list"><li>{"Neurosurgical Intensive Care (Neuro ICU)"}</li><li>{"Critical Care Nursing"}</li><li>{"Medical-Surgical Nursing"}</li><li>{"Long-Term Care Nursing"}</li><li>{"Patient Assessment & Monitoring"}</li><li>{"Clinical Judgment & Decision-Making"}</li><li>{"Continuity of Care"}</li></ul>
            </article>
            <article className="career-card career-skill career-skill--clinical">
              <h4 className="career-card-title">{"EHR & Clinical Documentation"}</h4>
              <p>{"Clinical end-user experience with Epic electronic health records (EHR) in both neurosurgical intensive care and medical-surgical settings, supporting accurate documentation, patient information review, and coordinated patient care."}</p>
              <ul className="career-list career-skill-list"><li>{"Epic EHR — Clinical End User"}</li><li>{"Electronic Clinical Documentation"}</li><li>{"Clinical Information Review"}</li><li>{"Clinical Data Interpretation"}</li><li>{"Nursing Documentation Workflows"}</li><li>{"Documentation Quality & Accuracy"}</li><li>{"Clinical Information Sharing"}</li></ul>
            </article>
            <article className="career-card career-skill career-skill--clinical">
              <h4 className="career-card-title">{"Clinical Leadership & Collaboration"}</h4>
              <p>{"Clinical leadership developed through Charge Nurse responsibilities, nurse preceptorship, and interdisciplinary collaboration, with a focus on supporting nursing practice, effective communication, and patient safety."}</p>
              <ul className="career-list career-skill-list"><li>{"Charge Nurse Responsibilities"}</li><li>{"Nurse Preceptorship & Staff Orientation"}</li><li>{"Interdisciplinary Collaboration"}</li><li>{"Clinical Communication"}</li><li>{"Care Coordination"}</li><li>{"Patient Safety"}</li></ul>
            </article>
          </div>
        </div>
        <div className="career-category"><h3>{"Graduate Nursing Informatics Competencies"}</h3>
          <div className="career-skill-grid">
            <article className="career-card career-skill">
              <h4 className="career-card-title">{"Clinical Workflow Analysis & EHR Usability"}</h4>
              <p>{"Graduate academic experience examining clinical information needs, analyzing healthcare workflows, evaluating EHR usability, and developing proposed improvements informed by the needs of frontline healthcare professionals."}</p>
              <ul className="career-list career-skill-list"><li>{"Clinical Information Management"}</li><li>{"Clinical Workflow Analysis"}</li><li>{"Current-State & Future-State Workflow Modeling"}</li><li>{"Process Mapping"}</li><li>{"EHR Usability Evaluation"}</li><li>{"Gap Analysis"}</li><li>{"User-Centered Workflow Planning"}</li><li>{"Proposed Workflow Redesign"}</li></ul>
            </article>
            <article className="career-card career-skill">
              <h4 className="career-card-title">{"Health IT Evaluation & Patient Safety"}</h4>
              <p>{"Graduate academic experience developing structured evaluation plans for healthcare technologies, with an emphasis on medication safety, clinical workflows, usability, staff training, and technology adoption."}</p>
              <ul className="career-list career-skill-list"><li>{"Health IT Evaluation Planning"}</li><li>{"Evaluation Measure Selection"}</li><li>{"Quantitative & Qualitative Evaluation Design"}</li><li>{"Barcode Medication Administration (BCMA) Evaluation Planning"}</li><li>{"Medication Safety Considerations"}</li><li>{"Staff Training Evaluation"}</li><li>{"Kirkpatrick Evaluation Framework"}</li><li>{"Technology Adoption Considerations"}</li><li>{"Evidence-Informed Evaluation"}</li></ul>
            </article>
            <article className="career-card career-skill">
              <h4 className="career-card-title">{"Healthcare IT Project & Implementation Planning"}</h4>
              <p>{"Graduate academic experience developing healthcare technology project plans and implementation schedules, considering task dependencies, stakeholder engagement, change management, and organizational readiness."}</p>
              <ul className="career-list career-skill-list"><li>{"Healthcare IT Project Planning"}</li><li>{"Task Breakdown & Sequencing"}</li><li>{"Project Scheduling"}</li><li>{"Task Dependency Modeling"}</li><li>{"Project Scope Management"}</li><li>{"Stakeholder Communication Planning"}</li><li>{"Change Management Planning"}</li><li>{"Implementation Readiness"}</li><li>{"Training & Adoption Planning"}</li></ul>
            </article>
          </div>
        </div>
        <div className="career-card career-final-panel"><h3>{"Academic Tool Experience — ProjectLibre"}</h3><p>{"Applied ProjectLibre in a graduate academic project to develop implementation schedules, organize project tasks, and model dependencies for a proposed healthcare technology initiative."}</p></div>
        <div className="career-pale career-final-panel"><h3>{"Competency Context"}</h3><p>{"My clinical competencies reflect professional registered nursing experience, while my Nursing Informatics competencies are grounded in completed graduate education and documented academic projects. Technology experience is presented in the context in which it was gained."}</p></div>
      </div>
    </section>
  )
}
