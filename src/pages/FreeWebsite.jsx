import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand, Stats } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { OfferForm } from '../components/OfferForm.jsx'
import { site } from '../data/site.js'
import { offer, includes, qualifies, steps, faq } from '../data/offer.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, offerService } from '../seo/schema.js'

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
    'I build your local business a website and charge nothing for the build. The first ten businesses pay $40 CAD a month for hosting and domain, $65 after that.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Free website for local businesses in Canada',
      description:
        'A website built at no charge for local Canadian businesses that are already on Google Business Profile or Google Maps. $40 CAD a month for hosting and domain for the first ten, $65 after that.',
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
        'A website for a local Canadian business, built at no charge, with the first ten businesses paying $40 CAD a month for hosting and domain and the standard price after that being $65 a month.',
      monthly: offer.monthly,
      standard: offer.standard,
      spots: offer.spots,
      currency: offer.currency,
      region: offer.region,
    }),
    faqPage(faq, path),
  ),
}

function Price() {
  return (
    <section className="section pt-0" id="price">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="sheet relative overflow-hidden p-6 sm:p-8" data-reveal>
            <p className="eyebrow">the offer, in one line</p>
            <p className="mt-3 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-[-0.04em] text-ink sm:text-6xl">${offer.monthly}</span>
              <span className="pb-2 text-base text-mute">CAD / month</span>
            </p>
            <h2 className="mt-4 text-2xl">Hosting and domain. Nothing for the build.</h2>
            <p className="mt-3 text-base text-mute">
              That is the whole price for the first {offer.spots} businesses: your site is designed, built and put
              online, and ${offer.monthly} a month covers the hosting and the domain it runs on.
            </p>
          </article>

          <article className="sheet p-6 sm:p-8" data-reveal style={{ '--d': '90ms' }}>
            <p className="eyebrow">once the ten are taken</p>
            <p className="mt-3 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-[-0.04em] text-ink sm:text-6xl">${offer.standard}</span>
              <span className="pb-2 text-base text-mute">CAD / month</span>
            </p>
            <h2 className="mt-4 text-2xl">The same thing, at the standard price.</h2>
            <p className="mt-3 text-base text-mute">
              Same build, same hosting, same updates. The lower price is an opening offer for the first ten local
              businesses, not a trick that expires mid project: if you register inside the first ten, ${offer.monthly} is
              your price.
            </p>
          </article>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            `No build fee and no deposit`,
            `First month charged after launch`,
            `Paid monthly by ${offer.payment}`,
            `${offer.region} only`,
          ].map((line, index) => (
            <li key={line} className="flex gap-2.5 text-sm text-ink/85" data-reveal style={{ '--d': `${index * 60}ms` }}>
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Qualifies() {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <SectionHeading
          eyebrow="two minutes to check"
          title="Who this is for"
          intro="It works when the business is real and customers already look for it. Those two things are also what make a new site worth building."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {qualifies.map((item, index) => (
            <article key={item.title} className="sheet p-6 sm:p-8" data-reveal style={{ '--d': `${index * 80}ms` }}>
              <span className="hand text-3xl leading-none text-leaf" aria-hidden="true">{index + 1}</span>
              <h3 className="mt-4 text-2xl">{item.title}</h3>
              <p className="mt-3 text-base text-mute">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base text-mute">
          If you are not on Google yet, that is the one thing to fix first. A Google Business Profile is free and takes
          about fifteen minutes.{' '}
          <a className="link-inline" href="#register">Register anyway and say so</a>, and I will tell you what to do
          before the call.
        </p>
      </div>
    </section>
  )
}

function Includes() {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <SectionHeading
          eyebrow="what lands in your inbox"
          title="What you get for the monthly price"
          intro="One site, built by one person, kept online. The list is short on purpose: this is a website that makes the phone ring, not a platform you have to manage."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {includes.map((item, index) => (
            <article key={item.title} className="sheet p-6" data-reveal style={{ '--d': `${(index % 3) * 70}ms` }}>
              <Icon name="check" className="h-5 w-5 text-leaf" />
              <h3 className="mt-3 text-xl">{item.title}</h3>
              <p className="mt-2 text-base text-mute">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base text-mute">
          The build is free because the monthly price covers the hosting and the work of keeping your site online, so
          there is no invoice to pay before anything exists. If the site does not earn its keep, you are not stuck
          with a five thousand dollar bill for it.
        </p>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="four steps, no surprises" title="How it works" intro="Nothing is charged until your site is live and linked to your Google listing." />
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="sheet p-6" data-reveal style={{ '--d': `${index * 80}ms` }}>
              <span className="hand text-4xl leading-none text-leaf" aria-hidden="true">{index + 1}</span>
              <h3 className="mt-4 text-xl">{step.title}</h3>
              <p className="mt-2 text-base text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Trust() {
  return (
    <section className="section border-t border-line">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="the person behind the offer"
            title="Who builds it"
            intro="One developer, not an agency queue or a template shop. The same person answers your email, builds the site and fixes the typo two years later."
          />
          <p className="mt-4 max-w-2xl text-base text-mute">
            I am Muhammad Adil, a full stack developer in Canada. Twelve client sites are live and openable from
            the work page, I am a developer at Tech Joint Solution in Calgary, and I run Aatox, which makes the
            KnowWhere app on Google Play.
          </p>
          <p className="mt-3 max-w-2xl text-base text-mute">
            The build is free because a site I host is a longer relationship than a one-off invoice, and ten local
            businesses on one setup is steady work I can plan around. You get a site for the price of keeping it
            online; I get work I can rely on.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a href="/projects/" className="link-arrow">See the live work</a>
            <a href="/about/" className="link-arrow">More about me</a>
            <a href="/contact/" className="link-arrow">Ask a question first</a>
          </div>
        </div>
        <div className="lg:col-span-5 lg:pt-6">
          <Stats items={site.stats} />
          <p className="mt-6 text-sm text-mute">
            Every number here is on the site already: twelve live client sites, building since 2021, twenty plus
            projects delivered.
          </p>
        </div>
      </div>
    </section>
  )
}

function Register() {
  return (
    <section className="section scroll-mt-24 border-t border-line" id="register">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={`${offer.spots} businesses, then $${offer.standard}`}
            title="Register for the offer"
            intro="Four fields and a link to your Google listing. You get a reply within 24 hours, and a call before anything is built."
          />
          <ul className="mt-6 space-y-3">
            {[
              'No card, no deposit, nothing to pay today.',
              'I check the business is a fit before promising anything.',
              'If it is not a fit, you get a straight answer and a suggestion.',
              'Your details are used to reply to you, nothing else.',
            ].map((line) => (
              <li key={line} className="flex gap-3 text-base text-ink/85">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mute">
            Rather write an email? {site.email} works too, and so does{' '}
            <a className="link-inline" href="/contact/">the contact page</a>.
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
      <PageHeader
        crumbs={crumbs}
        eyebrow="for local businesses in Canada"
        title="The website is free. You pay for hosting."
        lead={`I build your local business a website and charge nothing for the build. The first ${offer.spots} businesses pay $${offer.monthly} CAD a month for hosting and domain, $${offer.standard} after that. You pay the first month once your site is live and linked to your Google listing.`}
        note={`first ${offer.spots} businesses`}
      />

      <Price />
      <Qualifies />
      <Includes />
      <Steps />
      <Trust />
      <Register />
      <Questions />

      <CtaBand
        title="Not sure if your business fits?"
        text="Send one line with your business name and a link to your Google listing. I will tell you straight, whether or not you end up taking the offer."
        primary={{ label: 'Register for the offer', href: '#register' }}
        secondary={{ label: 'Ask a question first', href: '/contact/' }}
      />
    </Layout>
  )
}

export default { Component: FreeWebsitePage, meta }
