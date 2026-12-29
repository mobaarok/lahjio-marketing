// Render the Instagram images: node scripts/render-insta.mjs [filter] [scale]
// Writes out/instagram/<lang>/<folder>/<name>.png (scale 1) or out/qa/instagram/... (other scales).
// "filter" is a regex on the still id, e.g. "launch" or "english--05". One shared browser, 4 images at a time.
import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [, , filter = '', scaleArg] = process.argv;
const scale = Number(scaleArg ?? 1);
const re = new RegExp(filter);
const serveUrl = process.env.BUNDLE ?? (await bundle({entryPoint: path.resolve('src/insta/root.tsx')}));
const puppeteerInstance = await openBrowser('chrome');
const comps = (await getCompositions(serveUrl, {puppeteerInstance})).filter((c) => c.id.startsWith('ig--') && re.test(c.id));
let n = 0;
await Promise.all([1, 2, 3, 4].map(async () => {
  for (let composition; (composition = comps.shift()); ) {
    const rel = composition.id.slice(4).split('--').join('/');
    const output = path.join(scale === 1 ? 'out/instagram' : 'out/qa/instagram', rel + '.png');
    fs.mkdirSync(path.dirname(output), {recursive: true});
    await renderStill({serveUrl, composition, output, scale, imageFormat: 'png', puppeteerInstance});
    n++;
  }
}));
await puppeteerInstance.close({silent: true});
console.log(n + ' images');
