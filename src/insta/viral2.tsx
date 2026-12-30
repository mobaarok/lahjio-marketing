// Viral image posts, set 3 (19–26, user asked 2026-12-30). Odd = indigo ("green"), even = light: post in pairs.
// Drawn faces (Face) instead of the round avatars. The joke is always on "us", never on Saudis. Spellings follow the app's content packs.
import React from 'react';
import {C} from '../theme';
import {Person} from '../videos/avatars';
import {Ar, Icon, Post, sub, useNum, useT} from './kit';
import {Cta, Head, Mid} from './viral';

const SKIN = '#a86b3c';
const DARK = '#17131f';
const LAV = '#dcd8ff';

type Mood = 'happy' | 'tired' | 'hungry' | 'bored' | 'upset' | 'miss' | 'party' | 'sleep' | 'shy';
const Face: React.FC<{mood: Mood; w: number; hat?: 'chef' | 'phone'}> = ({mood, w, hat}) => {
  const line = {stroke: DARK, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  const eyes = (dx = 0, dy = 0, r = 9) => (
    <>
      <circle cx={74 + dx} cy={104 + dy} r={r} fill={DARK} />
      <circle cx={126 + dx} cy={104 + dy} r={r} fill={DARK} />
    </>
  );
  return (
    <svg width={w} height={w} viewBox="0 0 200 200" style={{display: 'block', overflow: 'visible', flexShrink: 0}}>
      <circle cx="26" cy="112" r="15" fill="#8f5830" />
      <circle cx="174" cy="112" r="15" fill="#8f5830" />
      <path d="M28 100 Q28 22 100 22 Q172 22 172 100 Q172 188 100 188 Q28 188 28 100Z" fill={SKIN} />
      <path d="M26 98 Q10 12 90 12 Q112 -2 136 14 Q188 20 174 98 Q166 58 136 54 Q88 66 52 54 Q32 66 26 98Z" fill={DARK} />
      {hat === 'chef' ? (
        <path d="M44 52 V22 Q14 14 24 -14 Q36 -38 66 -28 Q80 -54 108 -46 Q132 -52 142 -26 Q172 -34 180 -8 Q184 16 156 22 V52 Q100 36 44 52Z" fill="#fff" stroke="#d9d4ca" strokeWidth="5" />
      ) : null}
      {mood === 'happy' || mood === 'party' ? (
        <>
          <path d="M58 106 Q74 84 90 106 M110 106 Q126 84 142 106" {...line} />
          <path d="M58 128 Q100 138 142 128 Q138 172 100 172 Q62 172 58 128Z" fill="#7f1d1d" />
          <path d="M62 130 Q100 139 138 130 L135 143 Q100 151 65 143Z" fill="#fff" />
        </>
      ) : null}
      {mood === 'party' ? (
        <>
          <path d="M100 -58 L62 24 Q100 38 138 24Z" fill={C.mint} />
          <path d="M84 -22 L118 -18 M72 4 L130 8" stroke={C.green} strokeWidth="9" />
          <circle cx="100" cy="-58" r="13" fill="#ff8a6b" />
        </>
      ) : null}
      {mood === 'tired' ? (
        <>
          <circle cx="74" cy="106" r="19" fill="#fff" />
          <circle cx="126" cy="106" r="19" fill="#fff" />
          <circle cx="74" cy="114" r="8" fill={DARK} />
          <circle cx="126" cy="114" r="8" fill={DARK} />
          <path d="M53 106 Q53 84 74 84 Q95 84 95 106Z M105 106 Q105 84 126 84 Q147 84 147 106Z" fill="#8f5830" />
          <path d="M58 134 Q74 142 90 134 M110 134 Q126 142 142 134" {...line} strokeWidth={5} stroke="#6d4020" />
          <path d="M80 162 Q100 150 120 162" {...line} />
        </>
      ) : null}
      {mood === 'hungry' ? (
        <>
          {eyes(0, 0, 13)}
          <circle cx="79" cy="99" r="5" fill="#fff" />
          <circle cx="131" cy="99" r="5" fill="#fff" />
          <path d="M66 136 Q100 144 134 136 Q130 168 100 168 Q70 168 66 136Z" fill="#7f1d1d" />
          <path d="M92 150 Q110 144 122 152 V176 Q122 190 107 190 Q92 190 92 176Z" fill="#ff8a8a" />
        </>
      ) : null}
      {mood === 'bored' ? (
        <>
          <path d="M56 98 H92 M108 98 H144" {...line} />
          <path d="M62 100 a12 12 0 0 0 24 0Z M114 100 a12 12 0 0 0 24 0Z" fill={DARK} />
          <path d="M72 152 H128" {...line} />
        </>
      ) : null}
      {mood === 'upset' ? (
        <>
          <path d="M52 82 L92 96 M148 82 L108 96" {...line} strokeWidth={10} />
          {eyes(0, 8)}
          <path d="M70 164 Q100 134 130 164" {...line} strokeWidth={10} />
        </>
      ) : null}
      {mood === 'miss' ? (
        <>
          <path d="M58 88 Q72 76 90 82 M110 82 Q128 76 142 88" {...line} />
          {eyes(0, 4, 14)}
          <circle cx="80" cy="102" r="5" fill="#fff" />
          <circle cx="132" cy="102" r="5" fill="#fff" />
          <path d="M80 156 Q100 146 120 156" {...line} />
          <path d="M136 124 q16 24 0 34 q-16 -10 0 -34Z" fill="#7dd3fc" />
        </>
      ) : null}
      {mood === 'sleep' ? (
        <>
          <path d="M56 104 Q74 120 92 104 M108 104 Q126 120 144 104" {...line} />
          <ellipse cx="100" cy="150" rx="14" ry="11" fill="#7f1d1d" />
          <path d="M20 66 Q30 -14 112 -8 Q176 -6 200 62 Q172 34 170 66 Q100 44 20 66Z" fill={C.green} />
          <rect x="16" y="52" width="164" height="24" rx="12" fill={C.mint} />
          <circle cx="200" cy="70" r="14" fill={C.mint} />
        </>
      ) : null}
      {mood === 'shy' ? (
        <>
          <path d="M56 86 Q72 72 90 84 M110 84 Q128 72 144 86" {...line} />
          {eyes(10)}
          <path d="M66 136 H134 Q130 164 100 164 Q70 164 66 136Z" fill="#fff" stroke={DARK} strokeWidth="6" strokeLinejoin="round" />
          <path d="M84 138 V161 M100 138 V163 M116 138 V161" stroke="#cbd5e1" strokeWidth="4" />
        </>
      ) : null}
      {hat === 'phone' ? (
        <g transform="rotate(12 176 116)">
          <rect x="154" y="62" width="44" height="104" rx="11" fill={DARK} />
          <rect x="160" y="72" width="32" height="80" rx="4" fill={C.mint} />
          <path d="M150 124 h22 M150 142 h22" stroke={SKIN} strokeWidth="15" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

// 19 · How are you today? Pick a face
const MoodPick: React.FC = () => {
  const t = useT();
  const n = useNum();
  const L: [Mood, string, string, string][] = t(
    [['happy', 'মাবসূত', 'খুশি', 'مبسوط'], ['tired', "তা'বান", 'ক্লান্ত', 'تعبان'], ['hungry', "জু'আন", 'খিদে পেয়েছে', 'جوعان'], ['bored', 'তাফশান', 'বোর হচ্ছি', 'طفشان'], ['upset', "যা'লান", 'মন খারাপ', 'زعلان'], ['miss', 'মুশতাগ', 'বাড়ির কথা মনে পড়ছে', 'مشتاق']],
    [['happy', 'mabsoot', 'happy', 'مبسوط'], ['tired', "ta'baan", 'tired', 'تعبان'], ['hungry', "joo'aan", 'hungry', 'جوعان'], ['bored', 'tafshaan', 'bored', 'طفشان'], ['upset', "za'laan", 'upset', 'زعلان'], ['miss', 'mushtaag', 'missing home', 'مشتاق']],
  );
  return (
    <Post v="green" tag={t('আজকের মুড', "Today's mood")}>
      <Head v="green" a={t('আজ তুমি কেমন আছ?', 'How are you today?')} b={t('একটা মুখ বেছে নাও', 'Pick a face')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, marginTop: 30}}>
        {L.map(([m, tr, me, ar], i) => (
          <div key={m} style={{position: 'relative', background: '#fff', color: C.ink, borderRadius: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '10px 6px'}}>
            <div style={{position: 'absolute', left: 14, top: 14, width: 56, height: 56, borderRadius: 18, background: C.mint, fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n(i + 1)}</div>
            <Face mood={m} w={150} />
            <div style={{fontSize: t(56, 54), fontWeight: 700, lineHeight: 1.15, color: C.green7, marginTop: 14}}>{tr}</div>
            <div style={{fontSize: t(30, 34), fontWeight: 600, lineHeight: 1.25, whiteSpace: 'nowrap'}}>{me}</div>
            <Ar size={34} color={C.muted} style={{lineHeight: 1.3}}>{ar}</Ar>
          </div>
        ))}
      </div>
      <Cta v="green" icon="chat" t={t('কমেন্টে নম্বরটা লেখো', 'Comment your number')} />
    </Post>
  );
};

// 20 · Your face from Sunday to Friday
const Week: React.FC = () => {
  const t = useT();
  const D: [string, string, Mood, number][] = t(
    [['রবি', 'আহাদ', 'upset', 50], ['সোম', 'ইসনেইন', 'tired', 88], ['মঙ্গল', 'সালাসা', 'bored', 130], ['বুধ', 'আরবিআ', 'shy', 178], ['বৃহস্পতি', 'খামীস', 'party', 250], ['শুক্র', 'জুমআ', 'sleep', 195]],
    [['Sun', 'ahad', 'upset', 50], ['Mon', 'ithnain', 'tired', 88], ['Tue', 'thalaatha', 'bored', 130], ['Wed', "arbi'a", 'shy', 178], ['Thu', 'khamees', 'party', 250], ['Fri', "jum'a", 'sleep', 195]],
  );
  return (
    <Post v="light" tag={t('চেনা চেনা লাগে?', 'Sound familiar?')}>
      <Head v="light" a={t('সৌদিতে কাজের সপ্তাহে', 'A work week in Saudi,')} b={t('আমাদের মুখের অবস্থা', 'told by our faces')} />
      <div style={{flex: 1, display: 'flex', alignItems: 'flex-end', gap: 12, marginTop: 20}}>
        {D.map(([d, tr, m, h], i) => (
          <div key={d} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Face mood={m} w={124} />
            <div style={{width: '100%', height: h, marginTop: 14, borderRadius: '24px 24px 0 0', background: i === 4 ? C.mint : i === 5 ? C.ink : ['#d6d2fb', '#b9b3ff', '#8b82f5', C.green][i]}} />
            <div style={{width: '100%', background: '#fff', border: `3px solid ${C.line}`, boxSizing: 'border-box', borderRadius: '0 0 24px 24px', textAlign: 'center', padding: '8px 0 10px'}}>
              <div style={{fontSize: t(35, 30), fontWeight: 700, lineHeight: 1.2, color: C.green7, whiteSpace: 'nowrap'}}>{tr}</div>
              <div style={{fontSize: 28, fontWeight: 600, lineHeight: 1.25, color: C.body}}>{d}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{background: C.ink, color: '#fff', borderRadius: 36, marginTop: 24, padding: '14px 36px 18px', textAlign: 'center'}}>
        <div style={{fontSize: t(62, 66), fontWeight: 700, color: C.mint, lineHeight: 1.2}}>{t('আল-ইয়োম আল-খামীস!', 'al-yom al-khamees!')}</div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontSize: 36, fontWeight: 600}}>
          = {t('আজ বৃহস্পতিবার!', "It's Thursday!")}
          <Ar size={36} color={LAV}>اليوم الخميس</Ar>
        </div>
      </div>
      <Cta v="light" icon="chat" t={t('আজ তোমার মুখ কোনটা?', 'Which face are you today?')} />
    </Post>
  );
};

// 21 · Price puzzle with Arabic digits. tea 2, shawarma 7, water 1 → 1 + 7 × 2 = 15
const Tea: React.FC<{w?: number}> = ({w = 104}) => (
  <svg width={w} height={w} viewBox="0 0 120 120">
    <path d="M46 24 q-8 -10 0 -20 M66 24 q-8 -10 0 -20" stroke="#8b82f5" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M22 32 H90 L82 104 H30Z" fill="#eef2ff" stroke="#c7c2f5" strokeWidth="4" />
    <path d="M26 46 H86 L80 100 H32Z" fill="#b45309" />
    <path d="M88 48 q26 2 20 24 q-6 14 -24 14" stroke="#c7c2f5" strokeWidth="8" fill="none" />
  </svg>
);
const Shawarma: React.FC<{w?: number}> = ({w = 104}) => (
  <svg width={w} height={w} viewBox="0 0 120 120">
    <g transform="rotate(28 60 60)">
      <path d="M34 34 Q30 12 46 16 Q54 2 66 14 Q84 6 86 34Z" fill="#65a30d" />
      <circle cx="50" cy="26" r="9" fill="#ef4444" />
      <circle cx="70" cy="24" r="9" fill="#92400e" />
      <path d="M32 32 Q60 22 88 32 L82 112 Q60 120 38 112Z" fill="#f2c98a" />
      <path d="M44 46 l10 8 M66 42 l10 8" stroke="#c98f45" strokeWidth="5" strokeLinecap="round" />
      <path d="M34 62 L86 74 L82 112 Q60 120 38 112Z" fill="#ff8a6b" />
      <path d="M36 82 L84 92" stroke="#fff" strokeWidth="6" />
    </g>
  </svg>
);
const Water: React.FC<{w?: number}> = ({w = 104}) => (
  <svg width={w} height={w} viewBox="0 0 120 120">
    <rect x="48" y="4" width="24" height="14" rx="4" fill={C.green} />
    <path d="M50 20 H70 V30 Q84 38 84 54 V106 Q84 116 74 116 H46 Q36 116 36 106 V54 Q36 38 50 30Z" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="4" />
    <rect x="36" y="60" width="48" height="28" fill={C.green} />
    <path d="M42 74 q6 -8 12 0 t12 0 t12 0" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
  </svg>
);
const Puzzle: React.FC = () => {
  const t = useT();
  const op = (s: string) => <span style={{fontSize: 74, fontWeight: 800, color: C.green, width: 54, textAlign: 'center', lineHeight: 1}}>{s}</span>;
  const row = (items: React.ReactNode[], ans: string | null, last = false) => (
    <div style={{display: 'flex', alignItems: 'center', background: last ? C.mint : '#fff', color: C.ink, borderRadius: 34, padding: '14px 26px 14px 30px'}}>
      <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 12}}>{items.map((x, i) => <React.Fragment key={i}>{x}</React.Fragment>)}</div>
      {op('=')}
      <div style={{width: 190, height: 108, marginLeft: 14, borderRadius: 26, background: last ? C.ink : C.g50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {ans ? <Ar size={92} color={C.green7} style={{lineHeight: 1}}>{ans}</Ar> : <span style={{fontSize: 88, fontWeight: 800, color: C.mint, lineHeight: 1}}>?</span>}
      </div>
    </div>
  );
  const W: [React.ReactNode, string, string][] = [[<Tea key="t" w={58} />, t('শাই', 'shay'), 'شاي'], [<Shawarma key="s" w={58} />, t('শাওয়ারমা', 'shawarma'), 'شاورما'], [<Water key="w" w={58} />, t('মোইয়া', 'moya'), 'موية']];
  return (
    <Post v="green" tag={t('ধাঁধা', 'Puzzle')}>
      <Head v="green" a={t('শেষের দাম কত?', 'What does the last one cost?')} b={t('আরবি সংখ্যা পড়তে হবে!', 'You must read Arabic numbers!')} size={t(76, 62)} />
      <Mid gap={18}>
        {row([<Tea />, op('+'), <Tea />, op('+'), <Tea />], '٦')}
        {row([<Tea />, op('+'), <Shawarma />, op('+'), <Shawarma />], '١٦')}
        {row([<Shawarma />, op('+'), <Water />], '٨')}
        {row([<Water />, op('+'), <Shawarma />, op('×'), <Tea />], null, true)}
        <div style={{display: 'flex', justifyContent: 'center', gap: 34, marginTop: 8}}>
          {W.map(([ic, tr, ar]) => (
            <div key={ar} style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 40, fontWeight: 700}}>
              {ic}
              {tr}
              <Ar size={32} color={LAV}>{ar}</Ar>
            </div>
          ))}
        </div>
      </Mid>
      <Cta v="green" icon="chat" t={t('উত্তর কমেন্টে লেখো', 'Comment your answer')} />
    </Post>
  );
};

// 22 · The suitcase home: 29 kg of gifts, 1 kg of my own clothes
const GiftArt: React.FC<{k: string}> = ({k}) => (
  <svg width={104} height={104} viewBox="0 0 120 120">
    {k === 'perfume' ? (
      <>
        <rect x="46" y="8" width="28" height="22" rx="5" fill={C.ink} />
        <rect x="24" y="34" width="72" height="78" rx="16" fill="#ffd98a" stroke="#d9a94a" strokeWidth="4" />
        <rect x="38" y="60" width="44" height="28" rx="5" fill="#fff" />
      </>
    ) : k === 'dates' ? (
      <>
        <ellipse cx="42" cy="44" rx="20" ry="30" fill="#7c3f1d" transform="rotate(-20 42 44)" />
        <ellipse cx="80" cy="42" rx="20" ry="30" fill="#92501f" transform="rotate(18 80 42)" />
        <ellipse cx="60" cy="58" rx="20" ry="30" fill="#5f2d12" />
        <path d="M10 70 H110 Q106 112 78 112 H42 Q14 112 10 70Z" fill={C.green} />
        <path d="M54 42 q-4 10 0 20" stroke="#c88a55" strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ) : k === 'choc' ? (
      <>
        <rect x="24" y="8" width="72" height="104" rx="8" fill="#6b3a1c" />
        <path d="M60 12 V60 M28 36 H92" stroke="#8d5530" strokeWidth="6" />
        <path d="M18 58 L32 50 L46 58 L60 50 L74 58 L88 50 L102 58 V106 Q102 114 94 114 H26 Q18 114 18 106Z" fill="#ff8a6b" />
        <path d="M60 98 q-18 -12 -14 -22 q8 -8 14 2 q6 -10 14 -2 q4 10 -14 22Z" fill="#fff" />
      </>
    ) : k === 'blanket' ? (
      <>
        <rect x="8" y="20" width="104" height="30" rx="15" fill="#8b82f5" />
        <rect x="8" y="50" width="104" height="30" rx="15" fill={C.mint} />
        <rect x="8" y="80" width="104" height="30" rx="15" fill={C.green} />
        <path d="M96 24 q14 11 0 22 M96 54 q14 11 0 22 M96 84 q14 11 0 22" stroke={C.ink} strokeWidth="4" fill="none" />
      </>
    ) : k === 'phone' ? (
      <>
        <rect x="32" y="6" width="56" height="108" rx="13" fill={C.ink} />
        <rect x="39" y="18" width="42" height="80" rx="4" fill="#8b82f5" />
        <circle cx="60" cy="107" r="3.5" fill="#fff" />
      </>
    ) : (
      <>
        <path d="M44 4 H76 L80 34 H40Z M40 86 H80 L76 116 H44Z" fill={C.ink} />
        <circle cx="60" cy="60" r="33" fill="#ffd98a" stroke="#d9a94a" strokeWidth="6" />
        <path d="M60 40 V60 L74 68" stroke={C.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
      </>
    )}
  </svg>
);
const Suitcase: React.FC = () => {
  const t = useT();
  const n = useNum();
  const G: [string, string, string, string][] = t(
    [['perfume', 'ইত্র', 'পারফিউম', 'عطر'], ['dates', 'তামর', 'খেজুর', 'تمر'], ['choc', 'শোকোলাতা', 'চকলেট', 'شوكولاتة'], ['blanket', 'বাত্তানিইয়া', 'কম্বল', 'بطانية'], ['phone', 'জাওয়াল', 'মোবাইল', 'جوال'], ['watch', "সা'আ", 'ঘড়ি', 'ساعة']],
    [['perfume', "'itr", 'perfume', 'عطر'], ['dates', 'tamr', 'dates', 'تمر'], ['choc', 'shokolaata', 'chocolate', 'شوكولاتة'], ['blanket', 'battaaniyya', 'blanket', 'بطانية'], ['phone', 'jawwaal', 'phone', 'جوال'], ['watch', "saa'a", 'watch', 'ساعة']],
  );
  return (
    <Post v="light" tag={t('দেশে যাচ্ছি!', 'Going home!')}>
      <Head v="light" a={t('দেশে যাওয়ার লাগেজ', 'Our suitcase home:')} b={t(`${n(30)} কেজির হিসাব`, 'where 30 kg goes')} />
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', marginTop: 22}}>
        <div style={{alignSelf: 'center', width: 230, height: 46, border: `18px solid ${C.ink}`, borderBottom: 'none', borderRadius: '34px 34px 0 0', boxSizing: 'border-box'}} />
        <div style={{flex: 1, background: C.green, borderRadius: 46, padding: 22, display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', fontSize: 42, fontWeight: 700, padding: '0 12px', lineHeight: 1.2}}>
            {t('সবার জন্য উপহার', 'Gifts for everyone')}
            <span style={{background: C.mint, color: C.ink, borderRadius: 999, padding: '4px 28px'}}>{t(`${n(29)} কেজি`, '29 kg')}</span>
          </div>
          <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14}}>
            {G.map(([k, tr, m, ar]) => (
              <div key={k} style={{background: '#fff', borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8px 4px'}}>
                <GiftArt k={k} />
                <div style={{fontSize: 44, fontWeight: 700, color: C.green7, lineHeight: 1.2, marginTop: 6}}>{tr}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 600, lineHeight: 1.2}}>
                  {m}
                  <Ar size={28} color={C.muted} style={{lineHeight: 1.3}}>{ar}</Ar>
                </div>
              </div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: C.ink, color: '#fff', borderRadius: 28, padding: '10px 16px 10px 28px', fontSize: 42, fontWeight: 700, lineHeight: 1.25}}>
            {t('আমার নিজের কাপড়', 'My own clothes')}
            <span style={{background: '#ff8a6b', color: C.ink, borderRadius: 999, padding: '4px 28px'}}>{t(`${n(1)} কেজি`, '1 kg')}</span>
          </div>
        </div>
      </div>
      <Cta v="light" icon="users" t={t('কে দেশে যাচ্ছে? ট্যাগ করো', "Who's going home soon? Tag them")} />
    </Post>
  );
};

// 23 · For everyone who worked hard today
const WellDone: React.FC = () => {
  const t = useT();
  return (
    <Post v="green" tag={t('মনের কথা', 'From the heart')}>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <div style={{display: 'flex', marginBottom: 44}}>
          {(['driver', 'builder', 'worker', 'shop'] as const).map((k, i) => (
            <div key={k} style={{marginLeft: i ? -22 : 0, borderRadius: 999, border: `10px solid ${C.green}`, lineHeight: 0}}>
              <Person kind={k} size={190} talk={0.6} f={3} uid={`wd${k}`} />
            </div>
          ))}
        </div>
        <div style={{fontSize: 50, fontWeight: 600, lineHeight: 1.4, color: sub('green'), whiteSpace: 'pre-line'}}>{t('আজ যারা সারাদিন খেটেছ,\nকথাটা তোমাদের জন্য', 'You worked hard today.\nThis one is for you.')}</div>
        <div style={{fontSize: t(98, 104), fontWeight: 700, lineHeight: 1.2, marginTop: 26, whiteSpace: 'nowrap'}}>{t('ইয়াতিক আল-আফিয়া', "ya'teek al-'aafya")}</div>
        <Ar size={60} color={LAV} style={{marginTop: 4}}>يعطيك العافية</Ar>
        <div style={{fontSize: 54, fontWeight: 700, color: C.mint, marginTop: 18, lineHeight: 1.3}}>= {t('আল্লাহ তোমাকে শক্তি দিন', 'May God give you strength')}</div>
        <div style={{marginTop: 38, background: 'rgba(11,9,32,0.32)', borderRadius: 32, padding: '14px 38px 18px', fontSize: 40, fontWeight: 600, lineHeight: 1.35}}>
          {t('উত্তরে বলো: ', 'Reply: ')}
          <b style={{color: C.mint}}>{t('আল্লাহ ইয়াফিক', "allah y'aafeek")}</b> <Ar size={36} color={LAV}>الله يعافيك</Ar>
        </div>
      </div>
      <Cta v="green" icon="heart" t={t('যে আজ অনেক খেটেছে, তাকে পাঠাও', 'Send it to someone who worked hard')} />
    </Post>
  );
};

// 24 · Broken Arabic we all use → what Saudis say
const Broken: React.FC = () => {
  const t = useT();
  const L: [string, string, string, string][] = t(
    [["ইনতা মা'লূম?", "তা'রিফ?", 'তুমি জানো?', 'تعرف؟'], ['হাযা মাফি যেইন', 'হাযা মূ যেইন', 'এটা ভালো না', 'هذا مو زين'], ['আনা রূহ', 'আনা রাইহ', 'আমি যাচ্ছি', 'أنا رايح'], ['সেইম সেইম', 'নাফস আশ-শাই', 'একই জিনিস', 'نفس الشي'], ['মুদীর মাফি', 'আল-মুদীর মূ মাওজূদ', 'ম্যানেজার নেই', 'المدير مو موجود']],
    [["inta ma'loom?", "ta'rif?", 'Do you know?', 'تعرف؟'], ['hadha mafi zain', 'hadha moo zain', "It's not good", 'هذا مو زين'], ['ana rooh', 'ana raayih', "I'm going", 'أنا رايح'], ['same same', 'nafs ash-shay', 'The same thing', 'نفس الشي'], ['mudeer mafi', 'al-mudeer moo mawjood', "The boss isn't here", 'المدير مو موجود']],
  );
  return (
    <Post v="light" tag={t('সেভ করো', 'Save this')}>
      <Head v="light" a={t('এগুলো আমরা সবাই বলি', 'We have all said these.')} b={t('এবার ঠিকটা বলো', 'Now say it right')} />
      <Mid gap={16}>
        {L.map(([bad, good, m, ar]) => (
          <div key={ar} style={{background: '#fff', border: `3px solid ${C.line}`, borderRadius: 32, padding: '12px 26px 14px 24px', display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{width: 262, flexShrink: 0, fontSize: 34, fontWeight: 600, lineHeight: 1.25, color: '#c2412d', textDecoration: 'line-through', textDecorationThickness: 4, whiteSpace: 'nowrap'}}>{bad}</div>
            <Icon name="arrowR" size={40} color={C.green} stroke={2.8} />
            <div style={{flex: 1}}>
              <div style={{fontSize: t(50, 44), fontWeight: 700, lineHeight: 1.2, color: C.green7, whiteSpace: 'nowrap'}}>{good}</div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 32, fontWeight: 600, lineHeight: 1.25, whiteSpace: 'nowrap'}}>
                = {m}
                <Ar size={32} color={C.muted} style={{lineHeight: 1.2, marginLeft: 'auto'}}>{ar}</Ar>
              </div>
            </div>
          </div>
        ))}
      </Mid>
      <Cta v="light" icon="chat" t={t('তুমি কোনটা বলতে? সত্যি বলো!', 'Which one did you say? Be honest!')} />
    </Post>
  );
};

// 25 · Tongue twister: kh and h
const Twister: React.FC = () => {
  const t = useT();
  const n = useNum();
  const K: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.mint}}>{children}</span>;
  const H: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#ffb39e'}}>{children}</span>;
  return (
    <Post v="green" tag={t('চ্যালেঞ্জ', 'Challenge')}>
      <Head v="green" a={t('তাড়াতাড়ি ৩ বার বলো', 'Say it 3 times, fast')} b={t('জিভ আটকে যাবে!', 'Your tongue will give up!')} size={t(76, 72)} />
      <Mid gap={22}>
        {/* the silk thread on the wall */}
        <svg width={928} height={180} viewBox="0 0 928 210" preserveAspectRatio="none">
          <rect width="928" height="210" rx="36" fill="#ff8a6b" />
          <g stroke="#ffc2b0" strokeWidth="7">
            <path d="M0 70 H928 M0 140 H928 M150 0 V70 M460 0 V70 M770 0 V70 M300 70 V140 M620 70 V140 M150 140 V210 M460 140 V210 M770 140 V210" />
          </g>
          <path d="M90 60 Q210 200 330 90 T570 100 T838 62" stroke={C.ink} strokeWidth="13" fill="none" strokeLinecap="round" opacity="0.25" transform="translate(4 9)" />
          <path d="M90 60 Q210 200 330 90 T570 100 T838 62" stroke={C.mint} strokeWidth="13" fill="none" strokeLinecap="round" />
          <circle cx="90" cy="58" r="16" fill={C.ink} />
          <circle cx="838" cy="60" r="16" fill={C.ink} />
        </svg>
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: t(104, 112), fontWeight: 800, lineHeight: 1.18}}>
            {t(<><K>খে</K>ইত <H>হা</H>রীর</>, <><K>kh</K>ait <H>h</H>areer</>)}
            <br />
            {t(<>আলা <H>হে</H>ইত <K>খা</K>লীল</>, <>'ala <H>h</H>ait <K>kh</K>aleel</>)}
          </div>
          <Ar size={58} color={LAV} style={{marginTop: 12}}>خيط حرير على حيط خليل</Ar>
          <div style={{fontSize: 44, fontWeight: 600, marginTop: 6}}>= {t('খালিলের দেয়ালে রেশমের সুতা', "A silk thread on Khaleel's wall")}</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 30}}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{width: 104, height: 104, borderRadius: 104, border: `6px dashed ${C.mint}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58, fontWeight: 800, color: C.mint}}>{n(i)}</div>
          ))}
        </div>
      </Mid>
      <Cta v="green" icon="users" t={t('বন্ধুকে চ্যালেঞ্জ দাও', 'Challenge a friend')} />
    </Post>
  );
};

// 26 · The four roommates
const Roommates: React.FC = () => {
  const t = useT();
  const n = useNum();
  const R: [string, string, string, string, Mood, 'chef' | 'phone' | undefined, string][] = t(
    [['রাঁধুনি', "আল-'আশা জাহিয!", 'রাতের খাবার রেডি!', 'العشا جاهز!', 'happy', 'chef', '#fff'], ['ঘুমকাতুরে', 'খামস দাগায়িগ…', 'আর পাঁচ মিনিট…', 'خمس دقايق', 'sleep', undefined, '#fff'], ['সারাক্ষণ ফোনে', "আলো? তিসমা'নি?", 'হ্যালো? শুনতে পাচ্ছ?', 'ألو؟ تسمعني؟', 'hungry', 'phone', '#fff'], ['চার্জার খোঁজে', "'ইনদাক শাহিন?", 'চার্জার আছে?', 'عندك شاحن؟', 'shy', undefined, '#fff']],
    [['The cook', "al-'asha jaahiz!", "Dinner's ready!", 'العشا جاهز!', 'happy', 'chef', '#fff'], ['The sleeper', 'khams dagaayig…', '5 more minutes…', 'خمس دقايق', 'sleep', undefined, '#fff'], ['Always on the phone', "alo? tisma'ni?", 'Hello? Can you hear me?', 'ألو؟ تسمعني؟', 'hungry', 'phone', '#fff'], ['Needs a charger', "'indak shaahin?", 'Got a charger?', 'عندك شاحن؟', 'shy', undefined, '#fff']],
  );
  const BG = [C.mint, C.ink, C.green, '#ffd2c5'];
  return (
    <Post v="light" tag={t('মেস জীবন', 'Shared room life')}>
      <Head v="light" a={t('প্রতিটা রুমে এই', 'Every shared room has')} b={t('৪ জন থাকে', 'these 4 people')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 38}}>
        {R.map(([who, tr, m, ar, mood, hat], i) => {
          const dark = i === 1 || i === 2;
          return (
            <div key={ar} style={{position: 'relative', background: BG[i], color: dark ? '#fff' : C.ink, borderRadius: 38, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: '0 12px 14px', textAlign: 'center'}}>
              <div style={{position: 'absolute', left: 18, top: 18, width: 60, height: 60, borderRadius: 20, background: dark ? C.mint : C.ink, color: dark ? C.ink : C.mint, fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n(i + 1)}</div>
              {mood === 'sleep' ? <div style={{position: 'absolute', right: 34, top: 14, fontSize: 60, fontWeight: 800, color: C.mint, lineHeight: 1}}>z<span style={{fontSize: 42}}>z</span></div> : null}
              <Face mood={mood === 'hungry' ? 'happy' : mood} hat={hat} w={124} />
              <div style={{fontSize: 34, fontWeight: 600, lineHeight: 1.25, marginTop: 6}}>{who}</div>
              <div style={{fontSize: t(50, 48), fontWeight: 700, lineHeight: 1.2, color: dark ? C.mint : C.green7, whiteSpace: 'nowrap'}}>{tr}</div>
              <div style={{fontSize: 32, fontWeight: 600, lineHeight: 1.25, whiteSpace: 'nowrap'}}>= {m}</div>
              <Ar size={32} color={dark ? LAV : C.body} style={{lineHeight: 1.35}}>{ar}</Ar>
            </div>
          );
        })}
      </div>
      <Cta v="light" icon="users" t={t('তুমি কত নম্বর? রুমমেটকে ট্যাগ করো', 'Which one are you? Tag your roommates')} />
    </Post>
  );
};

export const VIRAL2_POSTS: {file: string; C: React.FC}[] = [
  {file: '19-pick-your-mood', C: MoodPick},
  {file: '20-work-week-faces', C: Week},
  {file: '21-price-puzzle', C: Puzzle},
  {file: '22-suitcase-home', C: Suitcase},
  {file: '23-worked-hard-today', C: WellDone},
  {file: '24-broken-arabic-fixed', C: Broken},
  {file: '25-tongue-twister', C: Twister},
  {file: '26-four-roommates', C: Roommates},
];
