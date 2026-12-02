import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readRecord } from './manifest.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = 'https://github.com/aaronp/template';

function originRepo(cwd) {
  try {
    const remote = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return remote.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?\/?$/)?.[1] ?? '';
  } catch {
    return '';
  }
}

function packageName(cwd) {
  try {
    const p = JSON.parse(fs.readFileSync(path.join(cwd, 'package.json'), 'utf8'));
    return p.displayName || p.name || '';
  } catch {
    return '';
  }
}

// `pages` is accepted for symmetry with build/dev; card URLs are already baked in by snapshot.
export function projectData({ cwd, pages, name }) {
  const areas = readRecord(cwd).tools;
  const cards = {};
  for (const e of areas) {
    const p = path.posix.join(path.posix.dirname(e.file), 'card.json');
    try { cards[p] = JSON.parse(fs.readFileSync(path.join(cwd, p), 'utf8')); } catch {}
  }
  return {
    project: { name: name || packageName(cwd) || path.basename(cwd), repo: originRepo(cwd), template: TEMPLATE },
    areas,
    cards
  };
}

// Inlined scripts must not contain `</script` or `<!--` (support.js has a `<!--` with no `-->`, which puts the
// HTML tokenizer in an escaped state that swallows the closing tag), nor `<x-dc`: the runtime takes the first `<x-dc`
// in the page source as its component, so it would render its own inlined code as the template. In these files all
// three occur only inside strings and non-/u regexes, where `\!`, `\/` and `\x3c` mean `!`, `/` and `<`.
const safeJs = (js) => js.replaceAll('<!--', '<\\!--').replaceAll('</script', '<\\/script').replaceAll('<x-dc', '\\x3cx-dc');

const tag = (src) => new RegExp(`<script src="\\./${src.replaceAll('.', '\\.')}"></script>\\n?`);

export function renderDashboard(data, { inline }) {
  let html = fs.readFileSync(path.join(root, 'dashboard', 'dashboard.dc.html'), 'utf8');
  // Same rule for the embedded JSON.
  const json = JSON.stringify(data).replaceAll('</', '<\\/').replaceAll('<!--', '\\u003c!--');
  const swap = (src, to) => {
    if (!tag(src).test(html)) throw new Error(`bug: dashboard has no <script src="./${src}"> anchor`);
    html = html.replace(tag(src), () => to);
  };
  if (inline) {
    for (const f of ['vendor/react.js', 'vendor/react-dom.js', 'support.js'])
      swap(f, `<script>\n${safeJs(fs.readFileSync(path.join(root, f), 'utf8'))}\n</script>\n`);
    swap('docs/cards.js', `<script>window.PROJECT = ${json};</script>\n`);
    swap('local.js', ''); // Pages has no local.js
  } else {
    for (const f of ['vendor/react.js', 'vendor/react-dom.js', 'support.js', 'local.js']) swap(f, `<script src="/${f}"></script>\n`);
    swap('docs/cards.js', '<script src="/project.js"></script>\n');
  }
  return html;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const card = (href, title, text, tint) =>
  `    <a class="card" href="${esc(href)}"${tint ? ` style="--tint:${esc(tint)}"` : ''}><strong>${esc(title)}</strong><span>${esc(text)}</span></a>\n`;

// The links page at the project site's root: the app (with --app), the dashboard, the API docs (with typedoc.json),
// then one card per area opening its file in the tool's viewer.
export function renderIndex(data, { app, api }) {
  const main = [
    app && card('../', 'App', 'The working app.'),
    card('dashboard.html', 'Dashboard', 'Every area of the project on one page.'),
    api && card('api/', 'API docs', 'Generated from the source with TypeDoc.')
  ].filter(Boolean).join('');
  const areas = data.areas.map((e) => {
    const c = data.cards[path.posix.join(path.posix.dirname(e.file), 'card.json')];
    return card(c?.source?.url || e.viewer, e.name, e.dashboard?.question || e.tool, e.dashboard?.tint);
  }).join('');
  return fs.readFileSync(path.join(root, 'dashboard', 'index.html'), 'utf8')
    .replaceAll('{{name}}', () => esc(data.project.name))
    .replace('{{main}}', () => main)
    .replace('{{areas}}', () => areas && `  <h2>Areas</h2>\n  <div class="grid small">\n${areas}  </div>\n`);
}
