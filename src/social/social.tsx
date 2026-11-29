// Facebook page + LinkedIn company page images (profile pictures and covers), registered in src/insta/root.tsx.
// Still id "social--<platform>--<lang>--<name>" renders to out/social/<platform>/<lang>/<name>.png (scripts/render-social.mjs).
//
// Sizes (platform guidelines, checked 2026-11-29):
//  - Facebook profile picture: square, shown as a circle (196 px on phones). We export 1080 x 1080.
//  - Facebook cover: shown 820 x 312 on computers and 640 x 360 on phones. We export 1640 x 924 (16:9-ish, sharp on
//    retina). Phones show the whole image; computers show only the middle 1640 x 624 band (150 px cut top and bottom).
//    The page's profile picture overlaps the bottom-left corner, so that corner stays empty.
//  - LinkedIn company logo: 400 x 400 (square). LinkedIn company cover: 1128 x 191; we export 2x (2256 x 382).
//    The company logo overlaps the cover's lower left, so the text sits from ~25% of the width to the right.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FBN, GRAD} from '../theme';
import {Logo} from '../parts';
import {Ar, Bg, GREEN_BG, Icon, useLang} from '../insta/kit';

const T = {
  bn: {
    head1: 'সৌদি আরবি শেখো',
    head2: 'সহজ বাংলায়',
    places: [
      {icon: 'bag', t: 'দোকানে'},
      {icon: 'car', t: 'ট্যাক্সিতে'},
      {icon: 'briefcase', t: 'কাজে'},
    ],
    tag: 'দিনে মাত্র ৫ মিনিট · ফ্রি শুরু করো',
  },
  en: {
    head1: 'Learn real',
    head2: 'Saudi Arabic',
    places: [
      {icon: 'bag', t: 'At the shop'},
      {icon: 'car', t: 'In the taxi'},
      {icon: 'briefcase', t: 'At work'},
    ],
    tag: '5 minutes a day · Start free',
  },
};

// Speech bubble: transliteration big, Arabic small, meaning below (house rule: learners can't read Arabic script)
const PHRASES = {
  bn: [
    {tr: "কাম আস-সি'র?", ar: 'كم السعر؟', mean: 'দাম কত?'},
    {tr: 'ওয়েন?', ar: 'وين؟', mean: 'কোথায়?'},
    {tr: 'আবগা মোয়া', ar: 'أبغى موية', mean: 'পানি চাই'},
  ],
  en: [
    {tr: "kam is-si'r?", ar: 'كم السعر؟', mean: 'How much?'},
    {tr: 'wein?', ar: 'وين؟', mean: 'Where?'},
    {tr: 'abgha moya', ar: 'أبغى موية', mean: 'I want water'},
  ],
};

const Bubble: React.FC<{p: {tr: string; ar: string; mean: string}; k: number; tail: 'left' | 'right'; style?: React.CSSProperties}> = ({p, k, tail, style}) => (
  <div style={{position: 'absolute', ...style}}>
    <div
      style={{
        background: '#fff',
        border: `${3 * k}px solid ${C.line}`,
        borderRadius: 34 * k,
        [tail === 'left' ? 'borderBottomLeftRadius' : 'borderBottomRightRadius']: 8 * k,
        boxShadow: `0 ${18 * k}px ${40 * k}px rgba(15,23,42,0.10)`,
        padding: `${16 * k}px ${30 * k}px ${18 * k}px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      <Ar size={30 * k} color={C.muted} weight={600} style={{lineHeight: 1.3}}>
        {p.ar}
      </Ar>
      <span style={{fontSize: 54 * k, fontWeight: 700, color: C.ink, lineHeight: 1.15}}>{p.tr}</span>
      <span style={{fontSize: 34 * k, fontWeight: 600, color: C.green7, lineHeight: 1.3}}>{p.mean}</span>
    </div>
  </div>
);

const LogoRow: React.FC<{size: number; color?: string}> = ({size, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.28}}>
    <Logo size={size} />
    <span style={{fontSize: size * 0.72, fontWeight: 700, color, letterSpacing: -0.5}}>Lahjio</span>
  </div>
);

// ── Facebook cover 1640 x 924 ──
export const FbCover: React.FC = () => {
  const lang = useLang();
  const t = T[lang];
  const ph = PHRASES[lang];
  return (
    <AbsoluteFill style={{fontFamily: FBN}}>
      <Bg v="light" />
      {/* soft green wash behind the right side */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 620px 520px at 88% 45%, rgba(20,184,166,0.16), transparent 70%)'}} />
      {/* main block: centred, inside the desktop band (y 150-774) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 624, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
        <LogoRow size={70} />
        <div style={{fontSize: 112, fontWeight: 700, color: C.ink, lineHeight: 1.08, textAlign: 'center', marginTop: 2, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <span>{t.head1}</span>
          <span style={{backgroundImage: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>{t.head2}</span>
        </div>
        <div style={{display: 'flex', gap: 16, marginTop: 6}}>
          {t.places.map((p) => (
            <div key={p.t} style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: `3px solid ${C.line}`, borderRadius: 999, padding: '8px 26px 8px 20px', boxShadow: '0 10px 24px rgba(15,23,42,0.06)'}}>
              <Icon name={p.icon} size={38} color={C.green} stroke={2.2} />
              <span style={{fontSize: 38, fontWeight: 700, color: C.body}}>{p.t}</span>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 10}}>
          <span style={{fontSize: 38, fontWeight: 600, color: C.body}}>{t.tag}</span>
          <span style={{fontSize: 40, fontWeight: 700, color: '#fff', background: C.green, borderRadius: 999, padding: '6px 32px', boxShadow: `0 6px 0 ${C.green7}`}}>lahjio.com</span>
        </div>
      </div>
      {/* bubbles: top-left and right side only (bottom-left is under the page's profile picture) */}
      <Bubble p={ph[1]} k={0.9} tail="left" style={{left: 80, top: 185, transform: 'rotate(-4deg)'}} />
      <Bubble p={ph[0]} k={0.82} tail="right" style={{right: 50, top: 190, transform: 'rotate(3deg)'}} />
      <Bubble p={ph[2]} k={0.82} tail="right" style={{right: 80, top: 500, transform: 'rotate(-3deg)'}} />
    </AbsoluteFill>
  );
};

// ── LinkedIn company cover 2256 x 382 (2x of 1128 x 191) ──
export const LiCover: React.FC = () => {
  const ph = PHRASES.en;
  return (
    <AbsoluteFill style={{fontFamily: FBN, background: GREEN_BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle 700px at 85% 0%, rgba(255,255,255,0.16), transparent 70%)'}} />
      <svg width={760} height={760} viewBox="0 0 200 200" style={{position: 'absolute', left: -230, top: -190, opacity: 0.1}}>
        <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="9">
          <path d="M60 68 Q75 100 60 132" />
          <path d="M84 48 Q112 100 84 152" />
          <path d="M108 28 Q150 100 108 172" />
        </g>
      </svg>
      {/* text from ~27% of the width: clear of the company logo */}
      <div style={{position: 'absolute', left: 600, right: 640, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff'}}>
        <div style={{fontSize: 92, fontWeight: 700, lineHeight: 1.08, whiteSpace: 'nowrap'}}>Speak real Saudi Arabic</div>
        <div style={{fontSize: 46, fontWeight: 600, opacity: 0.92, marginTop: 10, whiteSpace: 'nowrap'}}>For Bangla &amp; English speakers · 5 minutes a day</div>
      </div>
      <div style={{position: 'absolute', right: 90, top: 0, bottom: 0, display: 'flex', alignItems: 'center'}}>
        <div style={{position: 'relative', width: 500, height: 300}}>
          <Bubble p={ph[0]} k={1.02} tail="right" style={{right: 0, top: 46, transform: 'rotate(3deg)'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SOCIAL = [
  {platform: 'facebook', name: 'cover-1640x924', C: FbCover, w: 1640, h: 924, langs: ['bn', 'en'] as const},
  {platform: 'linkedin', name: 'company-cover-2256x382', C: LiCover, w: 2256, h: 382, langs: ['en'] as const},
];
