// Builds the npm package into lib/:
//   lib/components, lib/utils, lib/types  ES modules + .d.ts (from tsc)
//   lib/basis104.css                       all styles, compiled from Sass
//   lib/scss/                              the Sass sources, to customise
// Run with `npm run build:lib` (also runs before `npm publish`).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lib = path.join(root, 'lib');

fs.rmSync(lib, { recursive: true, force: true });

// ---- 1. TypeScript → JS + declarations ----------------------------------------
const tsc = path.join(root, 'node_modules', 'typescript', 'bin', 'tsc');
execFileSync(process.execPath, [tsc, '-p', 'tsconfig.lib.json'], {
  cwd: root,
  stdio: 'inherit',
});

// ---- 2. Path aliases → relative paths with file extensions ----------------------
// The sources import 'utils/x', 'types' and 'components'; a published package
// needs plain relative paths, and ES modules need the .js extension.
const aliases = {
  utils: path.join(lib, 'utils'),
  types: path.join(lib, 'types'),
  components: path.join(lib, 'components'),
};

function resolveTarget(fromDir, spec) {
  let target;
  if (spec.startsWith('.')) {
    target = path.resolve(fromDir, spec);
  } else {
    const [head, ...rest] = spec.split('/');
    if (!(head in aliases)) return null;
    target = path.join(aliases[head], ...rest);
  }
  if (fs.existsSync(`${target}.js`)) return `${target}.js`;
  if (fs.existsSync(path.join(target, 'index.js'))) {
    return path.join(target, 'index.js');
  }
  if (target.endsWith('.js') && fs.existsSync(target)) return target;
  return null;
}

function rewrite(file) {
  const fromDir = path.dirname(file);
  const text = fs.readFileSync(file, 'utf8');
  const out = text.replace(
    /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(['"])([^'"]+)\2/g,
    (match, lead, quote, spec) => {
      const target = resolveTarget(fromDir, spec);
      if (!target) return match;
      let rel = path.relative(fromDir, target).split(path.sep).join('/');
      if (!rel.startsWith('.')) rel = `./${rel}`;
      return `${lead}${quote}${rel}${quote}`;
    },
  );
  if (out !== text) fs.writeFileSync(file, out);
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(js|d\.ts)$/.test(entry.name)) rewrite(full);
  }
}
walk(lib);
// The emitted .js files are ES modules.
fs.writeFileSync(
  path.join(lib, 'package.json'),
  `${JSON.stringify({ type: 'module', sideEffects: ['*.css'] }, null, 2)}\n`,
);

// ---- 3. Styles ---------------------------------------------------------------------
const styles = path.join(root, 'src', 'constants', 'styles');
const order = ['theme', 'size', 'common', 'grid', 'custom'];
// Minified: the stylesheet is imported whole, and not every app's build
// minifies CSS from node_modules. The Sass sources in lib/scss stay readable.
const css = order
  .map((name) => {
    const { css: out } = sass.compile(path.join(styles, `${name}.scss`), {
      // The sources @use 'constants/styles/…' (a webpack alias of src/).
      loadPaths: [path.join(root, 'src'), styles],
      style: 'compressed',
    });
    return out;
  })
  .join('\n');
// react-virtualized's own rules (Table layout) come first, so ours win.
const virtualized = sass.compileString(
  fs.readFileSync(
    path.join(root, 'node_modules', 'react-virtualized', 'styles.css'),
    'utf8',
  ),
  { syntax: 'css', style: 'compressed' },
).css;
fs.writeFileSync(path.join(lib, 'basis104.css'), `${virtualized}\n${css}\n`);

fs.mkdirSync(path.join(lib, 'scss'));
for (const file of fs.readdirSync(styles)) {
  if (file.endsWith('.scss')) {
    // In the package the files sit side by side: plain relative @use.
    const source = fs
      .readFileSync(path.join(styles, file), 'utf8')
      .replace(/(['"])constants\/styles\//g, '$1./');
    fs.writeFileSync(path.join(lib, 'scss', file), source);
  }
}

console.log('lib/ built');
