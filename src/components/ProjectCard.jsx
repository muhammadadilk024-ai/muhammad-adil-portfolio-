import { Icon } from './Icons.jsx'
import { testimonialFor } from '../data/testimonials.js'
import { withheldBySlug, WITHHELD_LABEL } from '../data/withheld.js'
import { ProjectQuote } from './Testimonials.jsx'

export function ProjectImage({ project, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority = false }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line ${className}`}
      style={{ backgroundColor: project.background || '#1b2a39', aspectRatio: '16 / 10' }}
    >
      <img
        src={project.image}
        alt={project.imageAlt || `Homepage of ${project.domain}, built by Muhammad Adil`}
        width={project.width}
        height={project.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        className={`h-full w-full ${project.fit === 'contain' ? 'object-contain p-2' : 'object-cover object-top'} transition-transform duration-700 ease-fluid group-hover:scale-[1.03]`}
      />
    </div>
  )
}

/** Card for the projects grid: screenshot, what it is, what my role was, the client's words if they sent any. */
export function ProjectCard({ project, index = 0 }) {
  const withheld = withheldBySlug(project.slug)
  const href = project.caseStudy ? `/projects/${project.slug}/` : withheld ? null : project.url
  const external = !project.caseStudy
  const image = <ProjectImage project={project} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
  return (
    <article className="sheet sheet-hover group flex flex-col p-2" data-reveal style={{ '--d': `${(index % 3) * 80}ms` }}>
      {href ? (
        <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined} className="block rounded-2xl" tabIndex={-1} aria-hidden="true" data-cursor={external ? 'Open site' : 'Case study'}>
          {image}
        </a>
      ) : (
        <div className="block rounded-2xl">{image}</div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="hand text-xl leading-none text-leaf">{project.type.toLowerCase()}</p>
        <h3 className="mt-2 text-2xl">{project.name}</h3>
        <p className="mt-2 text-sm text-mute">{project.summary}</p>
        <p className="mt-3 text-xs font-semibold text-ink/70">{project.role}</p>
        <ProjectQuote item={testimonialFor(project.slug)} className="mt-4" />
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span key={item} className="chip">{item}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 pt-1">
          {project.caseStudy && (
            <a href={`/projects/${project.slug}/`} className="link-arrow text-sm">
              Case study
            </a>
          )}
          {withheld ? (
            <span className="text-xs text-mute">{WITHHELD_LABEL}</span>
          ) : (
            <a href={project.url} target="_blank" rel="noopener" className="link-arrow text-sm">
              {project.domain} <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
