import { createBrowserRouter, redirect } from 'react-router';
import SiteLayout from './components/layout/SiteLayout.jsx';
import i18n from './i18n/index.js';
import { addLanguage, detectLanguage, isSupportedLanguage } from './i18n/languages.js';
import ErrorPage, { StandaloneErrorPage } from './pages/ErrorPage.jsx';

// The language is set in the loader, so a page never renders in the wrong language first.
async function languageLoader({ params, request }) {
  if (!isSupportedLanguage(params.lang)) {
    const { pathname, search } = new URL(request.url);
    return redirect(addLanguage(pathname, navigator.languages) + search);
  }
  if (i18n.language !== params.lang) await i18n.changeLanguage(params.lang);
  return null;
}

/** Loads a page's code when it is opened. */
function page(load) {
  return async () => ({ Component: (await load()).default });
}

export const routes = [
  {
    path: '/',
    loader: () => redirect(`/${detectLanguage(navigator.languages)}`),
  },
  {
    path: '/:lang',
    loader: languageLoader,
    Component: SiteLayout,
    ErrorBoundary: StandaloneErrorPage,
    HydrateFallback: () => null,
    children: [
      {
        // Errors in a page keep the header and footer.
        ErrorBoundary: ErrorPage,
        children: [
          {
            index: true,
            lazy: async () => {
              const [home, loader] = await Promise.all([
                import('./pages/home/HomePage.jsx'),
                import('./pages/home/loader.js'),
              ]);
              return { Component: home.default, loader: loader.loadHome };
            },
          },
          { path: 'about', lazy: page(() => import('./pages/about/AboutPage.jsx')) },
          {
            path: 'properties',
            lazy: async () => {
              const [module, loaders] = await Promise.all([
                import('./pages/properties/PropertiesPage.jsx'),
                import('./pages/properties/loaders.js'),
              ]);
              return { Component: module.default, loader: loaders.loadProperties };
            },
          },
          {
            path: 'properties/:slug',
            lazy: async () => {
              const [module, loaders] = await Promise.all([
                import('./pages/properties/PropertyDetailsPage.jsx'),
                import('./pages/properties/loaders.js'),
              ]);
              return { Component: module.default, loader: loaders.loadPropertyDetails };
            },
          },
          { path: 'services', lazy: page(() => import('./pages/services/ServicesPage.jsx')) },
          { path: 'contact', lazy: page(() => import('./pages/contact/ContactPage.jsx')) },
          { path: 'terms', lazy: page(() => import('./pages/TermsPage.jsx')) },
          {
            path: 'style-guide',
            lazy: page(() => import('./pages/style-guide/StyleGuidePage.jsx')),
          },
          { path: '*', Component: ErrorPage },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
