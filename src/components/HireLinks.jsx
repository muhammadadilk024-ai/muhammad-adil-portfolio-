import { SectionHeading } from './Section.jsx'
import { Icon } from './Icons.jsx'

const pages = [
  {
    href: '/hire-laravel-developer-canada/',
    stack: 'Laravel',
    text: 'Platforms, quote flows and admin screens your team runs on.',
  },
  {
    href: '/hire-flutter-developer-canada/',
    stack: 'Flutter',
    text: 'One codebase for iOS and Android, with native Android depth.',
  },
  {
    href: '/hire-shopify-developer-canada/',
    stack: 'Shopify',
    text: 'Custom Liquid themes, checkout, speed and store migrations.',
  },
  {
    href: '/hire-wordpress-developer-canada/',
    stack: 'WordPress',
    text: 'Custom coded themes and plugins, bilingual sites, WooCommerce.',
  },
  {
    href: '/hire-ai-developer-canada/',
    stack: 'AI',
    text: 'Voice, assistants and LLM features built into a real product.',
  },
]

/** Links the other hire pages from each one, so the set reads as one, not a row of dead ends. */
export function HireLinks({ current }) {
  return (
    <section className="section border-t border-line">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="another stack" title="Hiring for something else?" />
            <p className="mt-4 text-base text-mute">
              The same developer and the same process, or{' '}
              <a className="link-inline" href="/services/">see all services</a>.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:col-span-8">
            {pages
              .filter((page) => page.href !== current)
              .map((page) => (
                <a key={page.href} href={page.href} className="sheet group p-5 transition hover:-translate-y-0.5">
                  <p className="hand text-xl text-leaf">{page.stack}</p>
                  <p className="mt-2 text-base text-ink/85">{page.text}</p>
                  <p className="mt-4 flex items-center gap-1 text-sm font-semibold text-ink">
                    Hire a {page.stack} developer
                    <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                  </p>
                </a>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
