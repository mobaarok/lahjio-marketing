// Season thumbnails ("Survival Saudi Arabic"): one YouTube/app thumbnail (1280x720) and one Reel cover (1080x1920)
// per episode and language. Ids: yt--s1-ep02-bn, reel--s1-ep02-bn -> out/thumbnails/season1/ep02-bn(.jpg|-reel-cover.jpg)
// Text rule: transliteration BIG, Arabic small.
// Since 2026-11-29 these are shown as the first frames of every episode video (no separate jpg deliverables).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Logo, Word} from '../parts';
import {C, FAR, FBN} from '../theme';
import {DIALOGS, Dialog} from '../videos/dialogs';
import {Person} from '../videos/avatars';

type L = 'bn' | 'en';
const YELLOW = '#c8f26d';
const DEEP = '#13102b';
const BNUM = (n: number) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]);

// short punchy title + which line goes in the speech bubble
const EP: Record<number, {t: {bn: string; en: string}; line: number}> = {
  1: {t: {bn: 'পানি আছে?', en: 'GOT WATER?'}, line: 2},
  2: {t: {bn: 'সস্তা আছে?', en: 'CHEAPER ONE?'}, line: 2},
  3: {t: {bn: 'জিনিস শেষ!', en: 'SOLD OUT!'}, line: 1},
  4: {t: {bn: 'কার্ডে দেব?', en: 'PAY BY CARD?'}, line: 0},
  5: {t: {bn: 'কোথায় পাব?', en: 'WHERE IS IT?'}, line: 0},
  6: {t: {bn: 'এক কেজি দিন', en: 'ONE KILO, PLEASE'}, line: 0},
  7: {t: {bn: 'ভাংতি নেই!', en: 'NO CHANGE!'}, line: 1},
  8: {t: {bn: 'মেয়াদ শেষ!', en: "IT'S EXPIRED!"}, line: 0},
  9: {t: {bn: 'রিচার্জ চাই', en: 'PHONE CREDIT'}, line: 0},
  10: {t: {bn: 'কখন বন্ধ?', en: 'WHEN DO YOU CLOSE?'}, line: 0},
  11: {t: {bn: 'কোথায় যাবেন?', en: 'WHERE TO?'}, line: 0},
  12: {t: {bn: 'ডানে ঘোরো!', en: 'TURN RIGHT!'}, line: 0},
  13: {t: {bn: 'কোথায় তুমি?', en: 'WHERE ARE YOU?'}, line: 0},
  14: {t: {bn: 'আস্তে চালাও!', en: 'SLOW DOWN!'}, line: 0},
  15: {t: {bn: 'আগে ভাড়া ঠিক!', en: 'FIX THE FARE!'}, line: 0},
  16: {t: {bn: 'জ্যাম!', en: 'STUCK IN TRAFFIC'}, line: 1},
  17: {t: {bn: 'একটু দাঁড়ান!', en: 'WAIT FOR ME!'}, line: 0},
  18: {t: {bn: 'এসি চালাও!', en: 'AC, PLEASE!'}, line: 0},
  19: {t: {bn: 'ক্যাশ না কার্ড?', en: 'CASH OR CARD?'}, line: 2},
  20: {t: {bn: 'ফোন ফেলে এসেছি!', en: 'I FORGOT MY PHONE!'}, line: 0},
  21: {t: {bn: 'কাজ কখন শুরু?', en: 'WHEN DO WE START?'}, line: 0},
  22: {t: {bn: 'বুঝিনি!', en: "I DIDN'T GET IT!"}, line: 1},
  23: {t: {bn: 'যন্ত্রটা দিন', en: 'PASS THE TOOL'}, line: 0},
  24: {t: {bn: 'খুব গরম!', en: "IT'S SO HOT!"}, line: 0},
  25: {t: {bn: 'নামাজে যাব?', en: 'PRAYER TIME!'}, line: 0},
  26: {t: {bn: 'ওভারটাইম?', en: 'OVERTIME?'}, line: 1},
  27: {t: {bn: 'বেতন কবে?', en: 'WHEN IS PAYDAY?'}, line: 0},
  28: {t: {bn: 'আজ অসুস্থ', en: "I'M SICK TODAY"}, line: 0},
  29: {t: {bn: 'কাজ শেষ!', en: 'JOB DONE!'}, line: 0},
  30: {t: {bn: 'ছুটি চাই!', en: 'I NEED A DAY OFF'}, line: 0},
};
const UI = {
  bn: {season: (d: Dialog) => `সিজন ${BNUM(d.season.n)} · ${d.season.name.bn}`, ep: (n: number) => `পর্ব ${BNUM(n)}`, how: 'শোনো → মানে বোঝো → নিজে বলো'},
  en: {season: (d: Dialog) => `SEASON ${d.season.n} · ${d.season.name.en.toUpperCase()}`, ep: (n: number) => `EP ${n}`, how: 'Listen → understand → say it'},
};

const BG: React.CSSProperties = {background: '#13102b', fontFamily: FBN, overflow: 'hidden'};
const Glow: React.FC<{x: string; y: string}> = ({x, y}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle 440px at ${x} ${y}, #5145e5 99%, transparent 100%), radial-gradient(circle 520px at 0% 100%, rgba(81,69,229,0.25), transparent 70%)`}} />
);
// shop awning stripes along the top edge
const Awning: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, display: 'flex', overflow: 'hidden', opacity: 0.9}}>
    {Array.from({length: Math.ceil(w / (h * 0.9))}).map((_, i) => (
      <div key={i} style={{flex: `0 0 ${h * 0.9}px`, height: h, background: i % 2 ? '#fff' : '#ef4444', borderRadius: `0 0 ${h * 0.45}px ${h * 0.45}px`, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.08)'}} />
    ))}
  </div>
);
// taxi checker band along the top edge
const Checker: React.FC<{w: number; h: number}> = ({w, h}) => {
  const q = h / 2;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'hidden', boxShadow: '0 6px 14px rgba(0,0,0,0.25)'}}>
      {[0, 1].map((r) => (
        <div key={r} style={{display: 'flex', height: q}}>
          {Array.from({length: Math.ceil(w / q)}).map((_, i) => (
            <div key={i} style={{flex: `0 0 ${q}px`, height: q, background: (i + r) % 2 ? '#111827' : '#facc15'}} />
          ))}
        </div>
      ))}
    </div>
  );
};
// worksite hazard tape along the top edge
const Hazard: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, background: 'repeating-linear-gradient(-45deg, #facc15 0 ' + h * 0.7 + 'px, #111827 ' + h * 0.7 + 'px ' + h * 1.4 + 'px)', boxShadow: '0 6px 14px rgba(0,0,0,0.25)'}} />
);
const TopDeco: React.FC<{d: Dialog; w: number; h: number}> = ({d, w, h}) =>
  d.season.n === 3 ? <Hazard w={w} h={h} /> : d.season.n === 2 ? <Checker w={w} h={h} /> : <Awning w={w} h={h} />;
const Brand: React.FC<{size: number}> = ({size}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.22}}>
    <div style={{borderRadius: size * 0.3, boxShadow: '0 6px 18px rgba(0,0,0,0.25)'}}>
      <Logo size={size} />
    </div>
    <div style={{color: '#fff', fontSize: size * 0.6, fontWeight: 700, letterSpacing: -0.5}}><Word dot={C.mint} /></div>
  </div>
);
const SeasonPill: React.FC<{d: Dialog; lang: L; size: number}> = ({d, lang, size}) => (
  <div style={{display: 'inline-block', background: 'rgba(11,9,32,0.45)', color: '#fff', border: '2px solid rgba(255,255,255,0.5)', borderRadius: 999, padding: `${size * 0.18}px ${size * 0.7}px ${size * 0.1}px`, fontSize: size, fontWeight: 700, whiteSpace: 'nowrap', letterSpacing: lang === 'en' ? 1 : 0}}>
    {UI[lang].season(d)}
  </div>
);
const EpTag: React.FC<{n: number; lang: L; size: number}> = ({n, lang, size}) => (
  <div style={{display: 'inline-block', background: YELLOW, color: DEEP, fontSize: size, fontWeight: 700, padding: lang === 'bn' ? `${size * 0.16}px ${size * 0.45}px ${size * 0.08}px` : `${size * 0.06}px ${size * 0.45}px 0`, borderRadius: size * 0.28, transform: 'rotate(-4deg)', boxShadow: '0 10px 0 #93b83f, 0 18px 30px rgba(0,0,0,0.3)', whiteSpace: 'nowrap'}}>
    {UI[lang].ep(n)}
  </div>
);
const Title: React.FC<{text: string; lang: L; size: number; align?: 'left' | 'center'; width: number}> = ({text, lang, size, align = 'left', width}) => (
  <div style={{width, color: '#fff', fontSize: size, fontWeight: 700, lineHeight: lang === 'bn' ? 1.15 : 0.98, letterSpacing: lang === 'en' ? -2 : 0, textAlign: align, textShadow: '0 6px 0 rgba(11,9,32,0.35)'}}>{text}</div>
);
// speech bubble: transliteration big, meaning, Arabic small
const Bubble: React.FC<{d: Dialog; lang: L; scale: number; tail: 'left' | 'right'; max?: number}> = ({d, lang, scale, tail, max = 620}) => {
  const l = d.lines[EP[d.id].line];
  const long = l.tr[lang].length > 24; // long lines: smaller text so the bubble stays clear of the avatars
  return (
    <div style={{transform: `rotate(${tail === 'left' ? -4 : 4}deg) scale(${scale})`, transformOrigin: 'top left'}}>
      <div style={{background: '#fff', borderRadius: 36, padding: '16px 38px 14px', boxShadow: '0 16px 36px rgba(0,0,0,0.3)', position: 'relative', textAlign: 'center', maxWidth: max}}>
        <div style={{fontSize: long ? 54 : 64, fontWeight: 700, color: C.green7, lineHeight: 1.1}}>{l.tr[lang]}</div>
        <div style={{fontSize: 36, fontWeight: 700, color: C.ink, marginTop: 6}}>= {l.mean[lang]}</div>
        <div style={{fontFamily: FAR, fontSize: 30, fontWeight: 700, color: C.muted, direction: 'rtl', lineHeight: 1.4, marginTop: 2}}>{l.ar}</div>
        <svg width={60} height={44} viewBox="0 0 60 44" style={{position: 'absolute', [tail === 'left' ? 'left' : 'right']: 80, bottom: -38}}>
          <path d={tail === 'left' ? 'M0 0 H60 L8 44 Z' : 'M0 0 H60 L52 44 Z'} fill="#fff" />
        </svg>
      </div>
    </div>
  );
};
const Avatar: React.FC<{kind: Dialog['themKind']; size: number; uid: string; ring: string}> = ({kind, size, uid, ring}) => (
  <div style={{borderRadius: '50%', boxShadow: `0 0 0 ${size * 0.045}px ${ring}, 0 18px 36px rgba(0,0,0,0.3)`}}>
    <Person kind={kind} size={size} talk={0.6} f={3} uid={uid} />
  </div>
);
// which side speaks the bubble line
const speaker = (d: Dialog) => d.lines[EP[d.id].line].who;

// YouTube / app thumbnail 1280x720 (bottom-right kept clear for YouTube's timestamp)
export const SeasonYT: React.FC<{id: number; lang: L}> = ({id, lang}) => {
  const d = DIALOGS.find((x) => x.id === id)!;
  const youTalk = speaker(d) === 'you';
  return (
    <AbsoluteFill style={BG}>
      <Glow x="74%" y="52%" />
      <TopDeco d={d} w={1280} h={34} />
      <div style={{position: 'absolute', left: 52, top: 66}}><Brand size={62} /></div>
      <div style={{position: 'absolute', left: 52, top: 158}}><SeasonPill d={d} lang={lang} size={30} /></div>
      <div style={{position: 'absolute', left: 50, top: 236}}><Title text={EP[id].t[lang]} lang={lang} size={lang === 'bn' ? 104 : 84} width={580} /></div>
      <div style={{position: 'absolute', left: 52, top: 556}}><EpTag n={d.ep} lang={lang} size={58} /></div>
      <div style={{position: 'absolute', left: 300, top: 600, color: 'rgba(255,255,255,0.92)', fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>{UI[lang].how}</div>
      {/* the two people */}
      <div style={{position: 'absolute', left: 700, top: 360}}><Avatar kind={d.themKind} size={230} uid="t" ring="#ffc9b8" /></div>
      <div style={{position: 'absolute', left: 980, top: 400}}><Avatar kind={d.youKind} size={230} uid="y" ring="#c8f26d" /></div>
      <div style={{position: 'absolute', left: youTalk ? 640 : 660, top: 70}}><Bubble d={d} lang={lang} scale={0.88} tail={youTalk ? 'right' : 'left'} /></div>
    </AbsoluteFill>
  );
};

// Reel cover 1080x1920 (key content inside y 240..1680 for the 3:4 grid crop)
export const SeasonReel: React.FC<{id: number; lang: L}> = ({id, lang}) => {
  const d = DIALOGS.find((x) => x.id === id)!;
  const youTalk = speaker(d) === 'you';
  return (
    <AbsoluteFill style={BG}>
      <Glow x="50%" y="62%" />
      <TopDeco d={d} w={1080} h={60} />
      <div style={{position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Brand size={80} /></div>
      <div style={{position: 'absolute', top: 400, left: 0, right: 0, textAlign: 'center'}}><SeasonPill d={d} lang={lang} size={40} /></div>
      <div style={{position: 'absolute', top: 500, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Title text={EP[id].t[lang]} lang={lang} size={lang === 'bn' ? (EP[id].t.bn.length > 13 ? 128 : 150) : 132} align="center" width={960} /></div>
      <div style={{position: 'absolute', top: 850, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Bubble d={d} lang={lang} scale={1.12} max={800} tail={youTalk ? 'right' : 'left'} /></div>
      <div style={{position: 'absolute', left: 150, top: 1180}}><Avatar kind={d.themKind} size={300} uid="t" ring="#ffc9b8" /></div>
      <div style={{position: 'absolute', left: 630, top: 1180}}><Avatar kind={d.youKind} size={300} uid="y" ring="#c8f26d" /></div>
      <div style={{position: 'absolute', top: 1540, left: 0, right: 0, textAlign: 'center'}}><EpTag n={d.ep} lang={lang} size={76} /></div>
    </AbsoluteFill>
  );
};

export const SEASON_THUMBS = DIALOGS.filter((d) => EP[d.id]).flatMap((d) =>
  (['bn', 'en'] as const).flatMap((lang) => {
    const key = `s${d.season.n}-ep${String(d.ep).padStart(2, '0')}-${lang}`;
    return [
      {id: `yt--${key}`, C: () => <SeasonYT id={d.id} lang={lang} />, w: 1280, h: 720},
      {id: `reel--${key}`, C: () => <SeasonReel id={d.id} lang={lang} />, w: 1080, h: 1920},
    ];
  }),
);
