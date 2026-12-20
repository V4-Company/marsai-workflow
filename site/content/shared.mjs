// What both editions of the site share: the languages, the routes and the
// addresses of the site and of the repository.

export const LANGS = {
  en: { htmlLang: 'en', ogLocale: 'en_US', hreflang: 'en' },
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', hreflang: 'pt-BR' },
};

/** Route name -> path, per language. English lives at the root; Portuguese under /pt. */
export const ROUTES = {
  home: { en: '/', pt: '/pt' },
  manifesto: { en: '/manifesto', pt: '/pt/manifesto' },
  map: { en: '/map', pt: '/pt/mapa' },
  skills: { en: '/skills', pt: '/pt/skills' },
  example: { en: '/guide/example', pt: '/pt/guia/exemplo' },
  decide: { en: '/guide/who-decides', pt: '/pt/guia/quem-decide' },
  brakes: { en: '/guide/brakes', pt: '/pt/guia/freios' },
  decisions: { en: '/guide/decisions', pt: '/pt/guia/decisoes' },
  glossary: { en: '/reference/glossary', pt: '/pt/referencia/glossario' },
  questions: { en: '/reference/questions', pt: '/pt/referencia/duvidas' },
  fork: { en: '/change-it', pt: '/pt/como-mudar' },
};

/** Paths the site used before: the Portuguese ones from before it had two languages, and the old page about forking. */
export const LEGACY_REDIRECTS = [
  { source: '/make-it-yours', destination: '/change-it' },
  { source: '/pt/faca-o-seu', destination: '/pt/como-mudar' },
  { source: '/mapa', destination: '/pt/mapa' },
  { source: '/guia/:path*', destination: '/pt/guia/:path*' },
  { source: '/referencia/:path*', destination: '/pt/referencia/:path*' },
  { source: '/skills/demo', destination: '/skills/prototype' },
  { source: '/pt/skills/demo', destination: '/pt/skills/prototype' },
];

/** When true, repository links point directly to GitHub. With false, links show "soon" and repository actions are hidden. */
export const REPO_OPEN = true;

export const SITE_URL = (process.env.SITE_URL || 'https://marsai.v4company.com').replace(/\/+$/, '');
