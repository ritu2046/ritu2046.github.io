
import { useLayoutEffect } from 'react'
import '../../styles/layout.css'

export default function SiteLayout({
  header,
  footer,
  children,
}) {
  useLayoutEffect(() => {
    let frame = 0

    function focusDestination() {
      window.cancelAnimationFrame(frame)

      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => {
          const id = window.location.hash.slice(1)
          if (!id) return

          const target = document.getElementById(id)
          if (!target) return

          const focusTarget = target.matches('section')
            ? target.querySelector('h1, h2') || target
            : target

          focusTarget.setAttribute('tabindex', '-1')
          focusTarget.focus({ preventScroll: true })

          target.scrollIntoView({
            block: 'start',
            behavior: 'auto',
          })
        })
      })
    }

    function handleLinkClick(event) {
      if (event.defaultPrevented || event.button !== 0
        || event.ctrlKey || event.metaKey
        || event.shiftKey || event.altKey) return

      const link = event.target?.closest?.('a[href]')
      if (!link || link.hasAttribute("download")) return
      if (link.target && link.target !== '_self') return

      const url = new window.URL(link.href)
      const current = window.location

      if (url.origin === current.origin
        && url.pathname === current.pathname
        && url.search === current.search
        && url.hash && url.hash === current.hash) {
        focusDestination()
      }
    }

    document.addEventListener('click', handleLinkClick)

    focusDestination()

    window.addEventListener(
      'hashchange',
      focusDestination,
    )

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('click', handleLinkClick)

      window.removeEventListener(
        'hashchange',
        focusDestination,
      )
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {header}

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      {footer}
    </>
  )
}
