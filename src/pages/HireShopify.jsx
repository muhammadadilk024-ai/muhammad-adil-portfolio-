import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-shopify-developer-canada/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire a Shopify developer', path },
]

const fit = [
  {
    title: 'A theme built by hand in Liquid',
    text: 'Sections, product and collection templates written in Liquid, so the store looks and behaves like the brand instead of a paid theme with a logo dropped in.',
  },
  {
    title: 'A store set up to sell',
    text: 'Products, collections and navigation, shipping rates across Canada, taxes, and checkout through Shop Pay, Apple Pay and cards.',
  },
  {
    title: 'Speed and search from the start',
    text: 'Light theme code, properly sized images, product structured data and clean collection URLs, so pages load quickly and products can be found.',
  },
  {
    title: 'A rescue, or a move',
    text: 'A theme that broke, a store that got slow, or a move from WooCommerce or a marketplace, with the old URLs redirected instead of dropped.',
  },
]

const faq = [
  {
    q: 'What does a Shopify build cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'How long does a store take?',
    a: 'It depends on the catalogue and how much custom work the theme needs. You get a written timeline with the quote, before any work starts, and a working preview early so you can see it take shape.',
  },
  {
    q: 'Can you work on my existing Shopify theme?',
    a: 'Yes. Fixing sections, adding a feature, speeding up a slow theme or taking over a theme someone else started are all normal work. Changes are made on a duplicate theme first, so the live store stays up while it is being worked on.',
  },
  {
    q: 'Can you move a store from WooCommerce to Shopify?',
    a: 'Yes. Products, collections, customers and redirects are planned before the move, the new store is tested on a copy, and the switch happens when checkout, shipping and taxes have been checked end to end.',
  },
  {
    q: 'Can you add a feature instead of installing an app?',
    a: 'Often, yes. A wishlist like the one on Gift King, bundles, quote forms and other storefront features can be written into the theme. Where a feature needs a server, it runs on Cloudflare Workers or Supabase, so keys stay off the storefront.',
  },
  {
    q: 'Who owns the store and the theme?',
    a: 'You do. Everything is built in your Shopify account, and the theme, code and products stay yours after launch. Nothing ties you to me afterwards.',
  },
]

export const meta = {
  path,
  title: 'Hire a Shopify Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a Shopify developer in Canada',
  description:
    'Hire Muhammad Adil, a Shopify developer in Canada: custom Liquid themes, store setup, checkout, speed and migrations. Fixed quote, reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire a Shopify developer in Canada',
      description: 'Shopify store development for Canadian businesses by Muhammad Adil: custom Liquid themes, store setup, checkout, speed and migrations.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'Shopify store development',
      serviceType: 'Shopify theme development and store setup',
      description:
        'Custom Liquid themes, store and checkout setup, speed work and migrations. Gift King is live at giftking.ca.',
    }),
    faqPage(faq, path),
  ),
}

function HireShopifyPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="Shopify, built by one person"
        title="Hire a Shopify developer in Canada"
        lead="I build Shopify stores by hand: a custom Liquid theme, products, shipping and checkout set up properly, and a store you can run yourself afterwards. One of them is live and selling, so you can open it before you decide."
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
            <SectionHeading eyebrow="proof you can open" title="A Shopify store, live now" />
          </div>
          <div className="lg:col-span-8">
            <article className="sheet p-6 sm:p-8" data-reveal>
              <h3 className="text-2xl">Gift King</h3>
              <p className="mt-3 text-base text-mute">
                A Shopify store for a small Canadian brand: a custom theme written in Liquid, two considered products, a
                wishlist, and checkout through Shop Pay, Apple Pay and cards, with shipping across Canada. Built,
                launched and still live.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
                <a className="link-inline" href="https://giftking.ca/" target="_blank" rel="noopener">Open giftking.ca</a>
                <a className="link-inline" href="/projects/gift-king/">Read the Gift King case study</a>
                <a className="link-inline" href="/projects/">See it with the other client work</a>
              </p>
            </article>
            <p className="mt-4 text-base text-mute">
              To be straight with you: Gift King is the Shopify store I built and shipped, and the other ecommerce work
              on this site is WooCommerce and Laravel. If you want to judge Shopify work, that store is the one to open.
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
                'A theme built to the design, not a paid theme with the logo swapped.',
                'Product, collection, cart and page templates written in Liquid.',
                'Shipping rates for Canada, taxes and payments set up, including Shop Pay and Apple Pay.',
                'A wishlist or another custom storefront feature the shop actually needs.',
                'Product titles, descriptions and structured data for the catalogue.',
                'The store handed over in your account, with a short written guide to running it.',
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
                'Building since 2021; 20+ client projects shipped, including stores on Shopify, WooCommerce and Laravel.',
                'Gift King, my Shopify build, is live at giftking.ca.',
                'Developer at Tech Joint Solution in Calgary since 2024; founder of Aatox.',
                'Shopify, Liquid, CSS, JavaScript, Laravel and WooCommerce.',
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
              <h3 className="text-2xl">Tell me about the store</h3>
              <p className="mt-2 text-base text-mute">
                What you sell, whether it is a new store or an existing one, and a rough budget are enough to start. You
                get a reply within one business day.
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
            <SectionHeading eyebrow="before you hire" title="Questions about a Shopify store" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need a store that sells?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireShopifyPage }
