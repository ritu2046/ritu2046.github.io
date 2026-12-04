
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { homeHref } from '../../utils/paths.js'
import '../../styles/header.css'

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const brand = 'Ritu Adhikari, MSN, RN'

function readSection() {
  const section = window.location.hash.slice(1)

  return navigation.some((item) => item.id === section)
    || section === 'resume'
    ? section
    : 'home'
}

export default function Header({ isCaseStudy = false }) {
  const headerRef = useRef(null)
  const rowRef = useRef(null)
  const measureRef = useRef(null)
  const toggleRef = useRef(null)
  const pendingFocusRef = useRef(null)

  const [fullNavigation, setFullNavigation] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState(readSection)

  const activeSection = isCaseStudy ? 'projects' : section

  useEffect(() => {
    function updateSection() {
      setSection(readSection())
      setMenuOpen(false)
    }

    window.addEventListener('hashchange', updateSection)

    return () => {
      window.removeEventListener('hashchange', updateSection)
    }
  }, [])

  useLayoutEffect(() => {
    const row = rowRef.current
    const measure = measureRef.current
    const desktop = window.matchMedia('(min-width: 1200px)')

    function updateNavigation() {
      const fits = desktop.matches
        && measure.getBoundingClientRect().width <= row.clientWidth

      const wasFull = row.dataset.full === 'true'
      const focused = document.activeElement
      const nav = row.querySelector('#primary-navigation')

      if (wasFull !== fits) {
        if (!fits && nav?.contains(focused)) {
          pendingFocusRef.current = 'toggle'
        } else if (fits && focused === toggleRef.current) {
          pendingFocusRef.current = 'navigation'
        }
      }

      setFullNavigation(fits)

      if (fits) {
        setMenuOpen(false)
      }
    }

    updateNavigation()

    const observer = new window.ResizeObserver(updateNavigation)

    observer.observe(row)
    observer.observe(measure)

    desktop.addEventListener('change', updateNavigation)

    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', updateNavigation)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen || fullNavigation) return

    function handleEscape(event) {
      if (event.key !== 'Escape' || event.defaultPrevented) return

      event.preventDefault()
      setMenuOpen(false)
      toggleRef.current?.focus()
    }

    function handleFocusOutside(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('focusin', handleFocusOutside)
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('focusin', handleFocusOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen, fullNavigation])

  useLayoutEffect(() => {
    const header = headerRef.current
    const root = document.documentElement

    function updateHeaderHeight() {
      const height = Math.ceil(header.getBoundingClientRect().height)
      root.style.setProperty('--site-header-height', `${height}px`)
    }

    updateHeaderHeight()

    const observer = new window.ResizeObserver(updateHeaderHeight)
    observer.observe(header, { box: 'border-box' })

    return () => {
      observer.disconnect()
      root.style.removeProperty('--site-header-height')
    }
  }, [])

  useLayoutEffect(() => {
    const pending = pendingFocusRef.current
    pendingFocusRef.current = null

    if (pending === 'toggle' && !fullNavigation) {
      toggleRef.current?.focus({ preventScroll: true })
    } else if (pending === 'navigation' && fullNavigation) {
      const row = rowRef.current
      const target = row.querySelector(
        '#primary-navigation [aria-current="location"]',
      ) || row.querySelector(
        '#primary-navigation [data-active="true"]',
      ) || row.querySelector('#primary-navigation a')

      target?.focus({ preventScroll: true })
    }
  }, [fullNavigation])

  function closeMenu(event) {
    if (event.defaultPrevented || event.button !== 0
      || event.ctrlKey || event.metaKey
      || event.shiftKey || event.altKey) return
    setMenuOpen(false)
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div
        className="site-header__row"
        ref={rowRef}
        data-full={fullNavigation}
      >
        <a
          className="site-header__brand"
          href={homeHref('home')}
          onClick={closeMenu}
        >
          {brand}
        </a>

        {!fullNavigation && (
          <button
            className="site-header__toggle"
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={
              menuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        )}

        <nav
          id="primary-navigation"
          className="site-header__nav"
          aria-label="Primary navigation"
          hidden={!fullNavigation && !menuOpen}
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={homeHref(id)}
              className="site-header__link"
              data-active={activeSection === id}
              aria-current={
                !isCaseStudy && activeSection === id
                  ? 'location'
                  : undefined
              }
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a
            className="site-header__resume"
            href={homeHref('resume')}
            aria-current={
              !isCaseStudy && activeSection === 'resume'
                ? 'location'
                : undefined
            }
            onClick={closeMenu}
          >
            Résumé
          </a>
        </nav>

        <div
          className="site-header__measure-clip"
          aria-hidden="true"
        >
          <div
            className="site-header__measure"
            ref={measureRef}
          >
            <span className="site-header__brand">
              {brand}
            </span>

            {navigation.map(({ id, label }) => (
              <span
                key={id}
                className="site-header__link"
                data-active="true"
              >
                {label}
              </span>
            ))}

            <span className="site-header__resume">
              Résumé
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
