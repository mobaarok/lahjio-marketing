// Instagram / Facebook Stories pack, 1080 x 1920 (user asked 2026-12-30, Bangla first; English waits for the user's OK).
// Safe area: the apps cover the top ~250px and the bottom ~340px, so text stays in y 260-1580.
// Stories with a sticker (poll, quiz, question, link) leave an empty area for it: positions and sticker texts are in out/instagram/stories-guide.md.
// File numbers = posting order. The word after the number is the highlight it is saved to.
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {C, FBN} from '../theme';
import {Logo, Word} from '../parts';
import {Ar, Bg, Card, Grad, Icon, Pill, V, ink, sub} from './kit';
import home from '../play/screens/bn/1-home.png';
import quizShot from '../play/screens/bn/3-quiz.png';
import jobsShot from '../play/screens/bn/6-job-packs.png';
import progressShot from '../play/screens/bn/8-progress.png';

const L = 80;

const Frame: React.FC<{v: V; tag: string; children: React.ReactNode}> = ({v, tag, children}) => (
  <AbsoluteFill style={{fontFamily: FBN, color: ink(v)}}>
    <Bg v={v} />
    <div style={{position: 'absolute', top: 262, left: L, right: L, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <Logo size={76} />
        <span style={{fontSize: 54, lineHeight: 1}}><Word dot={v === 'green' ? C.mint : C.green} /></span>
      </div>
      <Pill v={v} size={36}>{tag}</Pill>
    </div>
    {children}
  </AbsoluteFill>
);

const At: React.FC<{top: number; children: React.ReactNode; style?: React.CSSProperties}> = ({top, children, style}) => (
  <div style={{position: 'absolute', top, left: L, right: L, textAlign: 'center', ...style}}>{children}</div>
);
const H: React.FC<{size?: number; children: React.ReactNode}> = ({size = 100, children}) => (
  <div style={{fontSize: size, fontWeight: 700, lineHeight: 1.25, whiteSpace: 'pre-line'}}>{children}</div>
);
// "answer here" line with an arrow, right above the empty sticker area
const Cue: React.FC<{v: V; top: number; children: React.ReactNode}> = ({v, top, children}) => (
  <At top={top}>
    <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontSize: 48, fontWeight: 700, color: v === 'green' ? C.mint : C.green7}}>
      {children}
      <span style={{transform: 'rotate(90deg)'}}><Icon name="arrowR" size={50} color={v === 'green' ? C.mint : C.green7} stroke={2.8} /></span>
    </span>
  </At>
);
const Badge: React.FC<{icon: string}> = ({icon}) => (
  <div style={{width: 150, height: 150, borderRadius: 44, background: C.mint, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
    <Icon name={icon} size={92} color={C.ink} stroke={2.2} />
  </div>
);

// App screen in a phone that runs off the bottom edge
const PhoneStory: React.FC<{v: V; tag: string; title: React.ReactNode; text: string; cue: string; shot: string; phoneTop?: number}> = ({v, tag, title, text, cue, shot, phoneTop = 1010}) => (
  <Frame v={v} tag={tag}>
    <At top={390}>
      <H size={92}>{title}</H>
      <div style={{fontSize: 46, fontWeight: 600, lineHeight: 1.35, marginTop: 14, color: sub(v)}}>{text}</div>
    </At>
    <Cue v={v} top={740}>{cue}</Cue>
    <div style={{position: 'absolute', top: phoneTop, left: 190, width: 700, height: 1200, boxSizing: 'border-box', borderRadius: 76, border: `16px solid ${C.ink}`, background: C.bg, overflow: 'hidden', boxShadow: '0 30px 70px rgba(11,9,32,0.35)'}}>
      <Img src={shot} style={{width: '100%', display: 'block'}} />
    </div>
  </Frame>
);

type Ph = {tr: string; m: string; ar: string};
const ListStory: React.FC<{v: V; tag: string; icon: string; title: string; items: Ph[]; foot: string}> = ({v, tag, icon, title, items, foot}) => (
  <Frame v={v} tag={tag}>
    <At top={400} style={{display: 'flex', alignItems: 'center', gap: 34, textAlign: 'left'}}>
      <Badge icon={icon} />
      <H size={84}>{title}</H>
    </At>
    <At top={630} style={{display: 'flex', flexDirection: 'column', gap: 28}}>
      {items.map((p) => (
        <Card key={p.tr} style={{height: 238, boxSizing: 'border-box', padding: '0 46px', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: C.ink, textAlign: 'left'}}>
          <div style={{fontSize: [...p.tr].length > 17 ? 62 : 80, fontWeight: 700, lineHeight: 1.2, color: C.green7, whiteSpace: 'nowrap'}}>{p.tr}</div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20}}>
            <span style={{fontSize: 48, fontWeight: 600, whiteSpace: 'nowrap'}}>{p.m}</span>
            <Ar size={42} color={C.muted}>{p.ar}</Ar>
          </div>
        </Card>
      ))}
    </At>
    <At top={1456}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 700, color: v === 'green' ? C.mint : C.green7}}>
        <Icon name="bookmark" size={48} color={v === 'green' ? C.mint : C.green7} stroke={2.4} />
        {foot}
      </span>
    </At>
  </Frame>
);

const QuizStory: React.FC<{v: V; icon: string; small: string; big: string; ar?: string; ask?: string}> = ({v, icon, small, big, ar, ask}) => (
  <Frame v={v} tag="কুইজ">
    <At top={376}>
      <Badge icon={icon} />
      <div style={{fontSize: 56, fontWeight: 600, marginTop: 18, color: sub(v)}}>{small}</div>
      <div style={{fontSize: [...big].length > 8 ? 142 : 184, fontWeight: 700, lineHeight: 1.2}}>{big}</div>
      {ar ? <Ar size={56} color={v === 'green' ? '#dcd8ff' : C.muted}>{ar}</Ar> : null}
      {ask ? <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.3}}>{ask}</div> : null}
    </At>
    <Cue v={v} top={1070}>উত্তর দাও</Cue>
  </Frame>
);

const What: React.FC = () => (
  <PhoneStory v="green" tag="শুরু" title={<>সৌদি আরবি শেখো,<br /><Grad>বাংলায়</Grad></>} text="প্রতিদিন মাত্র ৫ মিনিট" cue="ফ্রি শুরু করো" shot={home} />
);

const How: React.FC = () => (
  <Frame v="light" tag="শুরু">
    <At top={410}><H size={104}>শুরু করা <Grad>সহজ</Grad></H></At>
    <At top={620} style={{display: 'flex', flexDirection: 'column', gap: 28}}>
      {[
        ['১', 'লিংকে ট্যাপ করো', 'ফোনের ব্রাউজারেই চলে'],
        ['২', 'কোর্স বেছে নাও', 'দোকান, ট্যাক্সি, কাজ…'],
        ['৩', 'দিনে ৫ মিনিট শেখো', 'শোনো, বলো, কুইজ দাও'],
      ].map(([n, a, b]) => (
        <Card key={n} style={{height: 200, display: 'flex', alignItems: 'center', gap: 38, padding: '0 44px', textAlign: 'left', color: C.ink}}>
          <div style={{width: 116, height: 116, borderRadius: 36, background: C.green, color: '#fff', fontSize: 72, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
          <div>
            <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.25}}>{a}</div>
            <div style={{fontSize: 42, fontWeight: 600, color: C.muted}}>{b}</div>
          </div>
        </Card>
      ))}
    </At>
    <Cue v="light" top={1318}>এখানে ট্যাপ করো</Cue>
  </Frame>
);

const Where: React.FC = () => (
  <Frame v="green" tag="শুরু">
    <At top={440}>
      <Badge icon="pin" />
      <div style={{height: 34}} />
      <H size={128}>{'তুমি এখন\nকোথায়?'}</H>
      <div style={{fontSize: 50, fontWeight: 600, marginTop: 14, color: sub('green')}}>জানলে তোমার কাজের কথা শেখাব</div>
    </At>
    <Cue v="green" top={1080}>ভোট দাও</Cue>
  </Frame>
);

const Abgha: React.FC = () => (
  <Frame v="light" tag="টিপস">
    <At top={400}>
      <div style={{fontSize: 56, fontWeight: 600, color: C.body}}>এই এক শব্দেই সব চাওয়া যায়</div>
      <div style={{fontSize: 190, fontWeight: 700, lineHeight: 1.2, color: C.green7}}>আবগা</div>
      <Ar size={54} color={C.muted}>أبغى</Ar>
      <div style={{fontSize: 68, fontWeight: 700}}>= <Grad>আমি চাই</Grad></div>
    </At>
    <At top={960} style={{display: 'flex', flexDirection: 'column', gap: 24}}>
      {[
        ['glass', 'আবগা মোয়া', 'পানি চাই', 'أبغى موية'],
        ['cup', 'আবগা শাই', 'চা চাই', 'أبغى شاي'],
        ['food', 'আবগা খুবজ', 'রুটি চাই', 'أبغى خبز'],
      ].map(([i, a, b, ar]) => (
        <Card key={a} style={{height: 176, display: 'flex', alignItems: 'center', gap: 32, padding: '0 40px', color: C.ink, textAlign: 'left'}}>
          <Icon name={i} size={82} color={C.green} />
          <div style={{flex: 1}}>
            <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.2}}>{a}</div>
            <Ar size={34} color={C.muted} style={{lineHeight: 1.3}}>{ar}</Ar>
          </div>
          <div style={{fontSize: 52, fontWeight: 700, color: C.green7}}>{b}</div>
        </Card>
      ))}
    </At>
  </Frame>
);

const BookVs: React.FC = () => (
  <Frame v="green" tag="টিপস">
    <At top={400}><H size={92}>{'বইয়ের আরবি নয়,\n'}<Grad>সৌদিরা যা বলে</Grad></H></At>
    <At top={716} style={{display: 'flex', justifyContent: 'space-between', fontSize: 44, fontWeight: 700, padding: '0 40px'}}>
      <span style={{color: 'rgba(255,255,255,0.8)'}}>বইয়ে</span>
      <span style={{color: C.mint}}>সৌদিতে</span>
    </At>
    <At top={794} style={{display: 'flex', flexDirection: 'column', gap: 26}}>
      {[
        ['কী?', 'মাযা?', 'ماذا؟', 'ওয়েশ?', 'وش؟'],
        ['কোথায়?', 'আইনা?', 'أين؟', 'ওয়েন?', 'وين؟'],
        ['আমি চাই', 'উরিদু', 'أريد', 'আবগা', 'أبغى'],
      ].map(([m, a, aa, b, ba]) => (
        <Card key={m} style={{height: 222, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', color: C.ink}}>
          <div style={{width: 250, textAlign: 'left'}}>
            <div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.25, color: C.muted}}>{a}</div>
            <Ar size={38} color={C.muted}>{aa}</Ar>
          </div>
          <Pill v="light" size={38}>{m}</Pill>
          <div style={{width: 250, textAlign: 'right'}}>
            <div style={{fontSize: 74, fontWeight: 700, lineHeight: 1.2, color: C.green7}}>{b}</div>
            <Ar size={38} color={C.muted}>{ba}</Ar>
          </div>
        </Card>
      ))}
    </At>
  </Frame>
);

const Ask: React.FC = () => (
  <Frame v="light" tag="টিপস">
    <At top={430}>
      <Badge icon="chat" />
      <div style={{height: 30}} />
      <H size={100}>{'কোন কথাটা\n'}<Grad>সৌদি আরবিতে</Grad>{'\nবলতে চাও?'}</H>
    </At>
    <Cue v="light" top={1070}>বাংলায় লিখে পাঠাও</Cue>
  </Frame>
);

export const STORIES: {file: string; C: React.FC}[] = [
  {file: '01-start-what-is-lahjio', C: What},
  {file: '02-start-how-to-begin', C: How},
  {file: '03-start-poll-where-are-you', C: Where},
  {file: '04-quiz-how-much', C: () => <QuizStory v="light" icon="bag" small="সৌদি আরবিতে কীভাবে বলবে" big="দাম কত?" />},
  {file: '05-phrases-shop', C: () => <ListStory v="green" tag="বাক্য" icon="bag" title="দোকানে ৩টা কথা" foot="স্ক্রিনশট নিয়ে রাখো" items={[{tr: 'বিকাম?', m: 'দাম কত?', ar: 'بكم؟'}, {tr: 'ইন্দাক সারফ?', m: 'ভাংতি আছে?', ar: 'عندك صرف؟'}, {tr: 'আবগা মোয়া', m: 'আমি পানি চাই', ar: 'أبغى موية'}]} />},
  {file: '06-tips-abgha', C: Abgha},
  {file: '07-app-listen-and-choose', C: () => <PhoneStory v="green" tag="অ্যাপ" title={<>শোনো, বেছে নাও,<br /><Grad>মনে রাখো</Grad></>} text="খেলতে খেলতে সৌদি আরবি" cue="একটা কুইজ দিয়ে দেখো" shot={quizShot} />},
  {file: '08-quiz-wein', C: () => <QuizStory v="light" icon="pin" small="সৌদিরা বলে" big="ওয়েন?" ar="وين؟" ask="মানে কী?" />},
  {file: '09-phrases-taxi', C: () => <ListStory v="green" tag="বাক্য" icon="car" title="ট্যাক্সিতে ৩টা কথা" foot="স্ক্রিনশট নিয়ে রাখো" items={[{tr: 'লিফ ইয়ামিন', m: 'ডানে ঘোরাও', ar: 'لف يمين'}, {tr: 'শুওয়াই শুওয়াই', m: 'আস্তে আস্তে', ar: 'شوي شوي'}, {tr: 'ইনতাযিরনী হিনা', m: 'এখানে অপেক্ষা করুন', ar: 'انتظرني هنا'}]} />},
  {file: '10-tips-ask-me', C: Ask},
  {file: '11-app-job-packs', C: () => <PhoneStory v="green" tag="অ্যাপ" title={<>তোমার কাজের<br /><Grad>আরবি শেখো</Grad></>} text="ড্রাইভার, ডেলিভারি, নির্মাণ, রেস্টুরেন্ট…" cue="তোমার কাজ খুঁজে নাও" shot={jobsShot} />},
  {file: '12-quiz-khalas', C: () => <QuizStory v="light" icon="briefcase" small="বস বললেন" big="খালাস" ar="خلاص" ask="মানে কী?" />},
  {file: '13-phrases-work', C: () => <ListStory v="green" tag="বাক্য" icon="briefcase" title="কাজে ৩টা কথা" foot="স্ক্রিনশট নিয়ে রাখো" items={[{tr: 'মা ফিহিমত', m: 'আমি বুঝিনি', ar: 'ما فهمت'}, {tr: 'মুমকিন তসাইদনি?', m: 'একটু সাহায্য করবেন?', ar: 'ممكن تساعدني؟'}, {tr: 'মিতা ইয়িনযিল আর-রাতিব?', m: 'বেতন কবে আসবে?', ar: 'متى ينزل الراتب؟'}]} />},
  {file: '14-app-daily-goal', C: () => <PhoneStory v="light" tag="অ্যাপ" title={<>আজ আরবি<br /><Grad>শিখেছো?</Grad></>} text="দিনে ৫ মিনিট, প্রতিদিন" cue="সত্যি বলো" shot={progressShot} phoneTop={1200} />},
  {file: '15-tips-book-vs-saudi', C: BookVs},
];

// Where the stickers go: a helper picture for the user, never posted.
const STICKERS: [number, string, number, number][] = [
  // story number, sticker, top, height (px of 1920)
  [1, 'Link', 820, 150], [2, 'Link', 1400, 150], [3, 'Poll', 1170, 400], [4, 'Quiz', 1150, 430], [7, 'Link', 820, 150],
  [8, 'Quiz', 1150, 430], [10, 'Question', 1150, 360], [11, 'Link', 820, 150], [12, 'Quiz', 1150, 430], [14, 'Poll', 820, 340],
];
export const StickerMap: React.FC = () => {
  const k = 0.33;
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily: FBN, color: C.ink, padding: 40, boxSizing: 'border-box'}}>
      <div style={{fontSize: 54, fontWeight: 700, marginBottom: 24}}>Where to put the stickers (help picture, don’t post)</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 356px)', gap: '26px 20px'}}>
        {STICKERS.map(([n, name, top, h]) => {
          const P = STORIES[n - 1].C;
          return (
            <div key={n} style={{width: 356, height: 634, position: 'relative', overflow: 'hidden', borderRadius: 24, border: '2px solid ' + C.line, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: '0 0'}}><P /></div>
              <div style={{position: 'absolute', left: 40, right: 40, top: top * k, height: h * k, borderRadius: 16, background: 'rgba(255,255,255,0.94)', border: '4px dashed ' + C.amber, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700}}>
                {n} · {name}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
