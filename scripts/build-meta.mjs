#!/usr/bin/env node
/**
 * Generate machine-readable metadata from the sources + index.html:
 *   custom-elements.json   Custom Elements Manifest (schema 1.0.0) — IDE autocomplete, Storybook, web-component tooling
 *   llms.txt               llmstxt.org index for LLMs / agents
 *   llms-full.txt          llms.txt + every component README inlined (run build-docs first for the READMEs)
 *
 *   node scripts/build-meta.mjs        (npm run meta)
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, pkg, COMP, page, pageOf, htmlToMd, kebab, classes, tagClass, modules, ownTokens } from './lib/analyze.mjs';

const rel = f => path.relative(ROOT, f).split(path.sep).join('/');
const out = f => rel(f).replace(/^src\//, 'dist/').replace(/\.ts$/, '.js');   // path of the shipped JS
const clean = s => (s || '').replace(/\s+/g, ' ').trim();
const tagDesc = t => { const p = page[pageOf(t)]; return p ? p.desc : ''; };

/* ------------------------------------------------------------------ custom-elements.json */
const defsByFile = {};
for (const [tag, cls] of tagClass) (defsByFile[classes.get(cls).file] ||= []).push([tag, cls]);
const mods = [];
for (const [file, info] of Object.entries(modules).sort((a, b) => a[0].localeCompare(b[0]))) {
  const own = [...classes.values()].filter(c => c.file === file);
  if (!own.length) continue;
  const code = info.code, folder = /components\/([^/]+)\//.exec(rel(file));
  const tokens = ownTokens(code, folder && folder[1]);
  const decls = own.map(c => {
    const tag = [...tagClass].find(([, n]) => n === c.name);
    const d = { kind: 'class', name: c.name, description: tag ? clean(tagDesc(tag[0])) : '' };
    if (c.sup && classes.has(c.sup)) d.superclass = { name: c.sup, module: out(classes.get(c.sup).file) };
    else if (c.sup === 'MateElement') d.superclass = { name: 'MateElement', module: 'dist/core/mate-element.js' };
    d.members = [
      ...c.props.map(p => ({ kind: 'field', name: p.name, type: { text: (p.type || 'string').toLowerCase() }, ...(p.def ? { default: p.def } : {}), attribute: p.attr || kebab(p.name) })),
      ...[...c.accessors].filter(a => !c.props.some(p => p.name === a)).map(name => ({ kind: 'field', name })),
      ...c.methods.map(name => ({ kind: 'method', name })),
    ];
    d.attributes = c.props.map(p => ({ name: p.attr || kebab(p.name), fieldName: p.name, type: { text: (p.type || 'String').toLowerCase() }, ...(p.def ? { default: p.def } : {}) }));
    if (c.events.size) d.events = [...c.events].map(name => ({ name, type: { text: 'Event' } }));
    if (c.slots.size) d.slots = [...c.slots].map(n => n === '(default)' ? { name: '' } : { name: n });
    if (c.parts.size) d.cssParts = [...c.parts].map(name => ({ name }));
    if (tag) { d.tagName = tag[0]; d.customElement = true; const pre = `--md-${tag[0].slice(3)}-`; const t = tokens.filter(x => x.startsWith(pre)); if (t.length) d.cssProperties = t.map(name => ({ name })); }
    return d;
  });
  const exports = [
    ...own.map(c => ({ kind: 'js', name: c.name, declaration: { name: c.name, module: out(file) } })),
    ...(defsByFile[file] || []).map(([tag, cls]) => ({ kind: 'custom-element-definition', name: tag, declaration: { name: cls, module: out(file) } })),
  ];
  mods.push({ kind: 'javascript-module', path: out(file), declarations: decls, exports });
}
const manifest = { schemaVersion: '1.0.0', readme: 'README.md', modules: mods };
fs.writeFileSync(path.join(ROOT, 'custom-elements.json'), JSON.stringify(manifest, null, 2) + '\n');

/* ------------------------------------------------------------------ llms.txt */
const folders = fs.readdirSync(COMP, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
const byGroup = {};
for (const f of folders) {
  const mod = modules[path.join(COMP, f, `md-${f}.ts`)]; if (!mod) continue;
  const p = page[mod.tags.map(pageOf).find(Boolean)];
  (byGroup[p ? p.group : 'Foundations'] ||= []).push({ f, tags: mod.tags, desc: p ? clean(p.desc) : '' });
}
const ORDER = ['Actions', 'Communication', 'Containment', 'Navigation', 'Selection', 'Text inputs', 'Foundations'];
const total = Object.values(byGroup).flat().reduce((n, x) => n + x.tags.length, 0);
let L = `# matecha\n\n> Material 3 Expressive web components, API-compatible with @material/web 2.5.0 (same tag names, attributes, properties, events, slots, parts and --md-* tokens). Dependency-free; ${total} custom elements; version ${pkg.version}.\n\n`;
L += `Load everything with one module script (\`matecha-${pkg.version}-all.js\`), or load a single component file such as \`dist/components/button/md-button.js\` (TypeScript sources in src/, typings in dist/*.d.ts); each component imports its own dependencies. Theme with the global \`MateCha\` (setSeed, setDark, setVariant, toast) or plain --md-sys-color-* tokens. Machine-readable API: custom-elements.json.\n\n`;
L += `## Docs\n\n- [README](README.md): usage, layout, build commands\n- [Component index](src/components/README.md): every component with its elements\n- [custom-elements.json](custom-elements.json): Custom Elements Manifest (attributes, events, slots, parts, CSS properties)\n- [Demo catalogue](index.html): live examples for every component (#/<page-id>)\n\n`;
const known = [...ORDER.filter(g => byGroup[g]), ...Object.keys(byGroup).filter(g => !ORDER.includes(g))];
for (const g of known) {
  L += `## ${g}\n\n` + byGroup[g].map(x => `- [${x.f}](src/components/${x.f}/README.md): ${x.tags.map(t => '<' + t + '>').join(' ')}${x.desc ? ' — ' + x.desc : ''}`).join('\n') + '\n\n';
}
L += `## Core\n\n- [src/core/mate-element.ts](src/core/mate-element.ts): MateElement reactive base class, defineElement, css\`\`, BASE_CSS, MOTION\n- [src/core/tokens.ts](src/core/tokens.ts): design tokens, injectTokens(), MateCha (HCT dynamic colour engine)\n- [src/core/utils.ts](src/core/utils.ts): shared helpers (ticker, swipe controller, popup placement, SVG constants)\n- [src/all.ts](src/all.ts): imports every component and fills window.MateChaComponents\n\n`;
L += `## Optional\n\n- [llms-full.txt](llms-full.txt): this index plus every component README inlined\n- [Bundle](matecha-${pkg.version}-all.js): single-file build\n`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), L);

let F = L + '\n---\n\n';
for (const f of folders) { const r = path.join(COMP, f, 'README.md'); if (fs.existsSync(r)) F += fs.readFileSync(r, 'utf8').replace(/^!\[preview\].*\n\n?/m, '').replace(/\n---\n<sub>[^]*$/, '\n') + '\n---\n\n'; }
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), F);

const classesN = mods.reduce((n, m) => n + m.declarations.length, 0);
console.log(`custom-elements.json  ${mods.length} modules, ${classesN} classes, ${tagClass.size} elements`);
console.log(`llms.txt  ${(L.length / 1024).toFixed(1)} kB   llms-full.txt  ${(F.length / 1024).toFixed(0)} kB`);
