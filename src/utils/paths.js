const base = import.meta.env.BASE_URL

export function homeHref(section = '') {
  return section ? `${base}#${section}` : base
}

export function caseHref(slug) {
  return `${base}projects/${slug}/`
}

export function resumeHref() {
  return `${base}assets/documents/Ritu_Adhikari_Nursing_Informatics_Resume.pdf`
}
