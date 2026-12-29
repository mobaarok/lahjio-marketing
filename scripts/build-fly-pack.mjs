// "Before you fly" pack, Bangla + English: node scripts/build-fly-pack.mjs
// → out/fly-pack/{bangla,english}/Lahjio-Before-You-Fly-*.pdf (10 pages) · Lahjio-First-Day-Sheet-A4-*.pdf (1 page, to carry or hand out)
//   · IG-Post_Before-You-Fly.png (1080x1350)
import {PAGES, CHECK as LIST, EMERGENCY, SHEET} from '../src/pdf/fly.mjs';
import {baseCss, logo, bnNum, qr, printPdf, screenshot, icon, CHECK, guideCss, phrasePages, guideFoot} from '../src/pdf/kit.mjs';

const URL_ = (l, src) => `https://lahjio.com/${l}/blog/50-phrases-before-flying/?utm_source=${src}`; // opened in a browser and checked 2026-12-29
const plane = `<svg width="624" height="270" viewBox="0 0 624 270" style="display:block">
  <g fill="#6d62ee"><rect x="0" y="52" width="130" height="26" rx="13"/><rect x="42" y="32" width="70" height="40" rx="20"/><rect x="470" y="226" width="150" height="26" rx="13"/><rect x="508" y="206" width="76" height="40" rx="20"/></g>
  <path d="M0 246 Q120 250 196 206" fill="none" stroke="#c8f26d" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 18"/>
  <g transform="rotate(-12 330 140)">
    <path d="M150 150 L106 62 H146 L206 128 Z" fill="#c8f26d"/>
    <path d="M330 118 L268 34 H306 L402 118 Z" fill="#a9d44b"/>
    <path d="M150 118 H470 Q540 120 556 152 Q540 180 470 180 H196 Q152 176 150 118 Z" fill="#fff"/>
    <path d="M150 118 H470 Q505 119 528 130 H151 Z" fill="#c8f26d"/>
    <path d="M488 134 H531 Q541 140 547 148 H488 Z" fill="#13102b"/>
    <g fill="#13102b">${[216, 250, 284, 318, 352, 386, 420, 454].map((x) => `<rect x="${x}" y="138" width="17" height="19" rx="7"/>`).join('')}</g>
    <path d="M336 160 L246 252 H292 L426 160 Z" fill="#c8f26d"/>
  </g>
</svg>`;
const css = `${guideCss}
.ck{flex:1;display:flex;align-items:center;gap:20px;background:#fff;border:2px solid #e9e5dd;border-radius:20px;padding:0 22px}
.bx{width:46px;height:46px;border:4px solid #5145e5;border-radius:13px;flex-shrink:0}
.sos{display:flex;align-items:center;gap:20px;background:#fff;border:2px solid #e9e5dd;border-radius:20px;padding:9px 22px;font-size:26px;line-height:1.3}
.sos b{font-size:42px;font-weight:800;color:#3b30c4;width:96px;flex-shrink:0;line-height:1.15}
.ln{display:flex;align-items:flex-end;gap:14px;font-size:24px;flex:1}.ln i{flex:1;border-bottom:3px dotted #a9a3c9;margin-bottom:7px}
`;
const T = (lang) => {
  const k = lang === 'bn' ? 0 : 1;
  return {k, t: (b, e) => (k ? e : b), n: (x) => (k ? String(x) : bnNum(x))};
};
const BLANKS = [['কোম্পানি', 'Company'], ['ড্রাইভার', 'Driver'], ['থাকার ঠিকানা', 'Housing address'], ['দূতাবাস', 'Embassy']];

const parts = (lang) => {
  const {k, t, n} = T(lang);
  const url = URL_(lang, 'fly-pdf');
  const foot = guideFoot(lang, url);
  const total = PAGES.length + 2;
  const count = PAGES.reduce((a, p) => a + p.rows.length, 0);
  const cover = `<section class="p ind">
    <div class="top">${logo}<span class="tag" style="background:#13102b;color:#c8f26d">${t('ফ্রি PDF', 'Free PDF')}</span></div>
    <div style="font-size:${t(80, 82)}px;font-weight:700;line-height:1.14;margin-top:44px">${t('সৌদি যাওয়ার<br><span style="color:#c8f26d">আগে শেখো</span>', 'Before you fly<br><span style="color:#c8f26d">to Saudi</span>')}</div>
    <div style="font-size:34px;line-height:1.35;margin-top:18px;color:#dcd8ff">${t(`${n(count)}টা আরবি কথা, ব্যাগের চেকলিস্ট<br>আর জরুরি নম্বর`, `${count} Arabic phrases, a checklist<br>and the emergency numbers`)}</div>
    <div style="margin-top:22px">${plane}</div>
    <div style="display:flex;flex-direction:column;gap:12px;margin-top:20px">
      ${[PAGES[5].rows[0], PAGES[2].rows[0]].map((r, i) => `<div style="align-self:${i ? 'flex-end' : 'flex-start'};background:${i ? '#c8f26d' : '#fff'};color:#13102b;border-radius:24px;padding:8px 26px 12px;white-space:nowrap"><span style="font-size:${t(34, 31)}px;font-weight:700">${r[2 + k]}</span> <span style="font-size:${t(24, 22)}px;color:#4a4660">= ${r[4 + k]}</span></div>`).join('')}
    </div>
    <div style="position:absolute;left:48px;right:48px;bottom:40px;display:flex;justify-content:space-between;font-size:25px"><span>${t('এয়ারপোর্ট · সিম · ট্যাক্সি · কাজ', 'Airport · SIM · taxi · work')}</span><a href="${url}" style="color:#c8f26d;font-weight:800">lahjio.com</a></div>
  </section>`;
  const check = `<section class="p">
    <div class="top">${logo}<span class="tag">${n(1)} / ${n(total)}</span></div>
    <h2><span class="mark">${t('বাড়ি ছাড়ার আগে', 'Before you leave home')}</span></h2>
    <div class="rows">${LIST.map((c) => `<div class="ck"><div class="bx"></div><div><div style="font-size:29px;font-weight:700;line-height:1.25">${c[k][0]}</div><div style="font-size:21px;line-height:1.35;color:#4a4660">${c[k][1]}</div></div></div>`).join('')}</div>
    <div class="mis"><b>${t('নিয়ম বদলায়।', 'Rules change.')}</b> ${t('যাওয়ার আগে এজেন্সি বা BMET অফিসে একবার জেনে নাও।', 'Check with your agency or the embassy before you travel.')}</div>${foot}
  </section>`;
  const pages = phrasePages(PAGES, lang, {foot, total, from: 2});
  const sos = `<section class="p">
    <div class="top">${logo}<span class="tag">${n(total)} / ${n(total)}</span></div>
    <h2><span class="mark">${t('জরুরি নম্বর', 'Emergency numbers')}</span></h2>
    <div style="display:flex;flex-direction:column;gap:10px">${EMERGENCY.map(([a, x]) => `<div class="sos"><b>${a}</b><span>${x[k]}</span></div>`).join('')}</div>
    <div style="font-size:32px;font-weight:700;margin:22px 0 10px">${t('নিজের নম্বরগুলো লেখো', 'Write your own numbers')}</div>
    <div style="flex:1;background:#fff;border:2px solid #e9e5dd;border-radius:24px;padding:8px 26px 22px;display:flex;flex-direction:column">${BLANKS.map((b) => `<div class="ln"><span>${b[k]}</span><i></i></div>`).join('')}</div>
    <div class="mis"><b>${t('বিপদে পড়লে বলো:', 'In trouble, say:')}</b> ${t('"সাইদনি!" মানে "আমাকে সাহায্য করুন!"', '"sa\'idni!" It means "Help me!"')}</div>${foot}
  </section>`;
  const feats = t(['এয়ারপোর্ট থেকে কাজের প্রথম দিন: অডিওসহ ৫০টা কথা', '"সাত দিনে সৌদি আরবি" কোর্স, ফ্রি', 'দিনে মাত্র ৫ মিনিট, ফোনেই'], ['50 phrases with audio, airport to first day', 'A free 7-day survival course', '5 minutes a day, on your phone']);
  const end = `<section class="p ind">${logo}
    <div style="font-size:${t(56, 58)}px;font-weight:700;line-height:1.2;margin-top:32px">${t('প্লেনে ওঠার আগে<br><span style="color:#c8f26d">শুনে শুনে শেখো</span>', 'Learn them with audio<br><span style="color:#c8f26d">before you fly</span>')}</div>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px">${feats.map((f) => `<div style="display:flex;gap:18px;align-items:center;background:#fff;color:#13102b;border-radius:22px;padding:14px 24px;font-size:${t(24, 26)}px;line-height:1.3">${icon(CHECK, 32, '#5145e5', 3.4)}${f}</div>`).join('')}</div>
    <div style="display:flex;align-items:center;gap:30px;margin-top:24px;background:#13102b;border-radius:30px;padding:22px 26px">
      <a href="${url}" style="background:#fff;border-radius:18px;overflow:hidden;flex-shrink:0">${qr(url, 250, 'M')}</a>
      <div style="font-size:27px;line-height:1.4"><div>${t('ফোনে পড়ছ? নিচের বোতামে চাপ দাও।', 'Reading on a phone? Tap the button below.')}</div><div style="margin-top:14px;color:#dcd8ff">${t('কাগজে পড়ছ? ক্যামেরা দিয়ে QR স্ক্যান করো।', 'Reading on paper? Scan the QR with your camera.')}</div></div>
    </div>
    <a href="${url}" style="display:block;text-align:center;background:#c8f26d;color:#13102b;border-radius:99px;font-size:36px;font-weight:800;padding:14px;margin-top:22px">${t('ফ্রি শুরু করো: lahjio.com', 'Start free: lahjio.com')}</a>
    <div style="position:absolute;left:48px;right:48px;bottom:36px;text-align:center;font-size:24px;color:#dcd8ff">${t('যে সৌদি যাচ্ছে, তাকে এই PDF-টা পাঠাও', 'Send this PDF to someone who is about to fly')}</div>
  </section>`;
  return {cover, check, pages, sos, end};
};
const head = (lang, title, style) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${title}</title><style>${style}</style>`;

const sheetCss = `${baseCss('210mm', '297mm')}
.p{background:#fff;padding:10mm;gap:4mm}
.ind{background:#5145e5;color:#fff;border-radius:6mm;padding:5mm 7mm 6mm}
.grid{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,1fr);gap:2.500mm}
.c{border:.5mm solid #d9d4ea;border-radius:4mm;padding:0 4mm;display:flex;flex-direction:column;justify-content:center}
.en .tr{font-size:24px!important}
.c .tr{font-size:26px;font-weight:700;line-height:1.2;color:#3b30c4;white-space:nowrap}
.c .me{font-size:18px;line-height:1.35;display:flex;justify-content:space-between;align-items:center;white-space:nowrap}
.c .ar{font-size:18px;color:#6e6a80;line-height:1.3}
.two{display:grid;grid-template-columns:1.25fr 1fr;gap:4mm}
.b{border:.5mm solid #d9d4ea;border-radius:4mm;padding:3.500mm 5mm 4mm}
.b h3{font-size:21px;line-height:1.3;margin-bottom:1mm}
.ln{display:flex;align-items:flex-end;gap:3mm;font-size:17px;height:9mm}.ln i{flex:1;border-bottom:.5mm dotted #8f89b3;margin-bottom:1.500mm}
.so{display:flex;align-items:center;gap:3mm;font-size:16px;line-height:1.25;min-height:9mm}.so b{font-size:24px;font-weight:800;color:#3b30c4;width:14mm;flex-shrink:0}
.cta{background:#13102b;color:#fff;border-radius:6mm;padding:4mm;display:flex;align-items:center;gap:6mm}
`;
const sheet = (lang) => {
  const {k, t} = T(lang);
  const rows = SHEET(lang).map(([p, r]) => PAGES[p].rows[r]);
  const short = (s) => s.replace(/ \(.*\)$/, ''); // the notes in brackets don't fit the small cards
  return `${head(lang, t('সৌদিতে প্রথম দিন | Lahjio', 'Your First Day in Saudi | Lahjio'), sheetCss)}<body class="${lang}"><section class="p">
    <div class="ind"><div style="display:flex;justify-content:space-between;align-items:center">${logo}<span style="font-size:20px;background:#13102b;color:#c8f26d;border-radius:99px;padding:4px 18px;font-weight:700">${t('পাসপোর্টের সাথে রাখো', 'Keep it with your passport')}</span></div>
      <div style="font-size:46px;font-weight:700;line-height:1.2;margin-top:2mm">${t('সৌদিতে প্রথম দিন: <span style="color:#c8f26d">১২টা কথা</span>', 'First day in Saudi: <span style="color:#c8f26d">12 phrases</span>')}</div></div>
    <div class="grid">${rows.map((r) => `<div class="c"><div class="tr">${r[2 + k]}</div><div class="me"><span>${short(r[4 + k])}</span><span class="ar">${[r[1]].flat()[k] ?? r[1]}</span></div></div>`).join('')}</div>
    <div class="two"><div class="b"><h3>${t('আমার নম্বর আর ঠিকানা', 'My numbers and address')}</h3>${BLANKS.map((b) => `<div class="ln"><span>${b[k]}</span><i></i></div>`).join('')}</div>
      <div class="b"><h3>${t('জরুরি নম্বর', 'Emergency numbers')}</h3>${EMERGENCY.map(([a, x]) => `<div class="so"><b>${a}</b><span>${x[k]}</span></div>`).join('')}</div></div>
    <div class="cta"><div style="background:#fff;border-radius:3mm;overflow:hidden;flex-shrink:0">${qr(URL_(lang, 'fly-sheet'), '43mm', 'M')}</div>
      <div style="flex:1"><div style="font-size:27px;font-weight:700;line-height:1.25">${t('স্ক্যান করো,<br>শুনে শুনে শেখো', 'Scan it and learn<br>with audio')}</div><div style="font-size:36px;font-weight:800;color:#c8f26d;line-height:1.15;margin-top:2mm">lahjio.com</div></div>
      <div style="width:58mm;height:40mm;border:.6mm dashed #8f89b3;border-radius:3mm;background:#fff;color:#6e6a80;font-size:15px;text-align:center;padding-top:2mm">${t('এজেন্সির নাম ও সিল', 'Agency name and stamp')}</div></div>
  </section></body></html>`;
};

for (const [lang, L] of [['bn', 'Bangla'], ['en', 'English']]) {
  const {t} = T(lang);
  const dir = `out/fly-pack/${L.toLowerCase()}`;
  const {cover, check, pages, sos, end} = parts(lang);
  const h = head(lang, t('সৌদি যাওয়ার আগে | Lahjio', 'Before You Fly to Saudi | Lahjio'), css);
  printPdf(`${h}<body>${cover}${check}${pages}${sos}${end}</body></html>`, `out/qa/pdf/fly-${lang}.html`, `${dir}/Lahjio-Before-You-Fly-${L}.pdf`);
  printPdf(sheet(lang), `out/qa/pdf/fly-sheet-${lang}.html`, `${dir}/Lahjio-First-Day-Sheet-A4-${L}.pdf`);
  screenshot(`${h}<body style="width:1080px;height:1350px;background:#f6f4ef;position:relative;overflow:hidden">
    <div style="position:absolute;left:76px;top:62px;transform:scale(1.4);transform-origin:0 0">${logo}</div>
    <span class="tag" style="position:absolute;right:76px;top:66px;font-size:32px">${t('একদম ফ্রি', 'Totally free')}</span>
    <div style="position:absolute;top:158px;left:0;right:0;text-align:center;font-size:74px;font-weight:700;line-height:1.22">${t('সৌদি যাচ্ছ?<br><span class="mark">আগে এটা পড়ে নাও</span>', 'Flying to Saudi?<br><span class="mark">Read this first</span>')}</div>
    <div style="position:absolute;left:480px;top:410px;transform:rotate(7deg) scale(.68);transform-origin:0 0;border-radius:30px;overflow:hidden;box-shadow:0 20px 60px rgba(19,16,43,.22)">${check}</div>
    <div style="position:absolute;left:120px;top:400px;transform:rotate(-4deg) scale(.72);transform-origin:0 0;border-radius:30px;overflow:hidden;box-shadow:0 24px 70px rgba(19,16,43,.35)">${cover}</div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:190px;background:#13102b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><div style="font-size:52px;font-weight:700">${t('কমেন্টে লেখো <span style="color:#c8f26d">FLY</span>', 'Comment <span style="color:#c8f26d">FLY</span> to get it')}</div><div style="font-size:30px;color:#dcd8ff">lahjio.com · ${t('@lahjiobn', '@lahjioapp')}</div></div>
  </body></html>`, `out/qa/pdf/fly-post-${lang}.html`, `${dir}/IG-Post_Before-You-Fly.png`, 1080, 1350);
}
