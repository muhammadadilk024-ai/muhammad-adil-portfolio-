// The free website offer. Every number here comes from the owner (11 Dec 2026): the build is free, the first
// ten businesses pay $40 CAD a month for hosting and domain, then the standard price is $65, paid by Interac
// e-transfer, Canada only, with the first payment due after launch. Nothing else is claimed.
export const offer = {
  path: '/free-website/',
  name: 'Free website for local businesses in Canada',
  spots: 10,
  monthly: 40,
  standard: 65,
  currency: 'CAD',
  region: 'Canada',
  payment: 'Interac e-transfer',
}

export const includes = [
  {
    title: 'A site built around your business',
    text: 'Your services, your area and your phone number, structured the way customers look for them. Not a template you have to fight.',
  },
  {
    title: 'Built for a phone first',
    text: 'Most local searches happen on a phone, so the site is built for a thumb: tap to call, tap for directions, nothing to pinch and zoom.',
  },
  {
    title: 'A page for what you do and where',
    text: 'Plain, specific pages: the service, the city or area you cover, the hours, the questions people ask before they call.',
  },
  {
    title: 'Wired to your Google listing',
    text: 'Your site links to your Google Business Profile and the profile links back, with the machine readable details search engines use to connect the two.',
  },
  {
    title: 'Hosting, domain and HTTPS handled',
    text: 'Your site is online, secure and fast. You never touch a server, renew a certificate or fight a control panel.',
  },
  {
    title: 'Changes by email',
    text: 'New hours, a new service, a price change: send a line and I change it. A new store, booking system or custom software is a separate quote, agreed before anything starts.',
  },
]

export const qualifies = [
  {
    title: 'You run a local business in Canada',
    text: 'Trades, clinics, salons, restaurants, movers, studios, contractors. If customers find you by area, this is built for you.',
  },
  {
    title: 'You are already on Google',
    text: 'You have a Google Business Profile or a listing on Google Maps. That is how I know customers already look for you, and it gives the new site somewhere to point.',
  },
  {
    title: 'You can give me half an hour',
    text: 'One short call, your logo and photos if you have them, and the facts about what you sell, where and when.',
  },
]

export const steps = [
  {
    title: 'Register',
    text: 'Two minutes: your name, business, city, email and the link to your Google listing. No card, no deposit.',
  },
  {
    title: 'A reply within 24 hours',
    text: 'I check fit and what you already have, then a short call or email to agree the pages and the details.',
  },
  {
    title: 'I build it',
    text: 'You see a working preview and tell me what to change. Nothing is charged while this happens.',
  },
  {
    title: 'Live, then you pay',
    text: `Your first payment is due once the site is live and linked to your Google listing. After that, $${offer.monthly} a month by e-transfer.`,
  },
]

export const faq = [
  {
    q: 'Is the website really free?',
    a: `The build is free: the design, the pages, the setup and the launch. You pay $${offer.monthly} CAD a month for your hosting and your domain, which is the whole price for the first ten businesses. After those ten, the same thing costs $${offer.standard} a month. There is no build fee and no deposit.`,
  },
  {
    q: 'When do I pay the first month?',
    a: 'After your site is live and linked to your Google listing. Nothing is due before that, and nothing is charged while I am building it. From then on it is monthly, by Interac e-transfer.',
  },
  {
    q: 'Why only ten businesses?',
    a: 'Because I build and maintain each one myself, rather than reselling a template from a call centre. Ten at this price is what fits alongside client project work and still leaves time to answer your emails.',
  },
  {
    q: 'I already have a website. Do I lose it?',
    a: 'No. We keep your domain, reuse the content and photos that work and replace the parts that do not. If your current provider holds the domain, we move it or point it at the new site.',
  },
  {
    q: 'Who owns the site, the domain and the content?',
    a: 'Your business name, your text and your photos stay yours. Hosting and the domain sit inside the monthly price; what happens if you ever stop is written into a one page agreement before any work starts, so there is no surprise later.',
  },
  {
    q: 'What is not included?',
    a: 'Online stores, booking systems, custom software and paid advertising are separate quotes. So are logo design and photography. You tell me about the business and I write and structure the pages from that.',
  },
  {
    q: 'I am not on Google yet. Can I still apply?',
    a: 'Not on this offer, because being findable on Google is half of what makes the site work. Create a free Google Business Profile first: it takes about fifteen minutes and needs your address or service area plus a verification. Then register here. If you would rather not do it alone, say so in the message and I will walk you through it.',
  },
  {
    q: 'Do you take businesses outside Canada?',
    a: 'Not this offer. It is Canada only, because the monthly payment runs on Interac e-transfer. For a project elsewhere, the contact page is the route.',
  },
  {
    q: 'How long does a site take?',
    a: 'The timeline is agreed in writing after the call, before any work starts. It mostly depends on how quickly your details and photos arrive.',
  },
]
