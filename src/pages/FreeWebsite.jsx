import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { Breadcrumbs, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { OfferForm } from '../components/OfferForm.jsx'
import { OfferBar } from '../components/OfferBar.jsx'
import { PriceTicket } from '../components/PriceTicket.jsx'
import { offer, includes, qualifies, steps, faq } from '../data/offer.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, offerService } from '../seo/schema.js'
import { site } from '../data/site.js'

const path = offer.path
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Free website offer', path },
]

export const meta = {
  path,
  title: 'Free Website for Local Businesses in Canada | Muhammad Adil',
  ogTitle: 'A free website for your local business in Canada',
  description:
    'A website for your local business, free to build. $40 CAD a month covers hosting, domain, maintenance and changes. No contract. Ten spots.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Free website for local businesses in Canada',
      description:
        'A website built at no charge for local Canadian businesses that are already on Google Business Profile or Google Maps. $40 CAD a month for hosting, domain, maintenance and changes for the first ten, $65 after that, with no contract.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    offerService({
      path,
      name: 'Free website for local businesses in Canada',
      description:
        'A website for a local Canadian business, built at no charge, with the first ten businesses paying $40 CAD a month for hosting, domain, maintenance and changes, and the standard price after that being $65 a month. Month to month, no contract, cancel any time.',
      monthly: offer.monthly,
      standard: offer.standard,
      spots: offer.spots,
      currency: offer.currency,
      region: offer.region,
    }),
    faqPage(faq, path),
  ),
}

const proof = [
  { src: '/images/projects/spotlight/lavish-bath-720.webp', alt: 'The Lavish Bath website, built by Muhammad Adil', name: 'Lavish Bath' },
  { src: '/images/projects/spotlight/bc-scrap-cars-720.webp', alt: 'The BC Scrap Cars website, built by Muhammad Adil', name: 'BC Scrap Cars' },
  { src: '/images/projects/spotlight/paan-express-720.webp', alt: 'The Paan Express website, built by Muhammad Adil', name: 'Paan Express' },
]

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-sky/80 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 grid gap-10 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow hero-rise">ten spots · Canada only</p>
            <h1 className="hero-rise mt-2 text-4xl sm:text-5xl lg:text-6xl" style={{ '--d': '60ms' }}>
              A free website for your local business.
            </h1>
            <p className="lead hero-rise mt-5 max-w-xl" style={{ '--d': '140ms' }}>
              $0 to build. {`$${offer.monthly}`} a month covers hosting, domain, maintenance and unlimited changes.
              No contract, cancel any time.
            </p>
            <div className="hero-rise mt-7 flex flex-wrap items-center gap-3" style={{ '--d': '220ms' }}>
              <a href="#register" className="btn btn-primary">
                Take one of the ten spots <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
              <a href="#included" className="btn btn-secondary">See what you get</a>
            </div>
            <ul className="hero-rise mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink/70" style={{ '--d': '300ms' }}>
              {['No deposit', 'First month after launch', `${offer.payment}`].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-leaf" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-rise lg:col-span-5" style={{ '--d': '200ms' }}>
            <PriceTicket className="mx-auto max-w-sm lg:ml-auto lg:mr-4" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Strip() {
  const items = [
    { icon: 'sparkle', big: `$${offer.build}`, small: 'build fee' },
    { icon: 'calendar-check', big: `$${offer.monthly}`, small: 'a month, all in' },
    { icon: 'shield-check', big: 'No contract', small: 'month to month', compact: true },
    { icon: 'lightning', big: 'Any time', small: 'cancel, no fee', compact: true },
  ]
  return (
    <section className="pb-12 sm:pb-16">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-sheet sm:grid-cols-4" data-reveal>
          {items.map((item) => (
            <li key={item.small} className="bg-white px-4 py-5 sm:px-5">
              <Icon name={item.icon} className="h-5 w-5 text-leaf" />
              <p className={`mt-2 font-extrabold tracking-[-0.03em] text-ink ${item.compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}`}>{item.big}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-mute">{item.small}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Included() {
  return (
    <section className="section scroll-mt-20 border-t border-line" id="included">
      <div className="container-x">
        <SectionHeading
          eyebrow="one price, everything in"
          title={`What ${`$${offer.monthly}`} a month buys`}
          intro="No extras to buy later. If something breaks or changes, it is covered."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {includes.map((item, index) => (
            <article key={item.title} className="sheet sheet-hover flex gap-3 p-4 sm:block sm:p-5" data-reveal style={{ '--d': `${(index % 4) * 60}ms` }}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky text-leaf">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base sm:mt-3 sm:text-lg">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mute">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="four steps, no surprises" title="How it works" intro="Nothing is charged until the site is live and linked to your Google listing." />
        <ol className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-white p-4 shadow-sheet sm:p-5" data-reveal style={{ '--d': `${index * 70}ms` }}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-extrabold text-paper">{index + 1}</span>
              <h3 className="mt-3 text-base sm:text-lg">{step.title}</h3>
              <p className="mt-1 text-sm text-mute">{step.text}</p>
              {index < steps.length - 1 && (
                <Icon name="arrow-right" className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-line lg:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Who() {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="two minutes to check" title="Who this is for" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {qualifies.map((item, index) => (
            <article key={item.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-sheet" data-reveal style={{ '--d': `${index * 70}ms` }}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-leaf/10 text-leaf">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-1 text-sm text-mute">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-mute">
          <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" />
          Already on Google? Then you qualify. If you are not, <a className="link-inline" href="#register">register anyway</a> and I will tell you the one thing to fix first.
        </p>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="section border-t border-line">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="already live"
            title="Sites like the one you would get"
            intro="Real local businesses, built by the same person, openable in one click."
          />
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <a href="/projects/" className="link-arrow">See all twelve</a>
            <a href="/contact/" className="link-arrow">Ask a question first</a>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul className="proof-fan" data-reveal>
            {proof.map((item) => (
              <li key={item.name}>
                <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-sheet">
                  <img src={item.src} alt={item.alt} width="720" height="450" loading="lazy" decoding="async" />
                  <figcaption className="hand px-3 pb-2 pt-1 text-xl leading-tight text-ink">{item.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Register() {
  return (
    <section className="section scroll-mt-20 border-t border-line" id="register">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={`${offer.spots} businesses, then $${offer.standard}`}
            title="Take a spot"
            intro="Four fields and a link to your Google listing. Reply within 24 hours."
          />
          <ul className="mt-6 space-y-3">
            {[
              'No card, no deposit, nothing to pay today.',
              'I check the business fits before promising anything.',
              'If it does not fit, you get a straight answer.',
            ].map((line) => (
              <li key={line} className="flex gap-3 text-base text-ink/85">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mute">
            Rather write an email? {site.email} works too, and so does <a className="link-inline" href="/contact/">the contact page</a>.
          </p>
        </div>
        <div className="lg:col-span-7">
          <OfferForm />
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="section border-t border-line">
      <div className="container-x grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="the small print, in plain words" title="Questions about the offer" />
        </div>
        <div className="lg:col-span-8" data-reveal>
          <FaqList items={faq} openFirst />
        </div>
      </div>
    </section>
  )
}

function FreeWebsitePage() {
  return (
    <Layout current={path}>
      <Hero />
      <Strip />
      <Included />
      <Steps />
      <Who />
      <Proof />
      <Register />
      <Questions />

      <CtaBand
        title="Ten spots at the opening price."
        text="After those ten, the same site is $65 a month. Register today and you pay nothing until it is live."
        primary={{ label: 'Register for the offer', href: '#register' }}
        secondary={{ label: 'Ask a question first', href: '/contact/' }}
      />
      <OfferBar />
    </Layout>
  )
}

export default { Component: FreeWebsitePage, meta }
