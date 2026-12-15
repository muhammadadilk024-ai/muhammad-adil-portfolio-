import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { WITHHELD_LABEL } from '../data/withheld.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-wordpress-developer-canada/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire a WordPress developer', path },
]

const fit = [
  {
    title: 'A site your team can run',
    text: 'Every section editable in the admin, in every language, with the roles set so the right people can change content and nothing else. If you need a developer to change a phone number, the build is wrong.',
  },
  {
    title: 'Custom coded, not a stack of add-ons',
    text: 'A theme and the plugins written to fit the job, instead of thirty add-ons doing half of it and updating over each other. Fewer moving parts means a faster site and less to break.',
  },
  {
    title: 'More than one language, done properly',
    text: 'Two languages across the whole site, not a machine translation button: separate URLs, translated navigation and forms, and content the client edits side by side.',
  },
  {
    title: 'A rescue or a takeover',
    text: 'A slow site, a broken update, injected spam links, or a site someone else started and left. I clean it, secure it and keep the URLs you already rank with, rather than starting from zero.',
  },
]

// Live links to all four are temporarily withheld (see src/data/withheld.js); the cards keep their copy
// and the SB TraWorld case study link, and the live link returns on its own once the entry is removed there.
const proof = [
  {
    name: 'SB TraWorld',
    text: 'A travel and pilgrimage platform in English and German: brand, design and a WordPress build with custom coded functionality, with the German pages sitting beside the English ones. The client edits every section in both languages.',
    study: { href: '/projects/sb-traworld/', label: 'Read the case study' },
  },
  {
    name: 'Fusion Fora',
    text: 'A consulting website for an AI strategy and advisory practice: brand, design, WordPress build and service pages that lead to an advisory call.',
  },
  {
    name: 'Paan Express',
    text: 'A restaurant website in Brampton: a menu that reads clearly on a phone, local search structure and a path to visiting or ordering.',
  },
  {
    name: 'FAM Humanity',
    text: 'A nonprofit website with a donation flow: mission, healthcare programs and a giving path that is simple enough to finish on a phone.',
  },
]

const faq = [
  {
    q: 'What does a WordPress build cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'Can you take over an existing WordPress site?',
    a: 'Yes, and it is common work. I take a copy first, so the live site stays up while I work, then fix what is broken, remove what is bloated or unsafe, and keep your existing URLs pointing where they should.',
  },
  {
    q: 'Do you use page builders or a ready made theme?',
    a: 'Usually neither. The theme and the features are written to fit the site, which is why the pages load quickly and the admin stays simple. Where a plugin genuinely solves the problem better than custom code, I use it and say so.',
  },
  {
    q: 'Will my team be able to edit the site without me?',
    a: 'That is the point of the build. Content, packages, menus and pages are editable in the admin, with clear field names, and you get a short written guide at handover plus a walkthrough call.',
  },
  {
    q: 'Can you build a bilingual or multilingual site?',
    a: 'Yes. SB TraWorld runs in English and German with the whole site translated, including navigation, forms and the pages the team edits most. A third language is the same work again, not a new build.',
  },
  {
    q: 'Who owns the site, the code and the hosting?',
    a: 'You do. WordPress goes on your hosting, in your account, with the domain and the content in your name. Nothing ties you to me after launch, and there is no monthly fee from me to keep it running.',
  },
]

export const meta = {
  path,
  title: 'Hire a WordPress Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a WordPress developer in Canada',
  description:
    'Hire Muhammad Adil, a WordPress developer in Canada: custom coded themes, bilingual sites, WooCommerce and rescues. Fixed quote, reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire a WordPress developer in Canada',
      description:
        'WordPress development for Canadian businesses by Muhammad Adil: custom coded themes and plugins, bilingual sites, WooCommerce, donation flows and rescues.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'WordPress development',
      serviceType: 'WordPress theme and plugin development',
      description:
        'Custom coded themes and plugins, bilingual sites, WooCommerce and donation flows, and rescues of sites that went wrong. WordPress builds include SB TraWorld, a bilingual travel platform.',
    }),
    faqPage(faq, path),
  ),
}

function HireWordPressPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="WordPress, built by one person"
        title="Hire a WordPress developer in Canada"
        lead="I build WordPress sites that are quick, easy for your team to edit and written to fit the job rather than assembled from add-ons. Four of them are live for clients now, including a bilingual travel platform. Their live links are temporarily withheld while the sites are cleaned up, so this page describes the work instead."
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
            <SectionHeading eyebrow="recent WordPress work" title="Sites I have built for clients" />
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {proof.map((item) => (
                <article key={item.name} className="sheet p-6" data-reveal>
                  <h3 className="text-xl">{item.name}</h3>
                  <p className="mt-2 text-base text-mute">{item.text}</p>
                  <p className="mt-4 text-sm text-mute">{WITHHELD_LABEL.toLowerCase()}</p>
                  {item.study && (
                    <p className="mt-3 text-base">
                      <a className="link-inline" href={item.study.href}>{item.study.label}</a>
                    </p>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-leaf pl-4 text-sm text-mute">
              Live links to all four are temporarily withheld, checked 15 Dec 2026: these client sites are showing injected
              casino content or placeholder text while they are cleaned up. Each link returns once that site is verified clean.
            </p>
            <p className="mt-4 text-base text-mute">
              Those four are the WordPress builds I have delivered, next to ecommerce work on WooCommerce and
              Laravel and mobile work in Flutter. Nothing here is a stock theme with a logo dropped in.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="scope, in plain words" title="What a build includes" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                'A theme built to the design, responsive from a phone up to a wide desktop.',
                'Content types for what you actually publish: packages, services, menus, programs or guides.',
                'Bilingual or multilingual setup with separate URLs and translated navigation and forms.',
                'WooCommerce or a donation flow where money is involved, tested through to the confirmation page.',
                'Redirects for every old URL, so the pages you already rank with keep their traffic.',
                'Speed and search basics: image sizes, titles, structured data and a sitemap, done before launch.',
              ].map((line) => (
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
          <SectionHeading eyebrow="three steps, no surprises" title="How hiring me works" intro="You get a quote and a timeline before any work starts, a preview you can click through early, and support after launch." />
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
                'Building since 2021; 20+ client projects shipped, five of them WordPress sites.',
                'SB TraWorld, a bilingual WordPress platform built in English and German.',
                'Developer at Tech Joint Solution in Calgary since 2024; founder of Aatox.',
                'WordPress, PHP, JavaScript, MySQL, WooCommerce, Laravel and Flutter.',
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
              <h3 className="text-2xl">Tell me about the site</h3>
              <p className="mt-2 text-base text-mute">
                Whether it is a new build or a site that needs rescuing, a few lines about what the business does and what
                the site should do are enough to start. You get a reply within one business day.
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
            <SectionHeading eyebrow="before you hire" title="Questions about a WordPress site" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need a WordPress site that lasts?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireWordPressPage }
