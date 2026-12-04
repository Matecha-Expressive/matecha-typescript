# matecha (TypeScript)

Material 3 Expressive web components — API-compatible with `@material/web` 2.5.0. Dependency-free at runtime.
Written in TypeScript; the shipped JavaScript renders and animates exactly like the original single-file build.

## Use

```html
<!-- everything: single file -->
<script type="module" src="./matecha-4.0.0-all.js"></script>

<!-- or only what you need (each module imports its own dependencies) -->
<script type="module" src="./dist/components/button/md-button.js"></script>
<script type="module" src="./dist/components/switch/md-switch.js"></script>
```

```ts
import { MdSlider, MateCha } from 'matecha';                 // dist/all.js + dist/all.d.ts
import 'matecha/components/button/md-button.js';             // one component

const b = document.createElement('md-filled-button');         // typed: MdFilledButton
b.size = 'xl'; b.disabled = true;
MateCha.setSeed('#65558F', 'expressive');
```

Every `static props` entry is a typed property (`boolean` / `number` / `string`), and every tag is registered in
`HTMLElementTagNameMap`. `MateCha.toast()` needs `md-snackbar` — import it too when you don't use `all`.

## Layout

```
index.html                       demo + catalogue (source of examples / screenshots)
src/                             TypeScript sources
  core/   mate-element.ts · tokens.ts · utils.ts · form-control.ts · picker-base.ts
  components/<name>/md-<name>.ts · README.md · preview.png
  all.ts                         imports every component, re-exports classes, fills window.MateChaComponents
dist/                            generated: same layout as src/, .js (ES modules) + .d.ts
matecha-<ver>-all.js / .min.js   generated: single-file bundle
custom-elements.json · llms.txt · llms-full.txt   generated
scripts/  build.mjs · build-docs.mjs · build-meta.mjs · lib/analyze.mjs
```

## Commands

```sh
npm i && npx playwright install chromium   # once
npm run typecheck    # tsc --noEmit
npm run build        # dist/ (esbuild, 1:1 per file) + d.ts (tsc) + bundle + min
npm run docs         # component READMEs + preview.png (docs:text = no screenshots, docs:dark)
npm run meta         # custom-elements.json + llms.txt + llms-full.txt
npm run all          # all of the above
```

## Typing notes

`strict` is on, with `noImplicitAny` and `strictNullChecks` off: the components were ported from untyped JavaScript
without changing a single behaviour, so internals use `any` where a precise type would not add safety (~380 `declare`
members, ~90 `as any` casts). The public surface (props, element classes, tag map, `MateCha`) is typed. Tightening
`noImplicitAny` / `strictNullChecks` can be done file by file. `declare` fields emit no JavaScript — a normal class
field would shadow the reactive accessors that `MateElement` defines on the prototype.

> **Note:** The generation scripts for each component's `README.md` and preview images (`.png`) were created using Claude.

## Adding a component

1. `src/components/<name>/md-<name>.ts` — `import { MateElement, css, defineElement } from '../../core/mate-element.js'` (keep the `.js` suffix).
2. `static props: Record<string, any> = {…}`, `declare <prop>: <type>;` for each prop, `defineElement('md-<name>', MdName)`, `export { MdName }`.
3. Add the import / export to `src/all.ts` and the tag to its registry; add `declare global { interface HTMLElementTagNameMap {…} }`.
4. Add a demo page to `index.html`, then `npm run all`.
