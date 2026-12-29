// Realistic AI presenter video → out/ai-presenter/{bangla,english}/ (9:16 + 16:9, music). Frame 0 is embedded as cover art.
// Usage: node scripts/render-presenter.mjs [--lang=EN] [--fmt=9x16]   |   QA: --stills=0,150,250 [--scale=0.4] → out/qa/presenter/
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const NAMES = {'9x16': 'TikTok-Reels-Shorts_9x16', '16x9': 'YouTube-Facebook_16x9'};
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const FF = ['node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'].find((p) => fs.existsSync(p)) ?? 'ffmpeg';
const stills = arg('stills')?.split(',').map(Number);
const browser = await openBrowser('chrome', {browserExecutable}); // one shared browser
const jobs = [];
const outDir = arg('bundle'); // reuse one bundle for several parallel runs
const serveUrl = outDir && fs.existsSync(`${outDir}/index.html`) ? path.resolve(outDir) : await bundle({entryPoint: path.resolve('src/index.ts'), ...(outDir ? {outDir: path.resolve(outDir)} : {})});
if (process.argv.includes('--bundle-only')) process.exit(0);
for (const [lang, folder] of [['BN', 'bangla'], ['EN', 'english']].filter(([l]) => !arg('lang') || l === arg('lang').toUpperCase()))
  for (const fmt of Object.keys(NAMES).filter((x) => !arg('fmt') || x === arg('fmt'))) {
    const inputProps = {lang: lang.toLowerCase(), bgm: true};
    const composition = await selectComposition({serveUrl, id: `Presenter-${lang}-${fmt}`, inputProps, browserExecutable, puppeteerInstance: browser});
    const common = {serveUrl, composition, inputProps, browserExecutable, puppeteerInstance: browser};
    if (stills) {
      fs.mkdirSync('out/qa/presenter', {recursive: true});
      jobs.push(...stills.map((frame) => () => renderStill({...common, frame, scale: Number(arg('scale') ?? 0.4), output: `out/qa/presenter/${lang}-${fmt}-${String(frame).padStart(4, '0')}.png`})));
      continue;
    }
    const dir = `out/ai-presenter/${folder}`;
    fs.mkdirSync(dir, {recursive: true});
    const [raw, cover, out] = [`${dir}/_raw-${fmt}.mp4`, `${dir}/_cover-${fmt}.png`, `${dir}/${NAMES[fmt]}.mp4`];
    await renderMedia({...common, codec: 'h264', crf: 18, concurrency: 5, outputLocation: raw});
    await renderStill({...common, output: cover, frame: 0});
    execFileSync(FF, ['-y', '-loglevel', 'error', '-i', raw, '-i', cover, '-map', '0', '-map', '1', '-c', 'copy', '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', out]);
    fs.rmSync(raw);
    fs.rmSync(cover);
    console.log(out);
  }
// stills: 3 at a time
await Promise.all([0, 1, 2].map(async () => {
  while (jobs.length) await jobs.shift()();
}));
await browser.close({silent: true});
console.log('DONE');
