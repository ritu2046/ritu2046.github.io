import InquiryForm from './InquiryForm.jsx'
import { sendInquiry } from '../../utils/sendInquiry.js'
import '../../styles/contact.css'

// Dual-channel release candidate. No runtime switch or URL override.
const showForm = true

const linkedIn = (
  <a className="contact-action" href="https://www.linkedin.com/in/ritu-adhikari1/">Connect on LinkedIn</a>
)

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="contact-eyebrow">PROFESSIONAL CONTACT</p>
          <h2 id="contact-heading">Let&apos;s Connect</h2>
          <p className="contact-description">
            I welcome professional opportunities in Nursing Informatics, Clinical Informatics, Clinical Systems, and healthcare technology where my clinical nursing experience and graduate informatics education can contribute to effective clinical workflows, documentation quality, and patient safety.
          </p>
          {showForm ? (
            <p>For career opportunities, professional networking, or questions about my portfolio, connect with me on LinkedIn or send a message.</p>
          ) : (
            <p>For recruitment inquiries, professional networking, or questions about my portfolio, please connect with me on LinkedIn.</p>
          )}
          <p className="contact-location">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            North Carolina, United States
          </p>
          {showForm && linkedIn}
        </div>
        {showForm ? (
          <InquiryForm send={sendInquiry} />
        ) : (
          <div className="contact-panel">
            <div className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>
            <p className="contact-status">Connect with me on LinkedIn for career opportunities, professional networking, and Nursing Informatics discussions.</p>
            {linkedIn}
          </div>
        )}
      </div>
    </section>
  )
}
