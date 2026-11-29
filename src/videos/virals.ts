// "Viral Reels": short 9:16-only videos built for sharing and comments (made 2026-11-29).
//   V1 "Book Arabic vs Saudi Arabic" (madrasa/book word crossed out → the word Saudis really say)
//   V2 "What Saudis say vs what they mean"
//   V3 "3-second challenge" (hear a Saudi line, 3-2-1 countdown, answer; ends with "comment your score")
// Text rule: transliteration BIG, Arabic script small (learners can't read Arabic). Everyday Saudi dialect, not MSA.
// Audio (ElevenLabs eleven_v4, flow "Lahjio – Viral Reels" sB4TACc8YEZtFM9uCN5V): Saudi lines = Abdulrahman
// (KfYUTAF49N2CPU3iKuMi) in public/audio/viral/*.mp3; hooks = Shadhin (bn) / Sarah (en) in public/audio/viral/{bn,en}-v{N}-*.mp3.
// *sec values are clip lengths measured with ffprobe; timing in Viral.tsx is computed from them.

type T2 = {bn: string; en: string};
export type VLang = 'bn' | 'en';

export type VsItem = {kind: 'vs'; book: {ar: string; tr: T2}; saudi: {ar: string; tr: T2; audio: string; sec: number}; mean: T2};
export type MeansItem = {kind: 'means'; ar: string; tr: T2; audio: string; sec: number; lit: T2; mean: T2};
export type QuizItem = {kind: 'quiz'; ar: string; tr: T2; audio: string; sec: number; mean: T2};
export type VItem = VsItem | MeansItem | QuizItem;

export type Viral = {
  id: number;
  slug: string;
  file: T2; // output file name (without .mp4)
  badge: T2;
  hook: {bn: string[]; en: string[]}; // hook title lines; *word* = gradient highlight
  hookSec: {bn: number; en: number};
  endSec?: {bn: number; en: number}; // optional end narration (public/audio/viral/{lang}-v{id}-end.mp3)
  labels: {a: T2; b: T2}; // labels above the two cards
  ask: T2; // comment prompt on the end card
  items: VItem[];
};

const A = (n: string) => `audio/viral/${n}.mp3`;

export const VIRALS: Viral[] = [
  {
    id: 1,
    slug: 'book-vs-saudi',
    file: {bn: '01_Boier-Arabi-vs-Saudi-Arabi', en: '01_Book-Arabic-vs-Saudi-Arabic'},
    badge: {bn: 'বইয়ের আরবি vs সৌদি আরবি', en: 'Book Arabic vs Saudi Arabic'},
    hook: {
      bn: ['মাদ্রাসার আরবি', 'সৌদিতে *কেউ বলে না!*'],
      en: ['Book Arabic?', '*Nobody* in Saudi', 'talks like that!'],
    },
    hookSec: {bn: 5.6, en: 5.28},
    labels: {a: {bn: 'বইয়ে শিখেছ', en: 'Book Arabic'}, b: {bn: 'সৌদিরা বলে', en: 'Saudis say'}},
    ask: {bn: 'আর কোন শব্দ চাও?\nকমেন্টে লেখো!', en: 'Which word next?\nTell me in the comments!'},
    items: [
      {kind: 'vs', book: {ar: 'أريد', tr: {bn: 'উরিদু', en: 'urīdu'}}, saudi: {ar: 'أبغى', tr: {bn: 'আবগা', en: 'abgha'}, audio: A('abgha'), sec: 0.64}, mean: {bn: 'আমি চাই', en: 'I want'}},
      {kind: 'vs', book: {ar: 'ماذا؟', tr: {bn: 'মাযা?', en: 'mādhā?'}}, saudi: {ar: 'وش؟', tr: {bn: 'ওয়েশ?', en: 'wesh?'}, audio: A('wesh'), sec: 0.88}, mean: {bn: 'কী?', en: 'What?'}},
      {kind: 'vs', book: {ar: 'الآن', tr: {bn: 'আল-আন', en: 'al-ān'}}, saudi: {ar: 'الحين', tr: {bn: 'আল-হীন', en: 'al-ḥīn'}, audio: A('alhin'), sec: 0.88}, mean: {bn: 'এখন', en: 'Now'}},
      {kind: 'vs', book: {ar: 'جيد', tr: {bn: 'জাইয়িদ', en: 'jayyid'}}, saudi: {ar: 'زين', tr: {bn: 'যেইন', en: 'zēn'}, audio: A('zen'), sec: 0.8}, mean: {bn: 'ভালো', en: 'Good'}},
      {kind: 'vs', book: {ar: 'لماذا؟', tr: {bn: 'লিমাযা?', en: 'limādhā?'}}, saudi: {ar: 'ليش؟', tr: {bn: 'লেইশ?', en: 'lēsh?'}, audio: A('lesh'), sec: 0.8}, mean: {bn: 'কেন?', en: 'Why?'}},
    ],
  },
  {
    id: 2,
    slug: 'say-vs-mean',
    file: {bn: '02_Saudi-Ja-Bole-vs-Ashole-Ja-Bojhay', en: '02_What-Saudis-Say-vs-What-They-Mean'},
    badge: {bn: 'সৌদিরা যা বলে', en: 'What Saudis say'},
    hook: {
      bn: ['সৌদিরা যা বলে…', '*আর আসলে যা বোঝায়!*'],
      en: ['What Saudis say…', '*and what they', 'really mean!*'],
    },
    hookSec: {bn: 3.04, en: 3.44},
    labels: {a: {bn: 'সৌদিরা বলে', en: 'They say'}, b: {bn: 'আসলে মানে', en: 'They mean'}},
    ask: {bn: 'তুমি আর কোনটা শুনেছ?\nকমেন্টে লেখো!', en: 'Heard another one?\nTell me in the comments!'},
    items: [
      {kind: 'means', ar: 'أبشر!', tr: {bn: 'আবশির!', en: 'abshir!'}, audio: A('abshir'), sec: 0.8, lit: {bn: 'শব্দে: "সুখবর নাও"', en: 'Literally: "good news"'}, mean: {bn: 'এখনই করে দিচ্ছি!', en: 'Consider it done!'}},
      {kind: 'means', ar: 'بكرة', tr: {bn: 'বুকরা', en: 'bukra'}, audio: A('bukra'), sec: 0.72, lit: {bn: 'শব্দে: "আগামীকাল"', en: 'Literally: "tomorrow"'}, mean: {bn: 'কাল… হয়তো!', en: 'Tomorrow… maybe!'}},
      {kind: 'means', ar: 'يعطيك العافية', tr: {bn: 'ইয়া\'তীক আল-আফিয়া', en: 'ya\'ṭīk al-\'āfya'}, audio: A('yatik'), sec: 1.28, lit: {bn: 'শব্দে: "আল্লাহ সুস্থ রাখুক"', en: 'Literally: "God give you health"'}, mean: {bn: 'কাজের জন্য ধন্যবাদ!', en: 'Thanks for your hard work!'}},
      {kind: 'means', ar: 'معليش', tr: {bn: 'মা\'লেশ', en: 'ma\'lesh'}, audio: A('malesh'), sec: 1.04, lit: {bn: 'শব্দে: "কোনো ক্ষতি নেই"', en: 'Literally: "no harm"'}, mean: {bn: 'সরি / ব্যাপার না', en: 'Sorry / never mind'}},
      {kind: 'means', ar: 'خلاص', tr: {bn: 'খালাস', en: 'khalas'}, audio: 'audio/khalas.mp3', sec: 0.8, lit: {bn: 'শব্দে: "শেষ"', en: 'Literally: "finished"'}, mean: {bn: 'ব্যস! আর না!', en: 'Enough! Stop!'}},
    ],
  },
  {
    id: 3,
    slug: '3-second-challenge',
    file: {bn: '03_Tin-Second-Challenge', en: '03_3-Second-Challenge'},
    badge: {bn: '৩ সেকেন্ড চ্যালেঞ্জ', en: '3-second challenge'},
    hook: {
      bn: ['সৌদি কী বলল?', '*৩ সেকেন্ডে* বলো!'],
      en: ['Can you understand', 'this Saudi in', '*3 seconds?*'],
    },
    hookSec: {bn: 2.48, en: 4.08},
    endSec: {bn: 1.92, en: 2.88},
    labels: {a: {bn: 'শোনো!', en: 'Listen!'}, b: {bn: 'মানে কী?', en: 'What does it mean?'}},
    ask: {bn: 'কয়টা পারলে?\nকমেন্টে লেখো!', en: 'How many did you get?\nComment your score!'},
    items: [
      {kind: 'quiz', ar: 'وش تبغى؟', tr: {bn: 'ওয়েশ তাবগা?', en: 'wesh tabgha?'}, audio: A('wesh-tabgha'), sec: 0.96, mean: {bn: 'কী চাও?', en: 'What do you want?'}},
      {kind: 'quiz', ar: 'وين رايح؟', tr: {bn: 'ওয়েন রায়িহ?', en: 'wēn rāyiḥ?'}, audio: A('wen-rayih'), sec: 1.04, mean: {bn: 'কোথায় যাচ্ছ?', en: 'Where are you going?'}},
      {kind: 'quiz', ar: 'الحين ولا بعدين؟', tr: {bn: 'আল-হীন ওয়াল্লা বা\'দেইন?', en: 'al-ḥīn walla ba\'dēn?'}, audio: A('alhin-walla'), sec: 1.92, mean: {bn: 'এখন, না পরে?', en: 'Now or later?'}},
    ],
  },
];

export const VUI = {
  bn: {cta: 'ফ্রি শুরু করো', follow: 'আরও সৌদি আরবি পেতে ফলো করো', q: (i: string, n: string) => `প্রশ্ন ${i}/${n}`, answer: 'উত্তর'},
  en: {cta: 'Start free', follow: 'Follow for more Saudi Arabic', q: (i: string, n: string) => `Question ${i}/${n}`, answer: 'Answer'},
};
