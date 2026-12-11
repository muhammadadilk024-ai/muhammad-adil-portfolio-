import { useEffect, useState } from 'react'
import { Icon } from './Icons.jsx'
import { offer } from '../data/offer.js'

const KEY = 'ma-offer-popup'
const DAY = 24 * 60 * 60 * 1000
const QUIET_DAYS = 7
const DELAY_MS = 18000
const SCROLL_PX = 900

/**
 * A small offer card in the corner, not a wall over the page: it opens by itself after 18 seconds or once the
 * visitor has scrolled a screen, whichever comes first, hides again if the home page's offer band comes into view,
 * and stays quiet for a week once dismissed or followed.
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
      <div className="offer-pop-in sheet relative p-5 pr-12">
        <button
          type="button"
          onClick={close}
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-mute transition hover:bg-paper hover:text-ink"
          aria-label="Dismiss this offer"
        >
          <Icon name="x" className="h-4 w-4" />
        </button>
        <p className="hand text-xl leading-none text-leaf">local businesses, Canada</p>
        <p className="mt-2 text-base font-bold text-ink">Free website. You pay hosting.</p>
        <p className="mt-1 text-sm text-mute">
          ${offer.monthly} CAD a month for hosting and domain for the first {offer.spots} businesses, ${offer.standard} after that.
          First payment only once your site is live.
        </p>
        <a href={offer.path} onClick={close} className="btn btn-ink btn-sm mt-4">
          See the offer <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
        </a>
      </div>
    </aside>
  )
}
