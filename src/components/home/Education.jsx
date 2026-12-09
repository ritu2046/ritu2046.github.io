import '../../styles/career.css'

export default function Education() {
  return (
    <section id="education" className="career-section career-section--canvas" aria-labelledby="education-heading">
      <div className="container">
        <div className="career-section__heading">
          <p className="career-eyebrow">{"ACADEMIC & PROFESSIONAL QUALIFICATIONS"}</p>
          <h2 id="education-heading">{"Education & Credentials"}</h2>
          <div className="career-introduction narrative"><p>{"My educational journey reflects a continued commitment to professional nursing practice, lifelong learning, and the integration of clinical knowledge with healthcare technology. From foundational nursing education to graduate specialization in Nursing Informatics, my academic background complements my clinical experience and supports my focus on clinical workflows, documentation quality, and patient safety."}</p></div>
        </div>
        <div className="career-category"><h3>{"Education"}</h3>
          <article className="career-card career-degree career-accent">
            <h4 className="career-role-title">{"Master of Science in Nursing (MSN)"}</h4><p className="career-organization">{"Nursing Informatics Specialization"}</p><p className="career-meta">{"Walden University | August 2025"}</p><div className="career-pale career-academic-result"><p>{"Cumulative GPA: 3.81 | Graduate quarter credits: 53"}</p></div><p>{"My graduate education focused on the intersection of nursing practice, clinical information management, and healthcare technology. The program strengthened my understanding of clinical workflow analysis, electronic health record usability, health information technology evaluation, and project planning, with an emphasis on supporting effective clinical practice and patient safety."}</p><h5 className="career-label">{"Selected Graduate Coursework"}</h5><ul className="career-list career-course-grid"><li>{"Informatics in Nursing & Healthcare"}</li><li>{"Information & Knowledge Management"}</li><li>{"Supporting Workflow in Healthcare Systems"}</li><li>{"Project Management: Healthcare Information Technology"}</li><li>{"Evaluation Methods for Health Information Technology"}</li><li>{"Capstone Synthesis Practicum — Nursing Informatics"}</li></ul><h5 className="career-label">{"Applied Nursing Informatics Education"}</h5><p>{"Through supervised graduate practicum experience and academic projects, I applied informatics concepts to clinical workflow analysis, healthcare technology evaluation, and implementation planning. These experiences strengthened my ability to approach healthcare technology challenges from a frontline nursing perspective while considering clinical needs, usability, and patient safety."}</p></article>
          <div className="career-two-grid">
            <article className="career-card career-degree"><h4 className="career-role-title">{"Bachelor of Science"}</h4><p className="career-organization">{"Nursing Major"}</p><p className="career-meta">{"Lehman College, City University of New York (CUNY) | May 2018"}</p><div className="career-pale career-academic-result"><p>{"Degree GPA: 3.704 | Magna Cum Laude"}</p></div><p>{"My undergraduate nursing education advanced my knowledge of professional nursing practice, clinical decision-making, nursing research, and evidence-based care. Building on my earlier nursing education and clinical experience, the program strengthened my approach to patient-centered care and professional nursing responsibilities."}</p></article>
            <article className="career-card career-degree"><h4 className="career-role-title">{"Proficiency Certificate in Nursing (PCL)"}</h4><p className="career-meta">{"Manipal College of Medical Sciences | Pokhara, Nepal | 2008"}</p><p>{"Completed a three-year nursing education program combining theoretical instruction with clinical training in nursing fundamentals, adult nursing, community health, and patient care. This education established the clinical foundation for my professional nursing career and continued academic development."}</p></article>
          </div>
        </div>
        <div className="career-category">
          <h3>{"Professional Licensure & Certifications"}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--card-gap)' }}>
            <article className="career-card career-license"><h4 className="career-role-title">{"Registered Nurse (RN)"}</h4><p className="career-license-status">{"North Carolina | Active Multistate License | United States"}</p></article>
            <article className="career-card career-license">
              <h4 className="career-role-title">{"Advanced Cardiovascular Life Support (ACLS) Provider"}</h4>
              <p className="career-organization">{"American Heart Association (AHA)"}</p>
              <p className="career-meta">{"Issued: October 2025 | Renewal due: October 2027"}</p>
            </article>
          </div>
        </div>
        <div className="career-category"><h3>{"Honors & Recognition"}</h3><div className="career-two-grid"><article className="career-card career-honor"><h4 className="career-card-title">{"Omega Nu Lambda National Honor Society"}</h4><p className="career-meta">{"Walden University · Alpha Zeta Chapter | 2025"}</p></article><article className="career-card career-honor"><h4 className="career-card-title">{"Sigma Theta Tau International Honor Society of Nursing"}</h4><p className="career-meta">{"Historical Membership | 2018"}</p></article><article className="career-card career-honor"><h4 className="career-card-title">{"Nepalese American Nurses Association"}</h4><p className="career-meta">{"Certificate of Achievement | 2018"}</p></article><article className="career-card career-honor"><h4 className="career-card-title">{"National Society of Collegiate Scholars (NSCS)"}</h4><p className="career-meta">{"Lifetime Member · Lehman College Chapter | 2017"}</p></article></div></div>
      </div>
    </section>
  )
}
