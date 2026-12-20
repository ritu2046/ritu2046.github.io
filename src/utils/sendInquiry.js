// Only the existing public form ID is used. Never put a recipient or token here.
const endpoint = 'https://formspree.io/f/xljnrren'

async function receipt(response) {
  if (response.redirected) return 'uncertain'
  if ([400, 422].includes(response.status)) return 'rejected'
  if ([403, 404, 410, 429].includes(response.status)) return 'unavailable'
  const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  if (!response.ok || type !== 'application/json' || !response.body) return 'uncertain'

  const reader = response.body.getReader()
  const decoder = new window.TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 65536) {
        void reader.cancel().catch(() => {})
        return 'uncertain'
      }
      text += decoder.decode(value, { stream: true })
    }
    const body = JSON.parse(text + decoder.decode())
    // A next URL is never followed. An unfamiliar or conflicting receipt is ambiguous.
    if (body?.ok !== true || Object.keys(body).some(k => !['ok', 'next', 'errors'].includes(k))) return 'uncertain'
    if ('errors' in body && (!Array.isArray(body.errors) || body.errors.length)) return 'uncertain'
    if ('next' in body && typeof body.next !== 'string') return 'uncertain'
    return 'accepted'
  } finally {
    reader.releaseLock()
  }
}

export async function sendInquiry(fields) {
  if (window.location.origin !== 'https://ritu2046.github.io' || fields._gotcha !== '') return 'unavailable'
  const controller = new window.AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 15000)
  try {
    const response = await window.fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new window.URLSearchParams(fields),
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    })
    return await receipt(response)
  } catch {
    return 'uncertain'
  } finally {
    window.clearTimeout(timeout)
  }
}
