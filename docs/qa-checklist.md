# QA checklist

The UFEF Frontend QA Checklist, filled in on 28 December 2026. Results are Passed, Failed, Blocked or Not Run.

## Functional behavior

| Item                                                   | Result | Evidence                                                                                          |
| ------------------------------------------------------ | ------ | ------------------------------------------------------------------------------------------------- |
| Primary user journey completes                         | Passed | `properties.spec.js`: search to a sent inquiry, in both languages. Repeated in Firefox and WebKit |
| Navigation and route transitions work                  | Passed | `layout.spec.js`                                                                                  |
| Forms validate and communicate errors                  | Passed | `InquiryForm.test.jsx`, `NewsletterForm.test.jsx`, `properties.spec.js`                           |
| Loading, empty, success and failure states are handled | Passed | `properties.spec.js`, `pages.spec.js`                                                             |
| Repeated submissions and rapid interactions are safe   | Passed | `Button.test.jsx`: a loading button ignores clicks                                                |
| Back and forward navigation behaves correctly          | Passed | `properties.spec.js`, `layout.spec.js`                                                            |
| Refresh and deep links behave correctly                | Passed | `properties.spec.js`, `states.spec.js`                                                            |

## Visual fidelity

| Item                                                                     | Result | Evidence                                                            |
| ------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------- |
| Layout, hierarchy, spacing and typography reviewed against the reference | Passed | [Design comparison](design-comparison.md): 18 screens, by eye       |
| Correct assets, crops and aspect ratios used                             | Passed | Same comparison. Photos come from the Figma file                    |
| Component variants and interaction states reviewed                       | Passed | `/en/style-guide`, `states.spec.js`                                 |
| No unintended overflow or clipping                                       | Passed | Every page at 320, 390, 768, 1024, 1440 and 1920, in both languages |

## Responsive

| Item                                       | Result  | Evidence                                                    |
| ------------------------------------------ | ------- | ----------------------------------------------------------- |
| Small mobile                               | Passed  | 320, 390                                                    |
| Large mobile                               | Passed  | 500, in Firefox and WebKit                                  |
| Tablet                                     | Passed  | 768                                                         |
| Laptop                                     | Passed  | 1024, 1440                                                  |
| Wide desktop                               | Passed  | 1920                                                        |
| Touch targets and sticky elements reviewed | Passed  | `layout.spec.js` for the header. Touch areas by measurement |
| Real phones and tablets                    | Not Run | Only emulated sizes                                         |

## Accessibility

| Item                                  | Result  | Evidence                                                                    |
| ------------------------------------- | ------- | --------------------------------------------------------------------------- |
| Semantic landmarks and headings       | Passed  | axe on every page, in both languages                                        |
| Keyboard-only navigation              | Passed  | Walk through every focus stop on 9 combinations of page and language        |
| Visible focus                         | Passed  | Same walk                                                                   |
| Labels and accessible names           | Passed  | axe                                                                         |
| Contrast                              | Passed  | axe, and 4.59:1 or more where axe cannot decide                             |
| Error identification and instructions | Passed  | `FormField.test.jsx`, `InquiryForm.test.jsx`                                |
| Dialog and menu focus behavior        | Passed  | `layout.spec.js`                                                            |
| Reduced motion where applicable       | Passed  | One global rule in `styles/index.css`, and `states.spec.js` for the gallery |
| Screen reader                         | Not Run | Needs a person with NVDA or VoiceOver                                       |

## Data and security boundaries

| Item                                                         | Result | Evidence                                                                                |
| ------------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------- |
| API loading, error and empty states                          | Passed | `properties.spec.js`, against mock requests                                             |
| Untrusted content rendered safely                            | Passed | Code review: no HTML injection, and address values are checked                          |
| No secrets or sensitive data in client code                  | Passed | Code review and search                                                                  |
| No sensitive personal data in URLs or logs                   | Passed | Code review: only the filters go in the address                                         |
| Client-side state does not falsely represent backend success | Passed | The Terms page says that this is a demo. Forms succeed only after the mock request does |

## Performance and SEO

| Item                                      | Result | Evidence                                                               |
| ----------------------------------------- | ------ | ---------------------------------------------------------------------- |
| Images appropriately sized and loaded     | Passed | WebP. Property and hero photos in two widths, lazy below the fold      |
| Fonts do not cause avoidable layout shift | Passed | Layout shift is 0.09 or less (table below)                             |
| Bundle and route loading reviewed         | Passed | 157 kB of JavaScript (gzip) at the start. Each page loads its own code |
| Metadata and crawlability reviewed        | Passed | Title, description, canonical and hreflang on every page               |
| Performance measured                      | Passed | Table below                                                            |

## Browser and release

| Item                              | Result  | Evidence                                                                                                                  |
| --------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------- |
| Chrome                            | Passed  | Full test suite                                                                                                           |
| Firefox 162                       | Passed  | 38 checks: 7 pages at two widths, and the main journeys, in both languages                                                |
| WebKit 2.52, the engine of Safari | Passed  | The same 38 checks, on Linux                                                                                              |
| Safari on a Mac or iPhone         | Not Run | No Apple device available                                                                                                 |
| Console errors reviewed           | Passed  | The Chrome tests fail on any console error                                                                                |
| Build command run                 | Passed  | `npm run build`                                                                                                           |
| Test commands run                 | Passed  | 65 unit and component tests. 98 end-to-end tests: 97 passed in the full run, and the last one after its fix               |
| Live site on Vercel               | Passed  | 8 addresses in both languages opened without errors or broken images. Inner pages load directly, missing files answer 404 |
| Known limitations documented      | Passed  | README                                                                                                                    |
| Handoff notes completed           | Passed  | README                                                                                                                    |

## Lighthouse

Mobile settings, on a local production build. One run for each page, so expect a few points of change.

| Page                                    | Performance | Accessibility | Best practices | SEO | Largest paint | Layout shift |
| --------------------------------------- | ----------- | ------------- | -------------- | --- | ------------- | ------------ |
| `/en`                                   | 95          | 100           | 100            | 92  | 2.6 s         | 0.011        |
| `/ar`                                   | 92          | 100           | 100            | 100 | 2.9 s         | 0.090        |
| `/en/about`                             | 98          | 100           | 100            | 100 | 2.4 s         | 0.044        |
| `/en/properties`                        | 100         | 100           | 100            | 92  | 0.8 s         | 0.011        |
| `/en/properties/seaside-serenity-villa` | 94          | 100           | 100            | 92  | 3.1 s         | 0.015        |
| `/en/services`                          | 100         | 100           | 100            | 92  | 1.7 s         | 0.028        |
| `/en/contact`                           | 100         | 100           | 100            | 92  | 0.8 s         | 0.021        |

SEO is 92 where a link says "Learn More", which Lighthouse finds too general. The text comes from the design.

## Found and fixed in the last review

- A tab that was open during an update of the site showed an error on the next page. It now reloads once.
- A broken address such as `/en#%` replaced the page with an error. It is now ignored.
- Pressing the same section link twice scrolled the page but left the keyboard focus on the link.
- The photo gallery blocked Alt and the arrow keys, which go back and forward in the browser.
- The gallery thumbnails moved smoothly even when the system asks for reduced motion.
- The privacy text did not mention the scroll position, which the browser also remembers.
- Safari's engine broke the curved Arabic text on the home page into separate letters in the wrong order. Each word
  is now turned as a whole.
