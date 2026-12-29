// Contact sheet per composition (10 frames across the video) → out/qa/sheets/<id>.png
// Usage: node scripts/qa-sheet.mjs <id-regex> [columns=5] [fractions]
import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const re = new RegExp(process.argv[2]);
const cols = Number(process.argv[3] ?? 5);
const fr = (process.argv[4] ?? '0,0.08,0.17,0.28,0.39,0.5,0.62,0.74,0.86,0.97').split(',').map(Number);
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const chrome = browserExecutable ?? fs.globSync('node_modules/.remotion/**/chrome-headless-shell.exe')[0];
// BUNDLE=dir reuses an existing bundle (so parallel runs don't race on the webpack cache)
const serveUrl = process.env.BUNDLE ?? (await bundle({entryPoint: path.resolve('src/index.ts')}));
const comps = (await getCompositions(serveUrl, {browserExecutable})).filter((c) => re.test(c.id));
fs.mkdirSync('out/qa/sheets', {recursive: true});
// one shared browser, 4 stills at a time (a browser per still overloads the machine)
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
for (const composition of comps) {
  const tmp = `out/qa/sheets/_${composition.id}`;
  fs.mkdirSync(tmp, {recursive: true});
  const scale = composition.height > composition.width ? 0.34 : 0.32;
  const queue = fr.map((x, i) => [x, i]);
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let q; (q = queue.shift()); ) {
      const [x, i] = q;
      await renderStill({puppeteerInstance, serveUrl, composition, frame: Math.min(composition.durationInFrames - 1, Math.round(composition.durationInFrames * x)), output: `${tmp}/${String(i).padStart(2, '0')}.png`, scale, imageFormat: 'png', browserExecutable});
    }
  }));
  // tile with Remotion's headless browser (no system ffmpeg needed)
  const w = Math.round(composition.width * scale), h = Math.round(composition.height * scale), rows = Math.ceil(fr.length / cols);
  const html = path.resolve(tmp, 'sheet.html');
  fs.writeFileSync(html, `<body style="margin:0;background:#888;display:grid;gap:8px;grid-template-columns:repeat(${cols},${w}px)">${fr.map((_, i) => `<img width=${w} height=${h} src="${String(i).padStart(2, '0')}.png">`).join('')}`);
  execFileSync(chrome, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${cols * (w + 8) - 8},${rows * (h + 8) - 8}`, `--screenshot=${path.resolve('out/qa/sheets', composition.id + '.png')}`, 'file:///' + html.replaceAll('\\', '/')], {stdio: 'ignore'});
  fs.rmSync(tmp, {recursive: true});
  console.log(composition.id, composition.durationInFrames);
}
await puppeteerInstance.close({silent: true});
