import { useEffect, useRef, useState } from 'react'
import '../../styles/inquiry.css'

const minimumWords = 10

function countWords(text) {
  return text.split(/\s+/u).filter(part => /[\p{L}\p{N}]/u.test(part)).length
}

const feedback = {
  sending: 'Sending your message…',
  accepted: 'Thank you. The form service received your message.',
  uncertain: 'Your message may have arrived. Please don’t submit it again.',
  unavailable: 'The form is unavailable. Please use LinkedIn to get in touch.',
  rejected: 'The form service declined this message. Please use LinkedIn to get in touch.',
}

export default function InquiryForm({ send }) {
  const [state, setState] = useState('ready')
  const [count, setCount] = useState(0)
  const locked = useRef(false)
  const status = useRef(null)

  useEffect(() => {
    if (state === 'sending') status.current.focus()
  }, [state])

  async function submit(event) {
    event.preventDefault()
    if (locked.current) return

    const form = event.currentTarget
    const first = form.elements.namedItem('firstName')
    const last = form.elements.namedItem('lastName')
    for (const field of [first, last]) {
      if (!/\p{L}/u.test(field.value)) {
        field.setCustomValidity('Please enter a name that includes a letter.')
        field.reportValidity()
        return
      }
    }
    const name = first.value.trim() + ' ' + last.value.trim()
    if (name.match(/\p{L}/gu).length < 3) {
      first.setCustomValidity('Use at least 3 letters across your first and last names.')
      first.reportValidity()
      return
    }
    const values = { name }
    for (const key of ['email', 'organization', 'inquiry', 'message', '_gotcha']) {
      const field = form.elements.namedItem(key)
      values[key] = key === '_gotcha' ? field.value : field.value.trim()
      if (field.required && !values[key]) {
        field.setCustomValidity('Please enter more than spaces.')
        field.reportValidity()
        return
      }
    }

    // Public replies need a dotted domain. Native email validation allows single labels.
    if (!/@[^@]+\.[a-z][a-z0-9-]*$/i.test(values.email)) {
      const email = form.elements.namedItem('email')
      email.setCustomValidity('Enter an email address with a full domain, such as name@example.org.')
      email.reportValidity()
      return
    }

    if (countWords(values.message) < minimumWords) {
      const message = form.elements.message
      message.setCustomValidity(`Please write at least ${minimumWords} words about your inquiry.`)
      message.reportValidity()
      return
    }
    // Close the gate synchronously, including a second Enter before React renders.
    locked.current = true
    setState('sending')
    let result = 'uncertain'
    if (values._gotcha) {
      result = 'unavailable'
    } else {
      try {
        result = await send(values)
      } catch {
        // A dropped connection cannot rule out receipt.
      }
    }
    if (result === 'accepted') {
      form.reset()
      setCount(0)
    }
    setState(result)
  }

  return (
    <form className="contact-panel inquiry" aria-labelledby="inquiry-heading"
      aria-describedby="inquiry-notice" method="post" onSubmit={submit}
      onInput={event => {
        event.target.setCustomValidity('')
        if (event.target.name === 'lastName') event.currentTarget.elements.firstName.setCustomValidity('')
      }}>
      <h3 id="inquiry-heading">Send a message</h3>
      <p id="inquiry-notice">
        <strong>For professional inquiries only.</strong> Please omit patient information and confidential workplace details. I cannot provide medical advice through this form.
        <span className="inquiry-storage">Formspree stores the details you submit and sends me a copy by email.</span>
      </p>
      <fieldset disabled={state !== 'ready'}>
        <legend>All fields are required unless marked optional.</legend>
        <div className="inquiry-pair">
          <label>First name<input name="firstName" autoComplete="given-name" required /></label>
          <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
        </div>
        <div className="inquiry-pair">
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Organization (optional)<input name="organization" autoComplete="organization" /></label>
        </div>
        <label>Inquiry type
          <select name="inquiry" required defaultValue="">
            <option value="" disabled>Select a topic</option>
            <option>Career Opportunity</option>
            <option>Professional Networking</option>
            <option>Portfolio Inquiry</option>
            <option>Other Professional Inquiry</option>
          </select>
        </label>
        <div>
          <label>Message<textarea name="message" rows="4" required aria-describedby="minimum wordcount"
            onInput={event => setCount(countWords(event.currentTarget.value))} /></label>
          <p className="inquiry-count">
            <span id="minimum">At least {minimumWords} words</span>
            <span id="wordcount">
              {count} {count === 1 ? 'word' : 'words'}
              {count > 0 && count < minimumWords && ` · ${minimumWords - count} more needed`}
            </span>
          </p>
        </div>
        <input type="text" name="_gotcha" autoComplete="off" tabIndex={-1} hidden />
        <button type="submit" className="contact-action">
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </fieldset>
      <p className="inquiry-feedback" role="status" aria-atomic="true" tabIndex={-1}
        ref={status} data-state={state}>{feedback[state]}</p>
    </form>
  )
}
