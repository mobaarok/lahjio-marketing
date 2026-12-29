// Realistic AI presenter video (HeyGen avatar + ElevenLabs voice) with word-by-word captions and brand graphics.
// 9:16 = presenter full screen. 16:9 = graphics left, presenter in a rounded frame right. Data in ./presenterData.ts.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArText, Background, Check, Logo, Speaker, Wave} from '../parts';
import {C, FBN, ease, lin, pop} from '../theme';
import {P_LEN, P_TALK, P_UI, P_WORDS, PLang, lineAt} from './presenterData';

const F = (s: number) => Math.round(s * 30);
const abs: React.CSSProperties = {position: 'absolute'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const talkOf = (l: PLang) => F(P_TALK[l]) - 3;
export const pTotal = (l: PLang) => talkOf(l) + 96;
export type PresenterProps = {lang: PLang; bgm: boolean};

const Brand: React.FC<{size: number}> = ({size}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.28, background: 'rgba(255,255,255,0.94)', borderRadius: size, padding: `${size * 0.16}px ${size * 0.5}px ${size * 0.16}px ${size * 0.2}px`, boxShadow: '0 8px 24px rgba(19,16,43,0.16)'}}>
    <Logo size={size} />
    <span style={{fontFamily: FBN, fontWeight: 800, letterSpacing: '-0.04em', fontSize: size * 0.74, color: C.ink, lineHeight: 1}}>
      lahjio<span style={{color: C.green}}>.</span>
    </span>
  </div>
);

export const Presenter: React.FC<PresenterProps> = ({lang, bgm}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const V = height > width;
  const u = P_UI[lang];
  const L = lineAt(lang);
  const saudi = F(P_LEN[lang][0] + 0.45);
  const sLen = 32;
  const l2 = F(L[1]);
  const l3 = F(L[2]);
  const TALK = talkOf(lang);
  const P_TOTAL = pTotal(lang);
  const talking = f < TALK;

  const sfx: [number, string, number][] = [
    [saudi - 8, 'pop', 0.25],
    [l2 + F(u.meanAt), 'pop', 0.22],
    ...u.chips.map(([, t]) => [l2 + F(t), 'pop', 0.2] as [number, string, number]),
    [l3 + 2, 'swoosh-quick', 0.2],
    ...u.places.map(([, t]) => [l3 + F(t), 'switch-tap', 0.25] as [number, string, number]),
    [l3 + F(u.ctaAt), 'pop', 0.25],
    [TALK, 'shimmer-sparkle-sweep', 0.22],
  ];
  const duck = (x: number) => (x < TALK ? 0.3 : interpolate(x, [TALK, TALK + 12], [0.3, 1], clamp));

  const video = <OffthreadVideo muted src={staticFile(`video/presenter-${lang}.mp4`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />;
  const cards = <Cards lang={lang} V={V} saudi={saudi} sLen={sLen} l2={l2} l3={l3} />;
  const caps = <Caption lang={lang} V={V} />;
  const ai = (
    <div style={{fontSize: V ? 34 : 26, fontWeight: 600, color: '#fff', background: 'rgba(19,16,43,0.7)', borderRadius: 20, padding: '4px 16px'}}>{u.ai}</div>
  );

  return (
    <AbsoluteFill style={{fontFamily: FBN}}>
      <Background />
      {talking && V ? (
        <AbsoluteFill>
          {video}
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(19,16,43,0) 58%, rgba(19,16,43,0.38) 82%)'}} />
          <div style={{...abs, top: 118, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Brand size={72} /></div>
          <div style={{...abs, top: 935, left: 60, right: 60, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{cards}</div>
          <div style={{...abs, top: 1310, left: 50, right: 50, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{caps}</div>
          <div style={{...abs, top: 1590, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{ai}</div>
        </AbsoluteFill>
      ) : null}
      {talking && !V ? (
        <AbsoluteFill>
          <div style={{...abs, right: 110, top: 40, width: 562, height: 1000, borderRadius: 48, overflow: 'hidden', border: '8px solid #fff', boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(19,16,43,0.25)'}}>
            {video}
            <div style={{...abs, bottom: 18, left: 18}}>{ai}</div>
          </div>
          <div style={{...abs, left: 110, top: 70}}><Brand size={76} /></div>
          <div style={{...abs, left: 110, top: 220, width: 1060, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{cards}</div>
          <div style={{...abs, left: 110, top: 690, width: 1060, height: 290, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{caps}</div>
        </AbsoluteFill>
      ) : null}
      {!talking ? <End lang={lang} lf={f - TALK} V={V} /> : null}

      <Audio src={staticFile(`audio/avatar/${lang}-full.mp3`)} />
      <Sequence from={saudi} durationInFrames={50}><Audio src={staticFile('audio/kam-assir.mp3')} /></Sequence>
      {sfx.map(([at, n, v], i) => (
        <Sequence key={i} from={at} durationInFrames={45}><Audio src={staticFile(`sfx/${n}.mp3`)} volume={v} /></Sequence>
      ))}
      {bgm ? <Audio src={staticFile('bgm/house-vibez.mp3')} volume={(x) => 0.2 * duck(x) * interpolate(x, [P_TOTAL - 25, P_TOTAL], [1, 0], clamp)} /> : null}
    </AbsoluteFill>
  );
};

const Caption: React.FC<{lang: PLang; V: boolean}> = ({lang, V}) => {
  const t = useCurrentFrame() / 30;
  const L = lineAt(lang);
  const chunks = P_WORDS[lang].flatMap((line, i) => line.map((ws) => ws.map(([w, a, b]) => ({w, a: a + L[i], b: b + L[i]}))));
  const i = chunks.findIndex((c, k) => t >= (k ? c[0].a - 0.06 : 0) && t < Math.min(c[c.length - 1].b + 0.35, chunks[k + 1] ? chunks[k + 1][0].a - 0.06 : 1e9));
  if (i < 0) return null;
  const c = chunks[i];
  // frame 0 is also the cover, so the first caption doesn't pop in
  const p = i === 0 ? 1 : interpolate(t, [c[0].a - 0.06, c[0].a + 0.12], [0.88, 1], clamp);
  return (
    <div style={{transform: `scale(${p})`, background: '#fff', borderRadius: 36, padding: V ? '14px 34px' : '18px 40px', textAlign: 'center', fontSize: V ? 76 : 82, fontWeight: 700, lineHeight: 1.32, textWrap: 'balance', color: C.ink, boxShadow: '0 14px 40px rgba(19,16,43,0.22)'}}>
      {c.map((x, k) => (
        <React.Fragment key={k}>
          <span style={{background: t >= x.a && t < (c[k + 1]?.a ?? x.b + 0.1) ? C.mint : 'transparent', borderRadius: 16, padding: '0 10px', margin: '0 -7px'}}>{x.w}</span>
          {k < c.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </div>
  );
};

const Cards: React.FC<{lang: PLang; V: boolean; saudi: number; sLen: number; l2: number; l3: number}> = ({lang, V, saudi, sLen, l2, l3}) => {
  const f = useCurrentFrame();
  const u = P_UI[lang];
  const card: React.CSSProperties = {background: C.green, color: '#fff', borderRadius: 44, boxShadow: '0 20px 50px rgba(19,16,43,0.32)', display: 'flex', flexDirection: 'column', alignItems: 'center'};
  const chipFrom = l2 + F(u.chips[0][1]);
  const phraseEnd = chipFrom - 12;
  if (f < saudi - 8) {
    // hook headline, fully visible on frame 0 (cover)
    return (
      <div style={{textAlign: 'center', fontWeight: 700, fontSize: V ? 92 : 112, lineHeight: 1.45, whiteSpace: 'nowrap', opacity: 1 - lin(f, saudi - 16, saudi - 8)}}>
        <div><span style={{background: C.ink, color: '#fff', borderRadius: 26, padding: '4px 34px'}}>{u.hook[0]}</span></div>
        <div style={{marginTop: 12}}><span style={{background: C.mint, color: C.ink, borderRadius: 26, padding: '4px 34px'}}>{u.hook[1]}</span></div>
      </div>
    );
  }
  if (f >= saudi - 8 && f < phraseEnd) {
    const on = f >= saudi && f < saudi + sLen ? 1 : 0;
    const m = pop(f, l2 + F(u.meanAt), 14);
    return (
      <div style={{...card, padding: V ? '18px 56px 24px' : '34px 80px 38px', transform: `scale(${pop(f, saudi - 8, 14) * (1 - ease(f, phraseEnd - 8, phraseEnd))})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
          <Speaker size={V ? 58 : 76} color={C.mint} />
          <div style={{fontSize: V ? 104 : 130, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{u.tr}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, height: V ? 64 : 84}}>
          <ArText size={V ? 48 : 62} color="#dcd8ff">كم السعر؟</ArText>
          <Wave active={on} color={C.mint} h={44} />
        </div>
        {f >= l2 ? (
          <div style={{marginTop: 10, transform: `scale(${m})`, background: C.mint, color: C.ink, borderRadius: 26, padding: '4px 36px', fontSize: V ? 58 : 72, fontWeight: 700, lineHeight: 1.35}}>= {u.mean}</div>
        ) : null}
      </div>
    );
  }
  if (f >= chipFrom && f < l3 - 4) {
    return (
      <div style={{display: 'flex', flexDirection: 'column', gap: V ? 14 : 22, alignItems: 'flex-start', opacity: 1 - lin(f, l3 - 12, l3 - 4)}}>
        {u.chips.map(([txt, t]) => {
          const p = pop(f, l2 + F(t), 14);
          return (
            <div key={txt} style={{opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * p})`, display: 'flex', alignItems: 'center', gap: 20, background: C.ink, color: '#fff', borderRadius: 60, padding: V ? '10px 38px 10px 14px' : '16px 50px 16px 20px', fontSize: V ? 50 : 66, fontWeight: 700, lineHeight: 1.35, whiteSpace: 'nowrap'}}>
              <Check size={V ? 58 : 76} bg={C.mint} color={C.ink} />
              {txt}
            </div>
          );
        })}
      </div>
    );
  }
  const cta = l3 + F(u.ctaAt);
  if (f >= l3 && f < cta) {
    return (
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: V ? 20 : 34, opacity: 1 - lin(f, cta - 8, cta)}}>
        <div style={{...card, flexDirection: 'row', gap: 22, padding: V ? '10px 50px' : '20px 70px', transform: `scale(${pop(f, l3 + 2, 16)})`, fontWeight: 700, fontSize: V ? 92 : 124, lineHeight: 1.3, whiteSpace: 'nowrap'}}>
          {u.five}<span style={{fontSize: V ? 56 : 76, color: C.mint}}>{u.fiveSub}</span>
        </div>
        <div style={{display: 'flex', gap: 18}}>
          {u.places.map(([p, t]) => (
            <div key={p} style={{transform: `scale(${pop(f, l3 + F(t), 14)})`, background: C.ink, color: '#fff', borderRadius: 50, padding: V ? '8px 38px' : '14px 50px', fontSize: V ? 54 : 70, fontWeight: 700, lineHeight: 1.35}}>{p}</div>
          ))}
        </div>
      </div>
    );
  }
  if (f >= cta) {
    return (
      <div style={{...card, padding: V ? '26px 64px' : '44px 90px', transform: `scale(${pop(f, cta, 16) * (1 + 0.02 * Math.sin(f / 6))})`}}>
        <div style={{fontSize: V ? 108 : 140, fontWeight: 700, lineHeight: 1.15}}>lahjio.com</div>
        <div style={{marginTop: 12, background: C.mint, color: C.ink, borderRadius: 28, padding: '6px 44px', fontSize: V ? 60 : 74, fontWeight: 700, lineHeight: 1.35}}>{u.cta}</div>
      </div>
    );
  }
  return null;
};

const End: React.FC<{lang: PLang; lf: number; V: boolean}> = ({lang, lf, V}) => {
  const u = P_UI[lang];
  const p = pop(lf, 0, 16);
  const c = pop(lf, 14, 18);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingBottom: V ? 120 : 0}}>
      <div style={{transform: `scale(${0.7 + 0.3 * p})`}}><Logo size={V ? 260 : 190} wave={lin(lf, 0, 18)} /></div>
      <div style={{fontSize: V ? 96 : 88, fontWeight: 700, color: C.ink, lineHeight: 1.25, textWrap: 'balance', margin: V ? '44px 70px 0' : '24px 60px 0', opacity: ease(lf, 4, 16)}}>{u.endTitle}</div>
      <div style={{marginTop: V ? 50 : 34, transform: `scale(${c * (lf > 34 ? 1 + 0.03 * Math.sin((lf - 34) / 7) : 1)})`, background: C.green, color: '#fff', borderRadius: 40, padding: '18px 60px', fontSize: V ? 74 : 66, fontWeight: 700, boxShadow: `0 10px 0 ${C.green7}`, whiteSpace: 'nowrap'}}>
        {u.cta} · lahjio.com
      </div>
      <div style={{marginTop: V ? 64 : 48, display: 'flex', flexDirection: V ? 'column' : 'row', alignItems: 'center', gap: 22, opacity: ease(lf, 24, 36)}}>
        {u.stats.map((x) => (
          <div key={x} style={{background: C.mint, color: C.ink, borderRadius: 40, padding: '8px 40px', fontSize: V ? 56 : 48, fontWeight: 700, lineHeight: 1.35}}>{x}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
