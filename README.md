# Estatein

A bilingual (English and Arabic) real estate website, built from a Figma design with React, Tailwind CSS
and JavaScript. It is a frontend portfolio project: the data is mocked and there is no backend.

**Live site: [English](https://estatein-alpha.vercel.app/en) | [العربية](https://estatein-alpha.vercel.app/ar)**

![The home page in English](docs/images/home-en.webp)

![Filtered properties in Arabic](docs/images/properties-ar.webp)

![Three pages on a phone, in English and Arabic](docs/images/phones.webp)

## What it shows

- **A complete journey**: search and filter properties, open one, browse its photos and costs, and send an
  inquiry, with loading, empty, error and success states.
- **Two languages and two directions**: every page works in English and Arabic (right to left), and each
  language has its own address.
- **Accessibility**: works by keyboard, and automated axe checks for WCAG 2.2 AA run on every page.
- **Responsive layouts** from 320 to 1920 pixels.
- **Tests**: unit, component and end-to-end tests, all run in both languages where it matters.

The results, with what was not tested, are in the [QA checklist](docs/qa-checklist.md). The
[design comparison](docs/design-comparison.md) lists every known difference from Figma. The shared
components are at `/en/style-guide`.

## Built with

React 19, React Router 8, Tailwind CSS 4, i18next, Vite 8, Vitest, Testing Library and Playwright.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address that Vite prints. `/` opens your browser's language: `/en` or `/ar`.

| Command            | What it does                                              |
| ------------------ | --------------------------------------------------------- |
| `npm run dev`      | Starts the development server                             |
| `npm run build`    | Builds the site into `dist/`                              |
| `npm run preview`  | Serves the built site                                     |
| `npm run lint`     | Checks the code, including accessibility rules            |
| `npm run format`   | Formats all files                                         |
| `npm test`         | Runs the unit and component tests                         |
| `npm run test:e2e` | Builds the site and tests it in Chromium, with axe checks |

Before the first `npm run test:e2e`, run `npx playwright install chromium`.

To see the error states, run `sessionStorage.setItem('estatein:fail-requests', '1')` in the browser
console, then change a filter or send a form. `sessionStorage.clear()` goes back to normal.

## Structure

```text
src/
  main.jsx         entry
  router.jsx       routes, all under /:lang
  pages/           one file or folder per page
  components/layout/  header, footer and everything around a page
  components/ui/   shared components
  components/sections/  page sections used on more than one page
  features/        properties, inquiry and faq: components with the logic they need
  hooks/           shared hooks
  i18n/            en.json, ar.json and language helpers
  lib/             small helpers, and lib/api for data requests (mocked)
  mocks/           the property data
  styles/          tokens.css holds every design value
tests/e2e/         browser tests
docs/              QA results, design comparison and the images above
```

## Decisions

- **The language is part of the address.** Links can be shared in either language. The route loader
  sets the language before the page renders, along with `lang` and `dir` on `<html>`.
- **Layout uses logical utilities** (`ms-*`, `pe-*`, `inset-e-*`), so one set of styles serves both
  directions. Icons that point somewhere mirror by themselves in Arabic.
- **Tokens replace Tailwind's default colors and breakpoints**, so a value outside the design does
  not compile to anything.
- **Two colors differ from the design** to meet WCAG 2.2 AA: placeholder text and the border of an
  empty checkbox. With the system's high contrast setting, every line and grey text gets lighter.
- **Hover, pressed, focus and error styles are our own**, because the design does not include them.
  Hover is defined once in `styles/index.css` and never applies to a disabled control.
- **A property card is one link.** A click anywhere on it opens the property.
- **Sizes at 768 and 1024 are our own.** The design covers 390, 1440 and 1920 only.
- **Focus moves to the new content after navigation**, as it does on a full page load, so keyboard and
  screen reader users are not left on the link they pressed.
- **A tab from before an update reloads itself once.** Each version has its own page files, so an old tab would
  otherwise fail on the next page it opens.
- **The mobile menu is a native modal `dialog`**, which handles Escape and focus without a library.
- **The logo and the tile pattern were traced from the design exports.** The wave pattern is redrawn in the
  same style. The language switch, open mobile menu and not-found page are our own designs.
- **The header stays while the page scrolls**, which the design does not show. In a window lower than
  480px, such as a phone on its side, it scrolls away to leave room for the content.
- **The number of results and "Clear all filters" stand above the list.** They are not in the design either.
- **The filters live in the address**, so a search can be shared and the back button works.
- **Mock requests are the only thing to replace for a real backend.** They are in `lib/api`, wait like a
  network does, and return data in the requested language.
- **Page texts live in the translation files**, and property data comes from `lib/api`. Only the
  properties wait for a request, so only they have loading and error states.
- **A carousel is a list that scrolls sideways** with CSS scroll snapping. The arrows and the counter
  follow the scroll position, so touch, trackpad and keyboard work without a library. The counter shows
  the real number of pages, not the "60" of the design.
- **"View All" shows every card in place** for testimonials and questions, because the design has no
  pages for them.
- **An address without a language is completed**: `/about` opens `/en/about` or `/ar/about`, depending on
  the browser.
- **Each page names its address in both languages** with `canonical` and `hreflang` tags, for search
  engines.
- **"Say Hello" and the "Learn More" buttons of the services lead to the contact form.** The design does not say where they go.
- **Two texts of the design were corrected**: it says both 3 and 16 years of experience (now 16), and one
  office email has a typo. Sentences that were cut off were completed.
- **Offices in Cairo and Dubai were added**, so the "International" filter has something to show, and three
  more testimonials and questions, so the carousels have a second page.
- **Costs are calculated from the price** in `features/properties/costs.js`. The rates come from the
  design's example. They are not real tax or loan rates.
- **Phones list three properties a page**, where the design shows one, so visitors press Next less often.
- **The preferred contact method is a choice**, not two more fields as in the design, because the form
  already asks for the phone number and email.
- **Icons are copied from Heroicons**, the set used in the Figma file, so no icon package is
  installed.
- **`eslint-plugin-jsx-a11y` is overridden** in `package.json`, because its latest release does not
  list ESLint 10 yet.

## Known limits

- Messages, inquiries and newsletter sign-ups are not sent anywhere. The forms only show how they would behave.
- Pages are rendered in the browser. Apps that preview shared links do not run JavaScript, so they show
  the same card for every page.
- A server that hosts the site must answer every address with `index.html`, or a reload on an inner page
  shows the server's own 404 page. `vercel.json` does this on Vercel.

## Credits

The design, its photos and most of the English text come from the
[Real Estate Business Website UI Template](https://www.figma.com/community/file/1314076616839640516) by
Produce UI, published on the Figma Community under the
[CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/). The photos were cropped, resized and
converted to WebP, and the dimmed ones were brightened. Buttons that covered part of the team and hero photos were painted
out. The template does not name the photographers.

The fonts are Urbanist and
IBM Plex Sans Arabic, both under the SIL Open Font License. The icons are Heroicons, under the
MIT License, except the bed, bath and area icons, which come from Material Design Icons 7.4, under the
Apache License 2.0. The social network logos come from Remix Icon 3.5, under the Apache License 2.0.
