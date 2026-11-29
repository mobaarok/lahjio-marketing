# Lahjio video guideline: what goes where

**Rule of thumb: YouTube shows *what to say*. The app and website are where people *practise* it.**
YouTube and social media bring new learners in. The app keeps them by giving them more, and deeper, practice.

---

## 1. The "Survival Saudi Arabic" series (situation episodes)

7 seasons × 10 episodes. Each episode is a 4-line real-life chat played 3 times:
1. **Just listen**: Saudi voices only, with transliteration on screen.
2. **Listen with meaning**: after every line, **Mobarok** (your own voice) repeats the Arabic so viewers hear how a Bengali speaker says it.
3. **Your turn**: the viewer's lines are silent pauses with a countdown. The viewer speaks.

| Season | Situation | Status |
|---|---|---|
| 1 | 🛒 At the shop | ✅ Episodes 1–10 made |
| 2 | 🚕 Taxi / Uber | ✅ Episodes 11–20 made |
| 3 | 🏗️ Worksite & boss | ✅ Episodes 21–30 made |
| 4 | 🏦 Bank & money transfer | next |
| 5 | 🏥 Hospital & pharmacy | |
| 6 | 🛂 Jawazat, police & government | |
| 7 | 🍽️ Restaurant (customer + worker) | |

Seasons were renumbered on 2026-11-29 to follow the order they are made in (Worksite became Season 3).

---

## 2. Where each episode goes (Season 1)

| Ep | Topic | YouTube Shorts / Reels / TikTok | App + website |
|---|---|---|---|
| 1 | Buying water | ▶️ yes | 📱 yes |
| 2 | Is there cheaper? | – | 📱 |
| 3 | Out of stock | – | 📱 |
| 4 | Paying by card | ▶️ yes | 📱 |
| 5 | Where is it? | – | 📱 |
| 6 | By the kilo | – | 📱 |
| 7 | No change | ▶️ yes | 📱 |
| 8 | Expired item | – | 📱 |
| 9 | Phone credit | – | 📱 |
| 10 | Opening hours | – | 📱 |

**Why only 3 on YouTube:** those three are the most searched and the most shareable. The other 7 give people a reason to open the app.
Facebook and Instagram can get a few more (for example episodes 2 and 9) if you want more posts, but keep at least half of every season app-only.

## 2b. Where each episode goes (Season 2: Taxi / Uber)

In Season 2 the viewer is sometimes the **driver** (yellow checker cap) and sometimes the **passenger**.

| Ep (id) | Topic | You are | YouTube Shorts / Reels / TikTok | App + website |
|---|---|---|---|---|
| 1 (11) | Where to? | driver | ▶️ yes | 📱 yes |
| 2 (12) | Giving directions | passenger | ▶️ yes | 📱 |
| 3 (13) | Driver can't find you | passenger | – | 📱 |
| 4 (14) | Slow down, please | passenger | – | 📱 |
| 5 (15) | Fix the fare first | passenger | ▶️ yes | 📱 |
| 6 (16) | Stuck in traffic | driver | – | 📱 |
| 7 (17) | Wait for me | passenger | – | 📱 |
| 8 (18) | AC, please | driver | – | 📱 |
| 9 (19) | Cash or card? | driver | – | 📱 |
| 10 (20) | Forgot my phone | passenger | – | 📱 |

## 2c. Where each episode goes (Season 3: At work / boss)

The viewer is the worker (orange hard hat, hi-vis vest) talking to a Saudi boss. All lines are **everyday Saudi dialect**, not textbook Arabic (أبغى, وش, ليش, مرة, شوي, زين, عطني, جيب, ودّ, المستوصف, ثنتين).

| Ep (id) | Topic | YouTube Shorts / Reels / TikTok | App + website |
|---|---|---|---|
| 1 (21) | When do we start? | – | 📱 |
| 2 (22) | "I didn't understand, say it again" | ▶️ yes | 📱 |
| 3 (23) | Asking for a tool | – | 📱 |
| 4 (24) | It's too hot | – | 📱 |
| 5 (25) | Prayer time | ▶️ yes | 📱 |
| 6 (26) | Overtime | – | 📱 |
| 7 (27) | When is payday? | ▶️ yes | 📱 |
| 8 (28) | Sick leave | – | 📱 |
| 9 (29) | Job done | – | 📱 |
| 10 (30) | Asking for a day off | – | 📱 |

### Extra YouTube formats (from the same files)
- **Season compilation (16:9, about 3–4 min):** after a season is finished, join the 3 public episodes and add a short "7 more conversations in the Lahjio app" card at the end.
- **Mega video (15–20 min):** every 2–3 seasons, "All conversations in one video". People save it and keep it playing in the background.
- **End screen / pinned comment on every YouTube video:** "পুরো সিরিজ + প্র্যাকটিস → Lahjio অ্যাপে / lahjio.com".

---

## 3. Which file to upload where

Every episode has **only 2 files per language** in `out/dialogs/season-N-<name>/dialog-NN-<slug>/{bangla,english}/` (one folder per season: `season-1-shop`, `season-2-taxi`, …):

| File | Upload to |
|---|---|
| `TikTok-Reels-Shorts_9x16.mp4` | YouTube Shorts, Instagram Reels, Facebook Reels, TikTok (and the Instagram/Facebook feed) |
| `YouTube-Facebook_16x9.mp4` | **App and website video player**, YouTube long-form compilations, Facebook |

- **Thumbnail:** every video **opens with its own thumbnail** (Reel cover in 9:16, YouTube thumbnail in 16:9), and the same image is embedded as the mp4 cover art. There are no separate thumbnail files. On YouTube/Instagram, pick the first frame as the cover.

- **App/website:** use the **16:9** file in the lesson player (it suits phones held sideways and laptops). If the player is portrait-only, use the 9:16 one.
- **Bangla vs English:** Bangla files → @lahjiobn, Bangla YouTube and the app in Bangla mode. English files → @lahjioapp and the app's English mode.
- Captions and hashtags for every episode are in `out/dialogs/POSTING.md`.

---

## 4. How to show videos inside the app / website

- A **"Situations" tab** with the 7 seasons as cards; each season opens a list of 10 episodes.
- **Unlock path:** watch episode → short quiz ("What did the shopkeeper say?") → XP → next episode unlocks. This ties into streaks.
- Under each video: the 4 lines as text (transliteration big, Arabic small, meaning) and an **"Add to my flashcards"** button.
- Add later when the app supports it: a subtitle toggle (Arabic / transliteration / meaning / none), a slow-replay button for each line, and recording your own voice during "your turn".

---

## 5. Posting schedule (suggestion)

- **YouTube / Reels / TikTok:** 2 situation Shorts per week, plus the Daily phrase videos on the other days.
- **App:** release one full season every 2–3 weeks and announce it in the app and on social ("Season 2: Taxi is now in the app").
- Post at times workers are free: **after Isha (9–11 pm Saudi time)** and on **Friday afternoon**.

---

## 6. Production rules (keep every video consistent)

- **Voices: ElevenLabs only.**
  - Saudi lines: Abdulrahman (the Saudi) and Fahad (the "you" side).
  - Repeat: **Mobarok Bangla / Mobarok English**, at a normal speaking pace (no `[slowly]` tag).
  - Narrators: Shadhin (Bangla) and Sarah (English).
- **On-screen text:** the **transliteration is the big line** and the Arabic script is small, because most learners can't read Arabic.
- Always make Bangla and English versions: **only 9:16 + 16:9, with music** (2 files per language). Every video starts with its thumbnail (no separate jpg files).
- Keep dialogues to **4 short lines**. Avoid words that sound rude in Bangla (for example غالي).
- Episode ids: Season 1 = 1–10, Season 2 = 11–20, Season 3 = 21–30, and so on (`src/videos/dialogs.ts`).
- **Dialect check:** write every line the way Saudis talk every day, never MSA/book Arabic (أبغى not أريد, وش not ماذا, ليش not لماذا, مرة not جداً, عطني not أعطني).
