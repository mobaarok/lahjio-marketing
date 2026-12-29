// Shared bits for printed Lahjio pages (PDFs and posters): fonts, base CSS, logo, QR code, headless-Chrome printing.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import qrcode from 'qrcode-generator';

const font = (fam, file, w) => `@font-face{font-family:${fam};src:url(${pathToFileURL(path.resolve('public/fonts/' + file + '.woff2'))});font-weight:${w}}`;
export const baseCss = (W, H) => `
${font('Bric', 'BricolageGrotesque-var-latin', '200 800')}
${[500, 600, 700].map((w) => font('Hind', `HindSiliguri-${w}-bengali`, w)).join('\n')}
${[600, 700].map((w) => font('Naskh', `NotoNaskhArabic-${w}-arabic`, w)).join('\n')}
@page{size:${W} ${H};margin:0}
*{box-sizing:border-box;margin:0;-webkit-print-color-adjust:exact}
body{font-family:Bric,Hind,Naskh;color:#13102b;font-weight:600}
a{color:inherit;text-decoration:none}
.p{width:${W};height:${H};position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.p:last-child{break-after:auto}
.logo{display:flex;align-items:center;gap:12px;font-size:32px;font-weight:700;letter-spacing:-.02em}
.logo svg{width:46px;height:46px;display:block}
.dot{color:#5145e5}.ind .dot{color:#c8f26d}
.ar{font-family:Naskh;direction:rtl;font-weight:600;white-space:nowrap}
.mark{background:#c8f26d;color:#13102b;border-radius:14px;padding:0 14px;display:inline-block}
`;
export const logo = `<div class="logo">${fs.readFileSync('public/logo.svg', 'utf8')}<span>lahjio<span class="dot">.</span></span></div>`;
export const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// QR code as SVG: dark modules on white, with the 4-module quiet zone scanners need. Level Q survives some dirt and folds.
export const qr = (url, size, level = 'Q') => {
  const q = qrcode(0, level);
  q.addData(url);
  q.make();
  const n = q.getModuleCount();
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" style="display:block"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#13102b"/></svg>`;
};

const base = 'node_modules/.remotion/chrome-headless-shell';
const chrome = () => process.env.REMOTION_BROWSER ?? fs.readdirSync(base, {recursive: true}).map((f) => path.join(base, f)).find((f) => /chrome-headless-shell(\.exe)?$/.test(f) && fs.statSync(f).isFile());
export const printPdf = (html, htmlFile, pdf) => {
  fs.mkdirSync(path.dirname(htmlFile), {recursive: true});
  fs.mkdirSync(path.dirname(pdf), {recursive: true});
  fs.writeFileSync(htmlFile, html);
  execFileSync(chrome(), ['--headless', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', `--print-to-pdf=${path.resolve(pdf)}`, '--no-pdf-header-footer', String(pathToFileURL(path.resolve(htmlFile)))], {stdio: 'ignore'});
  const raw = fs.readFileSync(pdf).toString('latin1');
  console.log(pdf, Math.round(raw.length / 1024) + ' KB', (raw.match(/\/Type\s*\/Page\b/g) || []).length + ' page(s)', (raw.match(/\/URI \(/g) || []).length + ' links');
};

// ── "Phrase guide" design (driver PDF, before-you-fly PDF): 720x1018 pages, 6 phrases a page, say/hear icons ──
export const icon = (d, size, color, w = 2.4) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:block">${d}</svg>`;
const MOUTH = '<path d="M3 4h18v13H11l-6 4v-4H3z"/><path d="M7.500 8.500h9M7.500 12.500h5"/>';
const EAR = '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><path d="M3 15h3v6H4.5A1.5 1.5 0 0 1 3 19.5z"/><path d="M21 15h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z"/>'; // headphones
export const CHECK = '<path d="M4 12.5l5 5L20 6.5"/>';

export const guideCss = `${baseCss('720px', '1018px')}
.p{background:#f6f4ef;padding:44px 48px 0}
.ind{background:#5145e5;color:#fff}
.top{display:flex;justify-content:space-between;align-items:center}
.tag{font-size:24px;font-weight:700;background:#eeecff;color:#3b30c4;border-radius:99px;padding:6px 22px}
h2{font-size:44px;line-height:1.2;margin:18px 0 12px}
.key{display:flex;gap:26px;font-size:21px;color:#4a4660;margin-bottom:12px}.key span{display:flex;align-items:center;gap:9px}
.rows{flex:1;display:flex;flex-direction:column;gap:10px}
.r{flex:1;background:#fff;border:2px solid #e9e5dd;border-radius:20px;display:flex;align-items:center;padding:0 22px 0 16px;gap:18px}
.w{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.k{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center}
.say{background:#c8f26d}.hear{background:#ffd9cd}
.g{flex:1;min-width:0}
.tr{font-size:32px;font-weight:700;line-height:1.2;color:#3b30c4;white-space:nowrap}
.me{font-size:23px;line-height:1.35;display:flex;justify-content:space-between;align-items:center;gap:12px}
.me .ar{font-size:25px;color:#6e6a80;line-height:1.3}
.mis{background:#13102b;color:#fff;border-radius:22px;padding:14px 24px 16px;margin-top:14px;font-size:23px;line-height:1.35}
.mis b{color:#c8f26d;font-weight:700}
.foot{height:60px;display:flex;align-items:center;justify-content:space-between;font-size:20px;color:#6e6a80;flex-shrink:0}
.foot a{color:#3b30c4;font-weight:700}
.num{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;flex:1}
.num div{background:#fff;border:2px solid #e9e5dd;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.num b{font-size:46px;font-weight:800;line-height:1.05}
`;
export const guideFoot = (lang, url) => `<div class="foot"><span>${lang === 'bn' ? 'শুনে শুনে শেখো, ফ্রি' : 'Learn with audio, free'}</span><a href="${url}">lahjio.com</a></div>`;
const chip = (who, big) => `<i class="${big ? 'w' : 'k'} ${who}">${icon(who === 'say' ? MOUTH : EAR, big ? 30 : 20, '#13102b')}</i>`;
// from = number of the first phrase page, total = number shown after the slash
export const phrasePages = (PAGES, lang, {foot, total, from = 1}) => {
  const k = lang === 'bn' ? 0 : 1;
  const t = (b, e) => (k ? e : b);
  const n = (x) => (k ? String(x) : bnNum(x));
  return PAGES.map((p, i) => `<section class="p">
    <div class="top">${logo}<span class="tag">${n(i + from)} / ${n(total)}</span></div>
    <h2><span class="mark">${p.title[k]}</span></h2>
    <div class="key"><span>${chip('say')}${t('তুমি বলবে', 'You say')}</span><span>${chip('hear')}${t('তুমি শুনবে', 'You hear')}</span></div>
    <div class="rows">${p.rows.map((r) => `<div class="r">${chip(r[0], true)}<div class="g"><div class="tr">${r[2 + k]}</div><div class="me"><span>${r[4 + k]}</span><span class="ar">${[r[1]].flat()[k] ?? r[1]}</span></div></div></div>`).join('')}</div>
    <div class="mis"><b>${p.tip[k][0]}</b> ${p.tip[k][1]}</div>${foot}
  </section>`).join('');
};
export const screenshot = (html, htmlFile, png, w, h) => {
  fs.mkdirSync(path.dirname(png), {recursive: true});
  fs.writeFileSync(htmlFile, html);
  execFileSync(chrome(), ['--headless', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=4000', `--screenshot=${path.resolve(png)}`, `--window-size=${w},${h}`, '--hide-scrollbars', String(pathToFileURL(path.resolve(htmlFile)))], {stdio: 'ignore'});
};
