#!/usr/bin/env node
/**
 * Generate  src/components/<name>/README.md  (+ preview.png)  from the sources and index.html.
 *
 *   node scripts/build-docs.mjs                 # READMEs + screenshots (light theme)
 *   node scripts/build-docs.mjs --no-shots      # READMEs only (no browser needed)
 *   node scripts/build-docs.mjs --theme=dark    # dark screenshots
 *   node scripts/build-docs.mjs --only=button,chip
 *
 * - Attributes / properties : read from `static props` in each module (acorn, no execution)
 * - Events / slots / parts / CSS tokens / public methods : read from the module source
 * - Description, examples and notes : taken from the `C` catalogue inside index.html
 * - preview.png : Playwright opens index.html (with the freshly built matecha-*-all.js swapped in for the CDN
 *   script) and screenshots the first demo that uses the component.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = n => args.some(a => a === `--${n}`);
const opt = (n, d) => (args.find(a => a.startsWith(`--${n}=`)) || '').split('=')[1] || d;
const THEME = opt('theme', 'light'), ONLY = opt('only', '') ? opt('only').split(',') : null;
const BUNDLE = path.join(ROOT, `matecha-${pkg.version}-all.js`);

import { ROOT, pkg, INDEX, COMP, page, pageOf, htmlToMd, kebab, classes, tagClass, modules, chain, ownTokens } from './lib/analyze.mjs';

/* ---------------------------------------------------------------- per-folder model */
const folders = fs.readdirSync(COMP, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).filter(f => !ONLY || ONLY.includes(f));
const model = {};
for (const f of folders) {
  const file = path.join(COMP, f, `md-${f}.ts`), mod = modules[file]; if (!mod) continue;
  const tags = mod.tags, tagRe = new RegExp('<(' + tags.join('|') + ')[\\s>/]');
  const pages = [...new Set(tags.map(pageOf).filter(Boolean))];
  let demos = [];
  for (const id of pages) page[id].demos.forEach((d, i) => { if (tagRe.test(d[1])) demos.push({ pageId: id, idx: i, title: d[0], code: d[1] }); });
  if (!demos.length) for (const p of Object.values(page)) if (p.group !== 'Guides') p.demos.forEach((d, i) => { if (demos.length < 3 && tagRe.test(d[1])) demos.push({ pageId: p.id, idx: i, title: d[0], code: d[1] }); });
  const imports = [...mod.code.matchAll(/^import ['"](\.\.\/[^'"]+)['"];/gm)].map(m => m[1].split('/')[1]);
  model[f] = { folder: f, file, tags, pages, demos: demos.slice(0, 12), imports, primary: pages[0] && page[pages[0]] };
}

/* ---------------------------------------------------------------- screenshots */
const shotOk = {};
if (!flag('no-shots')) {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { console.warn('! playwright not installed — skipping screenshots (npm i -D playwright && npx playwright install chromium)'); }
  if (chromium) {
    if (!fs.existsSync(BUNDLE)) { console.warn(`! ${path.basename(BUNDLE)} missing — run "npm run build" first`); }
    else {
      const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2 }), pg = await ctx.newPage();
      await pg.route(/matecha-[^/]*all(\.min)?\.js(\?.*)?$/, r => r.fulfill({ path: BUNDLE, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
      await pg.goto(pathToFileURL(INDEX).href); await pg.waitForTimeout(800);
      await pg.evaluate(d => { window.MateCha && MateCha.setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light'; }, THEME === 'dark');
      const fontOk = await pg.evaluate(async () => { await document.fonts.ready; return document.fonts.check('24px "Material Symbols Rounded"'); });
      if (!fontOk) console.warn('! Material Symbols font did not load (offline?) — icons will appear as text in the screenshots');
      for (const m of Object.values(model)) {
        const d = m.demos[0]; if (!d) continue;
        try {
          await pg.evaluate(id => { location.hash = '#/' + id; }, d.pageId); await pg.waitForTimeout(350);
          const el = pg.locator('.demo').nth(d.idx).locator('.stage');   // just the rendered stage, no heading / code
          await el.screenshot({ path: path.join(COMP, m.folder, 'preview.png'), animations: 'disabled' }); shotOk[m.folder] = true; process.stdout.write('.');
        } catch (e) { console.warn(`\n! screenshot ${m.folder}: ${String(e.message).split('\n')[0]}`); }
      }
      console.log(); await browser.close();
    }
  }
}

/* ---------------------------------------------------------------- README writer */
const title = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
const esc = s => String(s).replace(/\|/g, '\\|');
const index = [];
for (const m of Object.values(model)) {
  const out = [], P = m.primary;
  out.push(`# ${title(m.folder)}`, '');
  out.push(m.tags.map(t => `\`<${t}>\``).join(' · '), '');
  if (fs.existsSync(path.join(COMP, m.folder, 'preview.png'))) out.push('![preview](./preview.png)', '');
  if (P) out.push(`> ${P.desc}`, '');
  out.push('## Usage', '', 'Load just this component (its dependencies are imported automatically):', '', '```html', `<script type="module" src="./dist/components/${m.folder}/md-${m.folder}.js"></script>`, '```', '', '```js', `import './dist/components/${m.folder}/md-${m.folder}.js';`, '```', '');
  if (m.imports.length) out.push(`Also registers: ${[...new Set(m.imports)].map(i => `\`${i}\``).join(', ')} (used inside the shadow DOM).`, '');
  // API per tag
  out.push('## API', '');
  // one block per distinct API — tags that share the same props / events / slots are listed together
  const groups = new Map();
  for (const t of m.tags) {
    const cls = tagClass.get(t), ch = chain(cls).filter(c => c.name !== 'MateElement');
    const props = new Map(); ch.forEach(c => c.props.forEach(p => props.set(p.name, p)));
    const u = k => [...new Set(ch.flatMap(c => [...c[k]]))];
    const info = { props: [...props.values()], other: u('accessors').filter(a => !props.has(a)), methods: u('methods'), events: u('events'), slots: u('slots'), parts: u('parts') };
    const sig = JSON.stringify(info);
    if (!groups.has(sig)) groups.set(sig, { info, tags: [], cls: [], ext: new Set() });
    const g = groups.get(sig); g.tags.push(t); g.cls.push(cls); ch.slice(0, -1).forEach(c => g.ext.add(c.name));
  }
  for (const g of groups.values()) {
    const i = g.info, code = x => x.map(y => '`' + y + '`').join(', ');
    out.push(`### ${g.tags.map(t => `\`<${t}>\``).join(' · ')}`, '', `Class ${code(g.cls)}${g.ext.size ? ` — extends ${code([...g.ext])}` : ''}`, '');
    if (i.props.length) {
      out.push('| Attribute | Property | Type | Default | Reflects |', '|---|---|---|---|---|');
      for (const p of i.props) out.push(`| \`${p.attr || kebab(p.name)}\` | \`${p.name}\` | ${p.type || ''} | ${p.def ? '`' + esc(p.def) + '`' : ''} | ${p.reflect ? '✓' : ''} |`);
      out.push('');
    }
    if (i.other.length) out.push(`**Other properties:** ${code(i.other)}`, '');
    if (i.methods.length) out.push(`**Methods:** ${i.methods.map(x => '`' + x + '()`').join(', ')}`, '');
    if (i.events.length) out.push(`**Events:** ${code(i.events)}`, '');
    if (i.slots.length) out.push(`**Slots:** ${code(i.slots)}`, '');
    if (i.parts.length) out.push(`**CSS parts:** ${code(i.parts)}`, '');
  }
  const tok = ownTokens(modules[m.file].code, m.folder);
  if (tok.length) out.push('## CSS custom properties', '', '<details><summary>' + tok.length + ' tokens</summary>', '', tok.map(x => '- `' + x + '`').join('\n'), '', '</details>', '');
  if (P && P.api) out.push('## Notes', '', htmlToMd(P.api), '');
  if (m.demos.length) {
    out.push('## Examples', '', `Live demos: \`index.html#/${m.pages[0] || m.demos[0].pageId}\``, '');
    for (const d of m.demos) out.push(`### ${htmlToMd(d.title)}`, '', '```html', d.code.trim(), '```', '');
  }
  out.push('---', `<sub>Generated by \`scripts/build-docs.mjs\` from the sources and \`index.html\` — do not edit by hand.</sub>`, '');
  fs.writeFileSync(path.join(COMP, m.folder, 'README.md'), out.join('\n'));
  index.push(`| [${title(m.folder)}](./${m.folder}/README.md) | ${m.tags.map(t => '`' + t + '`').join(' ')} | ${P ? P.desc : ''} |`);
}
if (!ONLY) fs.writeFileSync(path.join(COMP, 'README.md'), `# Components\n\n${Object.keys(model).length} modules · ${Object.values(model).reduce((a, m) => a + m.tags.length, 0)} elements. Each folder can be loaded on its own.\n\n| Component | Elements | Description |\n|---|---|---|\n${index.join('\n')}\n`);
console.log(`READMEs: ${Object.keys(model).length}  previews: ${Object.keys(shotOk).length}`);
