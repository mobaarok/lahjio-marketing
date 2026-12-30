// Funny image posts 17-18 (user asked 2026-12-30): big drawn characters instead of cards.
// Part of the viral series: same folder (07-viral), same captions file, odd = indigo, even = light.
// The joke is always on "us" (the learner), never on Saudis.
import React from 'react';
import {C} from '../theme';
import {Person} from '../videos/avatars';
import {Ar, Post, useT} from './kit';
import {Cta, Head} from './viral';

const SKIN = '#a86b3c';
const SKIN_D = '#8f5830';
const HAIR = '#17131f';

type Mood = 'grin' | 'lost' | 'proud';
// Half-body character, 480 x 520. The arms are drawn per pose.
const Guy: React.FC<{w: number; mood: Mood; pose: 'tea' | 'scratch' | 'salute'; shirt: string; collar: string; helmet?: boolean; tilt?: number}> = ({w, mood, pose, shirt, collar, helmet, tilt = 0}) => {
  const sleeve = {stroke: shirt, strokeWidth: 62, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  const arm = {...sleeve, stroke: SKIN, strokeWidth: 42};
  return (
    <svg width={w} height={(w * 520) / 480} viewBox="0 0 480 520" style={{display: 'block', overflow: 'visible'}}>
      {/* body */}
      <path d="M92 520 Q88 372 168 344 L312 344 Q392 372 388 520Z" fill={shirt} />
      {helmet ? (
        <>
          <path d="M150 352 L196 340 L214 520 H146Z M330 352 L284 340 L266 520 H334Z" fill="#facc15" />
          <path d="M148 440 H210 M270 440 H332" stroke="#f8fafc" strokeWidth="16" />
        </>
      ) : null}
      <path d="M204 290 h72 v56 q-36 34 -72 0Z" fill={SKIN_D} />
      <path d="M190 336 L240 396 L290 336 L276 330 L240 366 L204 330Z" fill={collar} />
      {/* head */}
      <g transform={`rotate(${tilt} 240 300)`}>
        <circle cx="150" cy="206" r="20" fill={SKIN_D} />
        <circle cx="330" cy="206" r="20" fill={SKIN_D} />
        <path d="M152 190 Q152 92 240 92 Q328 92 328 190 Q328 316 240 316 Q152 316 152 190Z" fill={SKIN} />
        {helmet ? (
          <>
            <path d="M146 152 Q150 48 240 46 Q330 48 334 152Z" fill="#f97316" />
            <path d="M228 46 h24 v106 h-24Z" fill="#ea580c" />
            <rect x="122" y="142" width="236" height="26" rx="13" fill="#ea580c" />
          </>
        ) : (
          <path d="M148 186 Q132 74 226 70 Q250 50 284 74 Q348 88 332 186 Q322 136 286 130 Q226 146 178 130 Q156 146 148 186Z" fill={HAIR} />
        )}
        {mood === 'grin' ? (
          <>
            {/* squeezed-shut happy eyes, very wide smile, one drop of sweat */}
            <path d="M178 202 Q198 176 218 202 M262 202 Q282 176 302 202" stroke={HAIR} strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M176 164 Q198 150 218 162 M262 162 Q282 150 304 164" stroke={HAIR} strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M178 232 Q240 250 302 232 Q296 296 240 296 Q184 296 178 232Z" fill="#fff" stroke={HAIR} strokeWidth="7" strokeLinejoin="round" />
            <path d="M185 262 Q240 276 295 262 M214 243 V288 M240 246 V292 M266 243 V288" stroke="#cbd5e1" strokeWidth="4" fill="none" />
            <path d="M338 96 q20 30 0 40 q-20 -10 0 -40Z" fill="#7dd3fc" />
          </>
        ) : mood === 'lost' ? (
          <>
            <circle cx="202" cy="200" r="24" fill="#fff" />
            <circle cx="278" cy="200" r="24" fill="#fff" />
            <circle cx="210" cy="194" r="10" fill={HAIR} />
            <circle cx="286" cy="194" r="10" fill={HAIR} />
            <path d="M176 164 Q196 150 220 166 M262 152 Q286 140 306 158" stroke={HAIR} strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M204 270 q12 -14 24 0 t24 0 t24 0" stroke={HAIR} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M136 108 q20 30 0 40 q-20 -10 0 -40Z M350 120 q16 24 0 32 q-16 -8 0 -32Z" fill="#7dd3fc" />
          </>
        ) : (
          <>
            <circle cx="202" cy="204" r="11" fill={HAIR} />
            <circle cx="278" cy="204" r="11" fill={HAIR} />
            <path d="M178 180 Q198 164 220 174 M260 174 Q282 164 302 180" stroke={HAIR} strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M196 250 Q240 262 284 250 Q276 290 240 290 Q204 290 196 250Z" fill="#7f1d1d" />
            <path d="M202 254 Q240 264 278 254 L274 266 Q240 274 206 266Z" fill="#fff" />
          </>
        )}
      </g>
      {/* arms */}
      {pose === 'tea' ? (
        <>
          <path d="M122 404 Q84 470 150 492" {...sleeve} />
          <path d="M358 404 Q396 470 330 492" {...sleeve} />
          <path d="M150 492 L172 486 M330 492 L308 486" {...arm} />
          {/* tray with a tea glass */}
          <rect x="96" y="462" width="288" height="20" rx="10" fill={C.mint} />
          <path d="M202 398 H278 L269 462 H211Z" fill="#fff" opacity="0.92" />
          <path d="M204 412 H276 L268 457 H212Z" fill="#b45309" />
          <path d="M277 408 q30 2 26 22 q-5 18 -30 16" stroke="#fff" strokeWidth="9" fill="none" />
          <circle cx="164" cy="482" r="22" fill={SKIN} />
          <circle cx="316" cy="482" r="22" fill={SKIN} />
        </>
      ) : pose === 'scratch' ? (
        <>
          <path d="M126 404 Q90 460 104 520" {...sleeve} />
          <path d="M356 406 L428 380" {...sleeve} />
          <path d="M428 380 Q440 260 354 134" {...arm} />
          <circle cx="350" cy="130" r="29" fill={SKIN} />
        </>
      ) : (
        <>
          <path d="M126 404 Q90 460 104 520" {...sleeve} />
          <path d="M356 406 L428 360" {...sleeve} />
          <path d="M384 232 L330 168" stroke={SKIN_D} strokeWidth="46" strokeLinecap="round" />
          <path d="M428 356 L380 226" {...arm} />
          {/* flat hand at the helmet */}
          <path d="M384 232 L330 168" stroke={SKIN} strokeWidth="36" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

const Bubble: React.FC<{bg: string; color: string; tail: 'left' | 'down' | 'none'; children: React.ReactNode; style?: React.CSSProperties; border?: string}> = ({bg, color, tail, children, style, border}) => (
  <div style={{position: 'relative', background: bg, color, borderRadius: 38, padding: '18px 34px 20px', border: border ? `3px solid ${border}` : undefined, ...style}}>
    {tail === 'left' ? <div style={{position: 'absolute', left: -13, top: 52, width: 30, height: 30, background: bg, transform: 'rotate(45deg)', borderRadius: 6}} /> : null}
    {tail === 'down' ? <div style={{position: 'absolute', left: 54, bottom: -13, width: 30, height: 30, background: bg, transform: 'rotate(45deg)', borderRadius: 6}} /> : null}
    {children}
  </div>
);

// 17 · Said yes to everything, understood nothing (asked for a ladder, brings tea)
const NoddingMan: React.FC = () => {
  const t = useT();
  return (
    <Post v="green" tag={t('আমরা সবাই', "We've all been there")}>
      <Head v="green" a={t('৫ বার "হ্যাঁ" বলেছে', 'Said yes 5 times.')} b={t('কিছুই বোঝেনি', 'Understood nothing.')} size={t(84, 84)} />
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 34}}>
        <Person kind="saudi" size={160} talk={0.8} f={3} uid="nod" />
        <Bubble bg="#fff" color={C.ink} tail="left" style={{flex: 1}}>
          <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.2, color: C.green7}}>{t('জীব আস-সিল্লাম!', 'jeeb as-sillam!')}</div>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
            <span style={{fontSize: 40, fontWeight: 600}}>= {t('মই আনো!', 'Bring the ladder!')}</span>
            <Ar size={36} color={C.muted}>جيب السلّم!</Ar>
          </div>
        </Bubble>
      </div>
      <div style={{position: 'relative', flex: 1, marginTop: 28, background: C.green7, borderRadius: 42, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 6, bottom: -26}}>
          <Guy w={460} mood="grin" pose="tea" shirt={C.amber} collar="#fff" tilt={7} />
        </div>
        {/* nodding lines */}
        <svg width={90} height={150} viewBox="0 0 90 150" style={{position: 'absolute', left: 34, top: 110}}>
          <path d="M66 14 Q34 60 58 118 M34 28 Q8 66 26 108" stroke={C.mint} strokeWidth="10" strokeLinecap="round" fill="none" />
        </svg>
        <Bubble bg={C.mint} color={C.ink} tail="none" style={{position: 'absolute', right: 28, top: 32, width: 420, textAlign: 'center', padding: '20px 20px 24px'}}>
          <div style={{position: 'absolute', left: -13, top: 70, width: 30, height: 30, background: C.mint, transform: 'rotate(45deg)', borderRadius: 6}} />
          <div style={{fontSize: t(52, 62), fontWeight: 800, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{t('আইওয়া, আইওয়া!', 'aywa, aywa!')}</div>
          <div style={{fontSize: 38, fontWeight: 600}}>= {t('হ্যাঁ, হ্যাঁ!', 'Yes, yes!')}</div>
        </Bubble>
        {/* label pointing at the tea */}
        <div style={{position: 'absolute', right: 10, bottom: 40, width: 400, display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={110} height={80} viewBox="0 0 110 80" style={{flexShrink: 0}}>
            <path d="M104 18 Q58 8 16 52 M14 24 L14 54 L44 56" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <div style={{fontSize: 50, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'pre-line'}}>{t('এটা কিন্তু\nমই না', 'This is not\na ladder')}</div>
        </div>
      </div>
      <div style={{position: 'relative'}}>
        <Cta v="green" icon="users" t={t('এমন বন্ধুকে ট্যাগ করো', 'Tag the friend who does this')} />
      </div>
    </Post>
  );
};

// 18 · Same job, same boss, two workers
const TwoWorkers: React.FC = () => {
  const t = useT();
  const panel = (win: boolean) => (
    <div style={{flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 42, background: win ? C.green : '#dfdbd2', height: 560}}>
      <div style={{position: 'absolute', left: 22, right: 22, top: 24}}>
        {win ? (
          <Bubble bg={C.mint} color={C.ink} tail="down" style={{padding: '12px 24px 14px'}}>
            <div style={{fontSize: 66, fontWeight: 800, lineHeight: 1.15}}>{t('আবশির!', 'abshir!')}</div>
            <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
              <span style={{fontSize: 34, fontWeight: 600}}>= {t('এখনই আসছি!', 'Right away!')}</span>
              <Ar size={32}>أبشر!</Ar>
            </div>
          </Bubble>
        ) : (
          <>
            <Bubble bg="#fff" color={C.ink} tail="none" style={{padding: '14px 24px 18px', borderRadius: 60, textAlign: 'center', minHeight: 144, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontSize: 42, fontWeight: 700, lineHeight: 1.25, whiteSpace: 'pre-line'}}>{t('বস কি আমাকে\nবকা দিচ্ছে?', 'Is he angry\nwith me?')}</div>
            </Bubble>
            <div style={{position: 'absolute', left: 70, top: 158, width: 30, height: 30, borderRadius: 30, background: '#fff'}} />
            <div style={{position: 'absolute', left: 100, top: 194, width: 18, height: 18, borderRadius: 18, background: '#fff'}} />
          </>
        )}
      </div>
      <div style={{position: 'absolute', left: '50%', bottom: -48, transform: 'translateX(-50%)'}}>
        <Guy w={390} mood={win ? 'proud' : 'lost'} pose={win ? 'salute' : 'scratch'} shirt={win ? '#1e2a78' : '#64748b'} collar={win ? '#dbeafe' : '#e2e8f0'} helmet tilt={win ? 0 : -6} />
      </div>
    </div>
  );
  return (
    <Post v="light" tag={t('কাজের জায়গায়', 'At work')}>
      <Head v="light" a={t('একই কাজ, একই বস', 'Same job, same boss')} b={t('বস কাকে আগে ডাকবে?', 'Who gets picked first?')} size={t(76, 76)} />
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 28}}>
        <Person kind="saudi" size={140} talk={0.8} f={3} uid="two" />
        <Bubble bg={C.ink} color="#fff" tail="left" style={{flex: 1, padding: '12px 34px 14px'}}>
          <div style={{fontSize: 58, fontWeight: 700, lineHeight: 1.2, color: C.mint}}>{t('তাআল হিনা!', "ta'aal hina!")}</div>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
            <span style={{fontSize: 38, fontWeight: 600}}>= {t('এদিকে আসো!', 'Come here!')}</span>
            <Ar size={34} color="#b7b2d9">تعال هنا!</Ar>
          </div>
        </Bubble>
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 24}}>
        {panel(false)}
        {panel(true)}
      </div>
      <Cta v="light" icon="chat" t={t('তুমি বামে, নাকি ডানে?', 'Are you left or right?')} />
    </Post>
  );
};

export const FUNNY_POSTS: {file: string; C: React.FC}[] = [
  {file: '17-said-yes-understood-nothing', C: NoddingMan},
  {file: '18-two-workers', C: TwoWorkers},
];
