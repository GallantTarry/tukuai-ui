import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const src = fs.readFileSync('tukuai-ui.js', 'utf8');

// 1. Minify embedded CSS in style.textContent = `...`
let preprocessed = src.replace(
  /(style\.textContent\s*=\s*`)([\s\S]*?)(`;)/,
  (_, prefix, css, suffix) => {
    const minCss = css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{}:;,])\s*/g, '$1')
      .replace(/;}/g, '}')
      .replace(/\band\(/g, 'and (')
      .trim();
    return `${prefix}${minCss}${suffix}`;
  }
);

// 2. Minify embedded HTML templates in this.innerHTML = `...`
preprocessed = preprocessed.replace(
  /(this\.innerHTML\s*=\s*`)([\s\S]*?)(`;)/g,
  (_, prefix, html, suffix) => {
    const minHtml = html
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
    return `${prefix}${minHtml}${suffix}`;
  }
);

// 3. Minify JS with esbuild (auto-fetched via npx, zero devDependencies needed)
const res = spawnSync(
  'npx --yes esbuild --minify --legal-comments=inline --loader=js',
  {
    input: preprocessed,
    encoding: 'utf8',
    shell: true,
  }
);

if (res.error) {
  console.error(res.error);
  process.exit(1);
}

if (res.status !== 0) {
  console.error(res.stderr || 'esbuild failed.');
  process.exit(res.status || 1);
}

fs.writeFileSync('tukuai-ui.min.js', res.stdout, 'utf8');

const origKB = (Buffer.byteLength(src, 'utf8') / 1024).toFixed(2);
const minKB = (Buffer.byteLength(res.stdout, 'utf8') / 1024).toFixed(2);
console.log(`Built tukuai-ui.min.js: ${origKB} KB -> ${minKB} KB`);
