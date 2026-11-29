// Renders the launch-day "Now on Google Play" teaser into out/now-on-play/{bangla,english}/
// Only 2 files per language; the video opens with its cover and frame 0 is embedded as mp4 cover art.
// QA stills instead: node scripts/render-now-on-play.mjs --stills=0,60,200,330,470 [--scale=0.35]
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
const args = process.argv.slice(2);
const stills = args.find((a) => a.startsWith('--stills='))?.slice(9).split(',').map(Number);
const scale = Number(args.find((a) => a.startsWith('--scale='))?.slice(8) ?? 0.35);
const OUTPUTS = [
  {fmt: '9x16', name: 'TikTok-Reels-Shorts_9x16'},
  {fmt: '16x9', name: 'YouTube-Facebook_16x9'},
];
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const [lang, folder] of [['BN', 'bangla'], ['EN', 'english']]) {
  const dir = `out/now-on-play/${folder}`;
  fs.mkdirSync(dir, {recursive: true});
  for (const o of OUTPUTS) {
    const id = `NowOnPlay-${lang}-${o.fmt}`;
    const inputProps = {lang: lang.toLowerCase(), bgm: true, live: true};
    const composition = await selectComposition({serveUrl, id, inputProps});
    if (stills) {
      fs.mkdirSync('out/qa/now-on-play', {recursive: true});
      for (const frame of stills.filter((f) => f < composition.durationInFrames))
        await renderStill({serveUrl, composition, frame, inputProps, scale, imageFormat: 'png', output: `out/qa/now-on-play/${id}-${String(frame).padStart(4, '0')}.png`});
      console.log(id, composition.durationInFrames);
      continue;
    }
    const raw = path.join(os.tmpdir(), `lahjio-nop-${lang}-${o.fmt}.mp4`);
    const cover = raw.replace(/.mp4$/, '.png');
    await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, outputLocation: raw, inputProps});
    await renderStill({serveUrl, composition, output: cover, frame: 0, inputProps});
    const out = `${dir}/${o.name}.mp4`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-i', cover, '-map', '0', '-map', '1', '-c', 'copy', '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', out]);
    fs.rmSync(raw);
    fs.rmSync(cover);
    console.log(out);
  }
}
console.log('DONE');
