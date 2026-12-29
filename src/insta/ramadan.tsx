// Ramadan + Eid pack 2027 (user asked 2026-12-29): 10 posts per language, in 5 pairs that go with a date.
// Odd = indigo, even = light. Captions and dates: out/instagram/ramadan-captions.md
// House rule: transliteration BIG, Arabic script small. Greetings stay warm and respectful, no jokes about fasting or prayer.
import React from 'react';
import {C} from '../theme';
import {Person} from '../videos/avatars';
import {Ar, Icon, Post, V, sub, useNum, useT} from './kit';
import {Cta, Head, Mid} from './viral';

type Row = [string, string, string]; // transliteration, meaning, Arabic

// ── drawings ──
const STAR = 'M0 -10 L2.9 -3.4 L10 -3 L4.6 1.7 L6.3 8.8 L0 5 L-6.3 8.8 L-4.6 1.7 L-10 -3 L-2.9 -3.4Z';
const Star: React.FC<{x: number; y: number; r: number; fill: string}> = ({x, y, r, fill}) => <path d={STAR} transform={`translate(${x} ${y}) scale(${r / 10})`} fill={fill} />;
const Lantern: React.FC<{x: number; y: number; k?: number; body: string}> = ({x, y, k = 1, body}) => (
  <g>
    <path d={`M${x} 0 V${y}`} stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cx="0" cy="8" r="10" fill="none" stroke={body} strokeWidth="6" />
      <path d="M-34 52 Q-30 20 0 16 Q30 20 34 52Z" fill={body} />
      <path d="M-40 52 H40 L32 134 H-32Z" fill={body} />
      <path d="M-24 64 H24 L19 122 H-19Z" fill="#ffd98a" />
      <path d="M0 74 Q13 94 0 112 Q-13 94 0 74Z" fill="#ff8a6b" />
      <rect x="-40" y="132" width="80" height="16" rx="7" fill={body} />
    </g>
  </g>
);
// crescent with hanging lanterns (Ramadan) or bunting and stars (Eid)
const Sky: React.FC<{eid?: boolean}> = ({eid}) => (
  <svg width={928} height={360} viewBox="0 0 928 360" style={{display: 'block'}}>
    {eid ? (
      <g>
        <path d="M0 22 Q232 118 464 34 Q696 118 928 22" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="5" />
        {([[70, 47], [165, 69], [262, 72], [358, 58], [570, 58], [666, 72], [763, 69], [858, 47]] as const).map(([x, y], i) => (
          <path key={x} d={`M${x - 32} ${y - 4} H${x + 32} L${x} ${y + 58}Z`} fill={[C.mint, '#fff', C.amber, '#ffd98a'][i % 4]} />
        ))}
      </g>
    ) : (
      <g>
        <Lantern x={120} y={96} body={C.ink} />
        <Lantern x={270} y={28} k={0.72} body="#2a2360" />
        <Lantern x={658} y={28} k={0.72} body="#2a2360" />
        <Lantern x={808} y={96} body={C.ink} />
      </g>
    )}
    <path d="M498 112 A108 108 0 1 0 560 262 A88 88 0 1 1 498 112Z" fill={C.mint} />
    <Star x={520} y={186} r={34} fill="#fff" />
    <Star x={300} y={292} r={15} fill="#ffd98a" />
    <Star x={640} y={300} r={17} fill="#ffd98a" />
    <Star x={222} y={eid ? 208 : 330} r={12} fill="#fff" />
    <Star x={706} y={eid ? 206 : 252} r={12} fill="#fff" />
  </svg>
);

// big greeting card: 03 and 09, made to be forwarded
const Greeting: React.FC<{eid?: boolean; tag: string; big: string; ar: string; mean: string; from: string; cta: string}> = ({eid, tag, big, ar, mean, from, cta}) => (
  <Post v="green" tag={tag}>
    <div style={{marginTop: 6}}><Sky eid={eid} /></div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{fontSize: 112, fontWeight: 700, color: '#fff', lineHeight: 1.16, whiteSpace: 'pre-line'}}>{big}</div>
      <Ar size={62} color="#dcd8ff" style={{marginTop: 6}}>{ar}</Ar>
      <div style={{fontSize: 58, fontWeight: 700, color: C.mint, marginTop: 10}}>= {mean}</div>
      <div style={{fontSize: 38, fontWeight: 600, color: sub('green'), marginTop: 16, lineHeight: 1.35, whiteSpace: 'pre-line'}}>{from}</div>
    </div>
    <Cta v="green" icon="heart" t={cta} />
  </Post>
);

// list of phrases, one white row each
const Rows: React.FC<{v: V; rows: [string, ...Row][]; size?: number}> = ({v, rows, size = 62}) => (
  <Mid gap={18}>
    {rows.map(([icon, tr, m, ar]) => (
      <div key={ar} style={{display: 'flex', alignItems: 'center', gap: 28, background: '#fff', border: v === 'light' ? `3px solid ${C.line}` : 'none', color: C.ink, borderRadius: 34, padding: '16px 32px 18px 22px'}}>
        <div style={{width: 104, height: 104, borderRadius: 28, background: C.g50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
          <Icon name={icon} size={60} color={C.green} stroke={2.2} />
        </div>
        <div style={{flex: 1}}>
          <div style={{fontSize: size, fontWeight: 700, lineHeight: 1.18, color: C.green7}}>{tr}</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontSize: 38, fontWeight: 600, lineHeight: 1.25}}>
            <span>= {m}</span>
            <Ar size={36} color={C.muted} style={{lineHeight: 1.3, whiteSpace: 'nowrap'}}>{ar}</Ar>
          </div>
        </div>
      </div>
    ))}
  </Mid>
);

// greeting → reply pairs (04 and 10)
const Replies: React.FC<{rows: [Row, Row][]; size?: number}> = ({rows, size = 46}) => {
  const t = useT();
  const bubble = ([tr, m, ar]: Row, me: boolean) => (
    <div style={{background: me ? C.green : '#fff', color: me ? '#fff' : C.ink, border: `3px solid ${me ? C.green : C.line}`, borderRadius: 32, [me ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 8, padding: '3px 28px 8px', alignSelf: me ? 'flex-end' : 'flex-start'}}>
      <div style={{fontSize: size, fontWeight: 700, lineHeight: 1.15, color: me ? C.mint : C.green7}}>{tr}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 31, fontWeight: 600, lineHeight: 1.2}}>
        <span>{m}</span>
        <Ar size={30} color={me ? '#dcd8ff' : C.muted} style={{lineHeight: 1.2}}>{ar}</Ar>
      </div>
    </div>
  );
  return (
    <Mid gap={8}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 38, fontWeight: 700}}>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}><Person kind="saudi" size={76} talk={0.5} f={3} uid="rs" />{t('সে বলে', 'They say')}</span>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}>{t('তুমি বলো', 'You reply')}<Person kind="worker" size={76} talk={0.5} f={6} uid="rw" /></span>
      </div>
      {rows.map(([a, b], i) => (
        <div key={i} style={{display: 'flex', flexDirection: 'column', gap: 6, marginTop: i ? 6 : 0}}>
          {bubble(a, false)}
          {bubble(b, true)}
        </div>
      ))}
    </Mid>
  );
};

// 1 · Six words before Ramadan
const Words: React.FC = () => {
  const t = useT();
  const L: Row[] = t(
    [['ফাতূর', 'ইফতার', 'فطور'], ['সাহূর', 'সেহরি', 'سحور'], ['সায়িম', 'রোজাদার', 'صايم'], ['আযান', 'আজান', 'أذان'], ['তারাবীহ', 'তারাবির নামাজ', 'تراويح'], ['হিলাল', 'নতুন চাঁদ', 'هلال']],
    [['fatoor', 'Iftar meal', 'فطور'], ['suhoor', 'Meal before dawn', 'سحور'], ['saayim', 'Fasting', 'صايم'], ['adhaan', 'Call to prayer', 'أذان'], ['taraweeh', 'Night prayers', 'تراويح'], ['hilaal', 'New moon', 'هلال']],
  );
  return (
    <Post v="green" tag={t('রমজান আসছে', 'Ramadan is near')}>
      <Head v="green" a={t('রমজানের আগে', 'Before Ramadan')} b={t('এই ৬টা শব্দ শেখো', 'learn these 6 words')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18, marginTop: 30}}>
        {L.map(([tr, m, ar], i) => (
          <div key={ar} style={{background: i ? '#fff' : C.mint, color: C.ink, borderRadius: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontSize: 72, fontWeight: 700, lineHeight: 1.15, color: i ? C.green7 : C.ink}}>{tr}</div>
            <div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.3}}>{m}</div>
            <Ar size={36} color={i ? C.muted : C.ink} style={{lineHeight: 1.35}}>{ar}</Ar>
          </div>
        ))}
      </div>
      <div style={{background: C.ink, borderRadius: 32, marginTop: 20, padding: '16px 30px 18px', textAlign: 'center', fontSize: 36, fontWeight: 600, color: '#fff', lineHeight: 1.35}}>
        {t('অন্য মাসে ', 'The rest of the year, ')}
        <span style={{color: C.mint, fontWeight: 700}}>{t('ফাতূর', 'fatoor')}</span>
        {t(' মানে সকালের নাস্তা!', ' means breakfast!')}
      </div>
      <Cta v="green" icon="bookmark" t={t('সেভ করো, রমজানে লাগবে', 'Save it for Ramadan')} />
    </Post>
  );
};

// 2 · Ramadan at work
const Work: React.FC = () => {
  const t = useT();
  const rows: [string, ...Row][] = t(
    [['clock', 'মিতা আদ-দাওয়াম ফি রামাদান?', 'রমজানে ডিউটি কখন?', 'متى الدوام في رمضان؟'], ['moon', 'আনা সায়িম', 'আমি রোজা আছি', 'أنا صايم'], ['users', 'আবগা আরূহ আসাল্লি', 'নামাজে যেতে চাই', 'أبغى أروح أصلي'], ['food', 'মিতা আল-ফাতূর?', 'ইফতার কখন?', 'متى الفطور؟']],
    [['clock', 'mita ad-dawaam fi ramadaan?', 'What are the hours?', 'متى الدوام في رمضان؟'], ['moon', 'ana saayim', "I'm fasting", 'أنا صايم'], ['users', 'abgha arooh asalli', 'I want to go and pray', 'أبغى أروح أصلي'], ['food', 'mita al-fatoor?', 'When is iftar?', 'متى الفطور؟']],
  );
  return (
    <Post v="light" tag={t('কাজের জায়গায়', 'At work')}>
      <Head v="light" a={t('রমজানে কাজে', 'Ramadan at work:')} b={t('৪টা দরকারি কথা', '4 useful phrases')} />
      <Rows v="light" rows={rows} size={t(54, 50)} />
      <Cta v="light" icon="users" t={t('সহকর্মীকে পাঠাও', 'Send it to a coworker')} />
    </Post>
  );
};

// 3 · Ramadan greeting card
const RamadanCard: React.FC = () => {
  const t = useT();
  return (
    <Greeting
      tag={t('রমজান মোবারক', 'Ramadan Mubarak')}
      big={t('মুবারাক আলাইকুম\nআশ-শাহার', "mubarak 'alaykum\nash-shahar")}
      ar="مبارك عليكم الشهر"
      mean={t('রমজান মোবারক', 'Have a blessed Ramadan')}
      from={t('পরিবার থেকে দূরে থাকা সবাইকে\nLahjio-র শুভেচ্ছা', 'From Lahjio to everyone\nspending it far from home')}
      cta={t('প্রিয় মানুষকে পাঠাও', 'Send it to someone you love')}
    />
  );
};

// 4 · Ramadan greetings and replies
const RamadanReplies: React.FC = () => {
  const t = useT();
  const rows: [Row, Row][] = t(
    [
      [['রামাদান কারীম', 'রমজান মোবারক', 'رمضان كريم'], ['আল্লাহু আকরাম', 'আল্লাহ সবচেয়ে দয়ালু', 'الله أكرم']],
      [['মুবারাক আলাইকুম আশ-শাহার', 'রমজান মোবারক', 'مبارك عليكم الشهر'], ['আলাইনা ওয়া আলাইকুম', 'আমাদের ও তোমাদের সবার', 'علينا وعليكم']],
      [['কুল আম ওয়া ইনতা বিখাইর', 'প্রতি বছর ভালো থেকো', 'كل عام وأنت بخير'], ['ওয়া ইনতা বিখাইর', 'তুমিও ভালো থেকো', 'وأنت بخير']],
    ],
    [
      [['ramadaan kareem', 'Generous Ramadan', 'رمضان كريم'], ['allahu akram', 'God is most generous', 'الله أكرم']],
      [["mubarak 'alaykum ash-shahar", 'Blessed Ramadan to you', 'مبارك عليكم الشهر'], ["'alayna w 'alaykum", 'To us and to you', 'علينا وعليكم']],
      [["kul 'aam w inta bikhair", 'Be well every year', 'كل عام وأنت بخير'], ['w inta bikhair', 'And you too', 'وأنت بخير']],
    ],
  );
  return (
    <Post v="light" tag={t('সেভ করো', 'Save this')}>
      <Head v="light" a={t('রমজানের শুভেচ্ছার', 'Ramadan greetings:')} b={t('উত্তরে কী বলবে?', 'what do you reply?')} size={68} />
      <Replies rows={rows} />
      <Cta v="light" icon="bookmark" t={t('সেভ করো, আজই কাজে লাগবে', 'Save it, use it today')} />
    </Post>
  );
};

// 5 · Invited to iftar
const Invite: React.FC = () => {
  const t = useT();
  const L: [number, ...Row][] = t(
    [[0, 'তাআল আফতির মাআনা!', 'এসো, আমাদের সাথে ইফতার করো!', 'تعال أفطر معنا'], [1, 'আল্লাহ ইয়িকসির খাইরাক', 'অনেক ধন্যবাদ', 'الله يكثر خيرك'], [0, 'তাফাদ্দাল, খুয তামার', 'নাও, খেজুর নাও', 'تفضل، خذ تمر'], [1, 'আল-আকিল লাযীয!', 'খাবারটা দারুণ!', 'الأكل لذيذ']],
    [[0, "ta'aal aftir ma'ana!", 'Break your fast with us!', 'تعال أفطر معنا'], [1, 'allah yikthir khairak', 'Thank you so much', 'الله يكثر خيرك'], [0, 'tafaddal, khudh tamr', 'Here, have some dates', 'تفضل، خذ تمر'], [1, 'al-akil ladheedh!', 'The food is delicious!', 'الأكل لذيذ']],
  );
  return (
    <Post v="green" tag={t('ইফতারের দাওয়াত', 'Iftar invitation')}>
      <Head v="green" a={t('সৌদি বন্ধু ইফতারে ডাকলে', 'A Saudi invites you to iftar.')} b={t('কী বলবে?', 'What do you say?')} size={t(72, 66)} />
      <Mid gap={18}>
        {L.map(([me, tr, m, ar], i) => (
          <div key={i} style={{display: 'flex', flexDirection: me ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: 18}}>
            <Person kind={me ? 'worker' : 'saudi'} size={116} talk={0.5} f={i * 3} uid={`iv${i}`} />
            <div style={{background: me ? C.mint : '#fff', color: C.ink, borderRadius: 36, [me ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 8, padding: '10px 36px 14px'}}>
              <div style={{fontSize: 58, fontWeight: 700, lineHeight: 1.18}}>{tr}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 36, fontWeight: 600, lineHeight: 1.3, color: C.body}}>
                <span>= {m}</span>
                <Ar size={34} color={me ? C.body : C.muted} style={{lineHeight: 1.3, whiteSpace: 'nowrap'}}>{ar}</Ar>
              </div>
            </div>
          </div>
        ))}
      </Mid>
      <Cta v="green" icon="chat" t={t('সৌদি বাসায় ইফতার করেছ?', 'Ever had iftar in a Saudi home?')} />
    </Post>
  );
};

// 6 · The iftar table
const FOOD: React.ReactNode[] = [
  // dates
  <g key="d"><ellipse cx="70" cy="122" rx="58" ry="14" fill={C.g50} /><g fill="#7a4524"><ellipse cx="46" cy="104" rx="25" ry="15" transform="rotate(-18 46 104)" /><ellipse cx="94" cy="104" rx="25" ry="15" transform="rotate(16 94 104)" /><ellipse cx="70" cy="80" rx="26" ry="15" fill="#955a31" /></g><path d="M58 76 q10 -6 20 -2" stroke="#c98d5c" strokeWidth="4" fill="none" strokeLinecap="round" /></g>,
  // water
  <g key="w"><path d="M36 30 H104 L96 128 H44Z" fill="#e8f1ff" /><path d="M39 64 H101 L96 128 H44Z" fill="#7cb8ff" /><path d="M36 30 H104 L96 128 H44Z" fill="none" stroke="#5a7fb8" strokeWidth="5" strokeLinejoin="round" /></g>,
  // samosa
  <g key="s"><path d="M66 30 Q74 24 80 34 L126 116 Q128 126 116 126 H26 Q14 126 18 114Z" fill="#e9a84a" /><path d="M66 30 Q74 24 80 34 L88 48 Q72 60 58 46Z" fill="#c9832b" /><g fill="#c9832b"><circle cx="58" cy="96" r="5" /><circle cx="84" cy="84" r="5" /><circle cx="94" cy="108" r="5" /></g></g>,
  // soup
  <g key="p"><path d="M52 44 q-9 -11 0 -22 M74 44 q-9 -11 0 -22 M96 44 q-9 -11 0 -22" stroke="#8b82f5" strokeWidth="6" fill="none" strokeLinecap="round" /><ellipse cx="72" cy="70" rx="56" ry="15" fill="#ff8a6b" /><path d="M14 70 Q18 128 72 130 Q126 128 130 70 Q116 86 72 86 Q28 86 14 70Z" fill={C.green} /></g>,
  // laban
  <g key="l"><rect x="42" y="42" width="58" height="90" rx="14" fill="#fff" stroke="#c9c4dd" strokeWidth="5" /><rect x="52" y="20" width="38" height="24" rx="6" fill={C.green} /><rect x="42" y="68" width="58" height="36" fill={C.mint} /></g>,
  // Saudi coffee pot (dallah)
  <g key="c"><path d="M58 40 L70 14 L82 40Z" fill="#c9952b" /><path d="M46 40 H94 Q88 66 104 100 Q106 130 70 130 Q34 130 36 100 Q52 66 46 40Z" fill="#e3b04b" /><path d="M46 54 Q24 50 10 34 Q18 70 44 78Z" fill="#c9952b" /><path d="M96 54 Q132 54 124 88 Q118 106 104 104" fill="none" stroke="#c9952b" strokeWidth="10" strokeLinecap="round" /></g>,
];
const Table: React.FC = () => {
  const t = useT();
  const L: Row[] = t(
    [['তামার', 'খেজুর', 'تمر'], ['মোয়া', 'পানি', 'موية'], ['সাম্বূসা', 'সমুচা', 'سمبوسة'], ['শোরবা', 'স্যুপ', 'شوربة'], ['লাবান', 'মাঠা', 'لبن'], ['গাহওয়া', 'সৌদি কফি', 'قهوة']],
    [['tamr', 'Dates', 'تمر'], ['moya', 'Water', 'موية'], ['samboosa', 'Samosa', 'سمبوسة'], ['shorba', 'Soup', 'شوربة'], ['laban', 'Buttermilk', 'لبن'], ['gahwa', 'Saudi coffee', 'قهوة']],
  );
  return (
    <Post v="light" tag={t('ইফতারের টেবিল', 'The iftar table')}>
      <Head v="light" a={t('ইফতারের টেবিলে', "What's on the")} b={t('কোনটার নাম কী?', 'Saudi iftar table?')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18, marginTop: 30}}>
        {L.map(([tr, m, ar], i) => (
          <div key={ar} style={{background: '#fff', border: `3px solid ${C.line}`, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px'}}>
            <svg width={136} height={136} viewBox="0 0 140 140" style={{flexShrink: 0}}>{FOOD[i]}</svg>
            <div>
              <div style={{fontSize: t(56, 50), fontWeight: 700, lineHeight: 1.15, color: C.green7}}>{tr}</div>
              <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.3}}>{m}</div>
              <Ar size={34} color={C.muted} style={{lineHeight: 1.3}}>{ar}</Ar>
            </div>
          </div>
        ))}
      </div>
      <Cta v="light" icon="chat" t={t('তুমি প্রথমে কোনটা নাও?', 'Which one do you reach for first?')} />
    </Post>
  );
};

// 7 · Eid shopping
const Shopping: React.FC = () => {
  const t = useT();
  const rows: [string, ...Row][] = t(
    [['bag', 'আবগা সোব লিল-ঈদ', 'ঈদের জন্য সোব (জুব্বা) চাই', 'أبغى ثوب للعيد'], ['arrowUp', 'ইন্দাক মাগাস আকবার?', 'আরেকটু বড় সাইজ আছে?', 'عندك مقاس أكبر؟'], ['coin', 'ফীহ খাসিম?', 'ডিসকাউন্ট আছে?', 'فيه خصم؟'], ['gift', 'হাযা হাদিয়্যা', 'এটা উপহার', 'هذا هدية']],
    [['bag', "abgha thob lil-'eed", 'I want a thobe for Eid', 'أبغى ثوب للعيد'], ['arrowUp', "'indak magaas akbar?", 'Do you have a bigger size?', 'عندك مقاس أكبر؟'], ['coin', 'feeh khasim?', 'Is there a discount?', 'فيه خصم؟'], ['gift', 'haadha hadiyya', "It's a gift", 'هذا هدية']],
  );
  return (
    <Post v="green" tag={t('ঈদের কেনাকাটা', 'Eid shopping')}>
      <Head v="green" a={t('ঈদের কেনাকাটায়', 'Eid shopping in Saudi:')} b={t('এই ৪টা কথা বলো', 'say these 4 things')} />
      <Rows v="green" rows={rows} />
      <Cta v="green" icon="bookmark" t={t('সেভ করো, দোকানে খুলে দেখো', 'Save it, open it in the shop')} />
    </Post>
  );
};

// 8 · Who's who among roommates at iftar (tag game)
const Roommates: React.FC = () => {
  const t = useT();
  const n = useNum();
  const L: [...Row, string, 'worker' | 'driver' | 'builder' | 'shop'][] = t(
    [['তাব্বাখ', 'রাঁধুনি', 'طباخ', 'সবার জন্য রান্না করে', 'shop'], ['জোআন', 'ক্ষুধার্ত', 'جوعان', 'সব সমুচা শেষ করে', 'worker'], ['মিতআখখির', 'দেরি করা লোক', 'متأخر', 'সব রেডি হলে আসে', 'driver'], ['কাসলান', 'অলস', 'كسلان', 'থালা ধোয়ার সময় উধাও', 'builder']],
    [['tabbaakh', 'the cook', 'طباخ', 'Cooks for everyone', 'shop'], ["jo'aan", 'the hungry one', 'جوعان', 'Finishes all the samosas', 'worker'], ["mit'akhkhir", 'the late one', 'متأخر', 'Shows up when all is ready', 'driver'], ['kaslaan', 'the lazy one', 'كسلان', 'Never washes the dishes', 'builder']],
  );
  return (
    <Post v="light" tag={t('রুমমেট', 'Roommates')}>
      <Head v="light" a={t('ইফতারের সময়', 'Iftar with roommates:')} b={t('তোমার রুমে কে কোনটা?', "who's who?")} size={72} />
      <Mid gap={18}>
        {L.map(([tr, m, ar, what, kind], i) => (
          <div key={ar} style={{display: 'flex', alignItems: 'center', gap: 26, background: '#fff', border: `3px solid ${C.line}`, borderRadius: 36, padding: '14px 32px 16px 22px'}}>
            <div style={{position: 'relative', flexShrink: 0}}>
              <Person kind={kind} size={136} talk={0.6} f={i * 3} uid={`rm${i}`} />
              <div style={{position: 'absolute', right: -8, bottom: -4, width: 52, height: 52, borderRadius: 52, background: C.mint, border: '4px solid #fff', boxSizing: 'border-box', fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n(i + 1)}</div>
            </div>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
                <span style={{fontSize: 60, fontWeight: 700, lineHeight: 1.15, color: C.green7}}>{tr}</span>
                <span style={{fontSize: 36, fontWeight: 600}}>= {m}</span>
              </div>
              <div style={{fontSize: 38, fontWeight: 600, color: C.body, lineHeight: 1.3}}>{what}</div>
            </div>
            <Ar size={38} color={C.muted}>{ar}</Ar>
          </div>
        ))}
      </Mid>
      <Cta v="light" icon="users" t={t('রুমমেটদের ট্যাগ করো', 'Tag your roommates')} />
    </Post>
  );
};

// 9 · Eid greeting card
const EidCard: React.FC = () => {
  const t = useT();
  return (
    <Greeting
      eid
      tag={t('ঈদ মোবারক', 'Eid Mubarak')}
      big={t('ঈদকুম\nমুবারাক!', "'eedkum\nmubarak!")}
      ar="عيدكم مبارك"
      mean={t('তোমাদের ঈদ মোবারক', 'Happy Eid to you all')}
      from={t('যারা এবার ঈদে বাড়ি যেতে পারেনি,\nতাদের জন্য ভালোবাসা', "With love to everyone who couldn't\ngo home this Eid")}
      cta={t('দেশে আর বন্ধুদের পাঠাও', 'Send it to family and friends')}
    />
  );
};

// 10 · Eid greetings and replies + eidiyya
const EidReplies: React.FC = () => {
  const t = useT();
  const rows: [Row, Row][] = t(
    [
      [['ঈদাক মুবারাক', 'ঈদ মোবারক', 'عيدك مبارك'], ['আলাইনা ওয়া আলাইক', 'আমাদের ও তোমার সবার', 'علينا وعليك']],
      [['কুল আম ওয়া ইনতা বিখাইর', 'প্রতি বছর ভালো থেকো', 'كل عام وأنت بخير'], ['ওয়া ইনতা বিখাইর', 'তুমিও ভালো থেকো', 'وأنت بخير']],
    ],
    [
      [["'eedak mubarak", 'Happy Eid', 'عيدك مبارك'], ["'alayna w 'alayk", 'To us and to you', 'علينا وعليك']],
      [["kul 'aam w inta bikhair", 'Be well every year', 'كل عام وأنت بخير'], ['w inta bikhair', 'And you too', 'وأنت بخير']],
    ],
  );
  return (
    <Post v="light" tag={t('ঈদের দিন', 'Eid day')}>
      <Head v="light" a={t('ঈদের দিন সৌদিকে', 'On Eid day,')} b={t('কী বলবে?', 'what do you say?')} />
      <Replies rows={rows} size={50} />
      <div style={{display: 'flex', alignItems: 'center', gap: 28, background: C.ink, color: '#fff', borderRadius: 36, padding: '10px 34px 12px', marginTop: 16}}>
        <Icon name="gift" size={80} color={C.mint} stroke={2} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 60, fontWeight: 700, color: C.mint, lineHeight: 1.15}}>{t('ঈদিয়্যা', "'eediyya")}</div>
          <div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.3}}>= {t('ঈদের সালামি!', 'Eid gift money!')}</div>
        </div>
        <Ar size={42} color="#dcd8ff">عيدية</Ar>
      </div>
      <Cta v="light" icon="chat" t={t('এবার কত সালামি পেলে?', 'Did you get any this year?')} />
    </Post>
  );
};

export const RAMADAN_POSTS: {file: string; C: React.FC}[] = [
  {file: '01-six-ramadan-words', C: Words},
  {file: '02-ramadan-at-work', C: Work},
  {file: '03-ramadan-mubarak-card', C: RamadanCard},
  {file: '04-ramadan-greetings-replies', C: RamadanReplies},
  {file: '05-invited-to-iftar', C: Invite},
  {file: '06-iftar-table', C: Table},
  {file: '07-eid-shopping', C: Shopping},
  {file: '08-iftar-roommates', C: Roommates},
  {file: '09-eid-mubarak-card', C: EidCard},
  {file: '10-eid-greetings-replies', C: EidReplies},
];
