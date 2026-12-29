// Facebook page + LinkedIn company page images: node scripts/render-social.mjs   (no ffmpeg needed)
// out/social/facebook/{bangla,english}/cover-1640x924.png, out/social/facebook/profile-picture-1080.png,
// out/social/linkedin/english/company-cover-2256x382.png, out/social/linkedin/logo-400x400.png,
// plus out/social/previews/*.png: how each cover looks on a phone and on a computer, with the profile picture on top.
import {bundle} from '@remotion/bundler';
import {getCompositions, openBrowser, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUT = 'out/social';
const serveUrl = process.env.BUNDLE ?? (await bundle({entryPoint: path.resolve('src/insta/root.tsx')}));
const puppeteerInstance = await openBrowser('chrome');
const comps = (await getCompositions(serveUrl, {puppeteerInstance})).filter((c) => c.id.startsWith('social--') || c.id === 'ig--english--00-profile--profile-picture');
const still = async (composition, output, scale = 1) => {
  fs.mkdirSync(path.dirname(output), {recursive: true});
  await renderStill({serveUrl, composition, output, scale, imageFormat: 'png', puppeteerInstance});
  console.log(output);
};
for (const c of comps) {
  if (c.id.startsWith('social--')) await still(c, path.join(OUT, c.id.slice(8).split('--').join('/') + '.png'));
  else {
    await still(c, path.join(OUT, 'facebook/profile-picture-1080.png'));
    await still(c, path.join(OUT, 'linkedin/logo-400x400.png'), 400 / 1080);
  }
}
await puppeteerInstance.close({silent: true});

// previews: circle (Facebook) / square (LinkedIn) profile picture overlapping the cover like on the real page
const chrome = process.env.REMOTION_BROWSER ?? fs.globSync('node_modules/.remotion/**/chrome-headless-shell{,.exe}').filter((f) => fs.statSync(f).isFile())[0];
const url = (f) => 'file:///' + path.resolve(f).replaceAll('\\', '/');
const P = path.join(OUT, 'previews');
fs.mkdirSync(P, {recursive: true});
const page = (name, w, h, body) => {
  const html = path.join(os.tmpdir(), `lahjio-${name}.html`);
  fs.writeFileSync(html, `<body style="margin:0;background:#fff;position:relative">${body}`);
  execFileSync(chrome, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${w},${h}`, `--screenshot=${path.resolve(P, name + '.png')}`, url(html)], {stdio: 'ignore'});
  fs.rmSync(html);
  console.log(path.join(P, name + '.png'));
};
const pic = url(path.join(OUT, 'facebook/profile-picture-1080.png'));
const circle = (top) => `<img src="${pic}" style="position:absolute;left:60px;top:${top}px;width:324px;height:324px;border-radius:50%;border:8px solid #fff">`;
for (const lang of ['bangla', 'english']) {
  const cover = url(path.join(OUT, `facebook/${lang}/cover-1640x924.png`));
  page(`facebook-${lang}-phone`, 1640, 1104, `<img src="${cover}" style="display:block">${circle(740)}`); // phone: whole image
  page(`facebook-${lang}-computer`, 1640, 824, `<div style="height:624px;background:url(${cover}) 0 -150px">${circle(460)}</div>`); // computer: middle band
}
page('linkedin-company', 2256, 620, `<img src="${url(path.join(OUT, 'linkedin/english/company-cover-2256x382.png'))}" style="display:block"><img src="${pic}" style="position:absolute;left:80px;top:230px;width:300px">`);
console.log('DONE');
