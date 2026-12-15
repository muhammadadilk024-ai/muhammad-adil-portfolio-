import { Layout } from '../components/Layout.jsx'
import { PageHeader, SectionHeading, CtaBand } from '../components/Section.jsx'
import { FeatureCard } from '../components/FeatureCard.jsx'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { site } from '../data/site.js'
import { projects, ProjectCount } from '../data/projects.js'
import { caseStudies } from '../data/caseStudies.js'
import { withheldSites, withheldBySlug } from '../data/withheld.js'
import { graph, person, website, webPage, breadcrumb, itemList } from '../seo/schema.js'

const path = '/projects/'
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const studyWord = words[caseStudies.length] || String(caseStudies.length)
const withheldWord = words[Object.keys(withheldSites).length] || String(Object.keys(withheldSites).length)
const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path },
]

export const meta = {
  path,
  title: 'Projects & Case Studies: Laravel, WordPress, Flutter | Muhammad Adil',
  ogTitle: 'Projects and case studies by Muhammad Adil',
  description:
    `${ProjectCount} live client projects and ${studyWord} case studies by Muhammad Adil: Laravel, Shopify, bilingual WordPress, custom PHP and a Flutter voice app.`,
  schema: graph(
    webPage({ path, name: 'Projects and case studies by Muhammad Adil', description: 'Live client projects and case studies: Laravel, WordPress, WooCommerce and Flutter work by Muhammad Adil.', type: 'CollectionPage' }),
    itemList(
      [
        ...caseStudies.map((study) => ({ name: `${study.name} case study`, href: `${site.url}${study.path}` })),
        // A withheld site is listed by its case study when it has one, otherwise by this page, never by its live URL.
        ...projects.map((project) => ({
          name: project.name,
          href: withheldBySlug(project.slug)
            ? project.caseStudy
              ? `${site.url}/projects/${project.slug}/`
              : `${site.url}${path}`
            : project.url,
        })),
      ],
      path,
      'Projects by Muhammad Adil',
    ),
    person(),
    website(),
    breadcrumb(crumbs),
  ),
}

function ProjectsPage() {
  return (
    <Layout current={path}>
      <PageHeader
        crumbs={crumbs}
        eyebrow="all of it, with my exact role"
        title={`${ProjectCount} client projects, ${studyWord} stories in depth`}
        lead="Every card says what I built and whether I did it alone or as part of the Tech Joint Solution team. Where a live link is temporarily withheld while a client site is cleaned up, the card says so."
        note={`${withheldWord} live links temporarily withheld`}
      />

      <section className="section pt-0">
        <div className="container-x">
          <SectionHeading eyebrow={`the ${studyWord} with a story`} title="Case studies" />
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {caseStudies.map((study, index) => (
              <FeatureCard key={study.slug} study={study} index={index} wide={caseStudies.length % 2 === 1 && index === caseStudies.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x">
          <SectionHeading
            eyebrow="client work"
            title={`${ProjectCount} live client projects`}
            intro="Laravel builds as the solo developer at Tech Joint Solution, and WordPress, WooCommerce and custom builds delivered independently from brand to launch."
          />
          <div className="project-grid mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want something like this for your business?" text="Send a link to your current site or a short description of what you need. I reply within one business day." secondary={{ label: 'See services', href: '/services/' }} />
    </Layout>
  )
}

export default { meta, Component: ProjectsPage }
