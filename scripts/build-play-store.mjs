// Google Play listing images, Bangla + English: node scripts/build-play-store.mjs
// → out/play-store/app-icon-512.png, out/play-store/{bangla,english}/{feature-banner-1024x500.png, screenshot-1..8_*.png (1080x1920)}
// App screens: src/play/screens/{bn,en}/<n>-<name>.png. To use screenshots from the Android app, replace those files (same names, portrait) and re-run.
// Second style: node scripts/build-play-store.mjs angled [bn|en] → out/play-store/angled/{bangla,english}/ (same captions and screens, tilted 3D phones)
// Google's rules (checked 2026-12-29, support.google.com/googleplay/android-developer/answer/9866151): real app screens, caption max 20% of the image,
// no "Free / New / Best / #1", no "Download now", no phone picture or store badge in the banner. Texts: out/play-store/LISTING.md (limits are checked below).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {baseCss, logo, screenshot} from '../src/pdf/kit.mjs';

const I = '#5145e5', L = '#c8f26d', K = '#13102b', P = '#f6f4ef';
// [file, background, text colour, Bangla caption, English caption]
const SHOTS = [
  ['1-home', I, '#fff', 'দিনে ৫ মিনিটে<br>সৌদি আরবি', 'Saudi Arabic in<br>5 minutes a day'],
  ['2-lesson', L, K, 'শোনো, তারপর<br>জোরে বলো', 'Hear it, then<br>say it out loud'],
  ['3-quiz', P, K, 'ছোট ছোট কুইজে<br>মনে রাখো', 'Quick quizzes<br>to remember more'],
  ['4-conversation', I, '#fff', 'রোজকার জীবনের<br>কথোপকথন', 'Conversations<br>from daily life'],
  ['5-your-turn', L, K, 'এবার তুমি<br>উত্তর দাও', "Now it's your<br>turn to reply"],
  ['6-job-packs', I, '#fff', 'তোমার কাজের<br>আরবি শেখো', 'Learn the Arabic<br>for your job'],
  ['7-review', P, K, 'ভুলে যাওয়ার আগেই<br>আবার দেখো', 'Review words<br>before you forget'],
  ['8-progress', L, K, 'প্রতিদিন একটু,<br>এগিয়ে চলো', 'A little every day<br>adds up'],
];
const W = 1080, H = 1920, CAP = 372; // CAP: caption area, under 20% of 1920
const size = (f) => { const b = fs.readFileSync(f); return {w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: b[25], kb: Math.round(b.length / 1024)}; };
const page = (lang, w, h, style, body) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${baseCss(w + 'px', h + 'px')}body{width:${w}px;height:${h}px;overflow:hidden;position:relative}${style}</style><body>${body}</body></html>`;

const shot = (lang, [file, bg, fg, bn, en]) => {
  const img = `src/play/screens/${lang}/${file}.png`;
  const s = size(img);
  const h = H - CAP - 56, w = Math.min(Math.round((h * s.w) / s.h), W - 120);
  return page(lang, W, H, `body{background:${bg};color:${fg}}`, `
    <div style="position:absolute;left:40px;right:40px;top:14px;height:${CAP - 28}px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${lang === 'bn' ? 102 : 100}px;line-height:1.18;font-weight:700;letter-spacing:-.01em"><div>${lang === 'bn' ? bn : en}</div></div>
    <img src="${pathToFileURL(path.resolve(img))}" style="position:absolute;left:${(W - w) / 2}px;top:${CAP}px;width:${w}px;border-radius:52px;box-shadow:0 0 0 12px ${K},0 30px 70px rgba(19,16,43,.35)">`);
};
// ── Style 2: angled 3D phones. Each phone: [screen, centre x, centre y, width, rotateX, rotateY, rotateZ] (px, degrees); later ones are in front ──
const ANGLED = {
  '1-home': [['1-home', 555, 1120, 880, 14, -20, 7]],
  '2-lesson': [['2-lesson', 530, 1115, 880, 12, 20, -7]],
  '3-quiz': [['3-quiz', 540, 1185, 870, 0, 0, -7]],
  '4-conversation': [['5-your-turn', 760, 1010, 720, 10, -22, 8], ['4-conversation', 420, 1190, 790, 10, -22, 8]],
  '5-your-turn': [['5-your-turn', 550, 1120, 880, 14, -20, 7]],
  '6-job-packs': [['6-job-packs', 530, 1115, 880, 12, 20, -7]],
  '7-review': [['2-lesson', 320, 1010, 720, 10, 22, -8], ['7-review', 660, 1190, 790, 10, 22, -8]],
  '8-progress': [['8-progress', 540, 1185, 870, 0, 0, 7]],
};
const phone = (lang, [name, cx, cy, w, rx, ry, rz]) => {
  const img = `src/play/screens/${lang}/${name}.png`, s = size(img), h = Math.round((w * s.h) / s.w), b = Math.round(w * 0.018), rad = Math.round(w * 0.075);
  const box = `position:absolute;left:${-b}px;top:${-b}px;width:${w + 2 * b}px;height:${h + 2 * b}px;border-radius:${rad + b}px`;
  const depth = rx || ry ? 16 : 0; // body thickness, only visible on tilted phones
  return `<div style="position:absolute;left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;transform-style:preserve-3d;transform:perspective(2600px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)">
    <div style="${box};transform:translateZ(-60px);box-shadow:0 40px 90px 10px rgba(19,16,43,.45)"></div>
    ${Array.from({length: depth}, (_, i) => `<div style="${box};transform:translateZ(${-(depth - i) * 3}px);background:${i < 2 ? '#0b0920' : '#3a3560'}"></div>`).join('')}
    <div style="${box};background:${K}"></div>
    <img src="${pathToFileURL(path.resolve(img))}" style="position:absolute;inset:0;width:${w}px;height:${h}px;border-radius:${rad}px;transform:translateZ(.5px)">
  </div>`;
};
const angled = (lang, [file, bg, fg, bn, en]) => {
  const shape = bg === I ? '#6459ee' : bg === L ? '#b4e04f' : '#e7e3fb';
  return page(lang, W, H, `body{background:${bg};color:${fg}}`, `
    <svg width="1080" height="1920" style="position:absolute;inset:0"><circle cx="540" cy="1290" r="600" fill="${shape}"/></svg>
    ${ANGLED[file].map((p) => phone(lang, p)).join('')}
    <div style="position:absolute;left:40px;right:40px;top:20px;height:${CAP - 40}px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${lang === 'bn' ? 102 : 100}px;line-height:1.18;font-weight:700;letter-spacing:-.01em"><div>${lang === 'bn' ? bn : en}</div></div>`);
};
const bub = (big, small, bg, fg, sub, x, y, rot, r) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${rot}deg);background:${bg};color:${fg};border-radius:26px;border-bottom-${r}-radius:6px;padding:10px 26px 14px;white-space:nowrap"><div style="font-size:36px;font-weight:700;line-height:1.25">${big}</div><div style="font-size:22px;line-height:1.25;color:${sub}">${small}</div></div>`;
const banner = (lang) => {
  const t = (b, e) => (lang === 'bn' ? b : e);
  return page(lang, 1024, 500, `body{background:${I};color:#fff}.dot{color:${L}}.logo{font-size:52px;gap:18px}.logo svg{width:76px;height:76px}`, `
    <svg width="560" height="560" viewBox="0 0 200 200" style="position:absolute;right:-90px;top:-20px;opacity:.13"><g fill="#fff"><circle cx="74" cy="78" r="13"/><circle cx="126" cy="78" r="13"/><path d="M46 108 Q46 160 100 160 Q154 160 154 108" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g></svg>
    <div style="position:absolute;left:84px;top:92px">${logo}</div>
    <div style="position:absolute;left:84px;top:204px;font-size:${t(60, 60)}px;font-weight:700;line-height:1.2">${t('সৌদিরা যেভাবে বলে,<br><span style="color:' + L + '">সেভাবে শেখো</span>', 'Speak Arabic<br><span style="color:' + L + '">like Saudis do</span>')}</div>
    ${bub(t('ওয়েন তাবগা?', 'wein tabgha?'), t('কোথায় যাবেন?', 'Where to?'), '#fff', K, '#4a4660', 628, 84, -3, 'left')}
    ${bub(t('আবগা মোয়া', 'abgha moya'), t('আমি পানি চাই', 'I want water'), L, K, '#3d4a1c', 704, 204, 2, 'right')}
    ${bub(t('আবশির!', 'abshir!'), t('অবশ্যই!', 'Sure thing!'), K, '#fff', '#dcd8ff', 640, 322, -2, 'left')}`);
};
// Full square: Google Play rounds the corners itself
const icon = page('en', 512, 512, '', fs.readFileSync('public/logo.svg', 'utf8').replace('<svg ', '<svg width="512" height="512" style="display:block" ').replace('rx="44" ', ''));

// Chrome writes 24-bit PNGs; Google wants the icon as 32-bit (with an alpha channel)
const toRgba = (f) => {
  const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  if (b[25] !== 2) return;
  const idat = [];
  for (let p = 8; p < b.length; p += 12 + b.readUInt32BE(p)) if (b.toString('latin1', p + 4, p + 8) === 'IDAT') idat.push(b.subarray(p + 8, p + 8 + b.readUInt32BE(p)));
  const raw = zlib.inflateSync(Buffer.concat(idat)), st = w * 3, px = Buffer.alloc(st * h), out = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < st; x++) {
    const i = y * st + x, a = x > 2 ? px[i - 3] : 0, u = y ? px[i - st] : 0, c = x > 2 && y ? px[i - st - 3] : 0, t = raw[y * (st + 1)];
    const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c);
    px[i] = raw[y * (st + 1) + 1 + x] + [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : c][t];
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 4 + 1) + 1 + x * 4; px.copy(out, o, (y * w + x) * 3, (y * w + x) * 3 + 3); out[o + 3] = 255; }
  const chunk = (n, d) => { const t = Buffer.concat([Buffer.from(n), d]), r = Buffer.alloc(d.length + 12); r.writeUInt32BE(d.length); t.copy(r, 4); r.writeUInt32BE(zlib.crc32(t), d.length + 8); return r; };
  const ihdr = Buffer.from(b.subarray(16, 29)); ihdr[9] = 6;
  fs.writeFileSync(f, Buffer.concat([b.subarray(0, 8), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(out, {level: 9})), chunk('IEND', Buffer.alloc(0))]));
};

const args = process.argv.slice(2), tilt = args.includes('angled');
const only = args.find((a) => a !== 'angled'); // bn | en | check
const ROOT = tilt ? 'out/play-store/angled' : 'out/play-store';
const tmp = (n) => `out/qa/play/${n}.html`;
fs.mkdirSync('out/qa/play', {recursive: true});
if (only !== 'check') {
  if (!tilt) screenshot(icon, tmp('icon'), 'out/play-store/app-icon-512.png', 512, 512);
  toRgba('out/play-store/app-icon-512.png');
  for (const [lang, dir] of [['bn', 'bangla'], ['en', 'english']]) {
    if (only && only !== lang) continue;
    if (!tilt) screenshot(banner(lang), tmp('banner-' + lang), `out/play-store/${dir}/feature-banner-1024x500.png`, 1024, 500);
    for (const s of SHOTS) screenshot((tilt ? angled : shot)(lang, s), tmp(`shot-${lang}${tilt ? '-angled' : ''}`), `${ROOT}/${dir}/screenshot-${s[0].replace('-', '_')}.png`, W, H);
  }
}
// ── check against Google's limits ──
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('PROBLEM', m); } };
const img = (f, w, h, kb) => { const s = size(f); ok(s.w === w && s.h === h, `${f} is ${s.w}x${s.h}`); ok(s.kb <= kb, `${f} is ${s.kb} KB`); return s; };
ok(img('out/play-store/app-icon-512.png', 512, 512, 1024).type === 6, 'the icon is not a 32-bit PNG');
for (const d of ['bangla', 'english']) {
  if (!fs.existsSync(`${ROOT}/${d}/screenshot-8_progress.png`)) { console.log(`${d}: not built yet`); continue; }
  const fsz = [img(`out/play-store/${d}/feature-banner-1024x500.png`, 1024, 500, 8192)];
  for (const s of SHOTS) fsz.push(img(`${ROOT}/${d}/screenshot-${s[0].replace('-', '_')}.png`, W, H, 8192));
  ok(fsz.every((x) => x.type === 2), `${d}: a PNG has transparency (Google wants 24-bit without alpha)`);
  console.log(d, fsz.length, 'images, biggest', Math.max(...fsz.map((x) => x.kb)), 'KB');
}
if (fs.existsSync('out/play-store/LISTING.md')) {
  const md = fs.readFileSync('out/play-store/LISTING.md', 'utf8').replace(/\r/g, '');
  const LIM = {'App name': 30, 'Short description': 80, 'Full description': 4000, "What's new": 500};
  for (const m of md.matchAll(/^### (App name|Short description|Full description|What's new)\n```\n([\s\S]*?)\n```/gm)) {
    ok(m[2].length <= LIM[m[1]], `${m[1]} has ${m[2].length} characters (max ${LIM[m[1]]})`);
    console.log(m[1], m[2].length + '/' + LIM[m[1]]);
  }
  for (const m of md.matchAll(/^\| `[^`]+` \| (.*?) \| (.*?) \|$/gm)) [m[1], m[2]].forEach((a) => ok(a.length <= 140, 'alt text too long: ' + a));
}
console.log(bad ? bad + ' problem(s)' : 'all within Google Play limits');
