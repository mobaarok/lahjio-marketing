// Builds the manual-upload package: out/LAHJIO-UPLOAD/{Bangla,English}/Day-NN_<title>/
// Each day folder = what to post that day: the 2 videos (only TikTok-Reels-Shorts_9x16 + YouTube-Facebook_16x9),
// that day's Instagram image(s) and CAPTION.txt (all captions, ready to copy).
// Videos are hard links to the rendered originals (full quality, no extra disk space).
// Usage: node scripts/build-upload.mjs   (safe to re-run; it rebuilds the folder)
import fs from 'node:fs';
import path from 'node:path';
import {DIALOGS} from '../src/videos/dialogs.ts';

const OUT = 'out';
const PKG = path.join(OUT, 'LAHJIO-UPLOAD');
const V9 = 'TikTok-Reels-Shorts_9x16.mp4';
const V16 = 'YouTube-Facebook_16x9.mp4';
const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r/g, '');
const pad = (n) => String(n).padStart(2, '0');
const BN = (n) => String(n).replace(/[0-9]/g, (c) => '০১২৩৪৫৬৭৮৯'[+c]);

// ── helpers ──────────────────────────────────────────────
// text under a heading line (matched by regex) until the next heading of the same or higher level, or ---
const section = (md, re) => {
  const lines = md.split('\n');
  const i = lines.findIndex((l) => re.test(l));
  if (i < 0) return '';
  const level = (lines[i].match(/^#+/) || ['#####'])[0].length;
  const out = [];
  for (const l of lines.slice(i + 1)) {
    const h = l.match(/^(#+) /);
    if ((h && h[1].length <= level) || l.trim() === '---') break;
    out.push(l);
  }
  return out.join('\n').replace(/^```\w*\n?|```$/gm, '').trim();
};
const firstFence = (txt) => (txt.match(/```\w*\n([\s\S]*?)```/) || [, txt])[1].trim();
const link = (src, dst) => {
  if (!fs.existsSync(src)) throw new Error('missing ' + src);
  fs.mkdirSync(path.dirname(dst), {recursive: true});
  try { fs.linkSync(src, dst); } catch { fs.copyFileSync(src, dst); }
};
// Instagram tables: file/folder name -> caption (+ quiz answer to pin next day)
const igCaptions = (lang) => {
  const map = {};
  for (const f of ['POSTING-PLAN.md', 'MORE-POSTS-PLAN.md']) {
    for (const row of read(path.join(OUT, 'instagram', lang, f)).split('\n').filter((l) => l.startsWith('|'))) {
      const cells = row.split('|').slice(1, -1).map((c) => c.trim());
      const fileCell = cells.find((c) => /`[^`]+`/.test(c));
      if (!fileCell) continue;
      const key = fileCell.match(/`([^`]+)`/)[1].split('/')[0].replace(/\.png$/, '');
      const rest = cells.filter((c) => c !== fileCell && !/^(Single|Carousel.*|green|white|\d+)$/i.test(c));
      const caption = rest.reduce((a, c) => (c.length > a.length ? c : a), '');
      const quiz = f.startsWith('MORE') && cells.length >= 6 ? cells[cells.length - 1] : '';
      map[key] = {caption, quiz};
    }
  }
  return map;
};

// ── video captions per language ──────────────────────────
const L = {bn: 'Bangla', en: 'English'};
const kit = read('POSTING-KIT.md');
const daily = read(path.join(OUT, 'daily/POSTING-SCHEDULE.md'));
const cs = read(path.join(OUT, 'coming-soon/POSTING.md'));
const skit = read(path.join(OUT, 'skits/POSTING.md'));
const dlg = read(path.join(OUT, 'dialogs/POSTING.md'));

const promoCap = (lang) =>
  lang === 'bn'
    ? {title: firstFence(section(kit, /^\*\*YouTube title/)).split('\n')[0].replace(/^Title: /, ''), text: firstFence(section(kit, /^## Captions: Bengali/))}
    : {title: 'Learn real Saudi Arabic in 5 minutes a day | Lahjio', text: firstFence(section(kit, /^## Captions: English/))};
const dailyCap = (day, lang) => {
  const sec = section(daily, new RegExp(`^## Day ${day} `));
  const bn = sec.split('**EN:**')[0].replace('**BN:**', '').trim();
  const en = (sec.split('**EN:**')[1] || '').trim();
  const tags = (daily.match(/Hashtags[^`]*`([^`]+)`/) || [, ''])[1];
  const head = daily.match(new RegExp(`^## Day ${day} · (.*)$`, 'm'))[1];
  return {title: `${head} | Saudi phrase of the day #${day} | Lahjio`, text: `${lang === 'bn' ? bn : en}\n\n${tags}`};
};
const csCap = (lang) => ({title: lang === 'bn' ? 'Lahjio অ্যান্ড্রয়েড অ্যাপ আসছে! | Lahjio' : 'The Lahjio Android app is coming soon | Lahjio', text: section(cs, lang === 'bn' ? /^## Bangla caption/ : /^## English caption/)});
const skitCap = (lang) => ({title: lang === 'bn' ? 'একটা অক্ষরের ভুল: يبغى না أبغى? | Lahjio' : 'One letter, big mistake: يبغى vs أبغى | Lahjio', text: section(skit, lang === 'bn' ? /^### Bangla/ : /^### English/)});
const aip = read(path.join(OUT, 'ai-presenter/POSTING.md'));
const aiCap = (lang) => {
  const sec = section(aip, lang === 'bn' ? /^### Bangla/ : /^### English/);
  return {title: sec.match(/\*\*Title:\*\* (.*)/)[1].trim(), text: sec.split(/\r?\n/).filter((l) => l.startsWith('>')).map((l) => l.replace(/^> ?/, '')).join('\n')};
};
const globalCap = (lang) => {
  const g = read(path.join(OUT, lang === 'bn' ? 'global-bangla/POSTING.md' : 'global-english/POSTING.md'));
  const yt = section(g, /^## YouTube title/);
  return {title: yt.split('\n')[0].replace(/\*\*/g, ''), text: section(g, /^## Caption/), ytDesc: yt.split('\n').slice(1).join('\n').trim()};
};
const dlgCap = (d, lang) => {
  const head = new RegExp('`dialog-' + pad(d.id) + '-');
  const lines = dlg.split('\n');
  const i = lines.findIndex((l) => /^## /.test(l) && head.test(l));
  const rest = lines.slice(i + 1);
  const end = rest.findIndex((l) => /^## /.test(l) || l.trim() === '---');
  const block = rest.slice(0, end < 0 ? undefined : end).join('\n');
  const text = section(block, lang === 'bn' ? /^### Bangla/ : /^### English/);
  return {title: `${d.hook[lang]} | ${lang === 'bn' ? `সিজন ${BN(d.season.n)} · পর্ব ${BN(d.ep)}` : `Season ${d.season.n} · Ep ${d.ep}`} | Lahjio`, text};
};

// ── the posting calendar (same order for both languages) ──
const dailySlug = fs.readdirSync(path.join(OUT, 'daily')).filter((f) => f.startsWith('day-'));
const dByDay = (n) => dailySlug.find((f) => f.startsWith(`day-${pad(n)}-`));
const dlgDir = (id) => {
  const d = DIALOGS.find((x) => x.id === id);
  const sdir = fs.readdirSync(path.join(OUT, 'dialogs')).find((f) => f.startsWith(`season-${d.season.n}-`));
  return path.join(OUT, 'dialogs', sdir, `dialog-${pad(id)}-${d.slug}`);
};
// Job sheets: pairs on the odd days that have no viral images (keeps the grid a checkerboard)
const JOB_DAYS = [27, 33, 39, 45, 49, 51];
const JOB_PAIRS = JOB_DAYS.map((d, i) => [d, `${pad(i * 2 + 1)} + ${pad(i * 2 + 2)}`]);
// Ramadan + Eid pack 2027: 2 images per date (user, 2026-12-29). Dates follow the Umm al-Qura calendar.
const RAMADAN_DIR = 'Ramadan-Eid-2027_post-on-the-dates';
const RAMADAN = [
  ['01 + 02', 'Monday 1 February 2027', 'one week before Ramadan'],
  ['03 + 04', 'Sunday 7 February 2027, evening', 'when the Ramadan moon is announced'],
  ['05 + 06', 'Sunday 14 February 2027, afternoon', 'first week of Ramadan'],
  ['07 + 08', 'Wednesday 24 February 2027, afternoon', 'Eid shopping time'],
  ['09 + 10', 'Monday 8 March 2027, evening', 'when Eid is announced'],
];
const PUBLIC_EPS = [1, 4, 7, 11, 12, 15, 22, 25, 27]; // YouTube/social picks (GUIDELINE.md); the rest are app-only

const videoDays = (lang) => {
  const folder = L[lang].toLowerCase();
  const days = [
    {name: 'Promo-What-is-Lahjio', label: 'Promo: what is Lahjio (pin it)', thumb: `promo1-${lang}`, v9: `final/Lahjio-${lang.toUpperCase()}-9x16.mp4`, v16: `final/Lahjio-${lang.toUpperCase()}-16x9.mp4`, cap: promoCap(lang), note: 'Pin this video to the top of the Facebook page and the YouTube channel.'},
    ...Array.from({length: 9}, (_, i) => ({name: `Daily-${pad(i + 1)}-${dByDay(i + 1).replace(/^day-\d+-/, '')}`, label: `Phrase ${i + 1}: ${(daily.match(new RegExp(`^## Day ${i + 1} · (.*)$`, 'm')) || [, ''])[1]}`, v9: `daily/${dByDay(i + 1)}/${folder}/${V9}`, v16: `daily/${dByDay(i + 1)}/${folder}/${V16}`, cap: dailyCap(i + 1, lang), note: 'Post the 9:16 as Reel/Short/TikTok. Keep the 16:9 for a weekly YouTube compilation or the website.'})),
    {name: 'Android-App-Coming-Soon', label: 'Android app coming soon (pin it)', v9: `coming-soon/${folder}/${V9}`, v16: `coming-soon/${folder}/${V16}`, cap: csCap(lang), note: 'Pin this one (replace the promo pin).'},
    {name: 'Funny-Skit-01-Yabgha-vs-Abgha', label: 'Funny skit 1', v9: `skits/skit-01-yabgha-abgha/${folder}/${V9}`, v16: `skits/skit-01-yabgha-abgha/${folder}/${V16}`, cap: skitCap(lang)},
    {name: lang === 'bn' ? 'Learn-Saudi-Arabic-in-Bangla' : 'Learn-Saudi-Arabic-in-English', label: 'Learn Saudi Arabic in Bangla / in English', thumb: `global-${lang}`, v9: `${lang === 'bn' ? 'global-bangla' : 'global-english'}/${V9}`, v16: `${lang === 'bn' ? 'global-bangla' : 'global-english'}/${V16}`, cap: globalCap(lang)},
    ...PUBLIC_EPS.map((id) => {
      const d = DIALOGS.find((x) => x.id === id);
      const dir = path.relative(OUT, dlgDir(id)).replace(/\\/g, '/');
      return {name: `S${d.season.n}-Ep${pad(d.ep)}-${d.slug}`, label: `Season ${d.season.n} (${d.season.name.en}), episode ${d.ep}`, v9: `${dir}/${folder}/${V9}`, v16: `${dir}/${folder}/${V16}`, cap: dlgCap(d, lang)};
    }),
  ];
  return days;
};

// Instagram images per day: launch grid on day 1, week 1-2 posts on days 2-10, then one "more post" per day
const igPlan = (lang) => {
  const ig = path.join(OUT, 'instagram', lang === 'bn' ? 'bangla' : 'english');
  const files = (sub) => fs.readdirSync(path.join(ig, sub)).sort();
  const plan = {};
  plan[1] = files('01-launch-grid').map((f) => `01-launch-grid/${f}`);
  const week = [...files('02-week-1').map((f) => `02-week-1/${f}`), ...files('04-week-2').map((f) => `04-week-2/${f}`)];
  week.forEach((w, i) => (plan[i + 2] = [w]));
  files('05-more-posts').forEach((m, i) => (plan[11 + i] = [`05-more-posts/${m}`]));
  return {ig, plan};
};

// ── build ────────────────────────────────────────────────
fs.rmSync(PKG, {recursive: true, force: true});
const summary = {};
for (const lang of ['bn', 'en']) {
  const base = path.join(PKG, L[lang]);
  const vids = videoDays(lang);
  const {ig, plan} = igPlan(lang);
  const caps = igCaptions(lang === 'bn' ? 'bangla' : 'english');
  const lastDay = Math.max(vids.length, ...Object.keys(plan).map(Number));
  // profile setup + milestones
  for (const f of fs.readdirSync(path.join(ig, '00-profile'))) link(path.join(ig, '00-profile', f), path.join(base, 'Day-00_Profile-Setup', f));
  fs.writeFileSync(path.join(base, 'Day-00_Profile-Setup', 'SETUP.txt'), section(read(path.join(ig, 'POSTING-PLAN.md')), /^## Step 0/).replace(/\*\*|`/g, '').replace(/00-profile\//g, '') + '\n\nUse the same picture, name, bio and link on Facebook, TikTok and YouTube.\n');
  for (const f of fs.readdirSync(path.join(ig, '06-milestones'))) link(path.join(ig, '06-milestones', f), path.join(base, 'Milestones_post-when-you-reach-100-or-1000-followers', f));
  const rows = [];
  for (let day = 1; day <= lastDay; day++) {
    const v = vids[day - 1];
    const imgs = plan[day] || [];
    const igName = imgs.length ? path.basename(imgs[0]).replace(/\.png$/, '') : '';
    const dname = `Day-${pad(day)}_${v ? v.name : 'Instagram-' + igName.replace(/^\d+-/, '')}`;
    const dir = path.join(base, dname);
    const cap = [];
    if (v) {
      link(path.join(OUT, v.v9), path.join(dir, V9));
      link(path.join(OUT, v.v16), path.join(dir, V16));
      if (v.thumb) {
        link(path.join(OUT, 'thumbnails', `${v.thumb}-reel-cover.jpg`), path.join(dir, 'COVER-Reel.jpg'));
        link(path.join(OUT, 'thumbnails', `${v.thumb}.jpg`), path.join(dir, 'THUMBNAIL-YouTube.jpg'));
      }
      cap.push(`=== VIDEO ===`, `YouTube title: ${v.cap.title}`, '', v.cap.text, '');
      if (v.cap.ytDesc) cap.push('YouTube description:', v.cap.ytDesc, '');
      if (v.note) cap.push(`Note: ${v.note}`, '');
    }
    imgs.forEach((rel, k) => {
      const src = path.join(ig, rel);
      const key = path.basename(rel).replace(/\.png$/, '');
      const prefix = 'IG-';
      if (fs.statSync(src).isDirectory()) {
        for (const f of fs.readdirSync(src).sort()) link(path.join(src, f), path.join(dir, `IG-carousel_${f}`));
      } else link(src, path.join(dir, prefix + path.basename(rel)));
      const c = caps[key];
      cap.push(`=== INSTAGRAM ${imgs.length > 1 ? 'post ' + (k + 1) + ' (' + key + ')' : fs.statSync(src).isDirectory() ? 'carousel (' + key + ', upload all slides in order)' : '(' + key + ')'} ===`, c ? c.caption : '(caption: see POSTING-PLAN)', '');
      if (c && c.quiz) cap.push(`Next day, pin a comment with the answer: ${c.quiz}`, '');
    });
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), cap.join('\n').replace(/\*\*/g, ''));
    rows.push({day, name: dname, video: !!v, ig: imgs.length, label: v?.label ?? 'Instagram post only', yt: day === 1 || (day >= 11 && !!v && day !== 12)});
  }
  // launch-day video: not in the numbered calendar, post it the day the app goes live on Google Play
  {
    const nop = read(path.join(OUT, 'now-on-play/POSTING.md'));
    const folder = L[lang].toLowerCase();
    const dir = path.join(base, 'Launch-Day_Now-On-Google-Play_post-when-the-app-is-live');
    link(path.join(OUT, `now-on-play/${folder}/${V9}`), path.join(dir, V9));
    link(path.join(OUT, `now-on-play/${folder}/${V16}`), path.join(dir, V16));
    const title = lang === 'bn' ? 'Lahjio অ্যান্ড্রয়েড অ্যাপ এখন Google Play-তে! | Lahjio' : 'The Lahjio Android app is out now on Google Play | Lahjio';
    const text = section(nop, lang === 'bn' ? /^## Bangla caption/ : /^## English caption/);
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), ['=== VIDEO ===', `YouTube title: ${title}`, '', text, '', 'Note: post only when the app is live. Replace [PLAY LINK] with the store link. Pin this video (replaces the coming-soon pin).', ''].join('\n'));
  }
  // AI presenter video: stand-alone folder, not in the numbered calendar (user, 2026-12-29)
  {
    const folder = L[lang].toLowerCase();
    const dir = path.join(base, 'AI-Presenter-Video_post-any-day');
    link(path.join(OUT, `ai-presenter/${folder}/${V9}`), path.join(dir, V9));
    link(path.join(OUT, `ai-presenter/${folder}/${V16}`), path.join(dir, V16));
    const c = aiCap(lang);
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), ['=== VIDEO ===', `YouTube title: ${c.title}`, '', c.text, '', 'Note: Switch on the AI-generated content label on every platform.', ''].join('\n'));
  }
  // Viral Reels (9:16 only): stand-alone folder with one caption file (user, 2026-12-29)
  {
    const src = path.join(OUT, 'viral video', L[lang]);
    const dir = path.join(base, 'Viral-Reels_post-any-day');
    const md = read(path.join(OUT, 'viral video/POSTING.md'));
    const out = ['Post on Reels, TikTok and YouTube Shorts. Suggested order: 03, then 01, then 02, one per day in the evening.', ''];
    for (const file of fs.readdirSync(src).filter((x) => x.endsWith('.mp4')).sort()) {
      link(path.join(src, file), path.join(dir, file));
      const after = md.split('\n').slice(md.split('\n').findIndex((l) => l.includes(`${L[lang]}/${file}`)) + 1);
      const end = after.findIndex((l) => !l.startsWith('>'));
      const cap = after.slice(0, end).map((l) => l.replace(/^> ?/, ''));
      if (!cap.length) throw new Error('no caption for ' + file);
      out.push(`=== ${file} ===`, ...cap, '');
    }
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), out.join('\n'));
  }
  // Viral images: 16 stand-alone Instagram/Facebook posts (user, 2026-12-29)
  {
    const src = path.join(ig, '07-viral');
    const dir = path.join(base, 'Viral-Images_post-any-day');
    const md = read(path.join(OUT, 'instagram/viral-captions.md'));
    const out = ['Post on Instagram and Facebook (feed + story). Post in pairs before the normal evening post: day 25 = 01 + 02, day 29 = 03 + 04, day 31 = 05 + 06, day 35 = 07 + 08, day 37 = 09 + 10, day 41 = 11 + 12, day 43 = 13 + 14, day 47 = 15 + 16.', ''];
    for (const file of fs.readdirSync(src).sort()) {
      link(path.join(src, file), path.join(dir, file));
      const sec = section(md, new RegExp('^## ' + file.replace('.png', '') + '$'));
      const cap = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!cap) throw new Error('no caption for ' + file);
      out.push(`=== ${file} ===`, cap.replace(/\*\*(Pin the next day:)\*\* /, '\n(Next day, pin this comment) '), '');
    }
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), out.join('\n'));
  }
  // Free PDF "50 Saudi phrases" + its announcement post (user, 2026-12-29)
  {
    const src = path.join(OUT, 'free-pdf', L[lang].toLowerCase());
    const dir = path.join(base, 'Free-PDF_50-Saudi-Phrases');
    for (const file of fs.readdirSync(src)) link(path.join(src, file), path.join(dir, file));
    const md = read(path.join(OUT, 'free-pdf/messages.md'));
    const part = (h) => {
      const sec = section(md, new RegExp('^## ' + h + '$'));
      const x = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!x) throw new Error('no PDF text for ' + h);
      return x;
    };
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), ['=== INSTAGRAM + FACEBOOK POST (IG-Post_Free-PDF.png) ===', part('INSTAGRAM'), '', '=== REPLY to everyone who comments PDF (put your PDF link in first) ===', part('REPLY'), '', '=== WHATSAPP (send the PDF file with this text) ===', part('WHATSAPP'), ''].join('\n'));
  }
  // Job phrase sheets: one per trade pack (user, 2026-12-29)
  {
    const src = path.join(ig, '10-jobs');
    const dir = path.join(base, 'Job-Phrase-Sheets_post-any-day');
    const md = read(path.join(OUT, 'instagram/job-captions.md'));
    const out = [`Instagram and Facebook: post in pairs before the normal evening post: ${JOB_PAIRS.map(([d, n]) => `day ${d} = ${n}`).join(', ')}.`, 'Facebook groups and WhatsApp: send each sheet to people who do that job, any day.', ''];
    for (const file of fs.readdirSync(src).sort()) {
      link(path.join(src, file), path.join(dir, file));
      const sec = section(md, new RegExp('^## ' + file.replace('.png', '') + '$'));
      const cap = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!cap) throw new Error('no caption for ' + file);
      out.push(`=== ${file} ===`, cap, '');
    }
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), out.join('\n'));
  }
  // Driver phrase PDF + A4 QR poster (user, 2026-12-29)
  {
    const part = (md, h) => {
      const sec = section(md, new RegExp('^## ' + h + '$'));
      const x = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!x) throw new Error('no text for ' + h);
      return x;
    };
    const low = L[lang].toLowerCase();
    const drv = path.join(base, 'Free-PDF_Driver-Phrases');
    link(path.join(OUT, 'driver-pdf', low, `Lahjio-Driver-Phrases-${L[lang]}.pdf`), path.join(drv, `Lahjio-Driver-Phrases-${L[lang]}.pdf`));
    const dm = read(path.join(OUT, 'driver-pdf/messages.md'));
    fs.writeFileSync(path.join(drv, 'CAPTION.txt'), ['=== WHATSAPP (send the PDF file with this text) ===', part(dm, 'WHATSAPP'), '', '=== FACEBOOK GROUPS (put your PDF link in first) ===', part(dm, 'FACEBOOK'), ''].join('\n'));
    const pos = path.join(base, 'Poster-A4_print-and-hang');
    link(path.join(OUT, 'poster', low, `Lahjio-Poster-A4-${L[lang]}.pdf`), path.join(pos, `Lahjio-Poster-A4-${L[lang]}.pdf`));
    fs.writeFileSync(path.join(pos, 'HOW-TO.txt'), ['Print: A4, colour, "Actual size" (100%). Scan the QR with your own phone before you print many.', 'Ask the owner before you hang it.', '', '=== WHAT TO SAY TO THE SHOP ===', part(read(path.join(OUT, 'poster/messages.md')), 'SHOP'), ''].join('\n'));
  }
  // "Before you fly" pack: PDF, A4 sheet, announcement post, texts (user, 2026-12-29)
  {
    const src = path.join(OUT, 'fly-pack', L[lang].toLowerCase());
    const dir = path.join(base, 'Before-You-Fly-Pack');
    for (const file of fs.readdirSync(src)) link(path.join(src, file), path.join(dir, file));
    const md = read(path.join(OUT, 'fly-pack/messages.md'));
    const part = (h) => {
      const sec = section(md, new RegExp('^## ' + h + '$'));
      const x = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!x) throw new Error('no fly-pack text for ' + h);
      return x;
    };
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), ['=== INSTAGRAM + FACEBOOK POST (IG-Post_Before-You-Fly.png) ===', part('INSTAGRAM'), '', '=== REPLY to everyone who comments FLY (put your PDF link in first) ===', part('REPLY'), '', '=== WHATSAPP (send the PDF file with this text) ===', part('WHATSAPP'), '', '=== TRAVEL AND RECRUITMENT AGENCIES (send first, then the A4 sheet and the PDF) ===', part('AGENCY'), ''].join('\n'));
  }
  // WhatsApp cards: 12 square images to forward (user, 2026-12-29)
  {
    const src = path.join(ig, '09-whatsapp');
    const dir = path.join(base, 'WhatsApp-Cards_send-2-or-3-a-week');
    const md = read(path.join(OUT, 'whatsapp/messages.md'));
    const out = ['Send the picture with its message as the caption. The link in the message can be tapped, the one on the picture cannot.', '2 or 3 cards a week, in number order. The *stars* turn into bold in WhatsApp.', ''];
    for (const file of fs.readdirSync(src).sort()) {
      link(path.join(src, file), path.join(dir, file));
      const sec = section(md, new RegExp('^## ' + file.replace('.png', '') + '$'));
      const msg = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!msg) throw new Error('no message for ' + file);
      out.push(`=== ${file} ===`, msg, '');
    }
    fs.writeFileSync(path.join(dir, 'MESSAGES.txt'), out.join('\n'));
  }
  // Ramadan + Eid pack: 10 dated Instagram/Facebook images
  {
    const src = path.join(ig, '08-ramadan-eid');
    const dir = path.join(base, RAMADAN_DIR);
    const md = read(path.join(OUT, 'instagram/ramadan-captions.md'));
    const out = ['Post on Instagram and Facebook (feed + story), 2 images on each date:', ...RAMADAN.map(([n, d, w]) => `  ${n}: ${d} (${w})`), '',
      'If the moon moves Ramadan or Eid by a day, post 03 + 04 and 09 + 10 on the evening it is announced.',
      'Grid colours: post first the image whose colour is different from your last post (01, 03, 05, 07, 09 are indigo; 02, 04, 06, 08, 10 are cream).', ''];
    for (const file of fs.readdirSync(src).sort()) {
      link(path.join(src, file), path.join(dir, file));
      const sec = section(md, new RegExp('^## ' + file.replace('.png', '') + '$'));
      const cap = (lang === 'bn' ? sec.split('**EN**')[0].replace('**BN**', '') : sec.split('**EN**')[1] ?? '').trim();
      if (!cap) throw new Error('no caption for ' + file);
      out.push(`=== ${file} ===`, cap, '');
    }
    fs.writeFileSync(path.join(dir, 'CAPTION.txt'), out.join('\n'));
  }
  // app-only season episodes (website + app lesson player), never posted on social
  for (const d of DIALOGS.filter((x) => !PUBLIC_EPS.includes(x.id))) {
    const src = path.join(dlgDir(d.id), L[lang].toLowerCase());
    const dst = path.join(base, 'App-Website-Only', `Season-${d.season.n}_${d.season.name.en.replace(/[^A-Za-z]+/g, '-')}`, `Ep${pad(d.ep)}-${d.slug}`);
    link(path.join(src, V9), path.join(dst, V9));
    link(path.join(src, V16), path.join(dst, V16));
  }
  summary[lang] = rows;
}
// Facebook page + LinkedIn company page profile pictures and covers (scripts/render-social.mjs)
{
  const S = path.join(OUT, 'social');
  const dst = path.join(PKG, 'Facebook-LinkedIn-Profile-Setup');
  const walk = (d) => fs.readdirSync(d, {withFileTypes: true}).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const f of walk(S)) link(f, path.join(dst, path.relative(S, f)));
}
// Google Play listing: icon, banners, screenshots, texts (scripts/build-play-store.mjs)
{
  const S = path.join(OUT, 'play-store');
  const dst = path.join(PKG, 'Google-Play-Store_launch-day');
  link(path.join(S, 'app-icon-512.png'), path.join(dst, 'app-icon-512.png'));
  link(path.join(S, 'LISTING.md'), path.join(dst, 'LISTING.md'));
  for (const l of Object.values(L)) for (const f of fs.readdirSync(path.join(S, l.toLowerCase()))) link(path.join(S, l.toLowerCase(), f), path.join(dst, f.startsWith('screenshot-') ? 'Backup_Straight-Style' : '', l, f)); // banner + backup screenshots
  // final screenshots (user, 2026-12-29): tilted 3D phones
  for (const l of Object.values(L)) for (const f of fs.readdirSync(path.join(S, 'angled', l.toLowerCase()))) link(path.join(S, 'angled', l.toLowerCase(), f), path.join(dst, l, f));
}
// the guide + a full day-by-day checklist (same folder names in Bangla/ and English/)
fs.copyFileSync('UPLOAD-GUIDE.md', path.join(PKG, '00-START-HERE.md'));
const order = ['# Posting checklist', '', 'One folder a day, in `Bangla/` (8 pm) and `English/` (10 pm, Saudi time). Tick a box when that day is posted everywhere.', 'How to post, and which cover to choose: `00-START-HERE.md`.', '',
  '"16x9 too" = also upload `YouTube-Facebook_16x9.mp4` as a normal YouTube video and Facebook page video.', '',
  '| Day | What it is | Folder | Video | Instagram | Bangla | English |', '|---|---|---|---|---|---|---|',
  '| 0 | Set up the profiles | `Day-00_Profile-Setup` | none | picture + 5 highlights | ☐ | ☐ |',
  ...summary.bn.map((r) => `| ${r.day} | ${r.label} | \`${r.name}\`${summary.en[r.day - 1].name !== r.name ? ` (English: \`${summary.en[r.day - 1].name}\`)` : ''} | ${r.video ? (r.yt ? 'yes, 16x9 too' : 'yes') : 'none'} | ${r.ig ? (r.ig > 1 ? r.ig + ' posts' : '1 post') : 'none'} | ☐ | ☐ |`),
  '', '## Ramadan and Eid 2027 (fixed dates)', '', `Folder: \`${RAMADAN_DIR}\`. These dates count, whatever posting day you are on.`, '', '| Images | Date | Why | Bangla | English |', '|---|---|---|---|---|',
  ...RAMADAN.map(([n, d, w]) => `| ${n} | ${d} | ${w} | ☐ | ☐ |`),
  '', '## Not tied to a day', '', '| Folder | When | Bangla | English |', '|---|---|---|---|',
  '| `Viral-Reels_post-any-day`: video 03 | any free day, best from day 23 | ☐ | ☐ |',
  '| `Viral-Reels_post-any-day`: video 01 | the next free day | ☐ | ☐ |',
  '| `Viral-Reels_post-any-day`: video 02 | the next free day | ☐ | ☐ |',
  ...[25, 29, 31, 35, 37, 41, 43, 47].map((d, i) => [d, `${pad(i * 2 + 1)} + ${pad(i * 2 + 2)}`]).map(([d, n]) => `| \`Viral-Images_post-any-day\`: ${n} | day ${d}, morning + afternoon, before the normal evening post | ☐ | ☐ |`),
  ...JOB_PAIRS.map(([d, n]) => `| \`Job-Phrase-Sheets_post-any-day\`: ${n} | day ${d}, morning + afternoon, before the normal evening post | ☐ | ☐ |`),
  '| `Free-PDF_50-Saudi-Phrases` | any day, then pin the post | ☐ | ☐ |',
  '| `Before-You-Fly-Pack` | any day, then send it to agencies | ☐ | ☐ |',
  '| `Free-PDF_Driver-Phrases` | any day, WhatsApp and Facebook groups | ☐ | ☐ |',
  '| `Poster-A4_print-and-hang` | print it, any time | ☐ | ☐ |',
  '| `WhatsApp-Cards_send-2-or-3-a-week`: 01 to 12 | WhatsApp only, 2 or 3 a week, start any time | ☐ | ☐ |',
  '| `AI-Presenter-Video_post-any-day` | any free day (switch on the AI-generated label) | ☐ | ☐ |',
  '| `Google-Play-Store_launch-day` (next to `Bangla/` and `English/`) | in Play Console, before launch day | ☐ | ☐ |',
  '| `Launch-Day_Now-On-Google-Play_…` | the day the Android app is live (add the store link to the caption first) | ☐ | ☐ |',
  '| `Milestones_…` | at 100, 500 and 1000 followers | ☐ | ☐ |', '', 'Never post `App-Website-Only/`: it is for the app and website.'];
fs.writeFileSync(path.join(PKG, '01-POSTING-ORDER.md'), order.join('\n') + '\n');
console.log('built', PKG, Object.fromEntries(Object.entries(summary).map(([k, v]) => [k, v.length + ' days'])));
