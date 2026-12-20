// Builds the site into site/dist, ready to deploy on Vercel:
//
//   index.html, map/index.html, …       the English edition, one document per page
//   pt/index.html, pt/mapa/index.html   the Portuguese edition
//   assets/                             the page script, the styles and one data file per language
//   install.md, llms.txt, flow.md       what a coding agent reads
//   api/perguntar.js, api/_corpus.js    the question endpoint and what it answers from
//   vercel.json                         fallbacks, redirects and the function settings
//
//   node site/build.mjs
//   node site/dev.mjs       # preview, with the endpoint
//
// Every page is the same application; the documents differ in their head, so
// a link shared anywhere shows the right title, description and language.
//
// What the page teaches lives in content/<language>/. The skill and agent
// texts (skills/, agents/), the ADRs and the glossary are read from the
// repository, so the reference part is always in sync with what agents load.
//
//   MARSAI_REPO=owner/name   repository the page links to (default: V4-Company/marsai-workflow)
//   SITE_URL=https://…       public address of the site
//   SITE_PUBLIC=1            let search engines index it
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { LANGS, LEGACY_REDIRECTS, REPO_OPEN, ROUTES, SITE_URL } from './content/shared.mjs';

const SITE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.dirname(SITE);
const DIST = path.join(SITE, 'dist');

const read = (file) => fs.readFileSync(path.join(REPO, file), 'utf8').replace(/\r\n/g, '\n');
const pkg = fs.existsSync(path.join(REPO, 'package.json')) ? JSON.parse(read('package.json')) : {};
const REPO_SLUG =
  process.env.MARSAI_REPO ||
  (pkg.repository?.url || '').replace(/^.*github\.com[/:]/, '').replace(/\.git$/, '') ||
  'V4-Company/marsai-workflow';
const SITE_VERSION =
  process.env.MARSAI_VERSION ||
  (pkg.version ? pkg.version.split('.').slice(0, 2).join('.') : '5.7');
const REPO_URL = `https://github.com/${REPO_SLUG}`;

/** Drops the `---` frontmatter of a skill or agent file. */
function body(markdown) {
  const match = markdown.match(/^---\n[\s\S]*?\n---\n?([\s\S]*)$/);
  return (match ? match[1] : markdown).trim();
}

/** `skill:to-spec` or `agent:code-reviewer` -> the files a reader can open, in skills/ and agents/. */
function sourceFiles(ref) {
  const [kind, name] = ref.split(':');
  if (kind === 'agent') {
    const file = `agents/${name}.md`;
    return [{ name: `${name}.md`, path: file, body: body(read(file)) }];
  }
  const dir = `skills/${name}`;
  const siblings = fs
    .readdirSync(path.join(REPO, dir))
    .filter((f) => f.endsWith('.md') && f !== 'SKILL.md')
    .sort();
  return [
    { name: 'SKILL.md', path: `${dir}/SKILL.md`, body: body(read(`${dir}/SKILL.md`)) },
    ...siblings.map((f) => ({ name: f, path: `${dir}/${f}`, body: read(`${dir}/${f}`).trim() })),
  ];
}

/** Read invocation permissions from the skill's own frontmatter, not editorial copy. */
function invocation(ref) {
  const [kind, name] = ref.split(':');
  if (kind === 'agent') return 'agent';
  const frontmatter = read(`skills/${name}/SKILL.md`).match(/^---\n([\s\S]*?)\n---/)[1];
  if (/^user-invocable:\s*false\s*$/m.test(frontmatter)) return 'agent';
  if (/^disable-model-invocation:\s*true\s*$/m.test(frontmatter)) return 'user';
  return 'both';
}

/**
 * CONTEXT.md gives each term in English and in Portuguese:
 *
 *   **Brake** (pt-BR: **Freio**):
 *   English definition.
 *   _pt-BR_: Definição em português.
 *   _Avoid_: barrier
 *   _Evite_: barreira
 *
 * -> [{ title, terms: [{ name, other, text, avoid }] }], in the language asked for.
 */
function glossary(lang) {
  const sections = [];
  let section = null;
  let term = null;
  for (const line of read('CONTEXT.md').split('\n')) {
    const heading = line.match(/^### (.+)$/);
    const name = line.match(/^\*\*(.+?)\*\* \(pt-BR: \*\*(.+?)\*\*\):\s*$/);
    const pt = line.match(/^_pt-BR_:\s*(.+)$/);
    const avoid = line.match(/^_Avoid_:\s*(.+)$/);
    const evite = line.match(/^_Evite_:\s*(.+)$/);
    if (heading) {
      section = { title: heading[1], terms: [] };
      sections.push(section);
      term = null;
    } else if (name && section) {
      term = { en: name[1], pt: name[2], textEn: '', textPt: '', avoidEn: '', avoidPt: '' };
      section.terms.push(term);
    } else if (pt && term) term.textPt = pt[1];
    else if (avoid && term) term.avoidEn = avoid[1];
    else if (evite && term) term.avoidPt = evite[1];
    else if (term && line.trim() && !line.startsWith('#')) term.textEn += (term.textEn ? ' ' : '') + line.trim();
  }
  const SECTION_PT = { 'Gates and brakes': 'Gates e freios', Roles: 'Papéis', Planning: 'Planejamento', 'Pull request': 'Pull request', 'Continuous improvement': 'Melhoria contínua' };
  return sections.filter((s) => s.terms.length > 0).map((s) => ({
    title: lang === 'pt' ? SECTION_PT[s.title] || s.title : s.title,
    terms: s.terms.map((t) => {
      if (!t.textPt) throw new Error(`CONTEXT.md: the term "${t.en}" has no _pt-BR_ line`);
      return lang === 'pt'
        ? { name: t.pt, other: t.en, text: t.textPt, avoid: t.avoidPt }
        : { name: t.en, other: t.pt, text: t.textEn, avoid: t.avoidEn };
    }),
  }));
}

/* ── The two editions must have the same shape ───────────── */
// Prose differs between the languages; everything else has to be equal, so the
// map, the links and the paths cannot drift apart.
const STRUCT_KEYS = new Set(['id', 'kind', 'col', 'row', 'route', 'from', 'to', 'skill', 'ref', 'icon', 'actor', 'type', 'adr', 'tone', 'scenario', 'goto', 'after', 'dir']);
const STRUCT_LISTS = new Set(['links', 'skills', 'path']);
function parity(a, b, where, key, inList, problems, proseOnly = false) {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || (a === null) !== (b === null)) return problems.push(`${where}: different types`);
  if (Array.isArray(a)) {
    if (a.length !== b.length) return problems.push(`${where}: ${a.length} items in pt, ${b.length} in en`);
    // An item is structural only inside a list of slugs; the name of the list says nothing else about it.
    return a.forEach((item, i) => parity(item, b[i], `${where}[${i}]`, '', STRUCT_LISTS.has(key), problems, proseOnly));
  }
  if (a && typeof a === 'object') {
    const ka = Object.keys(a).join(','), kb = Object.keys(b).join(',');
    if (ka !== kb) return problems.push(`${where}: different keys (${ka} | ${kb})`);
    for (const k of Object.keys(a)) parity(a[k], b[k], `${where}.${k}`, k, false, problems, proseOnly);
    return;
  }
  if ((typeof a !== 'string' || (!proseOnly && (STRUCT_KEYS.has(key) || inList))) && a !== b) problems.push(`${where}: ${JSON.stringify(a)} in pt, ${JSON.stringify(b)} in en`);
}

/* ── One edition ─────────────────────────────────────────── */
const load = (lang, file) => import(pathToFileURL(path.join(SITE, 'content', lang, `${file}.mjs`)).href);
const raw = {};
for (const lang of Object.keys(LANGS)) {
  const [skills, map, manifesto, home, ui] = await Promise.all(['skills', 'map', 'manifesto', 'home', 'ui'].map((f) => load(lang, f)));
  raw[lang] = { ...skills, ...map, ...manifesto, ...home, ...ui };
}
const problems = [];
// In ui.mjs every string is prose, whatever its key is called.
for (const key of Object.keys(raw.pt)) parity(raw.pt[key], raw.en[key], key, '', false, problems, key === 'ui');
if (problems.length) throw new Error(`The two editions of the site differ:\n  ${problems.slice(0, 20).join('\n  ')}`);

const routesOf = (lang) => Object.fromEntries(Object.entries(ROUTES).map(([name, paths]) => [name, paths[lang]]));
const other = (lang) => (lang === 'en' ? 'pt' : 'en');
/** {{site}} and {{repo}} in the content become the real addresses. */
const fill = (value) => JSON.parse(JSON.stringify(value).replace(/\{\{site\}\}/g, SITE_URL).replace(/\{\{repo\}\}/g, REPO_SLUG));

function edition(lang) {
  const c = fill(raw[lang]);
  const slugs = c.groups.flatMap((g) => g.skills);
  // Every slug a group lists must have content, and every [[link]] must resolve.
  for (const slug of slugs) if (!c.skills[slug]) throw new Error(`${lang}/skills.mjs: no content for the skill "${slug}"`);
  for (const [, slug] of JSON.stringify(c).matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]/g)) {
    if (!c.skills[slug]) throw new Error(`${lang}: the link [[${slug}]] points to a skill that does not exist`);
  }
  for (const [, name] of JSON.stringify(c).matchAll(/\]\(@([a-z-]+)/g)) {
    if (!ROUTES[name]) throw new Error(`${lang}: the link (@${name}) points to a page that does not exist`);
  }
  for (const node of c.map.nodes) {
    if (node.kind === 'gate' ? !c.map.gates[node.id] : !c.map.details[node.id]) throw new Error(`${lang}/map.mjs: no detail for the node "${node.id}"`);
  }
  return {
    lang,
    ui: c.ui,
    routes: routesOf(lang),
    altRoutes: routesOf(other(lang)),
    site: { version: SITE_VERSION, repo: REPO_SLUG, repoUrl: REPO_URL, repoOpen: REPO_OPEN, siteUrl: SITE_URL, logo: '/assets/v4-company.svg' },
    example: c.example,
    actors: c.actors,
    groups: c.groups,
    skills: Object.fromEntries(slugs.map((slug) => [slug, { ...c.skills[slug], slug, invocation: invocation(c.skills[slug].ref), files: sourceFiles(c.skills[slug].ref) }])),
    map: c.map,
    brakes: c.brakes,
    botDimensions: c.botDimensions,
    decisionPoints: c.decisionPoints,
    decisions: c.decisions.map((d) => ({ ...d, text: body(read(`docs/adr/${d.adr}`)) })),
    faq: c.faq,
    glossary: glossary(lang),
    manifesto: c.manifesto,
    home: c.home,
    fork: c.fork,
  };
}

/* ── The corpus the question endpoint answers from ───────── */
const plain = (s) =>
  String(s)
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, slug, text) => text || slug)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '');
const shown = (skill) => (skill.kind === 'agent' ? skill.slug : '/' + skill.slug);
const termId = (name) => 'term-' + name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

function corpusOf(data) {
  const L = data.ui, url = (name, rest = '') => data.routes[name] + rest;
  const corpus = [];
  const add = (kind, title, href, text) => {
    const clean = plain(text).trim();
    if (clean.length >= 30) corpus.push({ id: `c${corpus.length + 1}`, kind, title: plain(title), url: href, text: clean });
  };
  /** One passage for each `##` or `###` section of a markdown file; long sections are split by paragraph. */
  function addMarkdown(kind, docTitle, href, markdown) {
    const sections = [{ heading: '', lines: [] }];
    let fenced = false;
    for (const line of markdown.split('\n')) {
      if (line.startsWith('```') || line.startsWith('~~~')) fenced = !fenced;
      const heading = !fenced && line.match(/^#{2,3} (.+)$/);
      if (heading) sections.push({ heading: heading[1], lines: [] });
      else sections[sections.length - 1].lines.push(line);
    }
    for (const section of sections) {
      const title = section.heading ? `${docTitle} · ${section.heading}` : docTitle;
      const parts = [''];
      for (const paragraph of section.lines.join('\n').split(/\n{2,}/)) {
        if (parts[parts.length - 1].length + paragraph.length > 1800 && parts[parts.length - 1]) parts.push('');
        parts[parts.length - 1] += (parts[parts.length - 1] ? '\n\n' : '') + paragraph;
      }
      parts.forEach((part, i) => add(kind, parts.length > 1 ? `${title} (${i + 1})` : title, href, part));
    }
  }

  const S = L.skills.sections;
  for (const [slug, s] of Object.entries(data.skills)) {
    const name = shown(s), page = url('skills', '/' + slug);
    const when = s.when ? `\n${s.kind === 'agent' ? S.whenAgent : S.whenSkill}: ` + s.when.rows.map(([have, use]) => `${have}: ${use}`).join('; ') + '.' : '';
    add('skill', `${name}: ${S.what}`, `${page}#what`, `${s.tagline} ${s.what.join(' ')} ${L.skills.callSkill}: ${s.call}. ${s.callNote}${when}`);
    const how = [
      s.steps.length ? s.steps.map((t, i) => `${i + 1}. ${t}`).join(' ') : '',
      ...(s.tables || []).map((t) => `${t.title}: ` + t.rows.map((r) => r.join(': ')).join('; ') + '.'),
      s.stops ? `${s.stops.title}: ${s.stops.intro || ''} ${s.stops.items.join(' ')}` : '',
      s.returns ? `${S.returns}: ` + s.returns.join('; ') + '.' : '',
      s.records.length ? `${S.records}: ` + s.records.join('; ') + '.' : '',
      s.worksIf.length ? `${S.worksIf}: ` + s.worksIf.join(' ') : '',
      s.gate || '',
    ].filter(Boolean).join('\n');
    add('skill', `${name}: ${S.how}`, `${page}#how`, how);
    for (const [q, a] of s.faq) add('faq', q, `${page}#faq`, `${q} ${a}`);
    for (const file of s.files) addMarkdown('texto', `${name} (${file.name})`, `${page}#text`, file.body);
  }
  for (const group of data.faq) for (const [q, a] of group.items) add('faq', q, url('questions'), `${q} ${a}`);
  for (const section of data.glossary) {
    for (const term of section.terms) add('termo', `${term.name} (${L.glossary.title})`, url('glossary', '#' + termId(term.name)), `${term.name} (${term.other}): ${term.text}`);
  }
  for (const d of data.decisions) {
    add('decisao', d.title, url('decisions'), `${d.title}. ${d.body}`);
    addMarkdown('decisao', d.title, url('decisions'), d.text);
  }
  add('guia', L.guides.brakes.title, url('brakes'), data.brakes.map((b, i) => `${i + 1}. ${b.title} (${b.where}, ${L.guides.brakes.cost}: ${b.cost}): ${b.catches}.`).join(' ') + ' ' + L.guides.brakes.lead);
  add('guia', L.guides.brakes.reviewBot.title, url('brakes', '#review-bot'), L.guides.brakes.reviewBot.paragraphs.join(' '));
  add('guia', L.guides.decide.title, url('decide'), data.decisionPoints.map(([stage, person, agent]) => `${stage}: ${person}; ${agent}.`).join(' ') + ' ' + L.guides.decide.stops.join(' '));

  const M = data.map, label = (id) => M.nodes.find((n) => n.id === id).label;
  for (const scenario of M.scenarios) add('guia', `${L.meta.titles.map}: ${scenario.label}`, url('map', `?from=${scenario.id}`), `${scenario.label}. ${scenario.say} ${scenario.path.map(label).join(' → ')}.`);
  for (const node of M.nodes) {
    if (node.kind === 'gate') {
      const g = M.gates[node.id];
      add('guia', `${node.label}: ${g.question}`, url('map'), `${node.label}. ${g.question} ${M.gateLabels.who}: ${g.who}. ${M.gateLabels.done}: ${g.done.join('; ')}. ${M.gateLabels.out}: ${g.out.join('; ')}. ${M.gateLabels.exits}: ${g.exits.map((e) => e.label).join('; ')}.`);
    } else {
      const d = M.details[node.id];
      add('guia', d.title || node.label, url('map'), `${d.line} ${d.points.join(' ')} ${d.person || ''}`);
    }
  }

  const F = data.manifesto, mUrl = id => url('manifesto', '#' + id);
  for (const c of F.essay.chapters) {
    add('manifesto', c.title.join(' '), mUrl(c.id), c.lead + ' ' + c.blocks.map(b => b.text).join(' '));
  }
  F.principles.items.forEach((p, i) => add('manifesto', `${i + 1}. ${p.title}`, mUrl('principles'), `${p.title} ${p.why} ${F.principles.noLabel}: ${p.no} ${F.principles.okLabel}: ${p.ok} ${p.note || ''} ${p.ex || ''}`));
  for (const g of F.multiply.games) add('manifesto', g.title, mUrl('multiply'), g.question + ' ' + g.close);
  add('manifesto', F.essay.video.title, mUrl('multiply'), F.essay.video.author + '. ' + F.essay.video.text + ' ' + F.essay.video.url);

  const T = data.home.tryIt;
  add('guia', T.title, url('home', '#try'), `${T.lead} ${T.prompt} ${T.after.join(' ')} ${T.manual.map((b) => `${b.title}: ${b.text} ${b.commands.join(' ; ')}`).join(' ')}`);
  const K = data.fork;
  add('guia', K.title, url('fork'), `${K.lead} ${K.ways.items.map(([t, d]) => `${t}: ${d}`).join(' ')} ${K.ours.rows.map((r) => r.join(': ')).join('. ')} ${K.pack.lead} ${K.contribute.items.join(' ')} ${K.contribute.note}`);
  return corpus;
}

/* ── Output ──────────────────────────────────────────────── */
// A syntax error in the page script leaves the whole site blank; stop the build instead.
for (const script of ['src/manifesto-diagrams.js', 'src/app.js', 'api/perguntar.js']) {
  execSync(`node --check "${path.join(SITE, script)}"`, { stdio: 'inherit' });
}

// Start from an empty folder, so a page or an endpoint that was removed is not deployed again.
// The Vercel link and the packages of the local preview stay.
for (const name of fs.existsSync(DIST) ? fs.readdirSync(DIST) : []) {
  if (name !== '.vercel' && name !== 'node_modules') fs.rmSync(path.join(DIST, name), { recursive: true, force: true });
}
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'api'), { recursive: true });

const write = (file, content) => {
  const target = path.join(DIST, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};
/** Writes a file whose name carries a hash of its content, so it can be cached forever. */
const asset = (name, ext, content) => {
  const file = `assets/${name}.${crypto.createHash('sha256').update(content).digest('hex').slice(0, 10)}.${ext}`;
  write(file, content);
  return '/' + file;
};

const css = asset('styles', 'css', fs.readFileSync(path.join(SITE, 'src/styles.css'), 'utf8'));
const favicon = asset('favicon', 'svg', fs.readFileSync(path.join(SITE, 'src/assets/favicon.svg'), 'utf8'));
const js = asset('app', 'js', ['src/manifesto-diagrams.js', 'src/app.js'].map(file => fs.readFileSync(path.join(SITE, file), 'utf8')).join('\n'));
for (const file of fs.readdirSync(path.join(SITE, 'src/assets'))) fs.copyFileSync(path.join(SITE, 'src/assets', file), path.join(DIST, 'assets', file));

const template = fs.readFileSync(path.join(SITE, 'src/template.html'), 'utf8');
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (p) => SITE_URL + (p === '/' ? '' : p) || SITE_URL;

const editions = {};
const corpora = {};
let pages = 0;
for (const lang of Object.keys(LANGS)) {
  const data = edition(lang);
  editions[lang] = data;
  corpora[lang] = corpusOf(data);
  const dataFile = asset(`data.${lang}`, 'js', `window.DATA = ${JSON.stringify(data).replace(/</g, '\\u003c')};`);
  const meta = data.ui.meta, og = `${SITE_URL}/assets/og-${lang}.png`;
  const noscript = `<div style="padding:40px;max-width:720px"><h1>${attr(meta.titles.home)}</h1><p>${attr(meta.descriptions.home)}</p><p><a href="/install.md">install.md</a> · <a href="/llms.txt">llms.txt</a>${REPO_OPEN ? ` · <a href="${REPO_URL}">GitHub</a>` : ''}</p></div>`;

  const page = (enPath, ptPath, title, description) => {
    const here = lang === 'en' ? enPath : ptPath;
    const html = template
      .replace(/\{\{htmlLang\}\}/g, LANGS[lang].htmlLang)
      .replace(/\{\{robots\}\}/g, process.env.SITE_PUBLIC === '1' ? 'index, follow' : 'noindex, nofollow')
      .replace(/\{\{title\}\}/g, () => attr(title))
      .replace(/\{\{description\}\}/g, () => attr(description))
      .replace(/\{\{canonical\}\}/g, abs(here))
      .replace(/\{\{altEn\}\}/g, abs(enPath))
      .replace(/\{\{altPt\}\}/g, abs(ptPath))
      .replace(/\{\{siteUrl\}\}/g, SITE_URL)
      .replace(/\{\{ogImage\}\}/g, og)
      .replace(/\{\{ogLocale\}\}/g, LANGS[lang].ogLocale)
      .replace(/\{\{css\}\}/g, css)
      .replace(/\{\{favicon\}\}/g, favicon)
      .replace(/\{\{data\}\}/g, dataFile)
      .replace(/\{\{js\}\}/g, js)
      .replace(/\{\{noscript\}\}/g, () => noscript)
      .replace(/\{\{notice\}\}/g, () => attr(data.ui.common.notice));
    write(path.join(here.replace(/^\//, ''), 'index.html'), html);
    pages += 1;
  };

  for (const [name, paths] of Object.entries(ROUTES)) {
    const title = name === 'home' ? meta.titles.home : `${meta.titles[name]} · MarsAI`;
    page(paths.en, paths.pt, title, meta.descriptions[name] || meta.descriptions.home);
  }
  for (const [slug, s] of Object.entries(data.skills)) {
    page(`${ROUTES.skills.en}/${slug}`, `${ROUTES.skills.pt}/${slug}`, `${shown(s)} · MarsAI`, plain(s.tagline));
  }
}

// What a coding agent reads: plain markdown, no application.
const en = editions.en;
const tokens = (text) => text.replace(/\{\{site\}\}/g, SITE_URL).replace(/\{\{repo\}\}/g, REPO_SLUG);
const skillList = Object.values(en.skills).map((s) => `- [${shown(s)}](${REPO_URL}/blob/main/${s.files[0].path}): ${plain(s.tagline)}`).join('\n');
write('install.md', tokens(fs.readFileSync(path.join(SITE, 'agent/install.md'), 'utf8')));
write('llms.txt', tokens(fs.readFileSync(path.join(SITE, 'agent/llms.txt'), 'utf8')).replace('{{skills}}', skillList));
write('flow.md', body(read('skills/using-marsai/SKILL.md')).replace('(ONBOARDING.md)', '(onboarding.md)') + '\n');
write('onboarding.md', read('skills/using-marsai/ONBOARDING.md'));
write('glossary.md', read('CONTEXT.md'));

fs.copyFileSync(path.join(SITE, 'api/perguntar.js'), path.join(DIST, 'api/perguntar.js'));
write('api/_corpus.js', `export default ${JSON.stringify(corpora)};\n`);
write('package.json', fs.readFileSync(path.join(SITE, 'package.json'), 'utf8'));
write('package-lock.json', fs.readFileSync(path.join(SITE, 'package-lock.json'), 'utf8'));
write('.vercelignore', '.env*\n.agents/\nsite/\nnode_modules/\n');
write('vercel.json', JSON.stringify({
  redirects: LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: false })),
  // A path with no document of its own is still the application, in its language.
  rewrites: [
    { source: '/pt/:path*', destination: '/pt/index.html' },
    { source: '/((?!api/|assets/|pt/).*)', destination: '/index.html' },
  ],
  headers: [
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(.*)\\.md', headers: [{ key: 'Content-Type', value: 'text/markdown; charset=utf-8' }] },
    { source: '/llms.txt', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] },
  ],
  functions: { 'api/perguntar.js': { maxDuration: 60 } },
}, null, 2) + '\n');

const terms = en.glossary.reduce((n, s) => n + s.terms.length, 0);
console.log(`site/dist: ${pages} pages in 2 languages · ${Object.keys(en.skills).length} skills and agents · ${terms} terms · ${en.decisions.length} decisions · ${corpora.en.length} + ${corpora.pt.length} passages for questions · ${REPO_SLUG}`);
