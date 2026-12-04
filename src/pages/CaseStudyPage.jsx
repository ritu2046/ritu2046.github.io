import { useLayoutEffect, useRef } from 'react'
import { homeHref, caseHref } from '../utils/paths.js'
import { projectCases } from '../data/projectCases.js'
import '../styles/case-study.css'

export default function CaseStudyPage({ project }) {
  const headingRef = useRef(null)

  useLayoutEffect(() => {
    const navigation =
      window.performance.getEntriesByType('navigation')[0]

    if (navigation?.type !== 'navigate') return
    if (window.location.hash || !document.referrer) return

    const previous = new window.URL(document.referrer)

    if (previous.origin !== window.location.origin) return
    if (previous.pathname === window.location.pathname) return

    const frame = window.requestAnimationFrame(() => {
      const heading = headingRef.current

      if (!heading || document.activeElement !== document.body) {
        return
      }

      heading.focus({ preventScroll: true })

      heading.scrollIntoView({
        block: 'nearest',
        behavior: 'auto',
      })
    })

    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [])

  const narrative = projectCases.find(({ id }) => id === project.id)
  if (!narrative) throw new Error('Missing case study narrative.')

  const related = projectCases.filter(({ id }) => id !== project.id)

  return (
    <article className="case-study container container--narrative">
      <a className="case-study__back" href={homeHref('projects')}>Back to Projects</a>
      <header className="case-study__header">
        <p className="case-study__context">{narrative.context}</p>
        <h1 ref={headingRef} tabIndex={-1}>{narrative.title}</h1>
        {narrative.focus && (
          <p className="case-study__focus"><strong>Focus:</strong> {narrative.focus}</p>
        )}
      </header>
      <div className="case-study__body narrative">
        {narrative.sections.map(({ heading, blocks }) => (
          <section
            key={heading}
            className={heading === 'Deliverable and limits'
              ? 'case-study__section case-study__limits'
              : 'case-study__section'}
          >
            <h2>{heading}</h2>
            {blocks.map((block, index) => block.items ? (
              <ul key={index}>
                {block.items.map(({ label, text }) => (
                  <li key={label}><strong>{label}</strong> {text}</li>
                ))}
              </ul>
            ) : (
              <p key={index}>{block.text}</p>
            ))}
          </section>
        ))}
        {narrative.scope && (
          <div className="case-study__limits">
            <p><strong>Scope:</strong> {narrative.scope}</p>
          </div>
        )}
        <p className="case-study__focus-areas">
          <strong>Focus areas:</strong> {narrative.focusAreas}
        </p>
      </div>
      <section className="case-study__related" aria-labelledby="related-heading">
        <h2 id="related-heading">Related Case Studies</h2>
        <ul className="case-study__related-grid">
          {related.map((item) => (
            <li key={item.id}>
              <a href={caseHref(item.slug)}>{item.title}</a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
