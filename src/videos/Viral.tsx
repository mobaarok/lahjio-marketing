// Viral Reels (9:16 only): hook (also the cover / first frame) → items → end card with a comment prompt.
// Data and text in ./virals.ts. Timing is computed from clip lengths (vTimeline).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArText, Background, Check, GradText, Logo, Word, Speaker, Wave} from '../parts';
import {C, EASE_IO, FBN, GRAD_CARD, ease, lin, num, pop} from '../theme';
import {MeansItem, QuizItem, VIRALS, VItem, VLang, VUI, Viral as ViralT, VsItem} from './virals';

const F = (sec: number) => Math.ceil(sec * 30);
const abs: React.CSSProperties = {position: 'absolute'};
const RED = '#dc2626';
const OY = 110; // items sit lower: Reels covers the top ~200px with its own UI
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ───────────── timing ─────────────
const itemT = (it: VItem) => {
  if (it.kind === 'vs') return {dur: 84, play: 30};
  if (it.kind === 'means') return {dur: 96, play: 8};
  const play = 12;
  const cd = play + F(it.sec) + 4; // countdown start
  const reveal = cd + 90; // 3 seconds
  const replay = reveal + 8;
  return {dur: replay + Math.max(36, F(it.sec) + 14), play, cd, reveal, replay};
};

export const vTimeline = (v: ViralT, lang: VLang) => {
  let t = 0;
  const hook = {from: 0, dur: Math.max(72, 6 + F(v.hookSec[lang]) + 10), vo: 6};
  t += hook.dur;
  const items = v.items.map((it) => {
    const x = {...itemT(it), from: t};
    t += x.dur;
    return x;
  });
  const endVo = v.endSec ? F(v.endSec[lang]) : 0;
  const end = {from: t, dur: Math.max(100, 8 + endVo + 56), vo: 8};
  t += end.dur;
  return {hook, items, end, total: t};
};
type TL = ReturnType<typeof vTimeline>;

export type ViralProps = {id: number; lang: VLang; bgm: boolean};

export const ViralReel: React.FC<ViralProps> = ({id, lang, bgm}) => {
  const v = VIRALS.find((x) => x.id === id)!;
  const T = vTimeline(v, lang);

  const voice: {from: number; src: string; len: number}[] = [
    {from: T.hook.vo, src: `audio/viral/${lang}-v${id}-hook.mp3`, len: F(v.hookSec[lang])},
  ];
  const sfx: {from: number; src: string; volume: number; dur?: number}[] = [{from: 0, src: 'sfx/impact-cine-big.mp3', volume: 0.3, dur: 50}];
  v.items.forEach((it, i) => {
    const x = T.items[i];
    const sec = it.kind === 'vs' ? it.saudi.sec : it.sec;
    const src = it.kind === 'vs' ? it.saudi.audio : it.audio;
    voice.push({from: x.from + x.play, src, len: F(sec)});
    sfx.push({from: x.from - 2, src: 'sfx/swoosh-quick.mp3', volume: 0.25});
    if (it.kind === 'vs') {
      sfx.push({from: x.from + 14, src: 'sfx/bass-hit-short.mp3', volume: 0.4});
      sfx.push({from: x.from + 26, src: 'sfx/pop.mp3', volume: 0.22});
      sfx.push({from: x.from + 46, src: 'sfx/switch-tap.mp3', volume: 0.3});
    } else if (it.kind === 'means') {
      sfx.push({from: x.from + 6, src: 'sfx/pop.mp3', volume: 0.2});
      sfx.push({from: x.from + 40, src: 'sfx/pop.mp3', volume: 0.25});
      sfx.push({from: x.from + 42, src: 'sfx/shimmer-sparkle-sweep.mp3', volume: 0.22, dur: 40});
    } else {
      const q = x as Required<typeof x>;
      sfx.push({from: x.from + q.play - 3, src: 'sfx/switch-tap.mp3', volume: 0.3});
      [0, 30, 60].forEach((d) => sfx.push({from: x.from + q.cd + d, src: 'sfx/typewriter-hit-soft.mp3', volume: 0.45}));
      sfx.push({from: x.from + q.reveal, src: 'sfx/bass-hit-short.mp3', volume: 0.35});
      sfx.push({from: x.from + q.reveal + 2, src: 'sfx/shimmer-sparkle-sweep.mp3', volume: 0.25, dur: 40});
      voice.push({from: x.from + q.replay, src, len: F(sec)});
    }
  });
  if (v.endSec) voice.push({from: T.end.from + T.end.vo, src: `audio/viral/${lang}-v${id}-end.mp3`, len: F(v.endSec[lang])});
  sfx.push({from: T.end.from + 4, src: 'sfx/impact-cine-big.mp3', volume: 0.35, dur: 60});
  sfx.push({from: T.end.from + 10, src: 'sfx/shimmer-sparkle-sweep.mp3', volume: 0.22, dur: 45});

  const duck = (f: number) => {
    let d = 1;
    for (const x of voice) d = Math.min(d, interpolate(f, [x.from - 6, x.from, x.from + x.len, x.from + x.len + 10], [1, 0.35, 0.35, 1], clamp));
    return d;
  };

  return (
    <AbsoluteFill style={{fontFamily: FBN}}>
      <Background />
      <Stage v={v} lang={lang} T={T} />
      {voice.map((x, i) => (
        <Sequence key={`v${i}`} from={x.from} durationInFrames={x.len + 15}>
          <Audio src={staticFile(x.src)} />
        </Sequence>
      ))}
      {sfx.map((x, i) => (
        <Sequence key={`s${i}`} from={Math.max(0, x.from)} durationInFrames={x.dur ?? 40}>
          <Audio src={staticFile(x.src)} volume={x.volume} />
        </Sequence>
      ))}
      {bgm ? (
        <Audio
          src={staticFile('bgm/house-vibez.mp3')}
          volume={(f) => 0.22 * duck(f) * interpolate(f, [0, 6, T.total - 30, T.total], [0.6, 1, 1, 0], clamp)}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ───────────── helpers ─────────────
// font size that keeps a single line inside maxW (rough width per char = k * size)
// Bengali strings count vowel signs as chars, so they need a smaller factor
const fit = (text: string, base: number, maxW: number, k = 0.56) =>
  Math.min(base, maxW / Math.max(1, text.length * k * (/[ঀ-৿]/.test(text) ? 0.8 : 1)));

// hook lines: *...* toggles the gradient highlight (may span lines)
const HookLines: React.FC<{lines: string[]; size: number}> = ({lines, size}) => {
  let hl = false;
  return (
    <div style={{textAlign: 'center', fontSize: size, fontWeight: 700, color: C.ink, lineHeight: 1.22}}>
      {lines.map((ln, i) => {
        const parts = ln.split('*');
        const out = parts.map((p, j) => {
          if (j > 0) hl = !hl;
          return p ? <span key={j}>{hl ? <GradText>{p}</GradText> : p}</span> : null;
        });
        return <div key={i}>{out}</div>;
      })}
    </div>
  );
};

const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties; green?: boolean}> = ({children, style, green}) => (
  <div
    style={{
      background: green ? GRAD_CARD : '#fff',
      border: green ? 'none' : `2px solid ${C.line}`,
      borderRadius: 48,
      boxShadow: green ? '0 24px 60px rgba(81,69,229,0.35)' : '0 20px 50px rgba(19,16,43,0.10)',
      padding: '34px 40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{children: React.ReactNode; color: string; bg: string}> = ({children, color, bg}) => (
  <div style={{display: 'inline-block', background: bg, color, borderRadius: 40, padding: '10px 34px', fontSize: 50, fontWeight: 700}}>{children}</div>
);

const Xmark: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  </div>
);

// struck-through text: bar grows 0..1
const Strike: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    {children}
    <span style={{...abs, left: '-4%', top: '52%', height: 14, width: `${108 * p}%`, background: RED, borderRadius: 8, transform: 'rotate(-4deg)'}} />
  </span>
);

const playing = (f: number, at: number, len: number) => (f >= at && f < at + len + 4 ? Math.min(1, lin(f, at, at + 4)) * (1 - lin(f, at + len, at + len + 4)) : 0);

// ───────────── stage ─────────────
const Stage: React.FC<{v: ViralT; lang: VLang; T: TL}> = ({v, lang, T}) => {
  const f = useCurrentFrame();
  const {width: W} = useVideoConfig();
  const idx = T.items.findIndex((x) => f >= x.from && f < x.from + x.dur);
  const wm = 1 - ease(f, T.end.from - 6, T.end.from + 4);

  return (
    <AbsoluteFill>
      {/* watermark */}
      <div style={{...abs, top: 180, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: wm}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,255,255,0.88)', border: `1px solid ${C.line}`, borderRadius: 40, padding: '8px 24px 8px 10px'}}>
          <Logo size={54} />
          <span style={{fontSize: 38, fontWeight: 700, color: C.ink}}><Word /></span>
          <span style={{fontSize: 32, fontWeight: 600, color: C.muted}}>· {v.badge[lang]}</span>
        </div>
      </div>

      {f < T.hook.dur ? <Hook v={v} lang={lang} f={f} dur={T.hook.dur} /> : null}

      {idx >= 0 ? (
        <ItemScene key={idx} it={v.items[idx]} t={T.items[idx] as any} lf={f - T.items[idx].from} v={v} lang={lang} i={idx} W={W} />
      ) : null}

      {/* progress dots */}
      {idx >= 0 ? (
        <div style={{...abs, top: 1790, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18}}>
          {v.items.map((_, i) => (
            <div key={i} style={{width: i === idx ? 56 : 20, height: 20, borderRadius: 20, background: i <= idx ? C.green : C.line}} />
          ))}
        </div>
      ) : null}

      {f >= T.end.from ? <End v={v} lang={lang} lf={f - T.end.from} /> : null}
    </AbsoluteFill>
  );
};

// ───────────── hook (frame 0 = cover, fully visible) ─────────────
const Hook: React.FC<{v: ViralT; lang: VLang; f: number; dur: number}> = ({v, lang, f, dur}) => {
  const out = 1 - ease(f, dur - 8, dur, EASE_IO);
  const breathe = 1 + 0.02 * Math.sin(f / 8);
  const lines = v.hook[lang];
  const size = lines.length > 2 ? 104 : 116;
  return (
    <AbsoluteFill style={{opacity: out, transform: `scale(${0.96 + 0.04 * out})`}}>
      <div style={{...abs, top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: 'rotate(-3deg)', background: '#ffeee8', color: '#9a3a1f', border: '4px solid #ffb49e', borderRadius: 44, padding: '12px 40px', fontSize: 54, fontWeight: 700}}>
          {v.badge[lang]}
        </div>
      </div>
      <div style={{...abs, top: 570, left: 50, right: 50, transform: `scale(${breathe})`}}>
        <HookLines lines={lines} size={size} />
      </div>
      <div style={{...abs, top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Teaser v={v} lang={lang} f={f} />
      </div>
    </AbsoluteFill>
  );
};

const Teaser: React.FC<{v: ViralT; lang: VLang; f: number}> = ({v, lang, f}) => {
  const wob = Math.sin(f / 6) * 2;
  if (v.items[0].kind === 'vs') {
    const it = v.items[0];
    return (
      <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
        <Card style={{width: 400, transform: `rotate(${-4 + wob * 0.3}deg)`, position: 'relative'}}>
          <div style={{fontSize: 40, fontWeight: 600, color: C.muted}}>{v.labels.a[lang]}</div>
          <div style={{fontSize: 96, fontWeight: 700, color: C.muted}}>
            <Strike p={1}>{it.book.tr[lang]}</Strike>
          </div>
          <div style={{...abs, top: -30, right: -24}}>
            <Xmark size={84} />
          </div>
        </Card>
        <Card green style={{width: 400, transform: `rotate(${4 - wob * 0.3}deg)`, position: 'relative'}}>
          <div style={{fontSize: 40, fontWeight: 600, color: C.mint}}>{v.labels.b[lang]}</div>
          <div style={{fontSize: 96, fontWeight: 700, color: '#fff'}}>{it.saudi.tr[lang]}</div>
          <div style={{...abs, top: -30, right: -24}}>
            <Check size={84} bg={C.mint} color={C.ink} />
          </div>
        </Card>
      </div>
    );
  }
  if (v.items[0].kind === 'means') {
    const it = v.items[1] as MeansItem; // "bukra": the funniest one
    return (
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
        <Card style={{padding: '30px 70px', transform: `rotate(${-2 + wob * 0.3}deg)`}}>
          <div style={{fontSize: 120, fontWeight: 700}}>
            <GradText>{it.tr[lang]}</GradText>
          </div>
        </Card>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{fontSize: 90, fontWeight: 700, color: C.ink}}>=</div>
          <div style={{background: C.ink, color: '#fff', borderRadius: 40, padding: '14px 50px', fontSize: 90, fontWeight: 700, transform: `rotate(${3 - wob * 0.3}deg)`}}>???</div>
        </div>
      </div>
    );
  }
  // quiz: a big "3" timer
  return <Ring p={1} label={num(3, lang)} size={360} />;
};

const Ring: React.FC<{p: number; label: string; size: number; numScale?: number}> = ({p, label, size, numScale = 1}) => {
  const r = 44;
  const L = 2 * Math.PI * r;
  return (
    <div style={{width: size, height: size, position: 'relative'}}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: 'rotate(-90deg)'}}>
        <circle cx="50" cy="50" r={r} fill="#fff" stroke={C.line} strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={p < 0.34 ? RED : C.green} strokeWidth="8" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      </svg>
      <div style={{...abs, inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.5 * numScale, fontWeight: 700, color: C.ink, lineHeight: 1}}>
        {label}
      </div>
    </div>
  );
};

// ───────────── items ─────────────
type IT = {dur: number; play: number; cd?: number; reveal?: number; replay?: number};

const ItemScene: React.FC<{it: VItem; t: IT; lf: number; v: ViralT; lang: VLang; i: number; W: number}> = ({it, t, lf, v, lang, i, W}) => {
  const inP = ease(lf, 0, 10);
  const outP = ease(lf, t.dur - 8, t.dur, EASE_IO);
  const x = (1 - inP) * W * 0.25 - outP * W * 0.25;
  return (
    <AbsoluteFill style={{opacity: inP * (1 - outP), transform: `translate(${x}px, ${OY}px)`}}>
      {it.kind === 'vs' ? <VsScene it={it} lf={lf} t={t} v={v} lang={lang} /> : null}
      {it.kind === 'means' ? <MeansScene it={it} lf={lf} t={t} v={v} lang={lang} /> : null}
      {it.kind === 'quiz' ? <QuizScene it={it} lf={lf} t={t} v={v} lang={lang} i={i} /> : null}
    </AbsoluteFill>
  );
};

const Center: React.FC<{top: number; children: React.ReactNode; style?: React.CSSProperties}> = ({top, children, style}) => (
  <div style={{...abs, top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', ...style}}>{children}</div>
);

const VsScene: React.FC<{it: VsItem; lf: number; t: IT; v: ViralT; lang: VLang}> = ({it, lf, t, v, lang}) => {
  const strike = ease(lf, 12, 20);
  const shake = lf >= 14 && lf < 26 ? Math.sin(lf * 2.2) * 10 * (1 - lin(lf, 14, 26)) : 0;
  const dim = 1 - 0.35 * strike;
  const sa = pop(lf, 22, 18);
  const mean = pop(lf, 44, 16);
  const pl = playing(lf, t.play, F(it.saudi.sec));
  const trB = it.book.tr[lang];
  const trS = it.saudi.tr[lang];
  return (
    <>
      <Center top={250}>
        <Label color={C.muted} bg="#efece5">{v.labels.a[lang]}</Label>
      </Center>
      <Center top={350}>
        <Card style={{width: 860, opacity: dim, transform: `translateX(${shake}px)`, position: 'relative'}}>
          <div style={{fontSize: fit(trB, 120, 760), fontWeight: 700, color: C.body, lineHeight: 1.2}}>
            <Strike p={strike}>{trB}</Strike>
          </div>
          <ArText size={60} color={C.muted}>{it.book.ar}</ArText>
          <div style={{...abs, top: -34, right: -20, transform: `scale(${pop(lf, 14, 14)})`}}>
            <Xmark size={96} />
          </div>
        </Card>
      </Center>
      {/* arrow */}
      <Center top={735} style={{opacity: ease(lf, 18, 26)}}>
        <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke={C.green} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v16M5 13l7 7 7-7" />
        </svg>
      </Center>
      <Center top={850} style={{opacity: Math.min(1, sa * 1.5)}}>
        <Label color={C.green7} bg={C.g50}>{v.labels.b[lang]}</Label>
      </Center>
      <Center top={950}>
        <Card green style={{width: 900, transform: `scale(${Math.max(0, sa) * (1 + 0.04 * pl)})`, position: 'relative'}}>
          <div style={{fontSize: fit(trS, 170, 800), fontWeight: 700, color: '#fff', lineHeight: 1.15}}>{trS}</div>
          <ArText size={66} color={C.mint}>{it.saudi.ar}</ArText>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 8, height: 50}}>
            <Speaker size={44} color="#fff" />
            <Wave active={pl} color="#fff" h={46} />
          </div>
          <div style={{...abs, top: -34, right: -20, transform: `scale(${pop(lf, 26, 14)})`}}>
            <Check size={96} bg={C.mint} color={C.ink} />
          </div>
        </Card>
      </Center>
      <Center top={1420}>
        <div style={{transform: `scale(${Math.max(0, mean)})`, background: C.ink, color: '#fff', borderRadius: 44, padding: '16px 56px', fontSize: fit(it.mean[lang], 84, 860, 0.6), fontWeight: 700}}>
          = {it.mean[lang]}
        </div>
      </Center>
    </>
  );
};

const MeansScene: React.FC<{it: MeansItem; lf: number; t: IT; v: ViralT; lang: VLang}> = ({it, lf, t, v, lang}) => {
  const a = pop(lf, 2, 16);
  const lit = ease(lf, 20, 30);
  const m = pop(lf, 40, 18);
  const pl = playing(lf, t.play, F(it.sec));
  const tr = it.tr[lang];
  const mean = it.mean[lang];
  return (
    <>
      <Center top={260}>
        <Label color={C.green7} bg={C.g50}>{v.labels.a[lang]}</Label>
      </Center>
      <Center top={370}>
        <Card style={{width: 900, transform: `scale(${Math.max(0, a) * (1 + 0.03 * pl)})`}}>
          <div style={{fontSize: fit(tr, 150, 720), fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap'}}>
            <GradText>{tr}</GradText>
          </div>
          <ArText size={64} color={C.muted}>{it.ar}</ArText>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6, height: 50}}>
            <Speaker size={44} color={C.green} />
            <Wave active={pl} color={C.green} h={46} />
          </div>
        </Card>
      </Center>
      <Center top={800} style={{opacity: lit, transform: `translateY(${(1 - lit) * 20}px)`}}>
        <div style={{fontSize: 52, fontWeight: 600, color: C.muted, textAlign: 'center', padding: '0 60px'}}>{it.lit[lang]}</div>
      </Center>
      <Center top={960} style={{opacity: Math.min(1, m * 1.5)}}>
        <Label color="#9a3a1f" bg="#ffeee8">{v.labels.b[lang]}</Label>
      </Center>
      <Center top={1070}>
        <Card green style={{width: 900, minHeight: 300, justifyContent: 'center', transform: `scale(${Math.max(0, m)}) rotate(${-1.5 * Math.max(0, m)}deg)`}}>
          <div style={{fontSize: mean.length > 16 ? 96 : 112, fontWeight: 700, color: '#fff', textAlign: 'center', lineHeight: 1.2}}>{mean}</div>
        </Card>
      </Center>
    </>
  );
};

const QuizScene: React.FC<{it: QuizItem; lf: number; t: IT; v: ViralT; lang: VLang; i: number}> = ({it, lf, t, v, lang, i}) => {
  const cd = t.cd!;
  const rv = t.reveal!;
  const len = F(it.sec);
  const pl = Math.max(playing(lf, t.play, len), playing(lf, t.replay!, len));
  const pulse = 1 + 0.06 * pl * Math.sin(lf * 0.6);
  const revealed = lf >= rv;
  const sec = Math.min(2, Math.floor((lf - cd) / 30));
  const tick = lf >= cd ? (lf - cd) % 30 : 0;
  const ringP = lf < cd ? 1 : 1 - lin(lf, cd, rv);
  const ans = pop(lf, rv, 18);
  const mean = pop(lf, rv + 10, 16);
  const tr = it.tr[lang];
  return (
    <>
      <Center top={250}>
        <Label color="#9a3a1f" bg="#ffeee8">{VUI[lang].q(num(i + 1, lang), num(v.items.length, lang))}</Label>
      </Center>
      <Center top={380}>
        <div style={{fontSize: 60, fontWeight: 700, color: C.ink, marginBottom: 24}}>{v.labels.a[lang]}</div>
        <div
          style={{
            width: 270,
            height: 270,
            borderRadius: 270,
            background: GRAD_CARD,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${pop(lf, 2, 16) * pulse})`,
            boxShadow: `0 0 0 ${24 * pl}px rgba(81,69,229,0.15), 0 24px 50px rgba(81,69,229,0.35)`,
          }}
        >
          <Speaker size={130} color="#fff" />
        </div>
        <div style={{marginTop: 26, height: 70}}>
          <Wave active={pl} color={C.green} h={70} bars={11} />
        </div>
      </Center>

      {!revealed ? (
        <Center top={920} style={{opacity: ease(lf, cd - 10, cd)}}>
          <div style={{fontSize: 64, fontWeight: 700, color: C.body, marginBottom: 30}}>{v.labels.b[lang]}</div>
          <Ring p={ringP} label={num(3 - Math.max(0, sec), lang)} size={380} numScale={1 + 0.25 * (1 - ease(tick, 0, 10))} />
        </Center>
      ) : (
        <>
          <Center top={930}>
            <Card style={{width: 900, transform: `scale(${Math.max(0, ans)})`}}>
              <div style={{fontSize: 44, fontWeight: 700, color: C.muted}}>{VUI[lang].answer}</div>
              <div style={{fontSize: fit(tr, 124, 800), fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap'}}>
                <GradText>{tr}</GradText>
              </div>
              <ArText size={60} color={C.muted}>{it.ar}</ArText>
            </Card>
          </Center>
          <Center top={1330}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${Math.max(0, mean)})`, background: C.green, color: '#fff', borderRadius: 48, padding: '18px 50px 18px 22px', fontSize: fit(it.mean[lang], 84, 760, 0.6), fontWeight: 700, boxShadow: `0 8px 0 ${C.green7}`}}>
              <Check size={80} bg="#fff" color={C.green} />
              {it.mean[lang]}
            </div>
          </Center>
        </>
      )}
    </>
  );
};

// ───────────── end card ─────────────
const End: React.FC<{v: ViralT; lang: VLang; lf: number}> = ({v, lang, lf}) => {
  const u = VUI[lang];
  const ask = pop(lf, 0, 16);
  const lg = pop(lf, 10, 20);
  const t1 = ease(lf, 18, 32);
  const cta = pop(lf, 26, 18);
  const breathe = lf > 46 ? 1 + 0.03 * Math.sin((lf - 46) / 7) : 1;
  return (
    <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{transform: `scale(${Math.max(0, ask)}) rotate(-2deg)`, background: '#ffeee8', border: '4px solid #ffb49e', borderRadius: 48, padding: '28px 50px', marginBottom: 90, maxWidth: 940}}>
        <div style={{fontSize: 78, fontWeight: 700, color: '#9a3a1f', lineHeight: 1.25, whiteSpace: 'pre-line'}}>{v.ask[lang]}</div>
      </div>
      <div style={{transform: `scale(${Math.max(0, lg)})`, filter: 'drop-shadow(0 20px 36px rgba(81,69,229,0.35))'}}>
        <Logo size={190} wave={lin(lf, 14, 30)} />
      </div>
      <div style={{fontSize: 100, fontWeight: 700, color: C.ink, marginTop: 12, opacity: Math.min(1, lg * 2), lineHeight: 1}}><Word /></div>
      <div style={{marginTop: 26, opacity: t1, transform: `translateY(${(1 - t1) * 24}px)`, fontSize: 56, fontWeight: 700, color: C.body, padding: '0 60px'}}>{u.follow}</div>
      <div
        style={{
          marginTop: 40,
          transform: `scale(${Math.max(0, cta) * breathe})`,
          background: C.green,
          color: '#fff',
          borderRadius: 28,
          padding: '18px 48px',
          fontSize: 52,
          fontWeight: 700,
          boxShadow: `0 8px 0 ${C.green7}, 0 20px 40px rgba(81,69,229,0.3)`,
        }}
      >
        {u.cta} · lahjio.com
      </div>
    </AbsoluteFill>
  );
};
