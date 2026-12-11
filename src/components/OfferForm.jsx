import { useState } from 'react'
import { Icon } from './Icons.jsx'
import { site } from '../data/site.js'
import { offer } from '../data/offer.js'

const ENDPOINT = '/api/contact.php' // public/api/contact.php, runs on the site's own hosting
const TIMEOUT_MS = 15000
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fieldErrors = {
  name: 'Please add your name.',
  email: 'Please add an email address I can reply to.',
  business: 'What is the business called?',
  city: 'Which city or area do you serve?',
  listing: 'Paste the link to your Google Business Profile or Google Maps listing.',
  about: 'Tell me a little about the business. A couple of sentences is enough.',
}

/** A Google listing link, however the owner copies it: Maps, a share link or the profile dashboard. */
function googleLink(value) {
  const text = value.trim()
  if (!/^https?:\/\//i.test(text)) return false
  try {
    const host = new URL(text).hostname.toLowerCase()
    return /(^|\.)(google\.[a-z.]+|goo\.gl|g\.co|g\.page)$/.test(host) || host.includes('google')
  } catch {
    return false
  }
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = fieldErrors.name
  if (!emailPattern.test(values.email.trim())) errors.email = fieldErrors.email
  if (!values.business.trim()) errors.business = fieldErrors.business
  if (!values.city.trim()) errors.city = fieldErrors.city
  if (!values.listing.trim()) errors.listing = fieldErrors.listing
  else if (!googleLink(values.listing)) {
    errors.listing = 'That does not look like a Google link. Open your listing in Maps and copy the address from the browser.'
  }
  if (values.about.trim().length < 20) errors.about = fieldErrors.about
  return errors
}

/** The registration as the email it becomes. Keeps the order the owner reads it in. */
function asMessage(values) {
  return [
    'Free website offer registration',
    '',
    `Business: ${values.business.trim()}`,
    `City or area: ${values.city.trim()}`,
    `Google listing: ${values.listing.trim()}`,
    `Phone: ${values.phone.trim() || 'not given'}`,
    '',
    'What the business does, and what the site should do:',
    values.about.trim(),
  ].join('\n')
}

/**
 * Posts the registration to the site's own mail script. Always settles: a slow or silent server is cut off
 * after TIMEOUT_MS, and anything other than a clear yes counts as not sent.
 */
async function send(values) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        topic: 'A project',
        message: asMessage(values),
        _honey: values._honey,
      }),
      signal: controller.signal,
    })
    let data = null
    try {
      data = await response.json()
    } catch {
      data = null
    }
    if (response.ok && data && data.ok === true) return { ok: true }
    return { ok: false, reason: (data && data.error) || 'failed', fields: (data && data.fields) || [] }
  } catch {
    return { ok: false, reason: 'network', fields: [] }
  } finally {
    clearTimeout(timer)
  }
}

/** The same registration as a ready to send email, so nothing typed is lost if the form fails. */
function mailto(values) {
  const subject = `Free website offer: ${values.business.trim() || 'a local business'}`
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(asMessage(values))}`
}

function ErrorText({ id, children }) {
  return <p id={id} className="mt-2 text-sm font-semibold text-[#b8361f]">{children}</p>
}

export function OfferForm() {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [failed, setFailed] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      const field = form.querySelector(`[name="${firstInvalid}"]`)
      if (field) field.focus()
      return
    }
    setStatus('sending')
    setFailed(null)
    const result = await send(values)
    if (result.ok) {
      form.reset()
      setStatus('success')
      return
    }
    if (result.reason === 'invalid' && result.fields.length) {
      setErrors(Object.fromEntries(result.fields.filter((name) => fieldErrors[name]).map((name) => [name, fieldErrors[name]])))
      setStatus('idle')
      return
    }
    setFailed({ reason: result.reason, values })
    setStatus('error')
  }

  function handleBlur(event) {
    const { name, value } = event.target
    const empty = { name: '', email: '', business: '', city: '', listing: '', about: '' }
    const result = validate({ ...empty, [name]: value })
    setErrors((current) => ({ ...current, [name]: result[name] }))
  }

  if (status === 'success') {
    return (
      <div className="sheet flex min-h-80 flex-col items-start justify-center p-8" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-sprout/30 text-leaf">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-2xl">You are registered.</h3>
        <p className="mt-2 max-w-md text-mute">
          A reply comes within 24 hours to the address you gave, from {site.email}. If your Google listing is not
          live yet, say so in your reply and I will tell you what to fix first.
        </p>
        <p className="mt-4 text-sm text-mute">
          No payment is due now. The first month is only charged once your site is live and linked to your listing.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="link-inline mt-6 text-sm">
          Register another business
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="sheet space-y-5 p-5 sm:space-y-6 sm:p-8">
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div>
          <label htmlFor="offer-name" className="mb-2 block text-sm font-bold text-ink">Your name</label>
          <input id="offer-name" name="name" type="text" autoComplete="name" className="input" aria-invalid={errors.name ? 'true' : undefined} aria-describedby={errors.name ? 'offer-name-error' : undefined} onBlur={handleBlur} />
          {errors.name && <ErrorText id="offer-name-error">{errors.name}</ErrorText>}
        </div>
        <div>
          <label htmlFor="offer-email" className="mb-2 block text-sm font-bold text-ink">Email</label>
          <input id="offer-email" name="email" type="email" autoComplete="email" inputMode="email" className="input" aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? 'offer-email-error' : undefined} onBlur={handleBlur} />
          {errors.email && <ErrorText id="offer-email-error">{errors.email}</ErrorText>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <div>
          <label htmlFor="offer-business" className="mb-2 block text-sm font-bold text-ink">Business name</label>
          <input id="offer-business" name="business" type="text" autoComplete="organization" className="input" aria-invalid={errors.business ? 'true' : undefined} aria-describedby={errors.business ? 'offer-business-error' : undefined} onBlur={handleBlur} />
          {errors.business && <ErrorText id="offer-business-error">{errors.business}</ErrorText>}
        </div>
        <div>
          <label htmlFor="offer-city" className="mb-2 block text-sm font-bold text-ink">City and province</label>
          <input id="offer-city" name="city" type="text" autoComplete="address-level2" placeholder="Mississauga, ON" className="input" aria-invalid={errors.city ? 'true' : undefined} aria-describedby={errors.city ? 'offer-city-error' : undefined} onBlur={handleBlur} />
          {errors.city && <ErrorText id="offer-city-error">{errors.city}</ErrorText>}
        </div>
      </div>

      <div>
        <label htmlFor="offer-listing" className="mb-2 block text-sm font-bold text-ink">Google Business Profile or Maps link</label>
        <input id="offer-listing" name="listing" type="url" inputMode="url" placeholder="https://maps.app.goo.gl/…" className="input" aria-invalid={errors.listing ? 'true' : undefined} aria-describedby={errors.listing ? 'offer-listing-error' : 'offer-listing-help'} onBlur={handleBlur} />
        {errors.listing ? (
          <ErrorText id="offer-listing-error">{errors.listing}</ErrorText>
        ) : (
          <p id="offer-listing-help" className="mt-2 text-sm text-mute">
            Open your business in Google Maps, tap Share and copy the link. This is the one thing I need to check you qualify.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="offer-phone" className="mb-2 block text-sm font-bold text-ink">Phone <span className="font-normal text-mute">(optional)</span></label>
        <input id="offer-phone" name="phone" type="tel" autoComplete="tel" className="input" />
      </div>

      <div>
        <label htmlFor="offer-about" className="mb-2 block text-sm font-bold text-ink">What does the business do?</label>
        <textarea id="offer-about" name="about" rows="5" className="input min-h-32 resize-y" placeholder="What you sell, who calls you, and what you want the website to do: calls, quote requests, bookings or directions." aria-invalid={errors.about ? 'true' : undefined} aria-describedby={errors.about ? 'offer-about-error' : 'offer-about-help'} onBlur={handleBlur} />
        {errors.about ? (
          <ErrorText id="offer-about-error">{errors.about}</ErrorText>
        ) : (
          <p id="offer-about-help" className="mt-2 text-sm text-mute">A couple of sentences is enough. We go through the rest on the call.</p>
        )}
      </div>

      {status === 'error' && failed && (
        <div role="alert" className="rounded-xl border border-[#c2412d]/40 bg-[#c2412d]/10 px-4 py-3 text-sm text-[#8f2a18]">
          <p className="font-semibold">
            {failed.reason === 'rate' ? 'That is a lot of registrations in a few minutes, so this one was not sent.' : 'The registration did not go through. Nothing you typed is lost.'}
          </p>
          <p className="mt-1">
            <a href={mailto(failed.values)} className="font-bold underline underline-offset-4">
              Send it from your email app instead
            </a>
            , with everything filled in, or write to {site.email}.
          </p>
        </div>
      )}

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'} aria-busy={status === 'sending' ? 'true' : undefined}>
        {status === 'sending' ? 'Registering' : 'Register for the offer'} <Icon name="paper-plane-tilt" className="h-4 w-4" />
      </button>

      <p className="text-xs text-mute">
        ${offer.monthly} CAD a month covers hosting, domain, maintenance and changes for the first {offer.spots} businesses, ${offer.standard} after that.
        No contract, cancel any time, and nothing is due until the site is live. Canada only, paid by {offer.payment}.
      </p>
    </form>
  )
}
