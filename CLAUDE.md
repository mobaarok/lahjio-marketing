# Lahjio video project: notes for Claude

Lahjio (https://lahjio.com) is the user's startup. It teaches **Saudi (Gulf) Arabic to Bengali speakers**, mainly
Bangladeshi expats working in Saudi Arabia (shops, taxis, work). The app UI is in Bengali. Its features are short audio
lessons, flashcards and quizzes, smart review (spaced repetition), and daily goal / XP / streaks. It is free to start.

This folder is a **Remotion** project for promo and feature videos posted on Instagram, TikTok, YouTube and Facebook.
The user will keep asking for new videos (e.g. one per feature). Reuse this project; don't start from scratch.

## Facts from the site (keep accurate)
- (checked 2026-12-29) 2,616 words and phrases ("2,600+") · 257 lessons · 45 courses · 13 job packs · "5 minutes a day" · every word has audio · all courses free for now, no card needed
- Hero: "এমনভাবে বলো, যেন বহু বছর ধরে এখানেই আছো।" / "Talk like you've lived here for years." · CTA: "ফ্রি শুরু করো" / "Start for free" · closing line: "يلا نبدأ"
- Example phrases on the site: كم السعر (দাম কত?), وين (কোথায়?), أبغى (আমি চাই), كيف حالك (কেমন আছেন?), شكراً (ধন্যবাদ)
- Re-check lahjio.com before quoting new numbers; they change.

## Brand tokens (REBRAND Dec 2026, from lahjio.com; in `src/theme.ts`)
- The old green look (green "J" logo, gradients) is retired. Never use it in new work.
- Cream background `#f6f4ef` · midnight `#13102b` (headings, dark cards, covers) · body `#4a4660` · muted `#6e6a80` · lines `#e9e5dd`
- Primary indigo `#5145e5` (dark `#3b30c4`, tint `#eeecff`) · accent lime `#c8f26d` (highlights, correct answer, logo) · coral `#ff8a6b` / tint `#ffeee8`. Flat colours, no gradients.
- **Key names in `C` are historic:** `C.green` = indigo, `C.green7` = dark indigo, `C.teal` = light indigo, `C.mint` = lime, `C.amber` = coral, `C.g50` = indigo tint.
- Key words: `<GradText>` is now a lime marker box with midnight text (name kept from the gradient days).
- Logo: lime square with a smiling face made of Arabic letter dots (`public/logo.svg` = lahjio.com/icon.svg, animated `<Logo>`). Wordmark: `<Word />` = "lahjio" + coloured dot (`dot={C.mint}` on dark).
- Fonts: **Bricolage Grotesque** (Latin + digits), **Hind Siliguri** (Bengali), **Noto Naskh Arabic**, all local in `public/fonts` via `src/fonts.ts` (retries, then stops the render, so a video can't ship with a fallback font).
- Motion style: friendly and playful. Pop easing `bezier(0.34,1.56,0.64,1)`, ease-out `bezier(0.16,1,0.3,1)`. Clean, light, Duolingo-like, no dark or techy look.

## User preferences (decided 2026-11-26)
- Make **Bengali and English** versions of every video.
- Formats: **9:16** (Reels/TikTok/Shorts) and **16:9** (YouTube/Facebook). No 4:5.
- Promo #1 had no narrator. For the daily series the user asked for a **Bangladeshi Bengali ElevenLabs voice** (see Daily series). Always keep big on-screen captions. Real **Saudi Arabic pronunciation clips** from ElevenLabs are welcome.
- **Exactly 2 files per video and language, both with music** (`TikTok-Reels-Shorts_9x16.mp4`, `YouTube-Facebook_16x9.mp4`; Viral Reels: 9:16 only). No noMusic files (rule since 2026-11-29, now used for all videos).
- The user wants Claude to decide the creative direction and deliver finished videos ("you decide all") instead of approving each step.
- The user has the **ElevenLabs** connector. Use it for Arabic word audio; it costs about 5–9 credits per short clip. Generate 1 take each.

## Daily series: "Saudi phrase of the day" (started 2026-11-26)
- Code: `src/daily/phrases.ts` (one entry per day: text, transliteration, word parts, clip lengths) and `src/daily/Daily.tsx`
  (scenes hook → Arabic card → meaning + word parts → "your turn" replay → follow/CTA; timing is computed from clip lengths).
- Compositions `Daily-D{NN}-{BN,EN}-{9x16,4x5,16x9}` in `src/index.ts`. QA: `node scripts/qa-daily.mjs <day> 0.35 [frames]`.
- Render: `node scripts/render-daily.mjs [days...]` → **videos only** go to `out/daily/day-NN-<slug>/{bangla,english}/`,
  named by platform: `TikTok-Reels-Shorts_9x16`, `YouTube-Facebook_16x9`.
  Code stays in this project (user: "video only separate folder, tools in same").
- Captions per day: `out/daily/POSTING-SCHEDULE.md`. To add day 8+: generate clips, measure with ffprobe, add a `PHRASES` entry and a `SLUGS` entry in the render script.
- **Bengali narrator (user asked 2026-11-26):** ElevenLabs "Shadhin Bangla" (Bangladeshi male) `voice_id: OHhJ32z5ulznaiTfV1cI`, eleven_v4.
  Used in BN versions (hook line, meaning line, shared `bn/your-turn.mp3` and `bn/outro.mp3`).
- **English narrator (user asked 2026-11-26):** ElevenLabs "Leo — Clear & Natural Narrator" (South Asian English accent)
  `voice_id: YHpqahXF7GW5T7hG65Yd`, eleven_v4. Same structure in `public/audio/en/`; lengths in `EN_VO` in `phrases.ts`.
  Render one language with `node scripts/render-daily.mjs [days] --lang=EN`.
  Bengali lines cost ~30–65 credits each. Files: `public/audio/bn/d{N}-hook.mp3`, `d{N}-mean.mp3`.
- Separate Bangla and English videos. Phrases 1–9 exist; next new one is phrase 10. New English lines use Sarah, not Leo (see "English narrator").
- Day 8 (ما في مشكلة, "No problem") starts week 2: Drive folder "Lahjio Daily Phrases – Week 2" (https://drive.google.com/drive/folders/1ItMjri7SYSBVWJzBQiVajgdb_HgnmFOT). Folder ids per day in `out/daily/.drive-folders.json`.

## "Android app coming soon" teaser (made 2026-11-26)
- Code: `src/videos/ComingSoon.tsx` (scenes hook "big news" → phone with app home + "coming soon" stamp → Google Play
  badge + loading bar + lahjio.com → logo outro with يلا نبدأ). Timing is computed from narrator clip lengths (`CS_VO`).
- Compositions `ComingSoon-{BN,EN}-{9x16,4x5,16x9}`. Narrator clips: `public/audio/{bn,en}/cs-hook.mp3`, `cs-play.mp3`.
- QA: `node scripts/stills-cs.mjs <frames> [scale]` · render: `node scripts/render-coming-soon.mjs` → `out/coming-soon/{bangla,english}/` (+ `POSTING.md`).
- Google Drive: folder "Lahjio Android App – Coming Soon" (https://drive.google.com/drive/folders/1DHrmB9viPE2c4wy2h2RksxfQ0pT3etk1) with `Bangla/` and `English/` subfolders + captions txt. Other Drive folders: "Lahjio Promo Videos", "Lahjio Daily Phrases – Week 1". Upload with the Drive connector `create_file` (base64Content as a sha256 file reference).
- **Launch-day version "Now on Google Play" (made 2026-11-29, app not live yet then):** same component with `live: true`
  (text `LIVE_T`, indigo "এসে গেছে! / Out now!" stamp, install bar to ✓ Installed, "Search Lahjio on Google Play" chip, badge "GET IT ON" / "এখনই পাবেন",
  20-frame `Cover` first). Narration `public/audio/bn/live-{hook,play}.mp3` (Shadhin) and `en/sarah-live-{hook,play}.mp3` (Sarah), lengths in `LIVE_VO`;
  ElevenLabs flow "Lahjio – Now on Google Play narration" `mmKA0xybF2S6rMvngMFl`. Compositions `NowOnPlay-{BN,EN}-{9x16,16x9}`.
  QA `node scripts/render-now-on-play.mjs --stills=0,200,470` → `out/qa/now-on-play/`; render `node scripts/render-now-on-play.mjs` → `out/now-on-play/` (+ `POSTING.md`, add the Play link there).
  Upload package folder: `Launch-Day_Now-On-Google-Play_post-when-the-app-is-live`.

## "Learn Saudi Arabic in English" (made 2026-11-26)
- For English speakers anywhere (Philippines/India/UK/USA). lahjio.com has an EN/हि/اُر/বাং language switch; lessons for English speakers exist.
- **Bangla version added 2026-11-28 (user asked).** Re-targeted, not a literal translation: "বাংলা জানো?" with Dhaka/Chattogram/Sylhet/Kolkata
  cards (SVG `bd` flag added), "সহজ বাংলায়". Text `GLOBAL_BN` in `GlobalCopy.ts` (spreads `COPY.bn` for the reused scenes); the component takes
  `lang` and reads text through a context (`useT`). Narrator Shadhin, clips `public/audio/bn/g1..g8-*.mp3` (lengths in `G_VO.bn`),
  ElevenLabs flow "Lahjio – Global video Bangla narration" `2iDN09azO2z5W1rL78oH`. Compositions `Global-BN-{9x16,16x9}`;
  render `node scripts/render-global.mjs --lang=BN` → `out/global-bangla/` (+ `POSTING.md`).
- Code: `src/videos/Global.tsx` (+ text in `src/videos/GlobalCopy.ts`). Scenes: hook (plane, Riyadh/Jeddah/Dammam) →
  city cards with SVG flags (flag emoji don't render on Windows) → "not textbook Arabic" → reused `Quiz` → `Life` →
  `Habit` → website + phone ("Add to Home screen", it is a web app) → reused `Outro`. Timing is computed from clip lengths (`gTimeline(lang)`).
- `Quiz` and `Life` in `scenes.tsx` now take optional `audioAt` / `tapAt` props (defaults keep promo #1 unchanged).
- Narrator: ElevenLabs **"Sarah – Warm & Conversational"** (American female) `voice_id: h1Q2hoJVsQ8dXy9QYQN5`, eleven_v4,
  clips `public/audio/global/l1..l8-*.mp3` (~50–130 credits each).
- Compositions `Global-EN-{9x16,16x9}` (4:5 dropped: the reused Life cards overlap the title at 1350px).
  Render: `node scripts/render-global.mjs` → `out/global-english/` (+ `POSTING.md`).
- Google Drive: folder "Lahjio – Learn Saudi Arabic in English" (https://drive.google.com/drive/folders/11AqxshuG738LiJtBhB35_wEU2nZdgGL-).
  **The Drive connector refuses files over ~7 MB** (the 10 MB request limit includes base64 overhead; 7.0 MB passed, 9.0 MB failed on 2026-11-28).
  Large renders get a Drive copy in a `drive/` subfolder next to the original: two-pass x264 at a bitrate from the duration aiming at ~6.4 MB
  (AAC 128k), or `-crf 25 -maxrate 1.15M -bufsize 2.3M` for ~6 MB. Full-quality originals stay local. Done for global-english, global-bangla,
  dialog #1 and skit #1 (9:16 and 16:9).
- The full list of what's made, what's on Drive and what's pending is in `WORK-LOG.md` (keep it updated after each task).
- **From a cloud session the Drive upload limit is ~3.1 MB per call.** Shrink with two-pass x264 to ~2.85 MB (AAC 96k, bitrate from duration) into
  `out/drive-small/` before uploading. Done for day 8 and the fixed English promo (2026-11-26).

## "Mini dialogue" series (started 2026-11-28)
- A real-life chat between a Saudi ("them") and the viewer ("you", the Bangladeshi worker), played 3 times:
  round 1 just listen (Arabic only) → round 2 with transliteration + meaning → round 3 "your turn": the "you" lines are
  silent pauses with a mic badge and a countdown bar (the viewer speaks). Hook question → rounds → reused Daily `Outro`.
- Code: `src/videos/dialogs.ts` (data: lines, clip lengths, UI text `DUI`) and `src/videos/Dialogue.tsx` (timing computed
  from clip lengths in `dlgTimeline`; flat SVG avatars `Person` kinds `saudi` (ghutra) / `shop` (indigo cap + polo); layout anchors per format in `L`).
- Voices: "them" = Abdulrahman `KfYUTAF49N2CPU3iKuMi`; "you" = **"Fahad - Saudi Professional & Warm"** `YCN2uLvOoKxKJtRmeub3` (a second Saudi
  voice so the two speakers sound different). Clips `public/audio/dialog/d{N}-l{i}.mp3`. Hook narration `public/audio/{bn,en}/dlg{N}-hook.mp3`
  (Shadhin / Leo); round 3 reuses `your-turn.mp3`, outro reuses `outro.mp3`.
- Compositions `Dialog-D{NN}-{BN,EN}-{9x16,4x5,16x9}`. QA: `node scripts/qa-dialog.mjs <id> [scale] [fractions|frames] [filter]` → `out/qa/dialog/`.
  Render: `node scripts/render-dialog.mjs [ids] [--lang=EN]` → `out/dialogs/season-N-<name>/dialog-NN-<slug>/{bangla,english}/` (one folder per season, user 2026-11-29; names in `SEASONS`) (+ `out/dialogs/POSTING.md`).
- #1 `shop-water` (at the shop, 4 lines: السلام عليكم، عندك موية؟ / وعليكم السلام، إيه موجود / بكم؟ / بريالين), ~36 s.
  4 lines is the most that fits: 3 rounds make it ~36 s, and in 16:9 the 4th bubble just fits (chat `k` 0.84).
- To add #2: generate clips (1 take each), measure with ffprobe, add a `DIALOGS` entry and a `SLUGS` entry in `render-dialog.mjs`.
- Google Drive: "Lahjio Mini Dialogues" https://drive.google.com/drive/folders/1kcQHxMyclZp1tl_tqNzgqJ3HhPDFwiks (one subfolder per dialog + language, `POSTING.md`).

## English narrator: Sarah only (user asked 2026-11-28)
- **All new English narration uses one clear native English voice: "Sarah – Warm & Conversational"** `h1Q2hoJVsQ8dXy9QYQN5`, eleven_v4.
  Don't use Leo (South Asian accent) for new videos. Sarah versions of the shared lines: `public/audio/en/sarah-your-turn.mp3` (1.68 s,
  "Your turn. Say it!") and `sarah-outro.mp3` (5.60 s, "Follow Lahjio for new Saudi Arabic every day. Start free at lahjio dot com.").
- Older videos (daily days 1–9 EN, Mini dialogue #1 EN hook, Coming soon EN) use Leo and **stay as they are** (user 2026-11-29: no re-voicing).

## "Funny mistakes" skits (started 2026-11-28)
- Skit where a wrong word causes confusion, then the fix: hook → skit with the mistake (red bubble, the Saudi looks around with "?" marks)
  → "OOPS!" stamp + "What went wrong?" card (wrong vs right rows timed to the narration, letter tips) → skit done right (green check)
  → your turn card → reused Daily `Outro`.
- Code: `src/videos/skits.ts` (data + UI text `SUI`, incl. narrator clip paths per language) and `src/videos/Skit.tsx` (timing `skitTimeline`,
  layout anchors per format in `useLay`; reuses `Person`/`Mic` from `Dialogue.tsx`). Compositions `Skit-D{NN}-{BN,EN}-{9x16,4x5,16x9}`.
- Voices: "you" = Fahad `YCN2uLvOoKxKJtRmeub3`, Saudi = Abdulrahman (v4 tags `[confused]`, `[cheerful]` work). Clips `public/audio/skit/s{N}-*.mp3`;
  narration `public/audio/{bn,en}/skit{N}-hook.mp3`, `skit{N}-explain.mp3`.
- QA: `node scripts/qa-skit.mjs <id> [scale] [frames] [filter]` → `out/qa/skit/`. Render: `node scripts/render-skit.mjs [ids] [--lang=EN]` → `out/skits/skit-NN-<slug>/` (+ `out/skits/POSTING.md`).
- #1 `yabgha-abgha`: يبغى موية ("he wants water") → مين يبغى؟ وينه؟ → explanation → أبغى موية → أبشر!  BN 28.5 s, EN 32.5 s.
- Google Drive: "Lahjio Funny Skits" https://drive.google.com/drive/folders/1BhqZtX5Da647F8g83RYTpVOYpaMLqbeR (one subfolder per skit + language, `POSTING.md`).
- Bangla global video (`out/global-bangla/`) is on Drive in "Lahjio – Learn Saudi Arabic in Bangla" https://drive.google.com/drive/folders/1J3SkcBSZ4ZgIy2X6pAe7tDKGLA_ib4mL.

## ElevenLabs
- Voice: **Abdulrahman - Warm, Clear, Commercial** (native Saudi male) `voice_id: KfYUTAF49N2CPU3iKuMi`, model `eleven_v4`
- Flow: "Lahjio promo – Saudi word audio" `HNNLSVvbW8DjC6zBnO86` (add new clips to this flow)
- Download the clip with `creative_get_generations` → `full_res_url` → curl into `public/audio/<name>.mp3`
- Existing clips: `kam-assir.mp3` (كم السعر), `shukran.mp3` (شكراً, unused so far), `kef-halak.mp3` (كيف حالك), `yalla.mp3` (يلا نبدأ)

## Project layout
- `src/copy.ts`: all text for each language (`COPY.bn` / `COPY.en`). Add new strings here.
- `src/theme.ts`: colors, fonts, easing helpers (`ease`, `pop`, `exitOf`), `num()` for Bengali digits, seeded `mulberry32`
- `src/parts.tsx`: `useLayout()` (V = vertical, s = scale unit), `Background`, `Logo`, `PhoneQuiz` (copy of the app's quiz screen), `Speaker`, `Wave`, `Check`, `ArText`, `GradText`
- `src/scenes.tsx`: scenes Hook, Brand, Quiz, Life (phrase cards), Habit (streak/XP/goal), Outro (CTA)
- `src/Main.tsx`: `SHOTS` timing table (one place for all timing), `VOICE` clips, `SFX` table (timed relative to `SHOTS`), BGM with ducking under the voice
- `src/index.ts`: compositions `Lahjio-{BN,EN}-{9x16,16x9}`, ~32s, 30fps, props `{lang, bgm}`
- `public/sfx`, `public/bgm` (Mixkit; current BGM is `house-vibez.mp3`), `public/audio` (ElevenLabs)
- `POSTING-KIT.md`: captions, hashtags, which file goes where, licenses

For a **new feature video**, add a new `Main` (e.g. `src/videos/<Feature>.tsx`) with its own `SHOTS` and register new
composition ids. Reuse `Background`, `Logo`, the Outro CTA and the brand tokens so the series looks consistent.

## Commands
- Re-render every published video in place: `node scripts/render-all.mjs [id-regex] [--workers=2] [--backup=dir]` (resumable via `done.txt` in the backup folder; use a NEW --backup folder for a new round). ~35 s per video. Old green versions are in `out/_old-green-design/` (local only).
- Contact sheets for QA: `node scripts/qa-sheet.mjs <id-regex> [cols] [fractions]` → `out/qa/sheets/<id>.png`. For parallel runs bundle once and pass `BUNDLE=<dir>`; keep to ~3 runs at a time.
- Preview: `npm run dev` (Remotion Studio)
- QA stills (bundles once): `node scripts/stills.mjs Lahjio-BN-9x16 90,354,746 0.4` → `out/qa/`
- Render: `npx remotion render src/index.ts <id> out/final/<id>.mp4 --codec=h264 --crf=18`
- No-music version: add `--props=props-nobgm.json`
- **Fonts are local** (`src/fonts.ts` loads `public/fonts/*.woff2`, copies of the Google Fonts files): no font download at render time.
- **Cloud sessions:** use the personal environment "lahjio-marketing" (allows `elevenlabsusercontent.com` for clip downloads). Run `npm ci` first. Remotion can't download its Chrome there, so set
  `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` (read by `qa-daily.mjs` / `render-daily.mjs`).
- ffmpeg/ffprobe: the system FFmpeg was no longer installed on 2026-12-29; `render-all.mjs` falls back to the copy in `node_modules/@remotion/compositor-win32-x64-msvc/` (fine for `-c copy`). The older render-dialog / viral / now-on-play / social scripts need `ffmpeg` on PATH. `npx remotion ffmpeg` / `npx remotion ffprobe` still work (that build has no `tile`). There is also no Python on this machine.

## Lessons from video #1
- Check stills of both layouts (vertical BN and horizontal EN) before the final render. Long Bengali text overflows narrow vertical cards.
- When Arabic text sits next to a red "?" badge, don't also add `؟` (it shows twice).
- The tapping finger position in `Quiz` is set by hand from the phone's own coordinates (option 1 centre ≈ y 464 × zoom). Re-check it if the phone layout changes.
- Keep text big: captions ≥ ~5% of frame height. Let brand and CTA moments stay on screen ≥ 1s.
- The video-shotcraft skill (Remotion shot recipes + SFX library) was used for method, SFX and BGM. Some SFX (`whoosh-big`, `riser-cine`, `sparkle`, `pop`) have no traceable license source.

## Git
- Repo: https://github.com/mobaarok/lahjio-marketing (branch `main`). Commit code, audio, and posting notes; rendered `*.mp4`, QA stills and logs are git-ignored (videos go to Google Drive).
- **Claude pushes, not the user (user asked 2026-11-26: "you do"):** at the end of every Lahjio task (new video, new audio, caption changes), run `git add -A; git commit; git push` yourself. Never commit `*.mp4` (videos go to Google Drive). Do not commit another session's half-finished edits; push once the work is done.

## Thumbnails and Reel covers (2026-11-26)
- `src/thumbs/root.tsx` (own entry): `yt--promo1-{en,bn}` (1280×720 YouTube) and `reel--promo1-{en,bn}` (1080×1920 Reel cover; key content inside y 240–1680 for the 3:4 grid crop).
- Render: `node scripts/render-thumbs.mjs [filter]` → `out/thumbnails/*.jpg` (+ png). Promo #1 ones are on Drive in "Lahjio Promo Videos" as `Thumbnail-YouTube-Bangla.jpg`, `ReelCover-{English,Bangla}.jpg`.
- Season thumbnails: `src/thumbs/season.tsx` (short titles + bubble line per episode in `EP`). Since 2026-11-29 they are **only used as the first frames of each episode video** (no jpg deliverables); `SEASON_THUMBS` compositions remain for previewing in Studio.
- Global EN video (2026-11-29): `yt--global-en`, `reel--global-en` ("LEARN SAUDI ARABIC / IN ENGLISH", PH/IN/UK/US flags via the exported `Flag`
  from `Global.tsx`, plane on a dotted path, bubble with transliteration big + Arabic small). On Drive in "Lahjio – Learn Saudi Arabic in English"
  as `Thumbnail-YouTube-English.jpg`, `ReelCover-English.jpg`.
- Global BN video (2026-11-29): `yt--global-bn`, `reel--global-bn` (same layout: "সৌদি আরবি শেখো" + "সহজ বাংলায়" tag, BD + IN flags,
  bubble কাম আস-সি'র? = দাম কত?). Text per language in `GTXT`. On Drive in "Lahjio – Learn Saudi Arabic in Bangla" as
  `Thumbnail-YouTube-Bangla.jpg`, `ReelCover-Bangla.jpg`.

## Viral image posts (made 2026-12-29)
- 26 shareable posts per language (19–26 = set 3, `src/insta/viral2.tsx`, posting days 11, 13, 17, 19: mood faces, work week, price puzzle, suitcase home, worked hard today, broken Arabic fixed, tongue twister, 4 roommates; 17–18 = funny drawn characters, `src/insta/funny.tsx`, posting day 21): 01–08 (shared words, "on the way" meme, one-word chat, bingo, levels, price-tag test, miss you, 3 words) and
  09–16 (6 ways to say yes, salary battery, odd letter, what I tell Mom, city roll call, day 1 vs 1 year, patience proverb, 15 or 50). Code `src/insta/viral.tsx`,
  still ids `ig--<lang>--07-viral--NN-slug` → `out/instagram/{bangla,english}/07-viral/`; captions `out/instagram/viral-captions.md`.
- Upload folder `Viral-Images_post-any-day`. Post in pairs (odd = indigo, even = light) before an odd "more post" (days 25, 29, 31, 35, 37, 41, 43, 47) so the grid stays a checkerboard.
- QA: `bash scripts/qa-viral-images.sh '07-viral--(09|1[0-6])'` (Bangla text is taller: check the footer isn't covered).
- Funny posts (user, 2026-12-30: "funny ones instead"): `Guy` in `funny.tsx` is a reusable half-body character (moods grin/lost/proud, poses tea/scratch/salute). The joke is on the learner, never on Saudis.
  Ideas saved for later: "Everyday objects" set (shop receipt, boss's missed calls, medicine packet, boarding pass).
- To add more: new component + `VIRAL_POSTS` entry (always in pairs) + caption section with the same slug. No invented statistics ("90% fail") and no jokes about religion or Saudis.
- `Face` in `viral2.tsx` = reusable drawn head (9 moods, chef hat / phone). "Broken Arabic" pairs come from the app's `broken-arabic.json` (40+ more there). Don't write perfume as "ইতর" in Bangla (it is an insult): use "ইত্র".
- `VIRAL_DAYS` in `build-upload.mjs` is by pair number, one day per pair; the only odd days left in 11–51 are 15 (free PDF) and 45 (Ramadan).
- User decision 2026-12-29: **no new videos for days 23+ for now, images only.**

## Ramadan and Eid pack 2027 (made 2026-12-29)
- 10 image posts per language in 5 date-bound pairs (1, 7, 14, 24 Feb and 8 Mar 2027; expected Ramadan 8 Feb, Eid 9 Mar, moon decides). Code `src/insta/ramadan.tsx`,
  still ids `ig--<lang>--08-ramadan-eid--NN-slug`; captions `out/instagram/ramadan-captions.md`; dates in `RAMADAN` in `build-upload.mjs` and in `UPLOAD-GUIDE.md` (keep both the same).
- Upload folder `Ramadan-Eid-2027_post-on-the-dates`. Pairs work on any day: the image with the other colour than the last post goes first.
- QA: `bash scripts/qa-viral-images.sh <id-regex> 08-ramadan-eid` (second argument = folder). Next year: change the dates and re-render.

## Job phrase sheets (made 2026-12-29)
- 12 images per language, one per trade pack live on lahjio.com (8 phrases: "you'll hear" + "you say"). Code `src/insta/jobs.tsx`, still ids `ig--<lang>--10-jobs--NN-slug`, captions `out/instagram/job-captions.md`.
- **Phrases come from the app's content packs** (`../lahjio-web/project-files/content-packs/job-*.json`, read only, never edit that project from here):
  `node scripts/import-job-phrases.mjs` writes `src/insta/jobsData.json` (choose phrases by id in `PICK`; it converts ā/ī/ū to aa/ee/oo). Good source for any new content.
- lahjio.com counts **13** job packs on the landing page because it includes the "Finding or changing a job" course; the course page shows **12** trades. Local packs that aren't live: ac, carpenter, hotel, maintenance, painter, petrol, supermarket.
- Upload folder `Job-Phrase-Sheets_post-any-day`; pairs on days 23, 27, 33, 39, 49, 51 (`JOB_DAYS` in `build-upload.mjs`, also in `UPLOAD-GUIDE.md`).

## Free PDF "50 Saudi phrases for your first week" (made 2026-12-29)
- 10 pages (cover, how to use, 7 day pages, CTA), BN + EN. Phrases `src/pdf/phrases50.mjs` (must stay exactly 50, no repeats), layout + announcement image `scripts/build-pdf.mjs`
  (HTML printed by Remotion's headless Chrome; no Python needed). Output `out/free-pdf/{bangla,english}/`, texts `out/free-pdf/messages.md`. PDFs are in git.
- QA: `powershell -ExecutionPolicy Bypass -File scripts/pdf-to-png.ps1 <pdf> <out-dir>` renders the real PDF pages (Windows' own engine). Long phrases put the Arabic on the second line.
- Upload folder `Free-PDF_50-Saudi-Phrases`. The numbers on the last page (2,600+, 13 job packs, free for now) must match lahjio.com.

## Google Play store listing (made 2026-12-29)
- Icon, banner (1024×500), 8 screenshots (1080×1920) per language and texts. `node scripts/build-play-store.mjs [bn|en|check]` builds them and checks Google's size and character limits.
  App screens `src/play/screens/{bn,en}/N-name.png` → `out/play-store/`; texts `out/play-store/LISTING.md`. Upload folder `Google-Play-Store_launch-day`.
- **Final style (user, 2026-12-29): tilted 3D phones**; the straight set is the backup. Build with `node scripts/build-play-store.mjs angled [bn|en]` → `out/play-store/angled/`, positions and angles in `ANGLED`. In the upload folder the angled set is in `Bangla/` + `English/`, the straight one in `Backup_Straight-Style/`.
- **The screenshots are final (user, 2026-12-29):** they come from the website app, and the user confirmed the Android app looks the same. Its project isn't on this computer.
  If the app's design changes, replace the files in `src/play/screens` and re-run: Google requires real screens of the app.
- How they were made: a temporary copy of the web app outside the project, with a made-up learner ("Rahim") and a mock API, driven by headless Chrome. Never use the user's own account.
- Google's rules: no "free / new / best / #1 / download now" in the images, name or short description; caption max 20% of a screenshot; no phone picture or store badge in the banner.
- 217 of the 2,616 words had no recorded audio on 2026-12-29, so don't write "every word has audio" in new texts until that is fixed.

## "Before you fly" pack (made 2026-12-29)
- 10-page PDF (checklist, 36 phrases, emergency numbers), one-page A4 sheet with an agency stamp box, announcement post ("comment FLY"), agency text. BN is for Bangladeshis (BMET card); EN is for any country.
  Data `src/pdf/fly.mjs`, layout `scripts/build-fly-pack.mjs` → `out/fly-pack/` (+ `messages.md`). Upload folder `Before-You-Fly-Pack`. Links and QR go to `/{bn,en}/blog/50-phrases-before-flying/`.
- The phrase-guide design (`guideCss`, `phrasePages`, `guideFoot`) lives in `src/pdf/kit.mjs` and is shared with the driver PDF: rebuild and check both after changing it.
- Practical facts (emergency numbers, SFDA medicine permit, BMET card) were checked on 2026-12-29. Re-check before a reprint, and don't add rules without a source.

## Driver phrase PDF + A4 QR poster (made 2026-12-29)
- Data `src/pdf/driver.mjs` (36 phrases in 6 pages, marked say/hear, fare numbers, 8 poster phrases), layout `scripts/build-driver-poster.mjs`, shared print bits + `qr()` in `src/pdf/kit.mjs`.
  Output `out/driver-pdf/` and `out/poster/` (`{bangla,english}/` + `messages.md`), PDFs in git. For another job: add a data file and reuse the `guide` layout.
- `lahjio.com/en` and `/bn` work again (checked signed out in a real browser 2026-12-30; they were 404 on 2026-12-29). **Bangla bio links use `lahjio.com/bn`**, because plain lahjio.com opened in English. The home page has one default language (Bangla until Dec 2026, then English) and no language link, so the poster QR codes go to
  `/{bn,en}/learn/` and the driver PDFs go to `/{bn,en}/blog/arabic-for-drivers/`. Printed QR codes can't be changed: those addresses must keep working.
- After any change, decode the QR from the rendered page (jsqr + pngjs, install them outside the project). `pdf-to-png.ps1` renders the pages but sometimes never exits: use a short timeout and look at the PNGs, they are there.
- Upload folders `Free-PDF_Driver-Phrases` and `Poster-A4_print-and-hang`.

## Stories pack (made 2026-12-30, Bangla only)
- 15 Story images (1080×1920), 3 for each of the 5 highlights (শুরু, বাক্য, কুইজ, টিপস, অ্যাপ). Code `src/insta/stories.tsx`, still ids `ig--bangla--11-stories--NN-highlight-slug`; sticker texts `out/instagram/stories-guide.md`.
- **English waits until the user has checked the Bangla set.** Then add English text and the `src/play/screens/en` screenshots, and drop the `lang === 'bn'` check in `root.tsx`.
- Text stays in y 260–1580 (the apps cover the rest). Stories with a sticker keep an empty area; `StickerMap` renders the help picture `00-HELP-…`: keep its positions the same as the layout.
- Upload folder `Bangla/Stories-Pack_one-a-day` (+ `STICKERS.txt`); days 1–13 in the calendar (`storyOf` in `build-upload.mjs`, also in `UPLOAD-GUIDE.md`).

## WhatsApp cards (made 2026-12-29)
- 12 square cards per language (1080×1080), one phrase each, made to be forwarded: `src/insta/whatsapp.tsx` (data in `CARDS`), still ids `ig--<lang>--09-whatsapp--NN-slug`.
  Messages with a tappable link: `out/whatsapp/messages.md`. Upload folder `WhatsApp-Cards_send-2-or-3-a-week` (+ `MESSAGES.txt`).
- lahjio.com is big on every card and there is no Instagram handle, because people who get a forward don't know Lahjio. To add one: a `CARDS` entry + a message section with the same slug.

## Instagram images (made 2026-11-26)
- **Two accounts:** Bangla = **@lahjiobn**, English = **@lahjioapp** (user corrected this; don't swap them). Same designs, text per language.
- Remotion stills in `src/insta/` with their own entry `src/insta/root.tsx` (not in `src/index.ts`). `kit.tsx` = frame/header/footer, icons, cards,
  language context (`useT()('বাংলা', 'English')`, `HANDLE`, `useNum` for Bengali digits); `launch.tsx` = 9-post launch grid; `week1.tsx` = week-1 posts (Day 1 carousel);
  `week2.tsx` = days 8+ (folder `04-week-2/`, same topics as the daily Reels, keep alternating green/light); `extras.tsx` = profile pic, highlight covers, grid previews (`after-day-9` = all 18 posts). `more.tsx` + `tpl.tsx` = 41-post "more posts" series (folder `05-more-posts/NN-slug`, odd = green, even = light, no dates on images; data-driven layouts in `tpl.tsx`) and `06-milestones/`; order + captions in `MORE-POSTS-PLAN.md`. No language toggle is shown on the images (user: "no need to add language switch").
- Render: `node scripts/render-insta.mjs [filter] [scale]` → `out/instagram/{bangla,english}/<folder>/<name>.png` (still id `ig--<bangla|english>--folder--name`).
  Captions/bio/order: `out/instagram/{bangla,english}/POSTING-PLAN.md`.
- Google Drive: "Lahjio Instagram – Bangla (@lahjiobn)" https://drive.google.com/drive/folders/1KNUTXeaUbqtd_rZjwRh7BtKKyjqTBj9w and
  "Lahjio Instagram – English (@lahjioapp)" https://drive.google.com/drive/folders/1Mj19smZYKyyysKea5Nu1r4ca9VhdMMOf. The Drive connector can't replace a file's content: re-upload and trash the old one.
- Feed 1080×1350; the grid crops to 3:4, so keep content in the centre ~1000px. Posts alternate green/light so the grid is a checkerboard: keep alternating for new posts.
- Since the Dec 2026 rebrand the "green" variant (`v="green"`, `GREEN_BG`, `followers-*-green`) is **indigo**; names kept. QA: `node scripts/render-insta.mjs <regex> 0.3` then `node scripts/qa-insta-sheets.mjs` → `out/qa/sheets/ig-*.png`.
- Avoid emoji in images (use SVG icons). Watch Bengali double meanings (e.g. غالي "gali" reads as an insult).

## Facebook page + LinkedIn company page images (made 2026-11-29)
- Code `src/social/social.tsx` (registered in `src/insta/root.tsx`, ids `social--<platform>--<lang>--<name>`). Render: `node scripts/render-social.mjs`
  → `out/social/` (+ `SETUP.md`, `previews/` with phone + computer views and the profile picture on top). Copied into the upload package as
  `Facebook-LinkedIn-Profile-Setup/`.
- Profile picture = the smile logo's face on full-bleed lime (`Profile`): Facebook 1080², LinkedIn logo 400². No ffmpeg needed any more.
- Facebook cover **1640 × 924**: phones show all of it (640×360), computers the middle 1640×624 band → text stays in y 150–774,
  lower-left kept empty for the profile picture. BN + EN versions. Phrase bubbles: transliteration big, Arabic small.
- LinkedIn company cover **2256 × 382** (2× 1128×191), English only, text from x ≈ 600 (clear of the logo).

## "Survival Saudi Arabic" seasons (Season 1 "At the shop" made 2026-11-29)
- Grew out of the Mini dialogue series: same engine (`src/videos/dialogs.ts` + `Dialogue.tsx`), 7 seasons × 10 episodes planned
  (shop, taxi, hospital, Jawazat, bank, restaurant, worksite). **Plan and what goes to YouTube vs app/web: `GUIDELINE.md`.**
  Episode ids: season 1 = 1–10, season 2 = 11–20, … (`SLUGS` in `render-dialog.mjs`). Captions: `out/dialogs/POSTING.md`.
- Round 2 now plays a **repeat of every line in the user's own cloned voice**: "Mobarok Bangla" `q7BSj7IyEzNH4FUWsE7N` (BN) /
  "Mobarok English" `4KVzGfTxLD7fdrQOQGKC` (EN), normal pace (no `[slowly]` tag: user said it was too slow). Clips
  `public/audio/mobarok/{bn,en}-d{N}-l{i}.mp3`, lengths in each line's `rep.sec`; a "আবার শোনো / Listen again" chip shows meanwhile.
- **Bubbles: transliteration BIG, Arabic script small** (user rule, all rounds), meaning from round 2. Labels "সিজন ১ · দোকানে" / "পর্ব N".
- Avatars: `saudi` (ghutra), `shop` (viewer as shopkeeper, indigo Lahjio cap), `worker` (viewer as customer, blue shirt).
  Season 1: viewer is the customer in eps 2–6, 8; the shopkeeper in 1, 7, 9, 10.
- EN your-turn/outro use Sarah (`sarah-your-turn.mp3`, `sarah-outro.mp3`); EN hooks Sarah (ep 1 hook re-voiced). ElevenLabs flow
  "Lahjio – Season 1 At the shop (ep 2–10)" `GWrXhGQPZmwljVMpDWHk`.
- Downloading many clips: `creative_get_flow_run_status` takes 20 session ids and returns signed `content_url`s (faster than get_generations).
- **Season 2 "Taxi / Uber" (ids 11–20, made 2026-11-29):** viewer is the driver (new `driver` avatar: black cap with a yellow checker band,
  grey shirt) in 11, 16, 18, 19 and the passenger (`worker`) in the rest. ElevenLabs flow "Lahjio – Season 2 Taxi (ep 11–20)" `rdNup6xlWzjS0gXSuBAq`.
  YouTube picks: eps 1, 2, 5 (ids 11, 12, 15). Avatars now live in `src/videos/avatars.tsx` (re-exported from `Dialogue.tsx`).
- **Season 3 "At work / boss" (ids 21–30, made 2026-11-29):** viewer = `builder` avatar (orange hard hat, hi-vis vest), Saudi = boss ("يا مدير").
  Thumbnail top decoration = hazard tape. ElevenLabs flow "Lahjio – Season 3 Worksite (ep 21–30)" `KolO3cVifRPw7hvJ4r6j`. YouTube picks: eps 2, 5, 7.
  **User rule: everyday Saudi dialect, not MSA** (أبغى/وش/ليش/مرة/شوي/زين/عطني/جيب/ودّ/المستوصف). Seasons renumbered: 3 worksite, 4 bank, 5 hospital, 6 jawazat, 7 restaurant.
- Chat bubbles shrink to 90% when an episode has a transliteration longer than 30 characters (keeps the 4th bubble clear of the 9:16 bottom edge).
- **Output rule (user, 2026-11-29): only 2 files per language**: `TikTok-Reels-Shorts_9x16.mp4` + `YouTube-Facebook_16x9.mp4` (both with music).
  No noMusic and no 4:5 for these. `render-dialog.mjs` deletes the old extra files.
- **Every episode opens with its thumbnail**: `DLG_COVER` (20 frames) shows `SeasonReel` (portrait) / `SeasonYT` (16:9) from `src/thumbs/season.tsx`,
  then fades into the hook. `render-dialog.mjs` also embeds frame 0 as mp4 cover art (`attached_pic`). **No separate thumbnail jpg files**
  (season1 jpgs were removed). New seasons: add the titles to `EP` and a top decoration in `TopDeco` (shop = awning, taxi = checker band).

## "Viral Reels" (made 2026-11-29)
- User asked for "a few viral videos, reels only, keep it short, in a folder called viral video": **9:16 only**, one file per video
  and language, ~23–30 s, in `out/viral video/{Bangla,English}/NN_<Title>.mp4` (+ `POSTING.md` with captions and order).
- Formats: 01 book Arabic vs Saudi (book word struck out → Saudi word), 02 what Saudis say vs what they mean,
  03 3-second challenge (Saudi line → 3-2-1 ring → answer + replay; end asks "comment your score").
- Code: data + text `src/videos/virals.ts`, component `src/videos/Viral.tsx` (`vTimeline` from clip lengths; frame 0 = hook = cover;
  content shifted down `OY` px to clear the Reels top bar). Compositions `Viral-V{NN}-{BN,EN}-9x16`.
- Audio `public/audio/viral/` (Abdulrahman for Saudi lines, Shadhin / Sarah hooks), ElevenLabs flow "Lahjio – Viral Reels" `sB4TACc8YEZtFM9uCN5V`.
- QA: `node scripts/qa-viral.mjs [ids] [scale] [frames]` → `out/qa/viral/`. Render: `node scripts/render-viral.mjs [ids] [--lang=EN]` (names in `FILES`).
- New reel: add a `VIRALS` entry (kinds `vs` / `means` / `quiz`) + a `FILES` entry in the render script.

## Upload package for Google Drive (user, 2026-11-29)
- The user uploads to Drive **manually** and wants **original full-quality files only** (no compressed `drive/` copies) and only
  `TikTok-Reels-Shorts_9x16.mp4` + `YouTube-Facebook_16x9.mp4` per video.
- `node scripts/build-upload.mjs` builds `out/LAHJIO-UPLOAD/` (git-ignored; videos are hard links, no extra disk):
  `{Bangla,English}/Day-NN_<title>/` = one folder per posting day (2 videos + that day's Instagram images + `CAPTION.txt`),
  `Day-00_Profile-Setup`, `Milestones_…`, `App-Website-Only/Season-N_…/EpNN-…` (the 21 non-public season episodes),
  plus `00-START-HERE.md` (copy of `UPLOAD-GUIDE.md`, the platform guide) and `01-POSTING-ORDER.md` (day-by-day checklist).
- **The user follows `UPLOAD-GUIDE.md` + `01-POSTING-ORDER.md` (rewritten 2026-12-29).** Keep both simple and correct: when folders, days or files change, edit `UPLOAD-GUIDE.md`,
  re-run the build, and check the two agree. `out/PUBLISH-ORDER.md` is retired. The checklist is generated (labels in `videoDays()`), so don't edit it in the package.
- **Dated calendar (2026-12-30): Day 1 = Fri 1 Jan 2027** (user had not started posting), Day 51 = 20 Feb. `--start=YYYY-MM-DD` / `START` in `build-upload.mjs` moves everything; extras per day are in `EXTRAS`, `VIRAL_DAYS`, `JOB_DAYS`
  (the build stops if an image pair lands on a Ramadan date). Also writes `02-CALENDAR-REMINDERS.ics`. When the start date changes, fix the dates in `UPLOAD-GUIDE.md` too. **A rebuild wipes the user's ticks in `01-POSTING-ORDER.md`: ask where they are first.**
- **Posting day ≠ phrase number:** phrase N is on posting day N+1 (day 1 = promo). Always say which one you mean; the user mixed them up.
- Covers: only season episodes, Viral Reels and Launch Day open on their cover (frame 0). Promo and global have `COVER-Reel.jpg` + `THUMBNAIL-YouTube.jpg` in their day folder;
  daily phrases, coming soon and the skit start on an empty frame, so the guide says to pick the frame at ~2 s.
- Order: day 1 promo + launch grid, days 2–10 daily phrases + week posts, 11 coming soon, 12 skit, 13 global, 14–22 the 9 public
  season episodes (`PUBLIC_EPS`), days 23–51 Instagram "more posts". When new videos are made, add them to `videoDays()` and re-run. Viral Reels go to `{Bangla,English}/Viral-Reels_post-any-day/` (built from `out/viral video/`).

## Realistic AI presenter video (made 2026-12-29)
- User asked for "a real like human avatar marketing video". **Male presenter only (user: "i only need the male face")**, same man in Bangla and English (English added on request 2026-12-29). `out/ai-presenter/{bangla,english}/` (9:16 + 16:9, ~31 s, `POSTING.md`).
- Code: `src/videos/Presenter.tsx`, data + word timings `src/videos/presenterData.ts`. Compositions `Presenter-{BN,EN}-{9x16,16x9}`.
  Render `node scripts/render-presenter.mjs [--lang=EN] [--fmt=9x16] [--bundle=<dir>]`; QA stills with `--stills=0,275 --scale=0.35`
  (`--bundle=<dir> --bundle-only` first, then parallel runs can share the bundle).
- **HeyGen** connector: Free plan = **1 video a month, 720p, HeyGen watermark** (don't crop or cover the watermark; it sits lower right).
  One `create_video_from_studio` call can hold several scenes with different avatars. Check `get_account_info` for what is left: the counter can still
  show 1 after a render. BN = first 28.00 s of video `cbdec623606fe18b1a68d66ee334468e`, EN = video `e6ee785ccaa4412341af26648236a233`; local copies
  `public/video/presenter-{bn,en}.mp4` are git-ignored (download again from HeyGen if missing).
- AI presenter (fictional, made from a prompt): the man `401b4706a0a2f520c43655012da1735f`. Use this one for new presenter videos.
- Voices: BN Shadhin; EN "Mason Reed" (native American male, listed as "Johnny" in results) `II2zvu784M1JmLdcOa7B`, because a male face needs a male voice
  (the cloned "Mobarok English" voice no longer exists in the ElevenLabs account). 3 lines each in `public/audio/avatar/{bn,en}-{1,2,3}.mp3`, joined as `-full.mp3` with a 2.2 s pause where
  the Saudi clip `kam-assir.mp3` plays. ElevenLabs `creative_get_flow_run_status` returns per-word timings (used for the captions).
- Upload package: stand-alone folder `AI-Presenter-Video_post-any-day` per language, not a numbered day (user, 2026-12-29).
- Keep the "AI presenter" label and never script the avatar as a real student or testimonial.
