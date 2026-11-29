// Renders the Viral Reels (9:16 only, with music) into:
//   out/viral video/Bangla/01_....mp4, out/viral video/English/01_....mp4  (+ POSTING.md written by hand)
// Frame 0 (the hook) is also embedded as mp4 cover art.
// Usage: node scripts/render-viral.mjs [ids...] [--lang=EN]
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const FILES = {
  1: {BN: '01_Boier-Arabi-vs-Saudi-Arabi', EN: '01_Book-Arabic-vs-Saudi-Arabic'},
  2: {BN: '02_Saudi-Ja-Bole-vs-Ashole-Ja-Bojhay', EN: '02_What-Saudis-Say-vs-What-They-Mean'},
  3: {BN: '03_Tin-Second-Challenge', EN: '03_3-Second-Challenge'},
};
const args = process.argv.slice(2);
const langArg = args.find((a) => a.startsWith('--lang='))?.slice(7).toUpperCase();
const ids = args.filter((a) => !a.startsWith('--')).map(Number);
const todo = ids.length ? ids : Object.keys(FILES).map(Number);

const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const id of todo) {
  for (const [lang, folder] of [['BN', 'Bangla'], ['EN', 'English']].filter(([l]) => !langArg || l === langArg)) {
    const dir = `out/viral video/${folder}`;
    fs.mkdirSync(dir, {recursive: true});
    const cid = `Viral-V${String(id).padStart(2, '0')}-${lang}-9x16`;
    const inputProps = {id, lang: lang.toLowerCase(), bgm: true};
    const composition = await selectComposition({serveUrl, id: cid, inputProps, browserExecutable});
    const outputLocation = `${dir}/${FILES[id][lang]}.mp4`;
    const raw = `${dir}/_raw-${id}.mp4`;
    const cover = `${dir}/_cover-${id}.png`;
    const t0 = Date.now();
    await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, outputLocation: raw, inputProps, browserExecutable});
    await renderStill({serveUrl, composition, output: cover, frame: 0, inputProps, browserExecutable});
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-i', cover, '-map', '0', '-map', '1', '-c', 'copy', '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', outputLocation]);
    fs.rmSync(raw);
    fs.rmSync(cover);
    console.log(`${outputLocation}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
}
console.log('DONE');
