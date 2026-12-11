// The free website offer. Every number and term here comes from the owner: the build is free, the first ten
// businesses pay $40 CAD a month for hosting, domain and maintenance, the standard price after that is $65, paid
// by Interac e-transfer, Canada only, with the first payment due after launch and no contract (11 Dec 2026).
export const offer = {
  path: '/free-website/',
  name: 'Free website for local businesses in Canada',
  spots: 10,
  build: 0,
  monthly: 40,
  standard: 65,
  currency: 'CAD',
  region: 'Canada',
  payment: 'Interac e-transfer',
}

// Eight short cards: icon, a three or four word label, one line of plain words. The page reads as a poster,
// not a proposal.
export const includes = [
  {
    icon: 'globe',
    title: 'Hosting and domain',
    text: 'Your site, its address and HTTPS, inside the price.',
  },
  {
    icon: 'wrench',
    title: 'Maintenance included',
    text: 'Updates, fixes and the server side, handled for you.',
  },
  {
    icon: 'sparkle',
    title: 'Unlimited changes',
    text: 'New hours, prices or photos: send a message and it is done.',
  },
  {
    icon: 'device-mobile',
    title: 'Built for the phone',
    text: 'Tap to call, tap for directions, no pinching.',
  },
  {
    icon: 'map-pin',
    title: 'Wired to Google',
    text: 'Your site and your Google listing point at each other.',
  },
  {
    icon: 'paper-plane-tilt',
    title: 'Enquiries to your inbox',
    text: 'A form that lands in your email, not a dashboard.',
  },
  {
    icon: 'magnifying-glass',
    title: 'Pages for what you do',
    text: 'One for each service, plus the area you cover.',
  },
  {
    icon: 'shield-check',
    title: 'No contract',
    text: 'Month to month. Cancel any time, no fee.',
  },
]

export const qualifies = [
  {
    icon: 'storefront',
    title: 'A local business in Canada',
    text: 'Trades, clinics, salons, restaurants, movers, studios.',
  },
  {
    icon: 'map-pin',
    title: 'Already on Google',
    text: 'A Business Profile or Maps listing, so customers look for you.',
  },
  {
    icon: 'chat-circle-dots',
    title: 'Half an hour of your time',
    text: 'One call, your logo and photos, the facts.',
  },
]

export const steps = [
  {
    title: 'Register',
    text: 'Two minutes. No card, no deposit.',
  },
  {
    title: 'Reply in 24 hours',
    text: 'A short call to agree the pages.',
  },
  {
    title: 'See the preview',
    text: 'Tell me what to change. Still free.',
  },
  {
    title: 'Live, then pay',
    text: 'First month due once the site is live.',
  },
]

export const faq = [
  {
    q: 'Is the website really free?',
    a: `The build is free: the design, the pages, the setup and the launch. You pay $${offer.monthly} CAD a month, which covers your hosting, your domain, the maintenance and any changes you want made. That is the whole price for the first ten businesses. After those ten, the same thing costs $${offer.standard} a month. There is no build fee and no deposit.`,
  },
  {
    q: 'What does the monthly price cover?',
    a: `Hosting, your domain, HTTPS, maintenance, and changes to the site: new text, new photos, new hours, new prices, a new service page. Send a message and I make the change. ${offer.payment}, ${offer.region} only.`,
  },
  {
    q: 'Is there a contract?',
    a: 'No contract, no notice period and no cancellation fee. You pay month to month, and you can stop at the end of any month you have already paid for. If you do stop, the site comes offline; ask before you register if you want the domain moved into your own name and we agree that in writing first.',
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
    a: 'Your business name, your text and your photos stay yours. Hosting and the domain sit inside the monthly price. Anything about moving them is agreed in writing before work starts, so there is no surprise later.',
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
]
