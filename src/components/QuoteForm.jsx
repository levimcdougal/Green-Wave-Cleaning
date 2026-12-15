import { useState } from 'react'

const propertyTypes = [
  'Office', 'Retail', 'Medical', 'New Construction', 'Commercial Suite Turnover',
  'Vacant Residential Turnover', 'Occupied Residential',
]
const frequencies = ['One time', 'Daily', 'Weekly', 'Every two weeks', 'Monthly', 'Other or unsure']

export default function QuoteForm() {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(30000),
      })
      if (!response.ok || !(await response.json()).success) {
        setStatus('error')
        return
      }
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="quote-form" aria-label="Quote request" onSubmit={submit}
      action="https://api.web3forms.com/submit" method="post"
      onChange={() => { if (!sending && status !== 'idle') setStatus('idle') }}>
      <input type="hidden" name="access_key" value="26d1ed5f-6907-4469-bdcf-8f68a0ede868" />
      <input type="hidden" name="subject" value="GreenWave Cleaning | New assessment or quote request" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <fieldset disabled={sending}>
        <legend>Contact information</legend>
        <label>Full Name *<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
        <label>Business or Company Name<input name="Company" autoComplete="organization" /></label>
        <label>Email Address *<input type="email" name="email" autoComplete="email" required /></label>
        <label>Phone Number *<input type="tel" name="phone" autoComplete="tel" required pattern=".*[0-9].*" /></label>
        <label>Preferred Contact Method
          <select name="Preferred Contact">
            <option>No preference</option><option>Email</option><option>Phone call</option><option>Text</option>
          </select>
        </label>
      </fieldset>
      <fieldset disabled={sending}>
        <legend>Property details</legend>
        <label>Property or Facility Type *
          <select name="Property Type" required>
            <option value="">Select property type</option>
            {propertyTypes.map(type => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Property Address<input name="Property Address" placeholder="Street, city and ZIP code" /></label>
        <label>Approximate Square Footage<input name="Square Feet" type="number" min="1" placeholder="Enter an estimate if known" /></label>
        <label>Desired Frequency *
          <select name="Frequency" required>
            <option value="">Select frequency</option>
            {frequencies.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="quote-notes">Additional Details
          <textarea name="message" rows={4} placeholder="Tell us about the work you need, the condition of the space and your preferred timing." />
        </label>
      </fieldset>
      <button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Quote Request'}</button>
      <div role="status">
        {status === 'sent' && 'Thank you! Your request was sent. GreenWave will follow up to discuss your property.'}
        {status === 'error' && 'We couldn’t confirm your request. Please try again or use the contact options below.'}
      </div>
    </form>
  )
}
