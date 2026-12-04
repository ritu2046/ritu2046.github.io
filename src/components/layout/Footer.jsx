import { homeHref } from '../../utils/paths.js'
import '../../styles/footer.css'

export default function Footer() {
  return (
    <footer className="site-footer on-navy">
      <div className="container">
        <div className="site-footer__row">
          <div className="site-footer__identity">
            <p className="site-footer__name">Ritu Adhikari, MSN, RN</p>
            <p className="site-footer__headline">
              Nursing Informatics · Clinical Systems · Critical Care Nursing
            </p>
          </div>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <a className="site-footer__link" href={homeHref('home')}>Home</a>
            <a className="site-footer__link" href={homeHref('projects')}>Projects</a>
            <a className="site-footer__link" href={homeHref('resume')}>Résumé</a>
            <a className="site-footer__link" href="https://www.linkedin.com/in/ritu-adhikari1/">LinkedIn</a>
          </nav>
        </div>
        <p className="site-footer__copyright">© 2026 Ritu Adhikari.</p>
      </div>
    </footer>
  )
}
