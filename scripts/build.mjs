#!/usr/bin/env node
/**
 * Build (TypeScript → JavaScript).   node scripts/build.mjs   (npm run build)
 *   dist/**\/*.js          every module transpiled 1:1 (same file layout as src/) — load e.g. dist/components/button/md-button.js
 *   dist/**\/*.d.ts        type declarations (tsc)
 *   matecha-<ver>-all.js   single-file bundle of src/all.ts   (+ .min.js)
 * Type checking is separate:  npm run typecheck
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const kb = f => (fs.statSync(f).size / 1024).toFixed(1) + ' kB';
const banner = `/**\n * @license\n * matecha ${pkg.version} — Material 3 Expressive web components (Apache-2.0)\n * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.\n */`;
const common = { target: 'es2022', format: 'esm', banner: { js: banner }, legalComments: 'none', logLevel: 'warning' };

fs.rmSync(path.join(ROOT, 'dist'), { recursive: true, force: true });
const entries = walk(path.join(ROOT, 'src')).filter(f => f.endsWith('.ts'));
await build({ ...common, entryPoints: entries, outdir: path.join(ROOT, 'dist'), outbase: path.join(ROOT, 'src'), bundle: false });
console.log(`dist/  ${entries.length} modules`);

const out = path.join(ROOT, `matecha-${pkg.version}-all.js`);
await build({ ...common, entryPoints: [path.join(ROOT, 'src/all.ts')], outfile: out, bundle: true });
console.log(`${path.basename(out)}  ${kb(out)}`);
const min = out.replace(/\.js$/, '.min.js');
await build({ ...common, entryPoints: [out], outfile: min, minify: true, allowOverwrite: true });
console.log(`${path.basename(min)}  ${kb(min)}`);

try { execFileSync(process.execPath, [path.join(ROOT, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.build.json'], { cwd: ROOT, stdio: 'inherit' }); console.log('dist/**/*.d.ts  written'); }
catch { console.error('! type declarations failed (run npm run typecheck)'); process.exitCode = 1; }
