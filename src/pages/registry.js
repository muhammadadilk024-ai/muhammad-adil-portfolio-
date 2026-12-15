import home from './Home.jsx'
import about from './About.jsx'
import services from './Services.jsx'
import projects from './Projects.jsx'
import contact from './Contact.jsx'
import privacy from './Privacy.jsx'
import hireLaravel from './HireLaravel.jsx'
import hireFlutter from './HireFlutter.jsx'
import hireShopify from './HireShopify.jsx'
import hireWordPress from './HireWordPress.jsx'
import hireAI from './HireAI.jsx'
import hireFullStack from './HireFullStack.jsx'
import freeWebsite from './FreeWebsite.jsx'
import { caseStudyPages } from './CaseStudy.jsx'

/** Every prerendered route, keyed by path. */
export const pages = {
  '/': home,
  '/about/': about,
  '/services/': services,
  '/projects/': projects,
  ...caseStudyPages,
  '/contact/': contact,
  '/hire-laravel-developer-canada/': hireLaravel,
  '/hire-flutter-developer-canada/': hireFlutter,
  '/hire-shopify-developer-canada/': hireShopify,
  '/hire-wordpress-developer-canada/': hireWordPress,
  '/hire-ai-developer-canada/': hireAI,
  '/hire-full-stack-developer-canada/': hireFullStack,
  '/free-website/': freeWebsite,
  '/privacy/': privacy,
}
