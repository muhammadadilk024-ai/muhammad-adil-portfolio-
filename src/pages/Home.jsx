import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { SectionHeading, CtaBand } from '../components/Section.jsx'
import { Hero } from '../components/Hero.jsx'
import { Showcase } from '../components/Showcase.jsx'
import { Picker } from '../components/Picker.jsx'
import { Chat } from '../components/Chat.jsx'
import { Path } from '../components/Path.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { OfferPopup } from '../components/OfferPopup.jsx'
import { PriceTicket } from '../components/PriceTicket.jsx'
import { site } from '../data/site.js'
import { services } from '../data/services.js'
import { steps, quotes } from '../data/home.js'
import { homeFaq } from '../data/faq.js'
import { offer } from '../data/offer.js'
import { graph, ids, person, employer, aatox, website, webPage, professionalService, faqPage } from '../seo/schema.js'

const path = '/'

export const meta = {
  path,
  title: 'Muhammad Adil | Full Stack & AI Developer in Canada (Remote)',
  ogTitle: 'Muhammad Adil, full stack and AI developer in Canada',
  description:
    'Muhammad Adil: full stack and AI developer in Canada. Laravel, WordPress, Flutter and AI builds, 20+ client projects shipped.',
  ogType: 'profile',
  schema: graph(
    webPage({
      path,
      name: 'Muhammad Adil, full stack and AI developer in Canada',
      description: site.description,
      type: 'ProfilePage',
      extra: { mainEntity: { '@id': ids.person } },
    }),
    person(),
    employer(),
    aatox(),
    website(),
    professionalService(services),
    faqPage(homeFaq, path),
  ),
}

function Work() {
  return (
    <section id="work" className="on-dark relative scroll-mt-16 overflow-clip bg-ink py-16 md:py-24">
      <Showcase />
    </section>
  )
}

function Build() {
  return (
    <section id="build" className="section scroll-mt-16">
      <div className="container-x">
        <SectionHeading
          eyebrow="pick one, or all five"
          title="One developer. The whole job."
          intro="Websites, stores, apps, AI, speed. Hover a word, or tap it, to see what that means for you and which live project proves it."
        />
        <div className="mt-10 lg:mt-14">
          <Picker />
        </div>
        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-base text-mute" data-reveal>
          <span>Hiring, rather than briefing?</span>
          <a href="/hire-full-stack-developer-canada/" className="link-arrow">
            Hire a full stack developer in Canada
          </a>
          <a href="/hire-laravel-developer-canada/" className="link-arrow">
            What it is like to hire a Laravel developer
          </a>
        </p>
      </div>
    </section>
  )
}

function Feedback() {
  return (
    <section id="testimonials" className="section scroll-mt-16 bg-sky/60">
      <div className="container-x">
        <SectionHeading eyebrow="actual messages, unedited" title="What clients say after launch" intro="Four clients, four live sites you can open. Their words, as they sent them." align="center" />
        <div className="mt-10 lg:mt-14">
          <Chat />
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section scroll-mt-16">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="the short version" title="From the first line of code to founder, in five years." />
          <figure className="mt-8 border-l-[3px] border-sprout pl-5" data-reveal>
            <blockquote className="text-xl font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-2xl">{quotes[0].text}</blockquote>
            <figcaption className="hand mt-2 text-xl text-leaf">{quotes[0].by}</figcaption>
          </figure>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3" data-reveal>
            <a href="/about/" className="link-arrow">
              More about me
            </a>
            <a href={site.resume} download={site.resumeName} className="link-arrow">
              <Icon name="download-simple" className="h-4 w-4" /> Resume (PDF)
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-4">
          <Path />
        </div>
      </div>
    </section>
  )
}

function HowItGoes() {
  return (
    <section id="how" className="section pt-0 scroll-mt-16">
      <div className="container-x">
        <div className="sheet sheet-sky p-6 sm:p-10" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl">How a project goes</h2>
            <p className="hand text-2xl text-leaf">three steps, no surprises</p>
          </div>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-ink/15 pt-5">
                <span className="hand absolute -top-5 left-0 bg-sky px-2 text-3xl leading-none text-leaf" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="text-xl sm:text-2xl">{step.title}</h3>
                <p className="mt-2 text-base text-ink/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="section scroll-mt-16 pt-0">
      <div className="container-x grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="before you email" title="Questions people ask first" intro="Short answers. If yours is not here, the contact page is one click away." />
        </div>
        <div className="lg:col-span-8" data-reveal>
          <FaqList items={homeFaq} />
        </div>
      </div>
    </section>
  )
}

function Offer() {
  return (
    <section id="free-website" className="section scroll-mt-16 pt-0">
      <div className="container-x">
        <div className="on-dark relative overflow-hidden rounded-[2rem] bg-ink px-6 py-11 sm:px-10 sm:py-14" data-reveal>
          <span className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" aria-hidden="true" />
          <span className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-sprout/15 blur-3xl" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">for local businesses in Canada</p>
              <h2 className="mt-2 max-w-xl text-4xl text-paper sm:text-5xl lg:text-6xl">
                Your website costs <span className="text-sprout">${offer.build}</span> to build.
              </h2>
              <p className="mt-4 max-w-xl text-base text-paper/75 sm:text-lg">
                {`$${offer.monthly}`} a month covers hosting, domain, maintenance and unlimited changes. The first
                {' '}{offer.spots} businesses get that price, instead of {`$${offer.standard}`}. No contract, cancel any time.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a href={offer.path} className="btn btn-primary">
                  Take one of the {offer.spots} spots <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>
                <a href={offer.path} className="link-arrow">What is included</a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/65">
                {['No deposit', 'First month after launch', `${offer.region} only · ${offer.payment}`].map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <Icon name="check" className="h-4 w-4 text-sprout" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <PriceTicket punch="var(--color-ink)" className="mx-auto max-w-sm lg:ml-auto lg:mr-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <Layout current={path}>
      <Hero />
      <Work />
      <Build />
      <Feedback />
      <About />
      <HowItGoes />
      <Offer />
      <Faq />
      <CtaBand />
      <OfferPopup />
    </Layout>
  )
}

export default { meta, Component: HomePage }
