// Free PDF "50 Saudi phrases for your first week": node scripts/build-pdf.mjs
// → out/free-pdf/{bangla,english}/Lahjio-50-Saudi-Phrases-*.pdf (10 pages, A5 shape: big on a phone, prints well on A4)
//   + IG-Post_Free-PDF.png (1080x1350 announcement). Printed by Remotion's headless Chrome so Bangla and Arabic are shaped correctly.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {DAYS} from '../src/pdf/phrases50.mjs';

const base = 'node_modules/.remotion/chrome-headless-shell';
const chrome = process.env.REMOTION_BROWSER ?? fs.readdirSync(base, {recursive: true}).map((f) => path.join(base, f)).find((f) => /chrome-headless-shell(\.exe)?$/.test(f) && fs.statSync(f).isFile());
const W = 720, H = 1018;
const BN = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const font = (fam, file, w, range = '') => `@font-face{font-family:${fam};src:url(${pathToFileURL(path.resolve('public/fonts/' + file + '.woff2'))});font-weight:${w};${range}}`;
const LOGO = fs.readFileSync('public/logo.svg', 'utf8');

const css = `
${font('Bric', 'BricolageGrotesque-var-latin', '200 800')}
${[500, 600, 700].map((w) => font('Hind', `HindSiliguri-${w}-bengali`, w)).join('\n')}
${[600, 700].map((w) => font('Naskh', `NotoNaskhArabic-${w}-arabic`, w)).join('\n')}
@page{size:${W}px ${H}px;margin:0}
*{box-sizing:border-box;margin:0;-webkit-print-color-adjust:exact}
body{font-family:Bric,Hind,Naskh;color:#13102b;font-weight:600}
a{color:inherit;text-decoration:none}
.p{width:${W}px;height:${H}px;position:relative;overflow:hidden;page-break-after:always;break-after:page;background:#f6f4ef;padding:44px 48px 0;display:flex;flex-direction:column}
.p:last-child{page-break-after:auto;break-after:auto}
.ind{background:#5145e5;color:#fff}
.logo{display:flex;align-items:center;gap:12px;font-size:32px;font-weight:700;letter-spacing:-.02em}
.logo svg{width:46px;height:46px;display:block}
.dot{color:#5145e5}.ind .dot{color:#c8f26d}
.ar{font-family:Naskh;direction:rtl;font-weight:600}
.mark{background:#c8f26d;color:#13102b;border-radius:14px;padding:0 14px;display:inline-block}
.top{display:flex;justify-content:space-between;align-items:center}
.day{font-size:24px;font-weight:700;background:#eeecff;color:#3b30c4;border-radius:99px;padding:6px 22px}
h2{font-size:46px;line-height:1.2;margin:18px 0 16px}
.rows{flex:1;display:flex;flex-direction:column;gap:10px}
.r{flex:1;max-height:96px;background:#fff;border:2px solid #e9e5dd;border-radius:20px;display:flex;align-items:center;padding:0 20px 0 14px;gap:16px}
.n{width:46px;height:46px;border-radius:14px;background:#eeecff;color:#3b30c4;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tr{font-size:32px;font-weight:700;line-height:1.18;color:#3b30c4}
.me{font-size:22px;line-height:1.3;color:#13102b}
.g{flex:1;min-width:0}
.r .ar{font-size:26px;color:#6e6a80;white-space:nowrap}
.me .ar{font-size:23px!important;line-height:1.2}
.box{width:30px;height:30px;border:3px solid #c9c4dd;border-radius:9px;flex-shrink:0}
.mis{background:#13102b;color:#fff;border-radius:22px;padding:14px 24px 16px;margin-top:14px;font-size:24px;line-height:1.35}
.mis b{color:#c8f26d;font-weight:700}
.foot{height:62px;display:flex;align-items:center;justify-content:space-between;font-size:20px;color:#6e6a80;flex-shrink:0}
.foot a{color:#3b30c4;font-weight:700}
.card{background:#fff;border:2px solid #e9e5dd;border-radius:24px;padding:20px 26px 22px}
.btn{display:inline-block;background:#c8f26d;color:#13102b;border-radius:99px;font-size:36px;font-weight:800;padding:18px 44px}
`;
const logo = `<div class="logo">${LOGO}<span>lahjio<span class="dot">.</span></span></div>`;

const doc = (lang) => {
  const k = lang === 'bn' ? 0 : 1;
  const t = (b, e) => (k ? e : b);
  const n = (x) => (k ? String(x) : BN(x));
  const url = 'https://lahjio.com';
  const preview = [DAYS[2].rows[0], DAYS[1].rows[2], DAYS[1].rows[6]];
  const cover = `<section class="p ind">
    <div class="top">${logo}<span class="day" style="background:#13102b;color:#c8f26d">${t('ফ্রি PDF', 'Free PDF')}</span></div>
    <div style="font-size:250px;font-weight:800;line-height:1;color:#c8f26d;margin-top:${t(28, 52)}px;letter-spacing:-.04em">${n(50)}</div>
    <div style="font-size:${t(76, 74)}px;font-weight:700;line-height:1.16;margin-top:6px">${t('সৌদি আরবি<br>কথা', 'Saudi Arabic<br>phrases')}</div>
    <div style="font-size:38px;line-height:1.3;margin-top:14px;color:#dcd8ff">${t('সৌদিতে তোমার প্রথম সপ্তাহের জন্য', 'for your first week in Saudi')}</div>
    <div style="display:flex;flex-direction:column;gap:14px;margin-top:${t(26, 40)}px">
      ${preview.map((r, i) => `<div style="align-self:${i === 1 ? 'flex-end' : 'flex-start'};background:${i === 1 ? '#c8f26d' : '#fff'};color:#13102b;border-radius:24px;border-bottom-${i === 1 ? 'right' : 'left'}-radius:6px;padding:8px 26px 12px"><span style="font-size:36px;font-weight:700">${r[1 + k]}</span> <span style="font-size:24px;color:#4a4660">= ${r[3 + k]}</span></div>`).join('')}
    </div>
    <div style="position:absolute;left:48px;right:48px;bottom:40px;display:flex;justify-content:space-between;font-size:26px"><span>${t('৭ দিন · প্রতিদিন ৭-৮টা কথা', '7 days · 7 or 8 phrases a day')}</span><a href="${url}" style="color:#c8f26d;font-weight:800">lahjio.com</a></div>
  </section>`;
  const steps = t(
    [['প্রতিদিন একটা পাতা', 'একবারে সব মুখস্থ করতে যেয়ো না। ৭-৮টা কথাই যথেষ্ট।'], ['জোরে জোরে পড়ো', 'বড় লেখাটা আরবি কথার উচ্চারণ। ৩ বার জোরে বলো।'], ['কাজে লাগাও, তারপর টিক দাও', 'সত্যি কাউকে বললে পাশের ঘরে টিক দাও।']],
    [['One page a day', "7 or 8 phrases a day is enough."], ['Read it out loud', 'The big text is how to say it. Say it 3 times.'], ['Use it, then tick it', 'Said it to a real person? Tick the box.']],
  );
  const sounds = t(
    [['খ (خ)', 'খালাস', 'গলা থেকে, একটু ঘষে'], ['গ (غ)', 'আবগা', 'গলার ভেতর থেকে, গার্গলের মতো'], ["' বা আ (ع)", "তা'বান", 'গলা একটু চেপে ধরে'], ['হ (ح)', 'সাবাহ', 'চশমার কাচে ভাপ দেওয়ার মতো']],
    [['kh (خ)', 'khalas', 'like the ch in Scottish "loch"'], ['gh (غ)', 'abgha', 'from the throat, like gargling'], ["' (ع)", "ta'baan", 'a short stop in the throat'], ['aa, ee, oo', 'yameen', 'double letter = longer sound']],
  );
  const how = `<section class="p">
    <div class="top">${logo}<span class="day">${t('শুরুর আগে', 'Before you start')}</span></div>
    <h2>${t('কীভাবে <span class="mark">ব্যবহার করবে</span>', 'How to <span class="mark">use this</span>')}</h2>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${steps.map(([a, b], i) => `<div class="card" style="padding:15px 24px 17px;display:flex;gap:20px;align-items:center"><div class="n" style="width:60px;height:60px;font-size:32px;background:#5145e5;color:#fff;border-radius:18px">${n(i + 1)}</div><div><div style="font-size:29px;font-weight:700;line-height:1.25">${a}</div><div style="font-size:22px;line-height:1.35;color:#4a4660">${b}</div></div></div>`).join('')}
    </div>
    <div style="font-size:32px;font-weight:700;margin:20px 0 8px">${t('৪টা আওয়াজ', '4 sounds to know')}</div>
    <div class="card" style="padding:10px 26px">
      ${sounds.map(([a, w, d], i) => `<div style="display:flex;align-items:center;gap:16px;padding:7px 0;${i ? 'border-top:2px solid #e9e5dd' : ''}"><b style="width:128px;font-size:26px;color:#3b30c4;flex-shrink:0">${a}</b><b style="width:98px;font-size:24px;flex-shrink:0">${w}</b><span style="font-size:20px;line-height:1.3;color:#4a4660;white-space:nowrap">${d}</span></div>`).join('')}
    </div>
    <div class="mis" style="font-size:22px"><b>${t('মেয়েদের সাথে কথা বললে:', 'Talking to a woman?')}</b> ${t('শেষের "-আক" হয়ে যায় "-ইক"। ইসমাক → ইসমিক, ইন্দাক → ইন্দিক।', 'The ending "-ak" becomes "-ik": ismak → ismik, \'indak → \'indik.')}</div>
    <div style="flex:1"></div>
    <div class="foot"><span>${t('৫০টা সৌদি আরবি কথা', '50 Saudi Arabic phrases')}</span><a href="${url}">lahjio.com</a></div>
  </section>`;
  let c = 0;
  const days = DAYS.map((d, i) => `<section class="p">
    <div class="top">${logo}<span class="day">${t(`দিন ${n(i + 1)} / ${n(7)}`, `Day ${i + 1} of 7`)}</span></div>
    <h2><span class="mark">${d.title[k]}</span></h2>
    <div class="rows">${d.rows.map((r) => {
    const long = Math.max(...[r[1], r[2]].map((x) => x.length)) > 19; // long phrase: the Arabic goes on the second line
    const ar = `<span class="ar">${r[0]}</span>`;
    return `<div class="r"><div class="n">${n(++c)}</div><div class="g"><div class="tr" style="white-space:nowrap">${r[1 + k]}</div><div class="me" ${long ? 'style="display:flex;justify-content:space-between;align-items:center"' : ''}><span>${r[3 + k]}</span>${long ? ar : ''}</div></div>${long ? '' : ar}<div class="box"></div></div>`;
  }).join('')}</div>
    <div class="mis"><b>${t('আজকের কাজ:', "Today's mission:")}</b> ${d.mission[k]}</div>
    <div class="foot"><span>${t('শুনে শুনে শেখো, ফ্রি', 'Learn with audio, free')}</span><a href="${url}">lahjio.com</a></div>
  </section>`).join('');
  const feats = t(['ছোট ছোট অডিও পাঠ, প্রতিটা শব্দ শুনে শেখা যায়', '২,৬০০+ শব্দ ও কথা', 'কাজ অনুযায়ী ১৩টা জব প্যাক', 'দিনে মাত্র ৫ মিনিট, এখন সব কোর্স ফ্রি'], ['Short lessons, with audio for every word', '2,600+ words and phrases', '13 job packs for the work you do', '5 minutes a day, all courses free for now']);
  const end = `<section class="p ind">
    ${logo}
    <div style="font-size:${t(62, 64)}px;font-weight:700;line-height:1.2;margin-top:70px">${t('৫০টা শেষ!<br><span style="color:#c8f26d">এবার আরও শেখো,<br>শুনে শুনে</span>', '50 done!<br><span style="color:#c8f26d">Now learn more,<br>with audio</span>')}</div>
    <div style="display:flex;flex-direction:column;gap:14px;margin-top:36px">
      ${feats.map((f) => `<div style="display:flex;gap:18px;align-items:center;background:#fff;color:#13102b;border-radius:22px;padding:16px 24px;font-size:26px;line-height:1.3"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#5145e5" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="M4 12.5l5 5L20 6.5"/></svg>${f}</div>`).join('')}
    </div>
    <div style="text-align:center;margin-top:44px"><a class="btn" href="${url}">${t('ফ্রি শুরু করো: lahjio.com', 'Start free: lahjio.com')}</a></div>
    <div style="position:absolute;left:48px;right:48px;bottom:42px;text-align:center;font-size:25px;line-height:1.45;color:#dcd8ff">${t('নতুন আসা বন্ধুকে এই PDF-টা পাঠিয়ে দাও', 'Send this PDF to a friend who just arrived')}<br>Instagram: ${t('@lahjiobn', '@lahjioapp')}</div>
  </section>`;
  const head = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t('৫০টা সৌদি আরবি কথা | Lahjio', '50 Saudi Arabic Phrases for Your First Week | Lahjio')}</title><style>${css}</style>`;
  // Instagram announcement: the cover + one page behind it
  const post = `${head}<body style="width:1080px;height:1350px;background:#f6f4ef;position:relative;overflow:hidden">
    <div style="position:absolute;left:76px;top:62px;transform:scale(1.4);transform-origin:0 0">${logo}</div>
    <span class="day" style="position:absolute;right:76px;top:68px;font-size:32px">${t('একদম ফ্রি', 'Totally free')}</span>
    <div style="position:absolute;top:158px;left:0;right:0;text-align:center;font-size:${t(74, 74)}px;font-weight:700;line-height:1.22">${t('সৌদিতে নতুন?<br><span class="mark">এই PDF-টা তোমার জন্য</span>', 'New in Saudi?<br><span class="mark">This PDF is for you</span>')}</div>
    <div style="position:absolute;left:470px;top:410px;transform:rotate(7deg) scale(.68);transform-origin:0 0;border-radius:30px;overflow:hidden;box-shadow:0 20px 60px rgba(19,16,43,.22)">${days.split('</section>')[2]}</section></div>
    <div style="position:absolute;left:120px;top:400px;transform:rotate(-4deg) scale(.72);transform-origin:0 0;border-radius:30px;overflow:hidden;box-shadow:0 24px 70px rgba(19,16,43,.35)">${cover}</div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:190px;background:#13102b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><div style="font-size:52px;font-weight:700">${t('কমেন্টে লেখো <span style="color:#c8f26d">PDF</span>', 'Comment <span style="color:#c8f26d">PDF</span> to get it')}</div><div style="font-size:30px;color:#dcd8ff">lahjio.com · ${t('@lahjiobn', '@lahjioapp')}</div></div>
  </body></html>`;
  return {pdf: `${head}<body>${cover}${how}${days}${end}</body></html>`, post};
};

const run = (args) => execFileSync(chrome, ['--headless', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', ...args], {stdio: 'ignore'});
fs.mkdirSync('out/qa/pdf', {recursive: true});
for (const [lang, L] of [['bn', 'Bangla'], ['en', 'English']]) {
  const dir = path.resolve('out/free-pdf', L.toLowerCase());
  fs.mkdirSync(dir, {recursive: true});
  const {pdf, post} = doc(lang);
  const a = path.resolve(`out/qa/pdf/${lang}.html`), b = path.resolve(`out/qa/pdf/${lang}-post.html`);
  fs.writeFileSync(a, pdf);
  fs.writeFileSync(b, post);
  const out = path.join(dir, `Lahjio-50-Saudi-Phrases-${L}.pdf`);
  run([`--print-to-pdf=${out}`, '--no-pdf-header-footer', String(pathToFileURL(a))]);
  run([`--screenshot=${path.join(dir, 'IG-Post_Free-PDF.png')}`, '--window-size=1080,1350', '--hide-scrollbars', String(pathToFileURL(b))]);
  const raw = fs.readFileSync(out).toString('latin1');
  console.log(L, Math.round(raw.length / 1024) + ' KB', (raw.match(/\/Type\s*\/Page\b/g) || []).length + ' pages', (raw.match(/\/URI \(/g) || []).length + ' links');
}
