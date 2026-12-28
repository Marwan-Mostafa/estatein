/** Paths have no language. `useLocalizedPath` adds it. `label` is a translation key. */

export const MAIN_LINKS = [
  { label: 'nav.home', path: '/' },
  { label: 'nav.about', path: '/about' },
  { label: 'nav.properties', path: '/properties' },
  { label: 'nav.services', path: '/services' },
];

export const CONTACT_PATH = '/contact';

export const FOOTER_GROUPS = [
  {
    label: 'nav.home',
    links: [
      { label: 'footer.hero', path: '/#hero' },
      { label: 'footer.features', path: '/#features' },
      { label: 'footer.featured', path: '/#featured-properties' },
      { label: 'footer.testimonials', path: '/#testimonials' },
      { label: 'footer.faq', path: '/#faq' },
    ],
  },
  {
    label: 'nav.about',
    links: [
      { label: 'footer.story', path: '/about#hero' },
      { label: 'footer.works', path: '/about#achievements' },
      { label: 'footer.process', path: '/about#process' },
      { label: 'footer.team', path: '/about#team' },
      { label: 'footer.clients', path: '/about#clients' },
    ],
  },
  {
    label: 'nav.properties',
    links: [
      { label: 'footer.portfolio', path: '/properties#listings' },
      { label: 'footer.categories', path: '/properties#search' },
    ],
  },
  {
    label: 'nav.services',
    links: [
      { label: 'footer.valuation', path: '/services#valuation' },
      { label: 'footer.marketing', path: '/services#marketing' },
      { label: 'footer.negotiation', path: '/services#negotiation' },
      { label: 'footer.closing', path: '/services#closing' },
      { label: 'footer.management', path: '/services#property-management' },
    ],
  },
  {
    label: 'nav.contact',
    links: [
      { label: 'footer.form', path: '/contact#contact-form' },
      { label: 'footer.offices', path: '/contact#offices' },
    ],
  },
];

/** Estatein is fictional, so these open each network's home page. */
export const SOCIAL_LINKS = [
  { network: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/' },
  { network: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/' },
  { network: 'Twitter', icon: 'twitter', url: 'https://x.com/' },
  { network: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/' },
];
