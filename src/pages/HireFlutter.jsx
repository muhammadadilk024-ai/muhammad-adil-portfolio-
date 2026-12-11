import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-flutter-developer-canada/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire a Flutter developer', path },
]

const fit = [
  {
    title: 'One codebase, both stores',
    text: 'The iOS and Android versions come from the same Flutter code, so a change is made once and shipped twice instead of rebuilt for each phone.',
  },
  {
    title: 'Native Android depth',
    text: 'Kotlin for home screen widgets, Quick Settings tiles and background services, so the app behaves like a phone app rather than a website in a frame.',
  },
  {
    title: 'Data that stays on the phone',
    text: 'Encrypted on device storage and offline behaviour, for apps that hold something private or have to work on a weak connection.',
  },
  {
    title: 'AI in the app, keys on the server',
    text: 'Voice and LLM features through a small backend on Cloudflare Workers or Supabase, so API keys never ship inside the app.',
  },
]

const faq = [
  {
    q: 'What does a Flutter project cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'How long does an app take?',
    a: 'It depends on scope. You get a written timeline with the quote, before any work starts, and a working build you can install early so you can see it grow.',
  },
  {
    q: 'Can I try an app you built before hiring you?',
    a: 'Yes. KnowWhere, my own Flutter app, is free on Google Play with no account and no ads: install it, use the voice search, and judge the work on your own phone.',
  },
  {
    q: 'Do you publish to the App Store as well?',
    a: 'Flutter builds both platforms from one codebase, and the app I have published is on Google Play. iOS distribution needs an Apple Developer account in your name, so that is set up at the quote stage.',
  },
  {
    q: 'Can you add AI or voice to the app?',
    a: 'Yes. KnowWhere takes voice in and gives a spoken reply out through the Gemini Live API, with a Cloudflare Worker in front so the key stays on the server. The same pattern fits an assistant, a search or a dictation feature.',
  },
  {
    q: 'Who owns the app and the store listing?',
    a: 'You do. I build in your accounts, the source is handed over, and the store listing and developer account stay in your name. Nothing ties you to me after launch.',
  },
]

export const meta = {
  path,
  title: 'Hire a Flutter Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire a Flutter developer in Canada',
  description:
    'Hire Muhammad Adil, a Flutter developer in Canada: iOS and Android from one codebase, native Android depth, AI in the app. Fixed quote, reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire a Flutter developer in Canada',
      description: 'Flutter app development for iOS and Android by Muhammad Adil: one codebase, native Android depth, encrypted storage and in-app AI.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'Flutter app development',
      serviceType: 'Flutter mobile app development for iOS and Android',
      description:
        'Flutter apps for iOS and Android from one codebase, with native Android depth, encrypted local storage and in-app AI. KnowWhere is live on Google Play.',
    }),
    faqPage(faq, path),
  ),
}

function HireFlutterPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="Flutter, built by one person"
        title="Hire a Flutter developer in Canada"
        lead="I build Flutter apps for iOS and Android: one codebase, native Android depth where it matters, and AI inside the app when the product needs it. I published one of them myself, so you can install an app I wrote before you decide."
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
            <SectionHeading eyebrow="proof you can install" title="A Flutter app on Google Play" />
          </div>
          <div className="lg:col-span-8">
            <article className="sheet p-6 sm:p-8" data-reveal>
              <h3 className="text-2xl">KnowWhere</h3>
              <p className="mt-3 text-base text-mute">
                A voice first memory app: say where you put something, in English, Hindi or Urdu, and ask later. Built
                with Flutter, Kotlin and Riverpod over an encrypted SQLite database, with the Gemini Live API for voice
                and a Cloudflare Worker in front of it. Free on Google Play, no account, no ads.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
                <a className="link-inline" href={site.knowwherePlay} target="_blank" rel="noopener">Install it on Google Play</a>
                <a className="link-inline" href="/projects/knowwhere/">Read the case study</a>
              </p>
            </article>
            <p className="mt-4 text-base text-mute">
              Most of my client work so far has been web platforms and stores; KnowWhere is the app I built, published
              and still maintain, and it is the fairest way to judge the mobile work. The twelve live client sites are on{' '}
              <a className="link-inline" href="/projects/">the projects page</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="scope, in plain words" title="What a first build includes" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                'The app installed on your own phone for review, not a video of it.',
                'Screens, navigation and forms built in Flutter, shared by iOS and Android.',
                'Storage that survives a lost connection: offline reads, encrypted local data.',
                'A backend for anything private, so API keys never sit in the app.',
                'A Play Store listing with the copy, screenshots and data safety answers filled in.',
                'The source handed over, with a short written guide to building and releasing it.',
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
          <SectionHeading eyebrow="three steps, no surprises" title="How hiring me works" intro="You get a quote and a timeline before any work starts, a build you can install early, and support after launch." />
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
                'Muhammad Adil, full stack and mobile developer in Canada, working remotely.',
                'Building since 2021; 20+ client projects shipped, most of them web.',
                'KnowWhere, my own Flutter app, is live on Google Play.',
                'Developer at Tech Joint Solution in Calgary since 2024; founder of Aatox.',
                'Flutter, Dart, Kotlin, Riverpod, Drift and SQLite, Gemini and LLM APIs.',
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
              <h3 className="text-2xl">Tell me what the app should do</h3>
              <p className="mt-2 text-base text-mute">
                A few lines about the idea, the phones it has to run on and a rough budget are enough to start. You get a
                reply within one business day.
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
            <SectionHeading eyebrow="before you hire" title="Questions about a Flutter build" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need a Flutter developer who ships?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireFlutterPage }
