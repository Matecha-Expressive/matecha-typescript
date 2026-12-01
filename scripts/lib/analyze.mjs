// Shared static analysis (sources via acorn, catalogue via index.html). Used by build-docs.mjs and build-meta.mjs.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import * as acorn from 'acorn';
import { transformSync } from 'esbuild';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
export const INDEX = path.join(ROOT, 'index.html');
export const COMP = path.join(ROOT, 'src/components');

/* ---------------------------------------------------------------- catalogue from index.html */
export const html = fs.readFileSync(INDEX, 'utf8');
const script = [...html.matchAll(/<script>([^]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const C=['));
if (!script) throw new Error('index.html: catalogue (const C=[…]) not found');
export const C = vm.runInNewContext(`(()=>{${script.slice(script.indexOf('const URL_JS='), script.indexOf('\nconst G='))};return C})()`, {});
export const page = Object.fromEntries(C.map(c => [c[0], { id: c[0], name: c[1], group: c[2], desc: c[3], demos: c[4] || [], api: c[5] || '' }]));
export const pageOf = t => {                                   // same rule as the demo site
  const re = new RegExp('<' + t + '[\\s>]'), has = p => p && p.group !== 'Guides' && p.demos.some(d => re.test(d[1])), b = t.slice(3);
  return ([b, b + 's', b + 'es'].map(i => page[i]).find(has) || Object.values(page).find(has) || {}).id || null;
};
export const htmlToMd = h => h.replace(/<code>([^]*?)<\/code>/g, (_, c) => '`' + c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') + '`')
  .replace(/<\/?(strong|b)>/g, '**').replace(/<\/?(em|i)>/g, '*').replace(/<a [^>]*>([^]*?)<\/a>/g, '$1').replace(/<br\s*\/?>/g, '\n')
  .replace(/<\/p>\s*<p>/g, '\n\n').replace(/<li>/g, '\n- ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();

/* ---------------------------------------------------------------- static analysis of src/ */
export const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
const files = [];
(function collect(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? collect(p) : /\.ts$/.test(e.name) && !/\.d\.ts$/.test(e.name) && files.push(p); } })(path.join(ROOT, 'src'));
export const classes = new Map(), tagClass = new Map(), modules = {}; const varFns = new Map();
for (const f of files) {
  const code = transformSync(fs.readFileSync(f, 'utf8'), { loader: 'ts', format: 'esm', target: 'es2022' }).code, ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
  modules[f] = { code, tags: [] };
  for (const n of ast.body) {
    if (n.type === 'ClassDeclaration') {
      const info = { name: n.id.name, file: f, sup: n.superClass && n.superClass.name, props: [], methods: [], accessors: new Set(), events: new Set(), slots: new Set(), parts: new Set() };
      const text = code.slice(n.start, n.end);
      for (const m of n.body.body) {
        if (m.type === 'PropertyDefinition' && m.static && m.key.name === 'props' && m.value && m.value.type === 'ObjectExpression') {
          for (const p of m.value.properties) {
            const o = { name: p.key.name || p.key.value, type: '', def: '', reflect: false, attr: '' };
            if (p.value.type === 'ObjectExpression') for (const q of p.value.properties) {
              const k = q.key.name; if (k === 'type') o.type = q.value.name; else if (k === 'default') o.def = code.slice(q.value.start, q.value.end); else if (k === 'reflect') o.reflect = !!q.value.value; else if (k === 'attribute') o.attr = q.value.value;
            }
            info.props.push(o);
          }
        } else if (m.type === 'MethodDefinition' && !m.static && m.key.type === 'Identifier' && !m.key.name.startsWith('_')) {
          if (m.kind === 'method' && !/^(build|update|constructor|connectedCallback|disconnectedCallback|attributeChangedCallback|requestUpdate|emit|redispatch|bindHold|panelCSS)$/.test(m.key.name)) info.methods.push(m.key.name);
          if (m.kind === 'get' || m.kind === 'set') info.accessors.add(m.key.name);
        }
      }
      for (const m of text.matchAll(/(?:emit|new (?:Custom)?Event)\(\s*['"]([a-z][\w-]*)['"]/g)) info.events.add(m[1]);
      for (const m of text.matchAll(/<slot name=["']([\w-]+)["']/g)) info.slots.add(m[1]);
      if (/<slot>|<slot\s*\/>|<slot><\/slot>/.test(text)) info.slots.add('(default)');
      for (const m of text.matchAll(/part=["']([\w-]+)["']/g)) info.parts.add(m[1]);
      classes.set(info.name, info);
    }
    if (n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression' && n.expression.callee.name === 'defineElement') { tagClass.set(n.expression.arguments[0].value, n.expression.arguments[1].name); modules[f].tags.push(n.expression.arguments[0].value); }
    // helpers that build  --md-<n>-*  tokens from their first argument (btnVars, ibVars …)
    if (n.type === 'VariableDeclaration') for (const d of n.declarations) if (d.init && d.init.type === 'ArrowFunctionExpression' && d.init.params[0] && d.init.params[0].type === 'Identifier') {
      const p = d.init.params[0].name, body = code.slice(d.init.start, d.init.end), suf = [...body.matchAll(new RegExp('--md-\\$\\{' + p + '\\}-([a-z0-9-]+)', 'g'))].map(m => m[1]);
      if (suf.length) varFns.set(d.id.name, [...new Set(suf)]);
    }
  }
}
export const chain = name => { const out = []; for (let c = classes.get(name); c; c = classes.get(c.sup)) out.unshift(c); return out; };
export const tokensOf = code => {
  const set = new Set();
  for (const m of code.matchAll(/--md-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) if (!/^(sys|ref|icon-font|ripple|focus-ring|elevation)(-|$)/.test(m[1]) && !m[1].endsWith('-')) set.add('--md-' + m[1]);
  for (const [fn, suf] of varFns) for (const m of code.matchAll(new RegExp('\\b' + fn + "\\('([a-z-]+)'", 'g'))) suf.forEach(s => set.add(`--md-${m[1]}-${s}`));
  return [...set].sort();
};
export const ownTokens = (code, folder) => tokensOf(code).concat(['ripple', 'focus-ring', 'elevation'].includes(folder) ? [...code.matchAll(new RegExp('--md-' + folder + '-[a-z0-9-]+', 'g'))].map(m => m[0]) : []).filter((v, i, a) => !v.endsWith('-') && a.indexOf(v) === i).sort();

