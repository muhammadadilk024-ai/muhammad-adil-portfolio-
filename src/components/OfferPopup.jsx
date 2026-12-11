import { useEffect, useState } from 'react'
import { Icon } from './Icons.jsx'
import { offer } from '../data/offer.js'

const KEY = 'ma-offer-popup'
const DAY = 24 * 60 * 60 * 1000
const QUIET_DAYS = 7
const DELAY_MS = 18000
const SCROLL_PX = 900

/**
 * A ticket in the corner, not a wall over the page: it opens by itself after 18 seconds or once the visitor has
 * scrolled a screen, whichever comes first, hides again if the home page's offer band comes into view, and stays
 * quiet for a week once dismissed or followed.
 */
export function OfferPopup() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let dismissedAt
    try {
      dismissedAt = Number(window.localStorage.getItem(KEY) || 0)
    } catch {
      dismissedAt = 0
    }
    if (Date.now() - dismissedAt < QUIET_DAYS * DAY) return undefined

    let done = false
    const open = () => {
      if (done) return
      done = true
      setShow(true)
    }

    const onScroll = () => {
      if (window.scrollY > SCROLL_PX) open()
    }

    const timer = window.setTimeout(open, DELAY_MS)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // The home page already has a band for this: if the visitor can see it, the card would only repeat itself.
    const band = document.getElementById('free-website')
    const watcher = band && 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            done = true
            setShow(false)
          }
        }, { threshold: 0.25 })
      : null
    if (watcher && band) watcher.observe(band)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      if (watcher) watcher.disconnect()
    }
  }, [])

  function close() {
    setShow(false)
    try {
      window.localStorage.setItem(KEY, String(Date.now()))
    } catch {
      // Private mode or blocked storage: the card still closes for this page.
    }
  }

  if (!show) return null

  return (
    <aside className="offer-pop" aria-label="Free website offer">
      <div className="offer-pop-card">
        <button
          type="button"
          onClick={close}
          className="offer-pop-x"
          aria-label="Dismiss this offer"
        >
          <Icon name="x" className="h-3.5 w-3.5" />
        </button>

        <div className="offer-pop-head">
          <p className="hand text-xl leading-none text-sprout">ten spots · Canada only</p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold leading-none tracking-[-0.04em] text-paper">${offer.build}</span>
            <span className="text-sm font-bold text-paper/80">to build</span>
          </p>
        </div>

        <div className="offer-pop-body">
          <p className="text-sm font-semibold text-ink">
            <span className="text-lg font-extrabold">${offer.monthly}</span> CAD a month
            <span className="text-mute"> · </span>
            <s className="text-ink/45">${offer.standard}</s> after the ten
          </p>
          <p className="mt-1 text-xs leading-relaxed text-mute">
            Hosting, domain, maintenance and changes. No contract, cancel any time.
          </p>
          <a href={offer.path} onClick={close} className="btn btn-primary btn-sm mt-3 w-full">
            Take one of the ten spots <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </aside>
  )
}
