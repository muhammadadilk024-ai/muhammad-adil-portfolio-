// Client sites whose live proof link is temporarily withheld, at the founder's direction (15 Dec 2026).
// Every outbound link to a domain listed here is hidden across the site; names, screenshots, case studies
// and internal links stay. Re-checked each day; remove an entry once the site is verified clean and the
// link comes back everywhere by itself. The last two were added on 16 Dec after the deeper proof check.
export const withheldSites = {
  'bcscrapcars.com': {
    slug: 'bc-scrap-cars',
    reason: 'its contact page is serving an injected casino page',
    checked: '15 Dec 2026',
  },
  'lavishbathcalgary.ca': {
    slug: 'lavish-bath',
    reason: 'it is showing injected casino links',
    checked: '15 Dec 2026',
  },
  'paanexpress.com': {
    slug: 'paan-express',
    reason: 'it is showing injected casino text',
    checked: '15 Dec 2026',
  },
  'sb-traworld.com': {
    slug: 'sb-traworld',
    reason: 'it is showing placeholder text and a hidden injected link',
    checked: '15 Dec 2026',
  },
  'famhumanity.com': {
    slug: 'fam-humanity',
    reason: 'it is showing placeholder text and a template testimonial',
    checked: '15 Dec 2026',
  },
  'fusionfora.com': {
    slug: 'fusionfora',
    reason: 'it is showing demo projects',
    checked: '15 Dec 2026',
  },
  'beautysupplycall.com': {
    slug: 'beauty-supply-call',
    reason: 'its customer reviews look like template copy and some home page product icons open a login page',
    checked: '16 Dec 2026',
  },
  'medaan.ca': {
    slug: 'medaan',
    reason: 'six footer links lead to missing pages',
    checked: '16 Dec 2026',
  },
  'naasaa.org': {
    slug: 'naasaa',
    reason: 'its contact page, where Get Involved sends visitors, says contact details will be available at launch and gives no way to get in touch',
    checked: '17 Dec 2026',
  },
}

const hostOf = (url) => {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase()
  } catch {
    return ''
  }
}

/** The withheld entry for a client site URL, or null when the link is fine to show. */
export const withheldFor = (url) => withheldSites[hostOf(url)] || null

export const isWithheldUrl = (url) => Boolean(withheldFor(url))

/** The withheld entry for a project or case study slug, or null. */
export const withheldBySlug = (slug) => Object.values(withheldSites).find((entry) => entry.slug === slug) || null

/** Short label used next to a card where its live link used to sit. */
export const WITHHELD_LABEL = 'Live link temporarily withheld'

/** One sentence for a case study or proof block, with the date it was checked. */
export const withheldNote = (entry) => `${WITHHELD_LABEL}. Checked ${entry.checked}: ${entry.reason}. The link returns once the site is verified clean.`
