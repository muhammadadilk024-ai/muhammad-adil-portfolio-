import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { Testimonials } from '../components/Testimonials.jsx'
import { services } from '../data/services.js'
import { steps } from '../data/home.js'
import { servicesFaq } from '../data/faq.js'
import { offer } from '../data/offer.js'
import { isWithheldUrl } from '../data/withheld.js'
import { graph, person, employer, website, webPage, breadcrumb, professionalService, faqPage } from '../seo/schema.js'

const path = '/services/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path },
]

export const meta = {
  path,
  title: 'Hire a Laravel or Flutter Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a Laravel, WordPress or Flutter developer in Canada',
  description:
    'Hire Muhammad Adil directly: Laravel and WordPress platforms, Flutter apps and AI features, built end to end. Fixed quote, your hosting, reply in a day.',
  schema: graph(
    webPage({ path, name: 'Web, mobile and AI development services by Muhammad Adil', description: 'Services offered by Muhammad Adil: custom web platforms, AI apps and agents, mobile apps, ecommerce stores, SEO and performance.' }),
    professionalService(services),
    faqPage(servicesFaq, path),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
  ),
}

const hireAnswers = [
  {
    q: 'Who will do the work?',
    a: 'I will. There is no agency handoff: the person who quotes your project is the person who builds and launches it.',
  },
  {
    q: 'What will it cost?',
    a: 'A fixed quote for a defined scope, agreed before any work starts, or an hourly rate for ongoing work. The first call is free.',
  },
  {
    q: 'How do we start?',
    a: 'Send a few lines, a link to your current site if you have one, a rough budget and a date. You get a reply within one business day.',
  },
]

const isExternal = (href) => href.startsWith('http')

function ServicesPage() {
  return (
    <Layout current={path}>
      <PageHeader
        crumbs={crumbs}
        eyebrow="hire a developer, not an agency"
        title="Hire a Laravel, WordPress or Flutter developer in Canada"
        lead="You work with one person from the first call to launch. A fixed quote before work starts, your hosting and your code at the end, and client work you can read through before you decide."
        note="first call is free"
      />

      <section className="section pt-0">
        <div className="container-x">
          <SectionHeading eyebrow="before you hire" title="Three questions worth asking first" intro="Short answers, so you can decide without booking a call." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {hireAnswers.map((item, index) => (
              <article key={item.q} className="sheet p-6 sm:p-8" data-reveal style={{ '--d': `${index * 80}ms` }}>
                <h2 className="text-xl sm:text-2xl">{item.q}</h2>
                <p className="mt-3 text-base text-mute">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x space-y-6">
          <p className="text-base text-mute">
            Hiring for a specific stack? Read the detail on{' '}
            <a className="link-inline" href="/hire-laravel-developer-canada/">hiring a Laravel developer in Canada</a>,{' '}
            <a className="link-inline" href="/hire-flutter-developer-canada/">hiring a Flutter developer in Canada</a>,{' '}
            <a className="link-inline" href="/hire-shopify-developer-canada/">hiring a Shopify developer in Canada</a>,{' '}
            <a className="link-inline" href="/hire-wordpress-developer-canada/">hiring a WordPress developer in Canada</a> or{' '}
            <a className="link-inline" href="/hire-ai-developer-canada/">hiring an AI developer in Canada</a>.
          </p>
          {services.map((service, index) => (
            <article key={service.slug} id={service.slug} className="sheet scroll-mt-24 grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10" data-reveal style={{ '--d': `${(index % 2) * 80}ms` }}>
              <div className="lg:col-span-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky text-ink">
                  <Icon name={service.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-6 text-2xl sm:text-3xl">{service.question || service.title}</h2>
                <p className="mt-3 text-lg font-semibold text-ink">{service.benefit}</p>
                <p className="mt-3 text-base text-mute">{service.detail}</p>
                <p className="mt-4 text-sm text-mute">
                  <span className="hand text-lg text-leaf">good fit: </span>
                  {service.fit}
                </p>
              </div>
              <div className="lg:col-span-6">
                <p className="hand text-xl text-leaf">what you get</p>
                <ul className="mt-2 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-base text-ink/85">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="hand text-xl text-leaf">tools</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {service.tools.map((tool) => (
                        <li key={tool} className="chip">{tool}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="hand text-xl text-leaf">proof</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {service.proof.map((item) => (
                        <li key={item.href}>
                          {isWithheldUrl(item.href) ? (
                            <span className="chip text-mute" title="Live link temporarily withheld">
                              {item.name}
                            </span>
                          ) : (
                            <a href={item.href} className="chip" target={isExternal(item.href) ? '_blank' : undefined} rel={isExternal(item.href) ? 'noopener' : undefined}>
                              {item.name}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                    {service.proof.some((item) => isWithheldUrl(item.href)) && (
                      <p className="mt-2 text-xs text-mute">Live link temporarily withheld while the client site is cleaned up.</p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x">
          <SectionHeading eyebrow="three steps, no surprises" title="How a project goes" intro="You get a quote and a timeline before any work starts, a working preview early, and support after launch." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="sheet p-6 sm:p-8" data-reveal style={{ '--d': `${index * 100}ms` }}>
                <span className="hand text-4xl leading-none text-leaf" aria-hidden="true">{index + 1}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-base text-mute">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="sheet sheet-sky mt-5 grid gap-6 p-6 sm:grid-cols-3 sm:p-8" data-reveal>
            <div>
              <p className="hand text-xl text-leaf">pricing</p>
              <p className="mt-1 text-base text-ink/85">Fixed quote for a defined scope, or hourly for ongoing work. No fee for the first call.</p>
            </div>
            <div>
              <p className="hand text-xl text-leaf">ownership</p>
              <p className="mt-1 text-base text-ink/85">Code, content and accounts stay yours, on your hosting.</p>
            </div>
            <div>
              <p className="hand text-xl text-leaf">hours</p>
              <p className="mt-1 text-base text-ink/85">Remote, North American hours. Replies within one business day.</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials intro="What it is like to work with me, from the people who did." />

      <section className="section pt-0">
        <div className="container-x">
          <div className="sheet sheet-sky flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8" data-reveal>
            <div className="max-w-2xl">
              <p className="hand text-2xl text-leaf">if you run a local business</p>
              <p className="mt-1 text-base text-ink/85">
                A website with nothing to pay for the build: the first {offer.spots} businesses pay ${offer.monthly} CAD a
                month for hosting, domain, maintenance and changes, ${offer.standard} after that, with no contract and
                the first payment after launch.
              </p>
            </div>
            <a href={offer.path} className="btn btn-ink btn-sm">
              See the offer <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="before you hire a developer" title="Questions clients ask" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={servicesFaq} />
          </div>
        </div>
      </section>

      <CtaBand title="Tell me what you need built." text="A link to your current site, a rough budget and a date are enough to start. You get a reply within one business day." secondary={{ label: 'See the work', href: '/projects/' }} />
    </Layout>
  )
}

export default { meta, Component: ServicesPage }
