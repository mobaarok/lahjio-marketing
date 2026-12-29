// WhatsApp cards (user asked 2026-12-29): one phrase per square card, made to be forwarded in family, roommate and work groups.
// People who get a forwarded card don't know Lahjio, so every card shows the logo and a big lahjio.com line.
// Phrases come from the daily series and the season dialogues. Messages to send with them: out/whatsapp/messages.md
// House rule: transliteration BIG, Arabic script small.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FBN} from '../theme';
import {Logo, Word} from '../parts';
import {Ar, Bg, Icon, Pill, V, ink, sub, useT} from './kit';

type L2 = [string, string]; // [Bangla, English]
type CardData = {file: string; icon: string; place: L2; tr: L2; mean: L2; ar: string; when: L2};

const CARDS: CardData[] = [
  {file: '01-how-much', icon: 'bag', place: ['দোকানে', 'At the shop'], tr: ['বিকাম?', 'bikam?'], mean: ['দাম কত?', 'How much is it?'], ar: 'بكم؟', when: ['জিনিসটা দেখিয়ে শুধু এটুকু বলো', 'Point at the item and just say this']},
  {file: '02-i-want-water', icon: 'glass', place: ['দোকানে', 'At the shop'], tr: ['আবগা মোয়া', 'abgha moya'], mean: ['আমি পানি চাই', 'I want water'], ar: 'أبغى موية', when: ['"আবগা" + যেকোনো জিনিস = সেটা চাই', '"abgha" + anything = I want it']},
  {file: '03-where-is-the-toilet', icon: 'pin', place: ['বাইরে গেলে', 'Out and about'], tr: ['ওয়েন\nআল-হাম্মাম?', 'wein\nal-hammam?'], mean: ['টয়লেট কোথায়?', 'Where is the toilet?'], ar: 'وين الحمام؟', when: ['"ওয়েন" মানে কোথায়', '"wein" means where']},
  {file: '04-i-did-not-understand', icon: 'question', place: ['কথা না বুঝলে', "If you don't understand"], tr: ['মা ফিহিমত', 'ma fihimt'], mean: ['আমি বুঝিনি', "I didn't understand"], ar: 'ما فهمت', when: ['চুপ করে থেকো না, এটা বলো', "Don't stay silent, say this"]},
  {file: '05-slowly', icon: 'clock', place: ['কেউ দ্রুত কথা বললে', 'When they talk fast'], tr: ['শুওয়াই শুওয়াই', 'shway shway'], mean: ['আস্তে আস্তে', 'Slowly, slowly'], ar: 'شوي شوي', when: ['ট্যাক্সি জোরে চললেও কাজে লাগে', 'Also works in a fast taxi']},
  {file: '06-do-you-have-change', icon: 'coin', place: ['টাকা দেওয়ার সময়', 'When you pay'], tr: ['ইন্দাক সারফ?', "'indak sarf?"], mean: ['ভাংতি আছে?', 'Do you have change?'], ar: 'عندك صرف؟', when: ['"ইন্দাক" মানে তোমার কাছে আছে?', "'indak = do you have"]},
  {file: '07-wait-here', icon: 'car', place: ['ট্যাক্সিতে', 'In a taxi'], tr: ['ইনতাযিরনী হিনা', 'intadhirni hina'], mean: ['এখানে আমার জন্য অপেক্ষা করুন', 'Wait for me here'], ar: 'انتظرني هنا', when: ['শেষে "লাও সামাহত" দিলে আরও ভদ্র', 'Add "law samaht" to say please']},
  {file: '08-no-problem', icon: 'check', place: ['প্রতিদিন', 'Every day'], tr: ['মা ফি মুশকিলা', 'ma fi mushkila'], mean: ['কোনো সমস্যা নেই', 'No problem'], ar: 'ما في مشكلة', when: ['দোকানে, কাজে, সব জায়গায় চলে', 'Works at the shop, at work, anywhere']},
  {file: '09-when-is-the-salary', icon: 'briefcase', place: ['বসকে', 'To your boss'], tr: ['মিতা ইয়িনযিল\nআর-রাতিব?', 'mita yinzil\nar-raatib?'], mean: ['বেতন কবে আসবে?', 'When does the salary come?'], ar: 'متى ينزل الراتب؟', when: ['"মিতা" মানে কখন বা কবে', '"mita" means when']},
  {file: '10-i-am-not-well', icon: 'thermo', place: ['শরীর খারাপ হলে', 'When you feel sick'], tr: ["আনা তা'বান", "ana ta'baan"], mean: ['আমার শরীর খারাপ', "I'm not feeling well"], ar: 'أنا تعبان', when: ['ক্লান্ত হলেও এটাই বলে', 'Also means: I\'m tired']},
  {file: '11-can-you-help-me', icon: 'hand', place: ['সাহায্য লাগলে', 'When you need help'], tr: ['মুমকিন\nতসাইদনি?', "mumkin\ntsa'idni?"], mean: ['একটু সাহায্য করবেন?', 'Can you help me?'], ar: 'ممكن تساعدني؟', when: ['"মুমকিন" দিয়ে ভদ্রভাবে কিছু চাওয়া যায়', '"mumkin" makes any request polite']},
  {file: '12-thanks-for-your-work', icon: 'heart', place: ['কেউ কাজ করে দিলে', 'After someone works for you'], tr: ['ইয়াতীক\nআল-আফিয়া', "ya'teek\nal-'aafya"], mean: ['কাজের জন্য ধন্যবাদ', 'Thank you for your work'], ar: 'يعطيك العافية', when: ['সৌদিরা এটা শুনলে খুশি হয়', 'Saudis love to hear this one']},
];

const WaCard: React.FC<{d: CardData; v: V}> = ({d, v}) => {
  const t = useT();
  const g = v === 'green';
  const tr = t(...d.tr);
  const longest = Math.max(...tr.split('\n').map((x) => [...x].length));
  const two = tr.includes('\n');
  return (
    <AbsoluteFill style={{fontFamily: FBN, color: ink(v)}}>
      <Bg v={v} />
      <div style={{position: 'absolute', inset: '50px 60px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 76}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Logo size={68} />
          <span style={{fontSize: 48, lineHeight: 1}}><Word dot={g ? C.mint : C.green} /></span>
        </div>
        <Pill v={v} size={36}>{t(...d.place)}</Pill>
      </div>
      <div style={{position: 'absolute', top: 140, bottom: 190, left: 60, right: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <div style={{width: 128, height: 128, borderRadius: 38, background: C.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: t(26, 14)}}>
          <Icon name={d.icon} size={78} color={C.ink} stroke={2.2} />
        </div>
        <div style={{fontSize: two ? 122 : longest <= 8 ? 190 : longest <= 11 ? 158 : 126, fontWeight: 700, lineHeight: 1.14, whiteSpace: 'pre', color: g ? '#fff' : C.green7}}>{tr}</div>
        <Ar size={54} color={g ? '#dcd8ff' : C.muted} style={{lineHeight: 1.5}}>{d.ar}</Ar>
        <div style={{fontSize: 62, fontWeight: 700, lineHeight: 1.25, color: g ? C.mint : C.ink}}>= {t(...d.mean)}</div>
        <div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.3, marginTop: 14, color: sub(v)}}>{t(...d.when)}</div>
      </div>
      <div style={{position: 'absolute', left: 44, right: 44, bottom: 40, height: 130, borderRadius: 40, background: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box'}}>
        <span style={{fontSize: 38, fontWeight: 600, lineHeight: 1.25}}>{t('সৌদি আরবি শেখো, ফ্রি', 'Learn Saudi Arabic free')}</span>
        <span style={{fontSize: 56, fontWeight: 800, color: C.mint}}>lahjio.com</span>
      </div>
    </AbsoluteFill>
  );
};

export const WHATSAPP: {file: string; C: React.FC}[] = CARDS.map((d, i) => ({file: d.file, C: () => <WaCard d={d} v={i % 2 ? 'light' : 'green'} />}));
