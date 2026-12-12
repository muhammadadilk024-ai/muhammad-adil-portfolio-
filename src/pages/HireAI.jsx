import { Layout } from '../components/Layout.jsx'
import { Icon } from '../components/Icons.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FaqList } from '../components/FaqList.jsx'
import { HireLinks } from '../components/HireLinks.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { site } from '../data/site.js'
import { steps } from '../data/home.js'
import { graph, ids, person, employer, website, webPage, breadcrumb, faqPage, hireService } from '../seo/schema.js'

const path = '/hire-ai-developer-canada/'
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services/' },
  { name: 'Hire an AI developer', path },
]

const fit = [
  {
    title: 'A feature in the product, not a chat box beside it',
    text: 'The model goes where the work happens: inside the search, the note, the form or the phone call, so the person using it does not have to copy text into a separate assistant and paste the answer back.',
  },
  {
    title: 'The key stays on the server',
    text: 'Every voice and model call goes through a small backend, so the API key is never shipped in the app or in the page. Nothing the user says has to be stored on that backend, and it can be switched off.',
  },
  {
    title: 'A plan for when the model is wrong',
    text: 'Models get things wrong, answer slowly and go down. The build includes what the product does then: a fallback on the device, a plain form, or a retry, decided before launch rather than discovered by a customer.',
  },
  {
    title: 'Plain code where a model does not help',
    text: 'Some jobs need a database and a good form, not an LLM. If a feature is cheaper, faster and more reliable without one, I say so and build that instead. AI where it earns its place.',
  },
]

const faq = [
  {
    q: 'What does an AI project cost?',
    a: 'Every project is quoted after a short call: a fixed price for a defined scope, or an hourly rate for ongoing work. The first call is free, so the quote costs you nothing.',
  },
  {
    q: 'Can you add AI to the app or site I already have?',
    a: 'Usually yes. The common shape is a small backend in front of the model, one or two features that earn their place, and the rest of the product left alone. I look at the current code first and tell you what fits before quoting.',
  },
  {
    q: 'Which models do you work with?',
    a: 'KnowWhere uses the Gemini Live API for real time voice, and the same pattern works with other LLM APIs. The model is chosen for the job: voice, writing, extraction or search. Where a cheaper or better model appears later, the backend is the one place to change it.',
  },
  {
    q: 'What happens to what my users say?',
    a: 'In KnowWhere, memories stay in an encrypted database on the phone, the Cloudflare Worker only counts requests, and nothing a person says is stored on the backend. Photos are never sent and cloud voice is opt in. For client work the same questions are settled before the build: what leaves the device, what is kept, and for how long.',
  },
  {
    q: 'Will the AI be expensive to run?',
    a: 'Model calls are billed per use by the provider, so how often the product calls a model is a design decision, not an afterthought. Tasks that can be done with plain code stay plain code, and the calls that remain are the ones the feature needs.',
  },
  {
    q: 'Do I need AI at all?',
    a: 'Maybe not. If the problem is that leads go unanswered, a form and an inbox sorted properly will fix it. If the problem is that people cannot find what they saved, or cannot type on a phone, then voice and search are worth it. You get an honest answer on the first call.',
  },
  {
    q: 'Who owns the code, the account and the API key?',
    a: 'You do. I build in your accounts, the model key sits in your provider account, and the source is handed over with a short written guide. Nothing ties you to me after launch.',
  },
]

export const meta = {
  path,
  title: 'Hire an AI Developer in Canada | Muhammad Adil',
  ogTitle: 'Hire an AI developer in Canada',
  description:
    'Hire Muhammad Adil, an AI developer in Canada: voice, assistants and LLM features wired into real products, keys kept on the server. Reply in a day.',
  ogType: 'website',
  schema: graph(
    webPage({
      path,
      name: 'Hire an AI developer in Canada',
      description:
        'AI development for Canadian businesses and products by Muhammad Adil: voice features, assistants and LLM integrations built into existing apps, with the API key kept on the server.',
      type: 'WebPage',
      extra: { about: { '@id': ids.person }, mainEntity: { '@id': `${site.url}${path}#service` } },
    }),
    person(),
    employer(),
    website(),
    breadcrumb(crumbs),
    hireService({
      path,
      name: 'AI development',
      serviceType: 'AI and LLM feature development',
      description:
        'Voice features, assistants and LLM integrations built into real products, with a backend that keeps API keys off the client. KnowWhere, a voice first app on Gemini Live, is live on Google Play.',
    }),
    faqPage(faq, path),
  ),
}

function HireAIPage() {
  return (
    <Layout current="/services/">
      <PageHeader
        crumbs={crumbs}
        eyebrow="AI, built by one person"
        title="Hire an AI developer in Canada"
        lead="I build AI into products that already have a job to do: voice in an app, search over a business's own content, a step in a workflow that used to be typed by hand. I built and shipped one of them myself, so you can install it before you decide."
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
            <SectionHeading eyebrow="proof you can install" title="An AI product, live on Google Play" />
          </div>
          <div className="lg:col-span-8">
            <article className="sheet p-6 sm:p-8" data-reveal>
              <h3 className="text-2xl">KnowWhere</h3>
              <p className="mt-3 text-base text-mute">
                A voice first memory app: say where you put something, in English, Hindi or Urdu, and ask later. The
                conversation runs on the Gemini Live API, which calls tools that save, find, list and undo items in an
                encrypted database on the phone. A Cloudflare Worker holds the key and counts requests, so nothing said
                is stored on the backend. Offline, an on device speech fallback keeps the app working.
              </p>
              <p className="mt-3 text-base text-mute">
                I designed it, wrote it and published it as Aatox. It is the whole set in one product: the model, the
                tools around it, the backend, the fallback, the privacy and the store listing.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
                <a className="link-inline" href={site.knowwherePlay} target="_blank" rel="noopener">Install it on Google Play</a>
                <a className="link-inline" href="/projects/knowwhere/">Read the case study</a>
              </p>
            </article>
            <p className="mt-4 text-base text-mute">
              KnowWhere is my own product. Client work on this site has been mostly web platforms, stores and apps;
              where a client wanted AI inside one of those, the same pattern applies. The twelve live client sites are on{' '}
              <a className="link-inline" href="/projects/">the projects page</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="scope, in plain words" title="What an AI build includes" />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                'One honest conversation about whether the feature needs a model at all, before anything is quoted.',
                'Voice in and out where it helps: speech recognition, a spoken reply, and the languages your users speak.',
                'A small backend in front of the model, so the API key stays in your account and off the client.',
                'Tools the model can call: read, save, search or update, against your own database rather than a made up answer.',
                'A fallback for bad connections and model outages, so the product still works when the network does not.',
                'What leaves the device, what is stored and what is switched off, written down and built in before launch.',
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
          <SectionHeading eyebrow="three steps, no surprises" title="How hiring me works" intro="You get a quote and a timeline before any work starts, something you can try early, and support after launch." />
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
                'Building since 2021; 20+ client projects shipped, plus KnowWhere as my own product.',
                'KnowWhere, a voice app on Gemini Live, is live on Google Play under Aatox.',
                'Developer at Tech Joint Solution in Calgary since 2024; founder of Aatox.',
                'Gemini and LLM APIs, Python, Node.js, Cloudflare Workers, Supabase, Laravel, Flutter and Kotlin.',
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
              <h3 className="text-2xl">Tell me what should get easier</h3>
              <p className="mt-2 text-base text-mute">
                The job that takes too long, the thing customers cannot find, the typing you want to replace with a
                voice. A few lines about it and the product it lives in are enough to start. You get a reply within one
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
            <SectionHeading eyebrow="before you hire" title="Questions about AI work" />
          </div>
          <div className="lg:col-span-8" data-reveal>
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <HireLinks current={path} />

      <CtaBand
        title="Need AI that earns its place?"
        text={`Write to ${site.email} or use the form above. First call is free, and you get a quote before any work starts.`}
        secondary={{ label: 'All services', href: '/services/' }}
      />
    </Layout>
  )
}

export default { meta, Component: HireAIPage }
