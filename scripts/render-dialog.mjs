// Renders the "Mini dialogue" videos into their own folder:
//   out/dialogs/season-1-shop/dialog-01-shop-water/bangla/TikTok-Reels-Shorts_9x16.mp4 ...
//   out/dialogs/season-2-taxi/dialog-11-taxi-where-to/english/...   (one folder per season)
// Usage: node scripts/render-dialog.mjs           (all dialogues)
//        node scripts/render-dialog.mjs 1 [--lang=EN]
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

// slugs come from src/videos/dialogs.ts (season 1 = ids 1–10, season 2 = 11–20, ...)
const SLUGS = {1: 'shop-water', 2: 'shop-cheaper', 3: 'shop-out-of-stock', 4: 'shop-pay-by-card', 5: 'shop-where-is-it', 6: 'shop-by-the-kilo', 7: 'shop-no-change', 8: 'shop-expired', 9: 'shop-phone-credit', 10: 'shop-opening-hours',
  11: 'taxi-where-to', 12: 'taxi-directions', 13: 'taxi-cant-find-you', 14: 'taxi-slow-down', 15: 'taxi-fix-the-fare', 16: 'taxi-traffic', 17: 'taxi-wait-for-me', 18: 'taxi-ac-please', 19: 'taxi-cash-or-card', 20: 'taxi-forgot-phone',
  21: 'work-start-time', 22: 'work-say-again', 23: 'work-ask-tool', 24: 'work-too-hot', 25: 'work-prayer-time', 26: 'work-overtime', 27: 'work-salary', 28: 'work-sick-leave', 29: 'work-job-done', 30: 'work-day-off'};
// one folder per season (ids 1–10 = season 1, 11–20 = season 2, ...)
const SEASONS = {1: 'shop', 2: 'taxi', 3: 'worksite', 4: 'bank', 5: 'hospital', 6: 'jawazat', 7: 'restaurant'};
const seasonDir = (id) => { const n = Math.ceil(id / 10); return `season-${n}-${SEASONS[n]}`; };
// optional: --lang=EN or --lang=BN to render one language only
const args = process.argv.slice(2);
const langArg = args.find((a) => a.startsWith('--lang='))?.slice(7).toUpperCase();
const days = args.filter((a) => !a.startsWith('--')).map(Number);
const todo = days.length ? days : Object.keys(SLUGS).map(Number);

// file name = where to post it. Only these 2 files per language (user rule 2026-11-29).
// Every video opens with its thumbnail, and the same frame is embedded as the mp4 cover art.
const OUTPUTS = [
  {fmt: '9x16', bgm: true, name: 'TikTok-Reels-Shorts_9x16'},
  {fmt: '16x9', bgm: true, name: 'YouTube-Facebook_16x9'},
];
const KEEP = new Set(OUTPUTS.map((o) => o.name + '.mp4'));

// optional: REMOTION_BROWSER=/path/to/chrome-headless-shell (e.g. in a cloud container with no download access)
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const day of todo) {
  const dd = String(day).padStart(2, '0');
  for (const [lang, folder] of [['BN', 'bangla'], ['EN', 'english']].filter(([l]) => !langArg || l === langArg)) {
    const dir = `out/dialogs/${seasonDir(day)}/dialog-${dd}-${SLUGS[day]}/${folder}`;
    fs.mkdirSync(dir, {recursive: true});
    // remove files from the old 4-file layout (noMusic, 4:5)
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.mp4') && !KEEP.has(f)) fs.rmSync(path.join(dir, f));
    for (const o of OUTPUTS) {
      const id = `Dialog-D${dd}-${lang}-${o.fmt}`;
      const inputProps = {id: day, lang: lang.toLowerCase(), bgm: o.bgm};
      const composition = await selectComposition({serveUrl, id, inputProps, browserExecutable});
      const outputLocation = `${dir}/${o.name}.mp4`;
      const t0 = Date.now();
      const raw = path.join(os.tmpdir(), `lahjio-dlg-${dd}-${lang}-${o.fmt}.mp4`);
      const cover = raw.replace(/.mp4$/, '.png');
      await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, outputLocation: raw, inputProps, browserExecutable});
      await renderStill({serveUrl, composition, output: cover, frame: 0, inputProps, browserExecutable});
      // embed the thumbnail as cover art (no separate thumbnail file is kept)
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-i', cover, '-map', '0', '-map', '1', '-c', 'copy', '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', outputLocation]);
      fs.rmSync(raw);
      fs.rmSync(cover);
      console.log(`${outputLocation}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    }
  }
}
console.log('DONE');
