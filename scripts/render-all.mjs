// Re-renders EVERY published video in place (used for the Dec 2026 rebrand).
// Usage: node scripts/render-all.mjs [id-regex] [--workers=2] [--backup=out/_old-green-design]
// - one shared bundle, N videos at a time; safe to stop and re-run (finished ids are listed in <backup>/done.txt)
// - each video is rendered to a temp file first; the old file is then moved to the backup folder and replaced.
import {bundle} from '@remotion/bundler';
import {getCompositions, renderMedia, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const opt = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const re = new RegExp(process.argv.slice(2).find((a) => !a.startsWith('--')) ?? '.');
const workers = Number(opt('workers', 2));
const backup = opt('backup', 'out/_old-green-design');
const doneFile = path.join(backup, 'done.txt');
fs.mkdirSync(backup, {recursive: true});
const done = new Set(fs.existsSync(doneFile) ? fs.readFileSync(doneFile, 'utf8').split(/\r?\n/) : []);

// system ffmpeg if installed, otherwise the copy inside Remotion (enough for -c copy)
const bundled = fs.globSync('node_modules/@remotion/compositor-*/ffmpeg*').filter((f) => /ffmpeg(\.exe)?$/.test(f))[0];
let ffmpeg = 'ffmpeg';
try { execFileSync('ffmpeg', ['-version'], {stdio: 'ignore'}); } catch { ffmpeg = path.resolve(bundled); }

const FMT = {'9x16': 'TikTok-Reels-Shorts_9x16', '16x9': 'YouTube-Facebook_16x9'};
const FOLDER = {BN: 'bangla', EN: 'english'};
const VIRAL = {1: {BN: '01_Boier-Arabi-vs-Saudi-Arabi', EN: '01_Book-Arabic-vs-Saudi-Arabic'}, 2: {BN: '02_Saudi-Ja-Bole-vs-Ashole-Ja-Bojhay', EN: '02_What-Saudis-Say-vs-What-They-Mean'}, 3: {BN: '03_Tin-Second-Challenge', EN: '03_3-Second-Challenge'}};
const one = (glob) => {
  const m = fs.globSync(glob);
  if (m.length !== 1) throw new Error(`${glob}: ${m.length} folders`);
  return m[0];
};
// composition id -> {out, cover}  (null = not a published file, e.g. 4:5)
const target = (id) => {
  const m = id.match(/^(\w+?)(?:-[DV](\d+))?-(BN|EN)-(9x16|16x9)$/);
  if (!m) return null;
  const [, kind, n, L, fmt] = m;
  const f = `${FOLDER[L]}/${FMT[fmt]}.mp4`;
  if (kind === 'Lahjio') return {out: `out/final/${id}.mp4`};
  if (kind === 'Global') return {out: `out/${L === 'EN' ? 'global-english' : 'global-bangla'}/${FMT[fmt]}.mp4`};
  if (kind === 'ComingSoon') return {out: `out/coming-soon/${f}`};
  if (kind === 'NowOnPlay') return {out: `out/now-on-play/${f}`, cover: true};
  if (kind === 'Daily') return {out: `${one(`out/daily/day-${n}-*`)}/${f}`};
  if (kind === 'Skit') return {out: `${one(`out/skits/skit-${n}-*`)}/${f}`};
  if (kind === 'Dialog') return {out: `${one(`out/dialogs/season-*/dialog-${n}-*`)}/${f}`, cover: true};
  if (kind === 'Viral') return {out: `out/viral video/${L === 'BN' ? 'Bangla' : 'English'}/${VIRAL[+n][L]}.mp4`, cover: true};
  return null;
};

const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const jobs = (await getCompositions(serveUrl, {browserExecutable})).map((c) => ({c, t: target(c.id)})).filter(({c, t}) => t && re.test(c.id) && !done.has(c.id));
console.log(`${jobs.length} videos to render, ${workers} at a time`);
let n = 0;
const failed = [];
const move = (a, b) => { try { fs.renameSync(a, b); } catch { fs.copyFileSync(a, b); fs.rmSync(a); } };
const render = async ({c: composition, t}) => {
  const t0 = Date.now();
  const raw = path.join(os.tmpdir(), `lahjio-${composition.id}.mp4`);
  const base = {serveUrl, composition, inputProps: composition.props, browserExecutable};
  await renderMedia({...base, codec: 'h264', crf: 18, outputLocation: raw, concurrency: Math.max(2, Math.floor((os.cpus().length * 0.67) / workers))});
  let ready = raw;
  if (t.cover) {
    const png = raw.replace(/mp4$/, 'png');
    ready = raw.replace(/\.mp4$/, '-cover.mp4');
    await renderStill({...base, output: png, frame: 0});
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', raw, '-i', png, '-map', '0', '-map', '1', '-c', 'copy', '-disposition:v:1', 'attached_pic', '-movflags', '+faststart', ready]);
    fs.rmSync(raw);
    fs.rmSync(png);
  }
  const old = path.join(backup, path.relative('out', t.out));
  if (fs.existsSync(t.out) && !fs.existsSync(old)) {
    fs.mkdirSync(path.dirname(old), {recursive: true});
    fs.renameSync(t.out, old);
  }
  fs.mkdirSync(path.dirname(t.out), {recursive: true});
  move(ready, t.out);
  fs.appendFileSync(doneFile, composition.id + '\n');
  console.log(`[${++n}/${jobs.length}] ${t.out} (${Math.round((Date.now() - t0) / 1000)}s)`);
};
await Promise.all(Array.from({length: workers}, async () => {
  for (let j; (j = jobs[n0()]); ) await render(j).catch((e) => { failed.push(j.c.id); console.error('FAILED', j.c.id, e.message); });
}));
function n0() { render.i = (render.i ?? -1) + 1; return render.i; }
console.log(failed.length ? `FAILED: ${failed.join(' ')}` : 'ALL DONE');
process.exit(failed.length ? 1 : 0);
