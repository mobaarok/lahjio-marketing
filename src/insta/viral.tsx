// "Viral" image posts (user asked 2026-12-29): made to be shared, tagged and commented on. Not tied to a day.
// Post in number order: odd = indigo ("green"), even = light, so the profile grid stays a checkerboard.
// House rule: transliteration BIG, Arabic script small. Captions: out/instagram/viral-captions.md
import React from 'react';
import {C} from '../theme';
import {Person} from '../videos/avatars';
import {Ar, Grad, Icon, Post, V, ink, sub, useNum, useT} from './kit';


export const Head: React.FC<{v: V; a: string; b: string; size?: number; note?: string}> = ({v, a, b, size = 76, note}) => (
  <div style={{textAlign: 'center', fontSize: size, fontWeight: 700, lineHeight: 1.2, marginTop: 14}}>
    {a}
    <br />
    {v === 'green' ? <span style={{color: C.mint}}>{b}</span> : <Grad>{b}</Grad>}
    {note ? <div style={{fontSize: 34, fontWeight: 500, color: sub(v), marginTop: 14, lineHeight: 1.3}}>{note}</div> : null}
  </div>
);
// call to action in a filled pill: the reason to comment / share
export const Cta: React.FC<{v: V; icon: string; t: string}> = ({v, icon, t}) => (
  <div style={{display: 'flex', justifyContent: 'center', marginTop: 34}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 38, fontWeight: 700, borderRadius: 999, padding: '16px 40px', background: v === 'green' ? C.mint : C.ink, color: v === 'green' ? C.ink : '#fff', whiteSpace: 'nowrap'}}>
      <Icon name={icon} size={44} color={v === 'green' ? C.ink : C.mint} stroke={2.4} />
      {t}
    </div>
  </div>
);
export const Mid: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 18}) => (
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap, marginTop: 24}}>{children}</div>
);

// 1 · Words you already know (Bengali / English words that come from Arabic)
const Known: React.FC = () => {
  const t = useT();
  const rows = t(
    [['কলম', 'গালাম', 'قلم'], ['কিতাব', 'কিতাব', 'كتاب'], ['দুনিয়া', 'দুনিয়া', 'دنيا'], ['হিসাব', 'হিসাব', 'حساب'], ['সাবান', 'সাবুন', 'صابون'], ['দোকান', 'দুক্কান', 'دكان']],
    [['sugar', 'sukkar', 'سكر'], ['coffee', 'gahwa', 'قهوة'], ['cotton', 'gutn', 'قطن'], ['lemon', 'laymoon', 'ليمون'], ['giraffe', 'zarafa', 'زرافة'], ['zero', 'sifr', 'صفر']],
  );
  return (
    <Post v="green" tag={t('জানতে?', 'Did you know?')}>
      <Head v="green" a={t('তুমি আগে থেকেই', 'You already')} b={t('আরবি জানো!', 'speak Arabic!')} note={t('এই বাংলা শব্দগুলো আরবি থেকে এসেছে', 'These English words come from Arabic')} />
      <Mid gap={14}>
        {rows.map(([own, tr, ar]) => (
          <div key={ar} style={{display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 28, padding: '0 34px', height: 100, color: C.ink}}>
            <span style={{width: 300, flexShrink: 0, fontSize: 50, fontWeight: 600, color: C.muted}}>{own}</span>
            <Icon name="arrowR" size={44} color={C.green} stroke={2.6} />
            <span style={{flex: 1, fontSize: 56, fontWeight: 700, color: C.green7, paddingLeft: 40}}>{tr}</span>
            <Ar size={38} color={C.muted}>{ar}</Ar>
          </div>
        ))}
      </Mid>
      <Cta v="green" icon="chat" t={t('আর কোনটা জানো? কমেন্টে লেখো', 'Know another one? Comment it')} />
    </Post>
  );
};

// 2 · "I'm on the way" meme: the chat message vs reality
const Bed: React.FC = () => (
  <svg width={620} height={330} viewBox="0 0 620 330">
    <circle cx="530" cy="66" r="46" fill="#ffd98a" />
    <circle cx="512" cy="54" r="42" fill="#1e1a3d" />
    <g fill={C.mint} fontFamily="Bricolage Grotesque" fontWeight="800">
      <text x="250" y="100" fontSize="46">z</text>
      <text x="290" y="70" fontSize="60">z</text>
      <text x="340" y="42" fontSize="78">z</text>
    </g>
    <rect x="30" y="110" width="26" height="200" rx="12" fill="#6a5ff0" />
    <rect x="564" y="190" width="26" height="120" rx="12" fill="#6a5ff0" />
    <rect x="44" y="232" width="532" height="52" rx="14" fill="#8b82f5" />
    <rect x="66" y="166" width="170" height="74" rx="34" fill="#fff" />
    {/* sleeping head */}
    <ellipse cx="176" cy="164" rx="50" ry="46" fill="#a86b3c" />
    <path d="M128 152 Q126 108 176 106 Q226 110 224 150 Q200 130 176 134 Q150 132 128 152Z" fill="#111827" />
    <path d="M150 164 q10 9 20 0 M184 164 q10 9 20 0" stroke="#111827" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="178" cy="188" rx="9" ry="6" fill="#7f1d1d" />
    {/* blanket */}
    <path d="M206 240 Q214 176 300 178 Q430 160 566 200 V256 H206Z" fill={C.green} />
    <path d="M206 240 Q214 176 300 178 L292 216 Q236 214 230 256 H206Z" fill={C.mint} />
  </svg>
);
const OnTheWay: React.FC = () => {
  const t = useT();
  return (
    <Post v="light" tag={t('চেনা চেনা লাগে?', 'Sound familiar?')}>
      <Head v="light" a={t('বন্ধু যখন বলে', 'When your friend says')} b={t('"আমি রাস্তায়"', '"I\'m on the way"')} />
      <Mid gap={26}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22}}>
          <Person kind="worker" size={130} talk={0.6} f={3} uid="otw" />
          <div style={{background: C.green, color: '#fff', borderRadius: 40, borderBottomLeftRadius: 8, padding: '20px 42px 24px'}}>
            <div style={{fontSize: 74, fontWeight: 700, lineHeight: 1.15}}>{t('আনা ফিত-তারীগ!', 'ana fit-tareeg!')}</div>
            <div style={{display: 'flex', gap: 24, alignItems: 'center', fontSize: 38, fontWeight: 600}}>
              = {t('আমি রাস্তায় আছি', "I'm on the way")}
              <Ar size={36} color="#dcd8ff">أنا في الطريق</Ar>
            </div>
          </div>
        </div>
        <div style={{background: '#1e1a3d', borderRadius: 40, padding: '24px 40px 26px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{alignSelf: 'flex-start', fontSize: 42, fontWeight: 700, color: C.mint}}>{t('আসলে:', 'Reality:')}</div>
          <Bed />
        </div>
      </Mid>
      <Cta v="light" icon="users" t={t('এমন বন্ধুকে ট্যাগ করো', 'Tag that friend')} />
    </Post>
  );
};

// 3 · A whole chat with one word: tayyib
const OneWord: React.FC = () => {
  const t = useT();
  const L: [number, string, string][] = t(
    [[0, 'তাইয়িব?', 'ঠিক আছে?'], [1, 'তাইয়িব।', 'হ্যাঁ, ঠিক আছে।'], [0, 'তাইয়িব, তাইয়িব…', 'বুঝেছি, বুঝেছি…'], [1, 'তাইয়িইইব!', 'আচ্ছা, দেখা যাবে!']],
    [[0, 'tayyib?', 'OK?'], [1, 'tayyib.', "Yes, it's fine."], [0, 'tayyib, tayyib…', 'I get it, I get it…'], [1, 'tayyiiiib!', "Oh, we'll see!"]],
  );
  return (
    <Post v="green" tag={t('সৌদি ম্যাজিক', 'Saudi magic')}>
      <Head v="green" a={t('একটা শব্দে', 'A whole chat')} b={t('পুরো আলাপ', 'with one word')} />
      <Mid gap={14}>
        {L.map(([me, tr, m], i) => (
          <div key={i} style={{display: 'flex', flexDirection: me ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: 18}}>
            <Person kind={me ? 'worker' : 'saudi'} size={112} talk={0.5} f={i * 3} uid={`ow${i}`} />
            <div style={{background: me ? C.mint : '#fff', color: C.ink, borderRadius: 36, [me ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 8, padding: '6px 38px 12px', textAlign: me ? 'right' : 'left'}}>
              <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.15}}>{tr}</div>
              <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.3, color: C.body}}>= {m}</div>
            </div>
          </div>
        ))}
        <div style={{textAlign: 'center', fontSize: 34, fontWeight: 600, color: '#dcd8ff'}}>
          {t('সব এক শব্দ, শুধু সুর আলাদা', 'Same word, only the tone changes')} · <Ar size={36} color="#fff">طيب</Ar>
        </div>
      </Mid>
      <Cta v="green" icon="chat" t={t('তুমি দিনে কয়বার বলো?', 'How many times a day do you say it?')} />
    </Post>
  );
};

// 4 · Expat bingo
const Bingo: React.FC = () => {
  const t = useT();
  const S: [string, string][] = t(
    [['chat', '"ইয়াল্লা ইয়াল্লা" শুনেছ'], ['food', 'কাবসা খেয়েছ'], ['users', 'কেউ "সাদিক" বলে ডেকেছে'], ['phone', 'দেশে ভিডিও কল, নেট স্লো'], ['pin', 'সৌদিতে থাকি'], ['sun', 'দুপুরের গরমে বাইরে গেছ'], ['hand', 'হাতের ইশারায় কথা বলেছ'], ['cup', 'রাস্তার কড়ক চা খেয়েছ'], ['check', '"মা ফি মুশকিলা" বলেছ']],
    [['chat', 'Heard "yalla yalla"'], ['food', 'Ate kabsa'], ['users', 'Got called "sadeeg"'], ['phone', 'Video call home, slow internet'], ['pin', 'I live in Saudi'], ['sun', 'Went out in the midday heat'], ['hand', 'Talked with your hands'], ['cup', 'Drank karak from a street shop'], ['check', 'Said "ma fi mushkila"']],
  );
  return (
    <Post v="light" tag={t('খেলা', 'Game')}>
      <Head v="light" a={t('সৌদি প্রবাসী', 'Living in Saudi')} b={t('বিঙ্গো', 'bingo')} note={t('যেগুলো তোমার সাথে হয়েছে, গুনে ফেলো', 'Count the ones that happened to you')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 30}}>
        {S.map(([icon, s], i) => {
          const c = i === 4;
          return (
            <div key={i} style={{background: c ? C.mint : '#fff', border: `3px solid ${c ? C.mint : C.line}`, borderRadius: 30, padding: '16px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center'}}>
              <Icon name={icon} size={64} color={c ? C.ink : C.green} stroke={2.1} />
              <span style={{fontSize: 34, fontWeight: 700, lineHeight: 1.22, color: C.ink}}>{s}</span>
            </div>
          );
        })}
      </div>
      <Cta v="light" icon="chat" t={t('৯-এ তুমি কত? কমেন্টে লেখো', 'Your score out of 9? Comment it')} />
    </Post>
  );
};

// 5 · What's your level?
const Level: React.FC = () => {
  const t = useT();
  const n = useNum();
  const L: [string, string, string][] = t(
    [['শুকরান', 'ধন্যবাদ', 'شكراً'], ['বিকাম?', 'দাম কত?', 'بكم؟'], ['আবগা শাই', 'আমি চা চাই', 'أبغى شاي'], ['লা তশীল হাম্ম', 'চিন্তা কোরো না', 'لا تشيل هم'], ['আবশির বি-ইজ্জাক', 'অবশ্যই, হয়ে যাবে!', 'أبشر بعزك']],
    [['shukran', 'Thank you', 'شكراً'], ['bikam?', 'How much?', 'بكم؟'], ['abgha shay', 'I want tea', 'أبغى شاي'], ['la tsheel hamm', "Don't worry", 'لا تشيل هم'], ["abshir b-'izzak", 'Consider it done!', 'أبشر بعزك']],
  );
  return (
    <Post v="green" tag={t('চ্যালেঞ্জ', 'Challenge')}>
      <Head v="green" a={t('তোমার সৌদি আরবি', 'What level is your')} b={t('কোন লেভেলে?', 'Saudi Arabic?')} />
      <Mid gap={16}>
        {L.map(([tr, m, ar], i) => {
          const top = i === 4;
          return (
            <div key={ar} style={{display: 'flex', alignItems: 'center', gap: 26, width: `${72 + i * 7}%`, background: top ? C.mint : '#fff', color: C.ink, borderRadius: 28, padding: '12px 28px 14px 16px', boxSizing: 'border-box'}}>
              <div style={{width: 92, height: 92, borderRadius: 24, background: top ? C.ink : C.green, color: top ? C.mint : '#fff', fontSize: 56, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n(i + 1)}</div>
              <div style={{flex: 1}}>
                <div style={{fontSize: 52, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{tr}</div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 32, fontWeight: 600, color: top ? C.ink : C.muted, lineHeight: 1.3}}>
                  {m}
                  <Ar size={34} style={{lineHeight: 1.2}}>{ar}</Ar>
                </div>
              </div>
            </div>
          );
        })}
      </Mid>
      <Cta v="green" icon="chat" t={t('কমেন্টে লেখো: ১, ২, ৩, ৪ না ৫?', 'Comment: 1, 2, 3, 4 or 5?')} />
    </Post>
  );
};

// 6 · Read the price tag (the 6 looks like a 7, the 5 looks like a 0)
const Price: React.FC = () => {
  const t = useT();
  const n = useNum();
  return (
    <Post v="light" tag={t('চোখের পরীক্ষা', 'Eye test')}>
      <Head v="light" a={t('দাম কত লেখা?', 'What does it cost?')} b={t('ভালো করে দেখো!', 'Look carefully!')} size={80} />
      <div style={{flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={860} height={470} viewBox="0 0 860 470" style={{position: 'absolute'}}>
          <g transform="rotate(-5 430 235)">
            <path d="M190 60 H790 Q826 60 826 96 V374 Q826 410 790 410 H190 L50 262 Q34 235 50 208Z" fill={C.ink} />
            <circle cx="140" cy="235" r="26" fill={C.bg} />
            <path d="M140 235 Q60 120 0 30" stroke={C.muted} strokeWidth="7" fill="none" strokeLinecap="round" />
          </g>
        </svg>
        <div style={{position: 'relative', transform: 'rotate(-5deg)', color: C.mint, textAlign: 'center', marginLeft: 90, marginTop: -46}}>
          <Ar size={230} color={C.mint} style={{lineHeight: 1.05, }}>٦٥٠</Ar>
          <div style={{marginTop: -34}}><Ar size={60} color="#fff" style={{lineHeight: 1.1}}>ريال</Ar></div>
        </div>
      </div>
      <div style={{display: 'flex', gap: 22}}>
        {[['A', 750], ['B', 650], ['C', 700]].map(([k, p]) => (
          <div key={k} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, background: '#fff', border: `3px solid ${C.line}`, borderRadius: 30, padding: '18px 0'}}>
            <span style={{width: 66, height: 66, borderRadius: 18, background: C.g50, color: C.green7, fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k}</span>
            <span style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1}}>{n(p)}</span>
          </div>
        ))}
      </div>
      <Cta v="light" icon="chat" t={t('কমেন্টে A, B বা C লেখো', 'Comment A, B or C')} />
    </Post>
  );
};

// 7 · Miss you: from everyone working far from home
const MissYou: React.FC = () => {
  const t = useT();
  return (
    <Post v="green" tag={t('মনের কথা', 'From the heart')}>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <div style={{fontSize: 46, fontWeight: 600, lineHeight: 1.4, color: sub('green'), whiteSpace: 'pre-line'}}>{t('দূরে থেকে যারা\nপরিবারের জন্য কাজ করে', 'For everyone working\nfar from home')}</div>
        <div style={{margin: '44px 0 30px'}}><Icon name="heart" size={150} color={C.mint} fill={C.mint} /></div>
        <div style={{fontSize: t(116, 122), fontWeight: 700, color: '#fff', lineHeight: 1.15}}>{t('ইশতাগত লাকুম', 'ishtagt lakum')}</div>
        <Ar size={62} color="#dcd8ff" style={{marginTop: 6}}>اشتقت لكم</Ar>
        <div style={{fontSize: 60, fontWeight: 700, color: C.mint, marginTop: 22}}>= {t('তোমাদের খুব মিস করছি', 'I miss you all')}</div>
      </div>
      <Cta v="green" icon="heart" t={t('যাকে মিস করছ, তাকে পাঠাও', 'Send it to someone you miss')} />
    </Post>
  );
};

// 8 · Survive the day with 3 words
const ThreeWords: React.FC = () => {
  const t = useT();
  const R: [string, string, string, string, string][] = t(
    [['sun', 'সকালে', 'ইয়াল্লা!', 'চলো, শুরু করি!', 'يلا'], ['briefcase', 'সারাদিন', 'তামাম!', 'ঠিক আছে!', 'تمام'], ['moon', 'কাজ শেষে', 'খালাস!', 'ব্যস, শেষ!', 'خلاص']],
    [['sun', 'Morning', 'yalla!', "Come on, let's go!", 'يلا'], ['briefcase', 'All day', 'tamam!', 'All good!', 'تمام'], ['moon', 'After work', 'khalas!', "That's it, finished!", 'خلاص']],
  );
  return (
    <Post v="light" tag={t('সেভ করো', 'Save this')}>
      <Head v="light" a={t('সৌদিতে একটা দিন', 'Survive a day in Saudi')} b={t('মাত্র ৩ শব্দে!', 'with 3 words!')} />
      <Mid gap={26}>
        {R.map(([icon, when, tr, m, ar], i) => (
          <div key={ar} style={{display: 'flex', alignItems: 'center', gap: 32, background: '#fff', border: `3px solid ${C.line}`, borderRadius: 38, padding: '20px 36px 22px 26px'}}>
            <div style={{width: 200, borderRadius: 28, background: [C.mint, C.green, C.ink][i], padding: '18px 8px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0}}>
              <Icon name={icon} size={76} color={i ? '#fff' : C.ink} stroke={2.1} />
              <span style={{fontSize: 30, fontWeight: 700, color: i ? '#fff' : C.ink, whiteSpace: 'nowrap'}}>{when}</span>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 88, fontWeight: 700, lineHeight: 1.15, color: C.green7}}>{tr}</div>
              <div style={{fontSize: 38, fontWeight: 600, color: ink('light')}}>= {m}</div>
            </div>
            <Ar size={48} color={C.muted}>{ar}</Ar>
          </div>
        ))}
      </Mid>
      <Cta v="light" icon="users" t={t('নতুন আসা বন্ধুকে পাঠাও', 'Send it to a friend who just arrived')} />
    </Post>
  );
};

// ── set 2 (09–16) ──
// 9 · Six ways Saudis say yes
const SixYes: React.FC = () => {
  const t = useT();
  const L: [string, string, string][] = t(
    [['ঈহ', 'হ্যাঁ', 'إيه'], ['আইওয়া', 'হ্যাঁ, হ্যাঁ', 'أيوه'], ['তামাম', 'ঠিক আছে', 'تمام'], ['আকীদ', 'অবশ্যই', 'أكيد'], ['আবশির', 'হয়ে যাবে!', 'أبشر'], ['সাম্ম', 'জি, বলুন', 'سمّ']],
    [['eeh', 'Yes', 'إيه'], ['aywa', 'Yeah', 'أيوه'], ['tamam', 'All good', 'تمام'], ['akeed', 'Of course', 'أكيد'], ['abshir', 'Consider it done!', 'أبشر'], ['samm', 'Yes, go ahead', 'سمّ']],
  );
  return (
    <Post v="green" tag={t('জানতে?', 'Did you know?')}>
      <Head v="green" a={t('সৌদিরা "হ্যাঁ" বলে', 'Saudis say "yes"')} b={t('৬ ভাবে!', 'in 6 ways!')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 34}}>
        {L.map(([tr, m, ar], i) => (
          <div key={ar} style={{background: i === 4 ? C.mint : '#fff', color: C.ink, borderRadius: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontSize: 76, fontWeight: 700, lineHeight: 1.15, color: i === 4 ? C.ink : C.green7}}>{tr}</div>
            <div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.3}}>{m}</div>
            <Ar size={36} color={i === 4 ? C.ink : C.muted} style={{lineHeight: 1.35}}>{ar}</Ar>
          </div>
        ))}
      </div>
      <Cta v="green" icon="chat" t={t('তুমি কোনটা বেশি বলো?', 'Which one do you say most?')} />
    </Post>
  );
};

// 10 · Salary = phone battery
const Salary: React.FC = () => {
  const t = useT();
  const n = useNum();
  const R: [number, number, string, string, string, string][] = t(
    [[1, 100, C.mint, 'আর-রাতিব নিযিল!', 'বেতন এসেছে!', 'الراتب نزل'], [10, 45, '#b9b3ff', 'শুয়াই শুয়াই…', 'আস্তে আস্তে খরচ…', 'شوي شوي'], [25, 4, '#ef4444', 'মা ফি ফুলূস!', 'টাকা নেই!', 'ما في فلوس']],
    [[1, 100, C.mint, 'ar-raatib nizil!', 'The salary is in!', 'الراتب نزل'], [10, 45, '#b9b3ff', 'shway shway…', 'Slowly, slowly…', 'شوي شوي'], [25, 4, '#ef4444', 'ma fi fuloos!', 'No money!', 'ما في فلوس']],
  );
  return (
    <Post v="light" tag={t('চেনা চেনা লাগে?', 'Sound familiar?')}>
      <Head v="light" a={t('বেতন যদি হতো', 'If your salary were')} b={t('ফোনের ব্যাটারি', 'a phone battery')} />
      <Mid gap={26}>
        {R.map(([d, p, col, tr, m, ar]) => (
          <div key={d} style={{display: 'flex', alignItems: 'center', gap: 36, background: '#fff', border: `3px solid ${C.line}`, borderRadius: 38, padding: '22px 36px 24px 28px'}}>
            <div style={{flexShrink: 0, textAlign: 'center'}}>
              <div style={{fontSize: 36, fontWeight: 700, color: C.body, marginBottom: 8}}>{t(`${n(d)} তারিখ`, `Day ${d}`)}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
                <div style={{position: 'relative', width: 220, height: 108, border: `8px solid ${C.ink}`, borderRadius: 28, padding: 8, boxSizing: 'border-box'}}>
                  <div style={{width: `${Math.max(p, 9)}%`, height: '100%', borderRadius: 13, background: col}} />
                  <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 800, color: C.ink}}>{n(p)}%</div>
                </div>
                <div style={{width: 14, height: 44, borderRadius: '0 10px 10px 0', background: C.ink}} />
              </div>
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: t(62, 64), fontWeight: 700, lineHeight: 1.15, color: C.green7, whiteSpace: 'nowrap'}}>{tr}</div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 38, fontWeight: 600}}>
                = {m}
                <Ar size={34} color={C.muted}>{ar}</Ar>
              </div>
            </div>
          </div>
        ))}
      </Mid>
      <Cta v="light" icon="chat" t={t('আজ তোমার কত পার্সেন্ট?', 'What percent are you at today?')} />
    </Post>
  );
};

// 11 · Find the odd letter (row 4, 6th from the left has a dot on top)
const OddOne: React.FC = () => {
  const t = useT();
  return (
    <Post v="green" tag={t('৫ সেকেন্ড', '5 seconds')}>
      <Head v="green" a={t('একটা অক্ষর আলাদা', 'One letter is different')} b={t('খুঁজে পেলে?', 'Can you find it?')} note={t('আরবি না জানলেও পারবে', 'No Arabic needed')} />
      <div style={{flex: 1, background: '#fff', borderRadius: 44, marginTop: 30, padding: '18px 26px 34px', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gridTemplateRows: 'repeat(6, 1fr)'}}>
        {Array.from({length: 42}, (_, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 104}}>
            <Ar size={84} color={C.ink} style={{lineHeight: 1}}>{i === 26 ? 'خ' : 'ح'}</Ar>
          </div>
        ))}
      </div>
      <Cta v="green" icon="chat" t={t('পেলে লেখো: কোন লাইনে?', 'Found it? Comment the row')} />
    </Post>
  );
};

// 12 · What I tell Mom vs reality
const Noodles: React.FC = () => (
  <svg width={440} height={198} viewBox="0 0 600 270">
    <g stroke="#8b82f5" strokeWidth="9" fill="none" strokeLinecap="round">
      <path d="M150 74 q-16 -20 0 -38 q14 -16 0 -32" />
      <path d="M200 74 q-16 -20 0 -38 q14 -16 0 -32" />
      <path d="M250 74 q-16 -20 0 -38 q14 -16 0 -32" />
    </g>
    <path d="M76 112 q22 -30 44 -6 q20 -28 42 -2 q22 -28 44 -2 q22 -28 44 0 q22 -24 44 4 q20 -12 32 8 V140 H76Z" fill="#ffd98a" />
    <path d="M60 128 H340 Q336 236 254 240 H146 Q64 236 60 128Z" fill={C.green} />
    <path d="M60 128 H340 Q339 146 335 162 H65 Q61 146 60 128Z" fill="#6a5ff0" />
    <path d="M270 110 L392 14 M292 116 L414 26" stroke="#d9a066" strokeWidth="11" strokeLinecap="round" />
    {/* fried egg */}
    <path d="M400 190 Q392 140 446 142 Q486 116 520 148 Q572 152 560 198 Q560 244 502 236 Q462 260 432 236 Q398 232 400 190Z" fill="#fff" />
    <circle cx="482" cy="190" r="30" fill="#ffb629" />
    <path d="M466 180 q6 -12 18 -12" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
  </svg>
);
const Mom: React.FC = () => {
  const t = useT();
  const msg = (me: boolean, s: string) => (
    <div style={{alignSelf: me ? 'flex-end' : 'flex-start', background: me ? C.green : C.g50, color: me ? '#fff' : C.ink, borderRadius: 32, [me ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 8, padding: '8px 32px 10px', fontSize: 44, fontWeight: 700, lineHeight: 1.3}}>{s}</div>
  );
  return (
    <Post v="light" tag={t('প্রবাস জীবন', 'Expat life')}>
      <Head v="light" a={t('আম্মুকে যা বলি', 'What I tell Mom')} b={t('আর আসলে যা খাই', 'vs what I really eat')} />
      <Mid gap={22}>
        <div style={{background: '#fff', border: `3px solid ${C.line}`, borderRadius: 40, padding: '16px 34px 22px', display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700, color: C.body}}>
            <Icon name="heart" size={46} color="#ff8a6b" fill="#ff8a6b" />
            {t('আম্মু', 'Mom')}
          </div>
          {msg(false, t('খেয়েছ, বাবা?', 'Did you eat, dear?'))}
          {msg(true, t('হ্যাঁ আম্মু, কাবসা খেয়েছি!', 'Yes Mom, I had kabsa!'))}
        </div>
        <div style={{background: '#1e1a3d', borderRadius: 40, padding: '14px 36px 18px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{alignSelf: 'flex-start', lineHeight: 1.2, fontSize: 42, fontWeight: 700, color: C.mint}}>{t('আসলে:', 'Reality:')}</div>
          <Noodles />
        </div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontSize: 40, fontWeight: 600}}>
          <span style={{fontSize: 56, fontWeight: 700, color: C.green7}}>{t('আকালত?', 'akalt?')}</span>= {t('খেয়েছ?', 'Did you eat?')}
          <Ar size={38} color={C.muted}>أكلت؟</Ar>
        </div>
      </Mid>
      <Cta v="light" icon="users" t={t('রুমমেটকে ট্যাগ করো', 'Tag your roommate')} />
    </Post>
  );
};

// 13 · City roll call
const Cities: React.FC = () => {
  const t = useT();
  const L: [string, string][] = t(
    [['রিয়াদ', 'الرياض'], ['জেদ্দা', 'جدة'], ['দাম্মাম', 'الدمام'], ['মক্কা', 'مكة'], ['মদিনা', 'المدينة'], ['অন্য শহর?', '']],
    [['Riyadh', 'الرياض'], ['Jeddah', 'جدة'], ['Dammam', 'الدمام'], ['Makkah', 'مكة'], ['Madinah', 'المدينة'], ['Another city?', '']],
  );
  return (
    <Post v="green" tag={t('হাজিরা', 'Roll call')}>
      <Head v="green" a={t('সৌদিতে তুমি', 'Where in Saudi')} b={t('কোন শহরে?', 'do you live?')} />
      <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 30}}>
        {L.map(([c, ar], i) => (
          <div key={c} style={{background: i === 5 ? 'rgba(255,255,255,0.14)' : '#fff', border: i === 5 ? '4px dashed rgba(255,255,255,0.6)' : 'none', color: i === 5 ? '#fff' : C.ink, borderRadius: 32, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px'}}>
            <Icon name="pin" size={64} color={i === 5 ? C.mint : C.green} stroke={2.2} />
            <div>
              <div style={{fontSize: i === 5 ? 46 : 58, fontWeight: 700, lineHeight: 1.15}}>{c}</div>
              {ar ? <Ar size={34} color={C.muted} style={{lineHeight: 1.3}}>{ar}</Ar> : null}
            </div>
          </div>
        ))}
      </div>
      <div style={{background: C.ink, borderRadius: 36, marginTop: 24, padding: '16px 36px 20px', textAlign: 'center'}}>
        <div style={{fontSize: 34, fontWeight: 600, color: '#dcd8ff'}}>{t('আরবিতে বলো:', 'Say it in Arabic:')}</div>
        <div style={{fontSize: 66, fontWeight: 700, color: C.mint, lineHeight: 1.2}}>{t('আনা সাকিন ফি…', 'ana saakin fi…')}</div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, fontSize: 36, fontWeight: 600, color: '#fff'}}>
          = {t('আমি থাকি …', 'I live in …')}
          <Ar size={36} color="#dcd8ff">أنا ساكن في</Ar>
        </div>
      </div>
      <Cta v="green" icon="chat" t={t('শহরের নাম কমেন্টে লেখো', 'Comment your city')} />
    </Post>
  );
};

// 14 · Day 1 vs after one year
const OneYear: React.FC = () => {
  const t = useT();
  const block = (when: string, tr: string, m: string, ar: string, kind: 'worker' | 'driver', pro: boolean) => (
    <div style={{background: pro ? C.ink : '#fff', border: `3px solid ${pro ? C.ink : C.line}`, color: pro ? '#fff' : C.ink, borderRadius: 42, padding: '20px 34px 20px'}}>
      <span style={{display: 'inline-block', fontSize: 38, fontWeight: 700, borderRadius: 999, padding: '6px 28px', background: pro ? C.mint : C.g50, color: pro ? C.ink : C.green7}}>{when}</span>
      <div style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 8}}>
        <Person kind={kind} size={150} talk={0.7} f={3} uid={kind} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 56, fontWeight: 700, lineHeight: 1.15, whiteSpace: 'pre-line', color: pro ? C.mint : C.green7}}>{tr}</div>
          <div style={{fontSize: 36, fontWeight: 600, lineHeight: 1.3}}>= {m}</div>
          <Ar size={34} color={pro ? '#b7b2d9' : C.muted} style={{lineHeight: 1.4}}>{ar}</Ar>
        </div>
      </div>
    </div>
  );
  return (
    <Post v="light" tag={t('তখন আর এখন', 'Then vs now')}>
      <Head v="light" a={t('সৌদির দোকানে', 'At a Saudi shop')} b={t('প্রথম দিন আর ১ বছর পর', 'day 1 vs 1 year later')} size={t(72, 72)} />
      <Mid gap={20}>
        {block(t('প্রথম দিন', 'Day 1'), t('কাম আস-সির,\nমিন ফাদলাক?', "kam as-si'r,\nmin fadlak?"), t('দাম কত, প্লিজ?', 'How much is it, please?'), 'كم السعر من فضلك؟', 'worker', false)}
        {block(t('১ বছর পর', '1 year later'), t('ইয়া হাবীবী,\nআখির কালাম কাম?', 'ya habeebi,\naakhir kalaam kam?'), t('ভাই, শেষ দাম কত?', "My friend, what's the last price?"), 'يا حبيبي، آخر كلام كم؟', 'driver', true)}
      </Mid>
      <Cta v="light" icon="chat" t={t('তুমি এখন কোনটা?', 'Which one are you now?')} />
    </Post>
  );
};

// 15 · Proverb: patience
const Proverb: React.FC = () => {
  const t = useT();
  return (
    <Post v="green" tag={t('আরবি প্রবাদ', 'Arabic proverb')}>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        {/* a key: "patience is the key" */}
        <svg width={330} height={150} viewBox="0 0 330 150" style={{marginBottom: 40}}>
          <circle cx="72" cy="75" r="52" fill="none" stroke={C.mint} strokeWidth="24" />
          <path d="M124 75 H310 M262 75 V118 M302 75 V128" stroke={C.mint} strokeWidth="24" strokeLinecap="round" fill="none" />
        </svg>
        <div style={{fontSize: t(98, 96), fontWeight: 700, lineHeight: 1.2, whiteSpace: 'pre-line'}}>{t('আস-সাবর\nমিফতাহ আল-ফারাজ', 'as-sabr\nmiftaah al-faraj')}</div>
        <Ar size={58} color="#dcd8ff" style={{marginTop: 14}}>الصبر مفتاح الفرج</Ar>
        <div style={{fontSize: 56, fontWeight: 700, color: C.mint, marginTop: 30, lineHeight: 1.3, whiteSpace: 'pre-line'}}>{t('ধৈর্যই হলো\nসুদিনের চাবি', 'Patience is the key\nto better days')}</div>
      </div>
      <Cta v="green" icon="heart" t={t('যার আজ দরকার, তাকে পাঠাও', 'Send it to someone who needs it')} />
    </Post>
  );
};

// 16 · 15 or 50?
const Fifteen: React.FC = () => {
  const t = useT();
  const n = useNum();
  const card = (num: number, ar: string, a: string, b: string, dark: boolean) => (
    <div style={{flex: 1, background: dark ? C.green : '#fff', border: `3px solid ${dark ? C.green : C.line}`, color: dark ? '#fff' : C.ink, borderRadius: 42, padding: '30px 20px 34px', textAlign: 'center'}}>
      <div style={{fontSize: 210, fontWeight: 800, lineHeight: 1.1}}>{n(num)}</div>
      <div style={{fontSize: t(62, 58), fontWeight: 700, whiteSpace: 'nowrap', marginTop: 12}}>
        {a}
        <span style={{background: C.mint, color: C.ink, borderRadius: 14, padding: '0 10px'}}>{b}</span>
      </div>
      <Ar size={42} color={dark ? '#dcd8ff' : C.muted}>{ar}</Ar>
    </div>
  );
  return (
    <Post v="light" tag={t('সাবধান!', 'Careful!')}>
      <Head v="light" a={t('দোকানদার কত বলল?', 'What did he say?')} b={t('১৫ নাকি ৫০?', '15 or 50?')} />
      <Mid gap={30}>
        <div style={{display: 'flex', gap: 24}}>
          {card(15, 'خمسطعش', t('খামস', 'khams'), t('তা\'আশ', "ta'ash"), false)}
          {card(50, 'خمسين', t('খামস', 'khams'), t('ঈন', 'een'), true)}
        </div>
        <div style={{background: C.ink, color: '#fff', borderRadius: 36, padding: '24px 36px 28px', textAlign: 'center', fontSize: 46, fontWeight: 700, lineHeight: 1.35}}>
          {t('ভুল শুনলে ', 'Hear it wrong and lose ')}
          <span style={{color: C.mint}}>{t('৩৫ রিয়াল লস!', '35 riyals!')}</span>
          <div style={{fontSize: 36, fontWeight: 600, color: '#b7b2d9'}}>{t('শব্দের শেষটা শোনো', 'Listen to the end of the word')}</div>
        </div>
      </Mid>
      <Cta v="light" icon="bookmark" t={t('সেভ করো, টাকা বাঁচাও', 'Save this, save money')} />
    </Post>
  );
};

export const VIRAL_POSTS: {file: string; C: React.FC}[] = [
  {file: '01-words-you-already-know', C: Known},
  {file: '02-on-the-way', C: OnTheWay},
  {file: '03-one-word-chat', C: OneWord},
  {file: '04-expat-bingo', C: Bingo},
  {file: '05-what-is-your-level', C: Level},
  {file: '06-read-the-price', C: Price},
  {file: '07-miss-you', C: MissYou},
  {file: '08-three-words', C: ThreeWords},
  {file: '09-six-ways-to-say-yes', C: SixYes},
  {file: '10-salary-battery', C: Salary},
  {file: '11-find-the-odd-letter', C: OddOne},
  {file: '12-what-i-tell-mom', C: Mom},
  {file: '13-which-city', C: Cities},
  {file: '14-day-1-vs-1-year', C: OneYear},
  {file: '15-patience-proverb', C: Proverb},
  {file: '16-fifteen-or-fifty', C: Fifteen},
];
