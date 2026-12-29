// Driver phrase PDF + A4 QR poster, Bangla + English: node scripts/build-driver-poster.mjs
// → out/driver-pdf/{bangla,english}/Lahjio-Driver-Phrases-*.pdf (9 pages, same size as the "50 phrases" PDF)
// → out/poster/{bangla,english}/Lahjio-Poster-A4-*.pdf (1 page, 10 mm white margin so any printer can print it)
import {PAGES, NUMBERS, POSTER} from '../src/pdf/driver.mjs';
import {baseCss, logo, bnNum, qr, printPdf, icon, CHECK, guideCss, phrasePages, guideFoot} from '../src/pdf/kit.mjs';

// QR and link targets. lahjio.com/en and /bn are NOT pages (404), and the home page's default language changes (English from Dec 2026), so print only /bn/... and /en/... pages checked in a browser.
// utm_* = how scans show up in Google Analytics.
const DRIVER_URL = (l) => `https://lahjio.com/${l}/blog/arabic-for-drivers/?utm_source=driver-pdf`;
const POSTER_URL = {bn: 'https://lahjio.com/bn/learn/?utm_source=poster', en: 'https://lahjio.com/en/learn/?utm_source=poster'};

const car = `<svg width="624" height="250" viewBox="0 0 624 250" style="display:block">
  <rect x="0" y="222" width="624" height="8" rx="4" fill="#3b30c4"/>
  <path d="M176 126 L226 50 Q234 38 250 38 H384 Q400 38 410 50 L466 126 Z" fill="#c8f26d"/>
  <path d="M212 122 L246 70 Q250 64 258 64 H306 V122 Z M322 64 H376 Q384 64 389 70 L428 122 H322 Z" fill="#13102b"/>
  <path d="M96 206 V156 Q96 126 128 124 L176 120 H470 Q528 124 534 160 V206 Z" fill="#c8f26d"/>
  <rect x="284" y="16" width="70" height="24" rx="7" fill="#fff"/><path d="M291 28h8m8 0h8m8 0h8m8 0h8" stroke="#13102b" stroke-width="8"/>
  <path d="M96 164h22M512 164h22" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M300 144h26" stroke="#13102b" stroke-width="6" stroke-linecap="round"/>
  <g fill="#13102b"><circle cx="190" cy="204" r="34"/><circle cx="440" cy="204" r="34"/></g><g fill="#fff"><circle cx="190" cy="204" r="13"/><circle cx="440" cy="204" r="13"/></g>
</svg>`;

const guide = (lang) => {
  const k = lang === 'bn' ? 0 : 1;
  const t = (b, e) => (k ? e : b);
  const n = (x) => (k ? String(x) : bnNum(x));
  const url = DRIVER_URL(lang);
  const total = PAGES.reduce((a, p) => a + p.rows.length, 0);
  const foot = guideFoot(lang, url);
  const cover = `<section class="p ind">
    <div class="top">${logo}<span class="tag" style="background:#13102b;color:#c8f26d">${t('ফ্রি PDF', 'Free PDF')}</span></div>
    <div style="font-size:${t(80, 78)}px;font-weight:700;line-height:1.14;margin-top:44px">${t('ড্রাইভারের<br><span style="color:#c8f26d">সৌদি আরবি</span>', 'Saudi Arabic<br><span style="color:#c8f26d">for drivers</span>')}</div>
    <div style="font-size:34px;line-height:1.35;margin-top:18px;color:#dcd8ff">${t(`${n(total)}টা কথা: যাত্রী, রাস্তা, ভাড়া,<br>গ্যারেজ আর পুলিশ`, `${total} phrases: passengers, directions,<br>fares, the garage and the police`)}</div>
    <div style="margin-top:30px">${car}</div>
    <div style="display:flex;flex-direction:column;gap:12px;margin-top:26px">
      ${[PAGES[0].rows[5], PAGES[3].rows[2]].map((r, i) => `<div style="align-self:${i ? 'flex-end' : 'flex-start'};background:${i ? '#c8f26d' : '#fff'};color:#13102b;border-radius:24px;padding:8px 26px 12px;white-space:nowrap"><span style="font-size:34px;font-weight:700">${r[2 + k]}</span> <span style="font-size:24px;color:#4a4660">= ${r[4 + k]}</span></div>`).join('')}
    </div>
    <div style="position:absolute;left:48px;right:48px;bottom:40px;display:flex;justify-content:space-between;font-size:25px"><span>${t('ট্যাক্সি · বাসার ড্রাইভার · ডেলিভারি', 'Taxi · house driver · delivery')}</span><a href="${url}" style="color:#c8f26d;font-weight:800">lahjio.com</a></div>
  </section>`;
  const pages = phrasePages(PAGES, lang, {foot, total: PAGES.length + 1});
  const numbers = `<section class="p">
    <div class="top">${logo}<span class="tag">${n(PAGES.length + 1)} / ${n(PAGES.length + 1)}</span></div>
    <h2><span class="mark">${t('ভাড়ার সংখ্যা', 'Numbers for the fare')}</span></h2>
    <div class="num">${NUMBERS.map((r) => `<div><b>${n(r[0])}</b><span style="font-size:${t(29, 25)}px;font-weight:700;color:#3b30c4;line-height:1.35">${r[2 + k]}</span><span class="ar" style="font-size:23px;color:#6e6a80;line-height:1.4">${r[1]}</span></div>`).join('')}</div>
    <div class="mis"><b>${t('মাঝের সংখ্যা:', 'Numbers in between:')}</b> ${t('ছোটটা আগে বলো। ২৫ = খামসা ওয়া ইশরীন (পাঁচ আর বিশ)।', "say the small one first. 25 = khamsa w 'ishreen (five and twenty).")}</div>${foot}
  </section>`;
  const feats = t(['ড্রাইভারদের জন্য আলাদা কোর্স, ৪টা পাঠ', 'কোর্সের প্রতিটা কথার অডিও আছে', 'দিনে মাত্র ৫ মিনিট, এখন সব কোর্স ফ্রি'], ['A course just for drivers, 4 lessons', 'Audio for every phrase in the course', '5 minutes a day, all courses free for now']);
  const end = `<section class="p ind">${logo}
    <div style="font-size:${t(56, 58)}px;font-weight:700;line-height:1.2;margin-top:32px">${t('এবার আরও শেখো,<br><span style="color:#c8f26d">শুনে শুনে</span>', 'Now learn more,<br><span style="color:#c8f26d">with audio</span>')}</div>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:20px">${feats.map((f) => `<div style="display:flex;gap:18px;align-items:center;background:#fff;color:#13102b;border-radius:22px;padding:14px 24px;font-size:26px;line-height:1.3">${icon(CHECK, 32, '#5145e5', 3.4)}${f}</div>`).join('')}</div>
    <div style="display:flex;align-items:center;gap:30px;margin-top:24px;background:#13102b;border-radius:30px;padding:22px 26px">
      <a href="${url}" style="background:#fff;border-radius:18px;overflow:hidden;flex-shrink:0">${qr(url, 250, 'M')}</a>
      <div style="font-size:27px;line-height:1.4"><div>${t('ফোনে পড়ছ? নিচের বোতামে চাপ দাও।', 'Reading on a phone? Tap the button below.')}</div><div style="margin-top:14px;color:#dcd8ff">${t('কাগজে পড়ছ? ক্যামেরা দিয়ে QR স্ক্যান করো।', 'Reading on paper? Scan the QR with your camera.')}</div></div>
    </div>
    <a href="${url}" style="display:block;text-align:center;background:#c8f26d;color:#13102b;border-radius:99px;font-size:36px;font-weight:800;padding:14px;margin-top:22px">${t('ফ্রি শুরু করো: lahjio.com', 'Start free: lahjio.com')}</a>
    <div style="position:absolute;left:48px;right:48px;bottom:36px;text-align:center;font-size:24px;color:#dcd8ff">${t('ড্রাইভার বন্ধুকে এই PDF-টা পাঠিয়ে দাও', 'Send this PDF to a friend who drives')}</div>
  </section>`;
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t('ড্রাইভারের সৌদি আরবি | Lahjio', 'Saudi Arabic for Drivers | Lahjio')}</title><style>${guideCss}</style><body>${cover}${pages}${numbers}${end}</body></html>`;
};

const posterCss = `${baseCss('210mm', '297mm')}
.p{background:#fff;padding:10mm;gap:5mm}
.ind{background:#5145e5;color:#fff;border-radius:7mm;padding:7mm 9mm 8mm}
.grid{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(4,1fr);gap:3.500mm}
.c{border:.6mm solid #d9d4ea;border-radius:5mm;padding:0 5mm;display:flex;flex-direction:column;justify-content:center}
.c .tr{font-size:35px;font-weight:700;line-height:1.2;color:#3b30c4;white-space:nowrap}
.en .me,.en .me .ar{font-size:20px!important}
.c .me{font-size:23px;line-height:1.35;display:flex;justify-content:space-between;align-items:center;white-space:nowrap}
.c .ar{font-size:23px;color:#6e6a80;line-height:1.3}
.cta{background:#13102b;color:#fff;border-radius:7mm;padding:7mm;display:flex;align-items:center;gap:8mm}
`;
const poster = (lang) => {
  const k = lang === 'bn' ? 0 : 1;
  const t = (b, e) => (k ? e : b);
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t('সৌদি আরবি শেখো, ফ্রি | Lahjio পোস্টার', 'Learn Saudi Arabic free | Lahjio poster')}</title><style>${posterCss}</style><body class="${lang}"><section class="p">
    <div class="ind"><div style="display:flex;justify-content:space-between;align-items:center">${logo}<span style="font-size:23px;background:#13102b;color:#c8f26d;border-radius:99px;padding:5px 20px;font-weight:700">${t('একদম ফ্রি', 'Totally free')}</span></div>
      <div style="font-size:${t(58, 60)}px;font-weight:700;line-height:1.2;margin-top:4mm">${t('আরবি বোঝো না?<br><span style="color:#c8f26d">এই ৮টা কথা আগে শেখো</span>', "Don't speak Arabic?<br><span style=\"color:#c8f26d\">Start with these 8</span>")}</div></div>
    <div class="grid">${POSTER.map((r) => `<div class="c"><div class="tr">${r[1 + k]}</div><div class="me"><span>${r[3 + k]}</span><span class="ar">${r[0]}</span></div></div>`).join('')}</div>
    <div class="cta"><div style="background:#fff;border-radius:4mm;overflow:hidden;flex-shrink:0">${qr(POSTER_URL[lang], '66mm')}</div>
      <div><div style="font-size:${t(40, 40)}px;font-weight:700;line-height:1.22">${t('ফোনের ক্যামেরা দিয়ে<br>স্ক্যান করো', 'Scan with your<br>phone camera')}</div>
        <div style="font-size:24px;line-height:1.4;color:#dcd8ff;margin-top:3mm">${t('শুনে শুনে সৌদি আরবি শেখো,<br>দিনে মাত্র ৫ মিনিট', 'Learn Saudi Arabic with audio,<br>5 minutes a day')}</div>
        <div style="font-size:52px;font-weight:800;color:#c8f26d;line-height:1.1;margin-top:4mm">lahjio.com</div></div></div>
  </section></body></html>`;
};

for (const [lang, L] of [['bn', 'Bangla'], ['en', 'English']]) {
  printPdf(guide(lang), `out/qa/pdf/driver-${lang}.html`, `out/driver-pdf/${L.toLowerCase()}/Lahjio-Driver-Phrases-${L}.pdf`);
  printPdf(poster(lang), `out/qa/pdf/poster-${lang}.html`, `out/poster/${L.toLowerCase()}/Lahjio-Poster-A4-${L}.pdf`);
}
