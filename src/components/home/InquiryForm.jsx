import { useEffect, useRef, useState } from 'react'
import '../../styles/inquiry.css'

const feedback = {
  sending: 'Sending your message…',
  accepted: 'Thank you. The form service received your message.',
  uncertain: 'Your message may have arrived. Please don’t submit it again.',
  unavailable: 'The form is unavailable. Please use LinkedIn to get in touch.',
  rejected: 'The form service declined this message. Please use LinkedIn to get in touch.',
}

export default function InquiryForm({ send }) {
  const [state, setState] = useState('ready')
  const locked = useRef(false)
  const status = useRef(null)

  useEffect(() => {
    if (state === 'sending') status.current.focus()
  }, [state])

  async function submit(event) {
    event.preventDefault()
    if (locked.current) return

    const form = event.currentTarget
    const values = {}
    for (const key of ['name', 'email', 'organization', 'inquiry', 'message', '_gotcha']) {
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
    if (result === 'accepted') form.reset()
    setState(result)
  }

  return (
    <form className="contact-panel inquiry" aria-labelledby="inquiry-heading"
      aria-describedby="inquiry-notice" method="post" onSubmit={submit}
      onInput={event => event.target.setCustomValidity('')}>
      <h3 id="inquiry-heading">Send a message</h3>
      <p id="inquiry-notice">
        Formspree stores your inquiry and emails it to me. Please leave out patient
        information, medical questions and confidential workplace details.
      </p>
      <fieldset disabled={state !== 'ready'}>
        <legend>All fields are required unless marked optional.</legend>
        <div className="inquiry-pair">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        </div>
        <div className="inquiry-pair">
          <label>Organization (optional)<input name="organization" autoComplete="organization" /></label>
          <label>Inquiry type
            <select name="inquiry" required defaultValue="">
              <option value="" disabled>Select a topic</option>
              <option>Career Opportunity</option>
              <option>Professional Networking</option>
              <option>Portfolio Inquiry</option>
              <option>Other Professional Inquiry</option>
            </select>
          </label>
        </div>
        <label>Message<textarea name="message" rows="4" required /></label>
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
