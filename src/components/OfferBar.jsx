import { useEffect, useState } from 'react'
import { Icon } from './Icons.jsx'
import { offer } from '../data/offer.js'

/**
 * A phone-sized bar at the bottom of the offer page: the price on the left, one button on the right. It appears
 * once the hero has scrolled away and gets out of the way while the registration form is on screen, so it never
 * covers the thing it is asking you to fill in.
 */
export function OfferBar() {
  const [pastHero, setPastHero] = useState(false)
  const [formInView, setFormInView] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 620)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const form = document.getElementById('register')
    const watcher = form && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => setFormInView(entries.some((entry) => entry.isIntersecting)),
          { threshold: 0.12 },
        )
      : null
    if (watcher && form) watcher.observe(form)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (watcher) watcher.disconnect()
    }
  }, [])

  const show = pastHero && !formInView

  return (
    <div className={`offer-bar md:hidden ${show ? 'is-on' : ''}`} aria-hidden={show ? undefined : 'true'}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold leading-tight text-ink">
          <span className="text-lg font-extrabold">${offer.build}</span> to build
          <span className="text-mute"> · </span>
          <span className="font-extrabold">${offer.monthly}</span>
          <span className="text-mute">/mo</span>
        </p>
        <a href="#register" className="btn btn-primary btn-sm shrink-0" tabIndex={show ? undefined : -1}>
          Take a spot <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
