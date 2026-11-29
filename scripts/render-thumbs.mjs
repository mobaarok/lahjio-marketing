// Render YouTube thumbnails (yt--*) and Reel covers (reel--*): node scripts/render-thumbs.mjs [filter]
// Writes out/thumbnails/<name>.png and <name>.jpg (JPG stays under YouTube's 2 MB limit).
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [, , filter = ''] = process.argv;
const browserExecutable = process.env.REMOTION_BROWSER ?? null; // optional, for cloud containers
const serveUrl = await bundle({entryPoint: path.resolve('src/thumbs/root.tsx')});
const comps = (await getCompositions(serveUrl, {browserExecutable})).filter((c) => (c.id.startsWith('yt--') || c.id.startsWith('reel--')) && c.id.includes(filter));
fs.mkdirSync('out/thumbnails', {recursive: true});
for (const composition of comps) {
  // season thumbnails go to their own folder: s1-ep02-bn -> season1/ep02-bn
  const name = composition.id.replace(/^yt--/, '').replace(/^reel--(.*)$/, '$1-reel-cover').replace(/^s([0-9]+)-/, 'season$1/');
  for (const fmt of ['png', 'jpeg']) {
    const output = path.join('out/thumbnails', name + (fmt === 'png' ? '.png' : '.jpg'));
    fs.mkdirSync(path.dirname(output), {recursive: true});
    await renderStill({serveUrl, composition, output, browserExecutable, imageFormat: fmt, ...(fmt === 'jpeg' ? {jpegQuality: 92} : {})});
    console.log(output, Math.round(fs.statSync(output).size / 1024) + ' KB');
  }
}
