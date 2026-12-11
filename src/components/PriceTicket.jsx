import { offer } from '../data/offer.js'

/**
 * The offer as a paper ticket: $0 to build, then the monthly price, with the standard price struck through.
 * Reused on the home band and the offer hero so the two can never drift apart. `punch` is the colour behind the
 * ticket, so the punched notches read as holes.
 */
export function PriceTicket({ punch = 'var(--color-paper)', rot = '-3deg', className = '' }) {
  return (
    <div className={`ticket ${className}`} style={{ '--rot': rot, '--punch': punch }}>
      <span className="sticker -top-4 right-4" style={{ '--rot': '5deg' }}>
        first {offer.spots} only
      </span>

      <div className="px-6 pb-5 pt-6 sm:px-7">
        <p className="hand text-xl leading-none text-leaf">your website</p>
        <p className="mt-1.5 flex items-baseline gap-2">
          <span className="text-6xl font-extrabold leading-none tracking-[-0.05em] text-ink">${offer.build}</span>
          <span className="pb-1 text-base font-bold text-ink/60">to build</span>
        </p>
        <p className="mt-2 text-sm font-semibold text-ink/60">Design, pages, setup and launch. No deposit.</p>
      </div>

      <div className="ticket-cut" aria-hidden="true">
        <span className="ticket-punch ticket-punch-l" />
        <span className="ticket-punch ticket-punch-r" />
      </div>

      <div className="px-6 pb-6 pt-5 sm:px-7">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/50">then, a month</p>
            <p className="mt-1 flex items-baseline gap-1.5">
              <span className="text-5xl font-extrabold leading-none tracking-[-0.04em] text-leaf">${offer.monthly}</span>
              <span className="text-sm font-bold text-ink/60">{offer.currency}</span>
            </p>
          </div>
          <p className="text-right text-sm leading-tight">
            <s className="font-bold text-ink/40">${offer.standard}</s>
            <br />
            <span className="font-bold text-ink/70">after the ten</span>
          </p>
        </div>
        <p className="mt-3 text-sm font-semibold text-ink/80">
          Hosting, domain, maintenance and changes, all in.
        </p>
      </div>
    </div>
  )
}
