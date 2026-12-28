import { expect, test } from 'vitest';
import en from '../../i18n/en.json';
import { CONTACT_PATH, FOOTER_GROUPS, MAIN_LINKS } from './navigation.js';

const PAGES = {
  '/': 'home',
  '/about': 'about',
  '/properties': 'properties',
  '/services': 'services',
  '/contact': 'contact',
};

const links = [
  ...MAIN_LINKS,
  { label: 'nav.contact', path: CONTACT_PATH },
  ...FOOTER_GROUPS.flatMap((group) => group.links),
];

test.each(links)('$label leads to a page and section that exist', ({ label, path }) => {
  const [pathname, section] = path.split('#');
  const [namespace, key] = label.split('.');
  expect(en[namespace][key]).toBeTruthy();
  expect(PAGES).toHaveProperty([pathname]);
  if (section) {
    const { sections, cards = {} } = en.pages[PAGES[pathname]];
    expect(['hero', ...Object.keys(sections), ...Object.keys(cards)]).toContain(section);
  }
});
