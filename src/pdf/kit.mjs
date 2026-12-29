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
