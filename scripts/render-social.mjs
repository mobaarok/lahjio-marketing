// Facebook page + LinkedIn company page images: node scripts/render-social.mjs
// out/social/facebook/{bangla,english}/cover-1640x924.png, out/social/facebook/profile-picture-1080.png,
// out/social/linkedin/english/company-cover-2256x382.png, out/social/linkedin/logo-400x400.png,
// plus out/social/previews/*.png: how each cover looks on a phone and on a computer, with the profile picture on top.
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'out/social';
const serveUrl = await bundle({entryPoint: path.resolve('src/insta/root.tsx')});
const comps = (await getCompositions(serveUrl)).filter((c) => c.id.startsWith('social--') || c.id === 'ig--english--00-profile--profile-picture');
const files = {};
for (const composition of comps) {
  const output = composition.id.startsWith('social--')
    ? path.join(OUT, composition.id.slice(8).split('--').join('/') + '.png')
    : path.join(OUT, 'facebook/profile-picture-1080.png');
  fs.mkdirSync(path.dirname(output), {recursive: true});
  await renderStill({serveUrl, composition, output, imageFormat: 'png'});
  files[composition.id] = output;
  console.log(output);
}
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
const pic = path.join(OUT, 'facebook/profile-picture-1080.png');
fs.mkdirSync(path.join(OUT, 'linkedin'), {recursive: true});
ff('-i', pic, '-vf', 'scale=400:400:flags=lanczos', path.join(OUT, 'linkedin/logo-400x400.png'));

// previews: circle (Facebook) / rounded square (LinkedIn) profile picture overlapping the cover like on the real page
const P = path.join(OUT, 'previews');
fs.mkdirSync(P, {recursive: true});
const circle = (size) => `[1:v]scale=${size}:${size},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(hypot(X-${size / 2},Y-${size / 2}),${size / 2 - 8}),255,if(lte(hypot(X-${size / 2},Y-${size / 2}),${size / 2}),255,0))'[p]`;
for (const lang of ['bangla', 'english']) {
  const cover = path.join(OUT, `facebook/${lang}/cover-1640x924.png`);
  // phone: whole image (640 x 360 view), profile picture overlaps the lower-left corner
  ff('-i', cover, '-i', pic, '-filter_complex', `[0:v]pad=1640:1104:0:0:white[c];${circle(340)};[c][p]overlay=60:740`, path.join(P, `facebook-${lang}-phone.png`));
  // computer: middle 1640 x 624 band (820 x 312 view), profile picture below-left
  ff('-i', cover, '-i', pic, '-filter_complex', `[0:v]crop=1640:624:0:150,pad=1640:824:0:0:white[c];${circle(340)};[c][p]overlay=60:460`, path.join(P, `facebook-${lang}-computer.png`));
}
ff('-i', path.join(OUT, 'linkedin/english/company-cover-2256x382.png'), '-i', pic, '-filter_complex', '[0:v]pad=2256:620:0:0:white[c];[1:v]scale=300:300[p];[c][p]overlay=80:230', path.join(P, 'linkedin-company.png'));
console.log('DONE');
