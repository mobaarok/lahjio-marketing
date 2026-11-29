// Usage: node scripts/qa-viral.mjs [ids=1,2,3] [scale=0.3] [fractions|frames] [filter]  → stills → out/qa/viral/
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const ids = (process.argv[2] ?? '1,2,3').split(',').map(Number);
const scale = Number(process.argv[3] ?? 0.3);
const fr = (process.argv[4] ?? '0,0.2,0.45,0.7,0.97').split(',').map(Number);
const only = process.argv[5];
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const id of ids) for (const lang of ['BN', 'EN']) {
  const cid = `Viral-V${String(id).padStart(2, '0')}-${lang}-9x16`;
  if (only && !cid.includes(only)) continue;
  const composition = await selectComposition({serveUrl, id: cid, browserExecutable});
  const n = composition.durationInFrames;
  console.log(cid, n, (n / 30).toFixed(1) + 's');
  for (const x of fr) {
    const frame = x > 0 && x < 1 ? Math.round(n * x) : x;
    const output = `out/qa/viral/${cid}-${String(frame).padStart(4, '0')}.png`;
    await renderStill({serveUrl, composition, frame, output, scale, imageFormat: 'png', browserExecutable});
  }
}
