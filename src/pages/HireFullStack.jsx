import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { withheldBySlug, withheldFor, withheldNote } from '../data/withheld.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-full-stack-developer-canada/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire a full stack developer', path },
]

const fit = [
  {
    title: 'One person from page to database',
    text: 'The pages a customer uses, the forms and accounts behind them, the database underneath and the launch on your hosting are built together by the same person. Nothing is handed between a front end team and a back end team.',
  },
  {
    title: 'The stack chosen for the job',
    text: 'Laravel and PHP for platforms and web applications, WordPress when your team edits the content, Shopify or WooCommerce for stores, Flutter for mobile apps, and AI only where a model genuinely earns its place.',
  },
  {
    title: 'A working preview early',
    text: 'You get a written quote and a timeline before any work starts, then a working preview early and updates as the build grows, so you can try the product while it is being made.',
  },
  {
    title: 'Handed over, not locked in',
    text: 'The code, content and accounts go in your name on your hosting, with a handover you can understand. Nothing ties you to me after launch, and I stay around for changes and fixes.',
  },
]

const proof = [
  {
    slug: 'property-movers',
    name: 'Property Movers',
    text: 'A removals and clearance site in Crawley, United Kingdom, built independently in custom PHP and JavaScript. Two postcodes become a guide price from £350 using a UK postcode lookup, then a WhatsApp message opens with the reference, route, miles and estimate already written out. Every estimate is saved behind a private admin page.',
    links: [
      { href: '/projects/property-movers/', label: 'Read the Property Movers case study' },
      { href: 'https://propertymoversuk.com/', label: 'Open propertymoversuk.com', external: true },
    ],
  },
  {
    slug: 'beauty-supply-call',
    name: 'Beauty Supply Call',
    text: 'A Laravel ecommerce store for professional beauty and aesthetic equipment: a categorised catalogue, cart and customer accounts, running on Laravel, PHP and MySQL. Built as the solo developer at Tech Joint Solution.',
    links: [],
  },
  {
    slug: 'knowwhere',
    name: 'KnowWhere',
    text: 'My own product, published under Aatox and free on Google Play: a voice first memory app built with Flutter and Kotlin, where the Gemini Live API calls tools that save and find items in an encrypted SQLite database on the phone, behind a Cloudflare Worker that holds the key.',
    links: [
      { href: site.knowwherePlay, label: 'Install it on Google Play', external: true },
      { href: '/projects/knowwhere/', label: 'Read the KnowWhere case study' },
    ],
  },
]

const included = [
  'A short free call to agree what the product has to do, then a written quote and a timeline before any work starts.',
  'Customer-facing pages and forms that work on a phone: quote forms with validation and email delivery, catalogues, menus, ordering links and clear calls to action.',
  'The backend behind them: Laravel or PHP with MySQL, custom WordPress plugins, user accounts, roles, listings and admin screens.',
  'Integrations where the job needs them: payments, email, maps, postcode lookups, WhatsApp or other APIs, with keys kept on the server.',
  'Search basics built in from the start: page titles and descriptions, structured data and a sitemap.',
  'Launch on your hosting with the code, content and accounts in your name, a handover you can understand and support after launch.',
]

const faq = [
  {
    q: 'What does a full stack developer do on a project?',
    a: 'The whole build, from the pages a customer uses to the server, database and launch. On this site that has meant a Laravel lead generation platform with twelve city pages, a custom PHP estimate calculator with a private admin page behind it, and a Flutter app with an AI backend. You work with one person who can see every layer of the job.',
  },
  {
    q: 'What does a full stack project cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on scope. You get a written timeline with the quote, before any work starts, and a working preview early so you can see it grow.',
  },
  {
    q: 'Can you take over an existing site, or work with an agency?',
    a: 'Yes to both. On a takeover I take a copy first so the live site stays up while I work, then fix what is broken and keep your existing URLs pointing where they should. Agencies that need a reliable builder for Laravel or WordPress work are a good fit: I have done client work through a Calgary agency since 2024.',
  },
  {
    q: 'Which stacks do you work with?',
    a: 'Laravel and PHP with MySQL, WordPress with custom coded plugins and WooCommerce, Shopify with custom Liquid themes, and Flutter with Kotlin for mobile apps. For AI features the work has centred on the Gemini Live API and other LLM APIs, with a Cloudflare Worker or Supabase backend keeping keys off the client. The stack is chosen for the job, so if a simpler tool does it better I will tell you.',
  },
  {
    q: 'Who writes the code, and who owns it at the end?',
    a: 'I write the code. There is no agency handoff and no junior picking it up: the person who quotes your project builds and launches it. At the end you own the code, content and accounts, on your hosting, with a handover you can understand and nothing tying you to me after launch.',
  },
  {
    q: 'Do you work with clients outside Canada?',
    a: 'Yes. I am based in Canada and work remotely on North American hours. Client work on this site includes businesses across Canada and a removals company in the United Kingdom, and you get a reply within one business day.',
  },
]

export const meta = {
  path,
  title: 'Hire a Full Stack Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a full stack developer in Canada',
  description:
    'Hire Muhammad Adil, a full stack developer in Canada: Laravel, WordPress, Flutter and AI builds, from front end to launch. Fixed quote, reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire a full stack developer in Canada',
      description:
        'Full stack development by Muhammad Adil in Canada: customer-facing pages, Laravel and PHP backends, databases, integrations and launch, built end to end by one developer.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'Full stack development',
      serviceType: 'Full stack web and app development',
      description:
        'Complete web products built end to end by one developer: pages and forms, Laravel or PHP backends, databases, integrations, mobile apps and launch on your hosting. Property Movers and KnowWhere are live as the proof; Beauty Supply Call is described with its live link temporarily withheld.',
    }),
    faqPage(faq, path),
  ),
}

function HireFullStackPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="full stack, built by one person"
        title="Hire a full stack developer in Canada"
        lead="I build complete web products for businesses and agencies: the pages a customer uses, the forms and accounts behind them, the database underneath and the launch on your hosting. One person does the whole build, so nothing falls between a front end and a back end team."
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
            <SectionHeading eyebrow="proof, not promises" title="Full stack work, start to finish" />
          </div>
          <div className="lg:col-span-8 space-y-4">
            {proof.map((item) => {
              const itemWithheld = withheldBySlug(item.slug)
              const links = item.links.filter((link) => !withheldFor(link.href))
              return (
                <article key={item.name} className="sheet p-6 sm:p-8" data-reveal>
                  <h3 className="text-2xl">{item.name}</h3>
                  <p className="mt-3 text-base text-mute">{item.text}</p>
                  {links.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
                      {links.map((link) => (
                        <a
                          key={link.href}
                          className="link-inline"
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener' : undefined}
                        >
                          {link.label}
                        </a>
                      ))}
                    </p>
                  )}
                  {itemWithheld && (
                    <p className="mt-4 border-l-2 border-leaf pl-4 text-sm text-mute">{withheldNote(itemWithheld)}</p>
                  )}
                </article>
              )
            })}
            <p className="text-base text-mute">
              More client builds are on <a className="link-inline" href="/projects/">the projects page</a>. For one stack in
              depth, the other hire pages cover Laravel, WordPress, Shopify, Flutter and AI.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="scope, in plain words" title="What a full stack build includes" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {included.map((line) => (
                <li key={line} className="sheet flex gap-3 p-5 text-base text-ink/85">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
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
                'Muhammad Adil, full stack and AI developer in Canada, working remotely.',
                'Building since 2021: 20+ client projects delivered, across twelve live client sites.',
                'Developer at Tech Joint Solution in Calgary since 2024; founder of Aatox.',
                'KnowWhere, a voice first memory app on Gemini Live, is free on Google Play under Aatox.',
                'Laravel, PHP, WordPress, WooCommerce, Shopify, MySQL, JavaScript, React, Node.js, Flutter, Kotlin and Gemini APIs.',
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
            <SectionHeading eyebrow="before you hire" title="Questions about a full stack build" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need one developer for the whole build?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireFullStackPage }
