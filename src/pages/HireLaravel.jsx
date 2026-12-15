import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { withheldBySlug, withheldNote } from '../data/withheld.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-laravel-developer-canada/'
const proofWithheld = withheldBySlug('bc-scrap-cars')
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire a Laravel developer', path },
]

const fit = [
  {
    title: 'A platform your business runs on',
    text: 'Quote requests, bookings, listings, customer accounts and admin screens built in Laravel instead of stitched together from plugins.',
  },
  {
    title: 'Forms that reach someone',
    text: 'Multi step quote forms with validation and email delivery, so a lead arrives as a lead and not as a database row nobody reads.',
  },
  {
    title: 'Pages that match how people search',
    text: 'City, service and landing pages generated from one codebase, with the structured data search engines read.',
  },
  {
    title: 'Integrations with what you already use',
    text: 'Payments, email, CRM and third party APIs connected behind one admin, with keys kept on the server.',
  },
]

const faq = [
  {
    q: 'What does a Laravel project cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on scope. You get a written timeline with the quote, before any work starts, and a working preview early so you can see it grow.',
  },
  {
    q: 'Who writes the code?',
    a: 'I do. There is no agency handoff and no junior picking it up: the person who quotes your project builds and launches it.',
  },
  {
    q: 'Do you work with agencies?',
    a: 'Yes. Agencies that need a reliable builder for Laravel or WordPress work are a good fit, and I have done client work through a Calgary agency since 2024.',
  },
  {
    q: 'Who owns the code and the hosting?',
    a: 'You do. Everything is deployed to your hosting with the code, content and accounts in your name, and nothing ties you to me after launch.',
  },
  {
    q: 'Can you build the front end as well?',
    a: 'Yes. Laravel behind, and the pages, forms and admin screens in front, built as one job rather than handed between two people.',
  },
]

export const meta = {
  path,
  title: 'Hire a Laravel Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a Laravel developer in Canada',
  description:
    'Hire Muhammad Adil, a Laravel developer in Canada: custom platforms, quote forms, city pages and integrations. Fixed quote, your hosting, reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire a Laravel developer in Canada',
      description: 'Laravel development for Canadian businesses by Muhammad Adil: platforms, quote forms, city pages and integrations.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'Laravel development',
      serviceType: 'Laravel web application development',
      description:
        'Laravel platforms, quote forms, city pages and integrations, built and maintained by one developer. The BC Scrap Cars case study walks through a Laravel build with a quote form and 12 city pages.',
    }),
    faqPage(faq, path),
  ),
}

function HireLaravelPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="Laravel, built by one person"
        title="Hire a Laravel developer in Canada"
        lead="I build Laravel applications for businesses that have outgrown a template or a stack of plugins: quote forms, customer accounts, city pages and the integrations around them. You deal with me from the first call to launch."
        note="first call is free"
      />

      <section className="section pt-0">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {fit.map((item, index) => (
            <article key={item.title} className="sheet p-6 sm:p-8" data-reveal style={{ '--d': `${(index % 2) * 80}ms` }}>
              <h2 className="text-xl sm:text-2xl">{item.title}</h2>
              <p className="mt-3 text-base text-mute">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="proof, not promises" title="A Laravel build, start to finish" />
          </div>
          <div className="lg:col-span-8">
            <article className="sheet p-6 sm:p-8" data-reveal>
              <h3 className="text-2xl">BC Scrap Cars</h3>
              <p className="mt-3 text-base text-mute">
                A Laravel lead generation site for a junk car buyer: a multi step quote form, twelve city landing pages and
                structured data for local search. Built as the solo developer at Tech Joint Solution.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
                <a className="link-inline" href="/projects/bc-scrap-cars/">Read the case study</a>
              </p>
              {proofWithheld && (
                <p className="mt-4 border-l-2 border-leaf pl-4 text-sm text-mute">{withheldNote(proofWithheld)}</p>
              )}
            </article>
            <p className="mt-4 text-base text-mute">
              More client work sits on <a className="link-inline" href="/projects/">the projects page</a>: ecommerce stores,
              bilingual WordPress platforms and a Flutter app.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x">
          <SectionHeading eyebrow="three steps, no surprises" title="How hiring me works" intro="You get a quote and a timeline before any work starts, a working preview early, and support after launch." />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="sheet p-6 sm:p-8" data-reveal style={{ '--d': `${index * 100}ms` }}>
                <span className="hand text-4xl leading-none text-leaf" aria-hidden="true">{index + 1}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-base text-mute">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="about the developer" title="Who you are hiring" />
            <ul className="mt-6 space-y-3">
              {[
                'Muhammad Adil, full stack developer in Canada, working remotely.',
                'Building since 2021; 20+ client projects shipped.',
                'Developer at Tech Joint Solution in Calgary since 2024.',
                'Founder of Aatox, which makes the KnowWhere app on Google Play.',
                'Laravel, PHP, WordPress custom plugins, MySQL and JavaScript.',
              ].map((line) => (
                <li key={line} className="flex gap-3 text-base text-ink/85">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">
              There are other developers with this name. I am the one in Canada:{' '}
              <a className="link-inline" href="/about/">the same story is on the about page</a>.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="sheet p-6 sm:p-8" data-reveal>
              <h3 className="text-2xl">Tell me what you need built</h3>
              <p className="mt-2 text-base text-mute">
                A link to your current site, a rough budget and a date are enough to start. You get a reply within one
                business day.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="before you hire" title="Questions about a Laravel build" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need a Laravel developer who answers the phone?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireLaravelPage }
