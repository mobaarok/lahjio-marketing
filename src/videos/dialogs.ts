// "Mini dialogue" / Season series: a short real-life chat between a Saudi and "you" (the Bangladeshi worker).
// The dialogue plays 3 times: 1) just listen, 2) with meaning — after each line "Mobarok" repeats the Arabic at a
// normal pace (Mobarok Bangla in BN, Mobarok English in EN), 3) you say your lines (pause, no audio).
// Text rule: transliteration is the BIG line, Arabic script small (learners can't read Arabic).
// Audio (all ElevenLabs, eleven_v4): "them" = Abdulrahman (KfYUTAF49N2CPU3iKuMi), "you" = Fahad (YCN2uLvOoKxKJtRmeub3),
// repeat = Mobarok Bangla (q7BSj7IyEzNH4FUWsE7N) / Mobarok English (4KVzGfTxLD7fdrQOQGKC),
// hook narration: bn = Shadhin Bangla, en = Sarah (public/audio/{bn,en}/dlg{N}-hook.mp3).
// *sec values are clip lengths measured with ffprobe; timing in Dialogue.tsx is computed from them.

type T2 = {bn: string; en: string};
export type Line = {who: 'them' | 'you'; ar: string; tr: T2; mean: T2; audio: string; sec: number; rep: {src: T2; sec: {bn: number; en: number}}};
export type Kind = 'saudi' | 'shop' | 'worker';
export type Dialog = {
  id: number;
  slug: string;
  season: {n: number; name: T2};
  ep: number;
  them: T2; // who the Saudi is
  you: T2; // who the viewer plays
  themKind: Kind;
  youKind: Kind;
  hook: T2;
  hookSec: {bn: number; en: number};
  lines: Line[];
};

// line helper: [who, arabic, translit bn, translit en, meaning bn, meaning en, saudi sec, mobarok bn sec, mobarok en sec]
type Row = ['them' | 'you', string, string, string, string, string, number, number, number];
const mk = (id: number, rows: Row[]): Line[] =>
  rows.map(([who, ar, tb, te, mb, me, sec, rb, re], i) => ({
    who,
    ar,
    tr: {bn: tb, en: te},
    mean: {bn: mb, en: me},
    audio: `audio/dialog/d${id}-l${i + 1}.mp3`,
    sec,
    rep: {src: {bn: `audio/mobarok/bn-d${id}-l${i + 1}.mp3`, en: `audio/mobarok/en-d${id}-l${i + 1}.mp3`}, sec: {bn: rb, en: re}},
  }));

const SHOP: T2 = {bn: 'দোকানে', en: 'At the shop'};
const S1 = {n: 1, name: SHOP};
// you = shopkeeper, Saudi = customer
const AS_SHOPKEEPER = {
  them: {bn: 'সৌদি কাস্টমার', en: 'Saudi customer'},
  you: {bn: 'তুমি · দোকানদার', en: 'You · shopkeeper'},
  themKind: 'saudi' as Kind,
  youKind: 'shop' as Kind,
};
// you = customer, Saudi = shopkeeper
const AS_CUSTOMER = {
  them: {bn: 'সৌদি দোকানদার', en: 'Saudi shopkeeper'},
  you: {bn: 'তুমি · কাস্টমার', en: 'You · customer'},
  themKind: 'saudi' as Kind,
  youKind: 'worker' as Kind,
};

export const DIALOGS: Dialog[] = [
  {
    id: 1, slug: 'shop-water', season: S1, ep: 1, ...AS_SHOPKEEPER,
    hook: {bn: 'দোকানে সৌদি কাস্টমার এলে কী বলবে?', en: 'A Saudi customer walks into your shop. What do you say?'},
    hookSec: {bn: 2.56, en: 3.76},
    lines: mk(1, [
      ['them', 'السلام عليكم، عندك موية؟', 'আস-সালামু আলাইকুম, ইন্দাক মোইয়া?', "as-salamu 'alaykum, 'indak moya?", 'আসসালামু আলাইকুম, পানি আছে?', 'Hello, do you have water?', 2.24, 2.32, 2.4],
      ['you', 'وعليكم السلام، إيه موجود', 'ওয়া আলাইকুম আস-সালাম, ঈহ মাওজুদ', "wa 'alaykum as-salam, eeh mawjood", 'ওয়ালাইকুম আসসালাম, হ্যাঁ আছে', 'Wa alaykum salam, yes, we have it', 2.56, 2.56, 2.88],
      ['them', 'بكم؟', 'বিকাম?', 'bikam?', 'কত দাম?', 'How much?', 0.88, 0.8, 0.88],
      ['you', 'بريالين', 'বি-রিয়ালেইন', 'b-riyalein', 'দুই রিয়াল', 'Two riyals', 1.04, 0.96, 1.12],
    ]),
  },
  {
    id: 2, slug: 'shop-cheaper', season: S1, ep: 2, ...AS_CUSTOMER,
    hook: {bn: 'দাম বেশি মনে হলে সস্তা জিনিস কীভাবে চাইবে?', en: "Too pricey? Here's how to ask for a cheaper one."},
    hookSec: {bn: 3.04, en: 3.28},
    lines: mk(2, [
      ['you', 'كم هذا العصير؟', 'কাম হাযাল আসীর?', 'kam hadhal aseer?', 'এই জুসের দাম কত?', 'How much is this juice?', 1.28, 1.28, 1.44],
      ['them', 'بعشرة ريال', 'বি-আশারা রিয়াল', "b-'ashara riyal", 'দশ রিয়াল', 'Ten riyals', 1.28, 1.36, 1.6],
      ['you', 'فيه أرخص؟', 'ফীহ আরখাস?', 'feeh arkhas?', 'এর চেয়ে সস্তা আছে?', 'Is there a cheaper one?', 1.2, 1.28, 1.36],
      ['them', 'إيه، هذا بخمسة', 'ঈহ, হাযা বি-খামসা', 'eeh, hadha b-khamsa', 'হ্যাঁ, এটা পাঁচ রিয়াল', 'Yes, this one is five', 1.68, 1.68, 1.92],
    ]),
  },
  {
    id: 3, slug: 'shop-out-of-stock', season: S1, ep: 3, ...AS_CUSTOMER,
    hook: {bn: 'দোকানে জিনিস না থাকলে কী বলবে?', en: 'The shop is out of it. What do you say?'},
    hookSec: {bn: 2.16, en: 2.8},
    lines: mk(3, [
      ['you', 'عندك خبز؟', 'ইন্দাক খুবয?', "'indak khubz?", 'রুটি আছে?', 'Do you have bread?', 1.04, 1.12, 1.36],
      ['them', 'لا والله، خلص', 'লা ওয়াল্লাহ, খালাস', 'la wallah, khalas', 'না ভাই, শেষ হয়ে গেছে', "No, sorry, it's finished", 1.76, 1.76, 1.92],
      ['you', 'متى يجي؟', 'মাতা ইজি?', 'mata yiji?', 'কখন আসবে?', 'When will it come?', 1.12, 0.96, 1.2],
      ['them', 'بكرة الصبح', 'বুকরা আস-সুবহ', 'bukra as-subh', 'কাল সকালে', 'Tomorrow morning', 1.2, 1.36, 1.36],
    ]),
  },
  {
    id: 4, slug: 'shop-pay-by-card', season: S1, ep: 4, ...AS_CUSTOMER,
    hook: {bn: 'কার্ডে টাকা দিতে চাইলে কী বলবে?', en: "Want to pay by card? Here's how to ask."},
    hookSec: {bn: 2.16, en: 2.72},
    lines: mk(4, [
      ['you', 'أدفع بالشبكة؟', 'আদফা বিশ-শাবাকা?', "adfa' bish-shabaka?", 'কার্ডে টাকা দিতে পারি?', 'Can I pay by card?', 1.28, 1.44, 1.68],
      ['them', 'إيه، تفضل', 'ঈহ, তাফাদ্দাল', 'eeh, tafaddal', 'হ্যাঁ, দিন', 'Yes, go ahead', 1.28, 1.28, 1.36],
      ['you', 'وأبغى كيس لو سمحت', 'ওয়া আবগা কীস লাও সামাহত', 'w-abgha kees law samaht', 'আর একটা ব্যাগ দিন, প্লিজ', 'And a bag, please', 2.08, 1.76, 2.08],
      ['them', 'أبشر', 'আবশির', 'abshir', 'অবশ্যই!', 'Sure thing!', 0.8, 0.88, 1.04],
    ]),
  },
  {
    id: 5, slug: 'shop-where-is-it', season: S1, ep: 5, ...AS_CUSTOMER,
    hook: {bn: 'দোকানে জিনিস খুঁজে না পেলে কী বলবে?', en: "Can't find something in the shop? Ask like this."},
    hookSec: {bn: 2.32, en: 3.04},
    lines: mk(5, [
      ['you', 'وين الرز لو سمحت؟', 'ওয়েন আর-রুয লাও সামাহত?', 'wein ar-ruz law samaht?', 'চাল কোথায়, প্লিজ?', "Where's the rice, please?", 1.84, 1.68, 1.68],
      ['them', 'ورا، على اليمين', 'ওয়ারা, আলাল ইয়ামীন', "wara, 'alal yameen", 'পেছনে, ডান দিকে', 'At the back, on the right', 1.68, 1.84, 2.08],
      ['you', 'هذا؟', 'হাযা?', 'hadha?', 'এটা?', 'This one?', 0.8, 0.8, 0.96],
      ['them', 'إيه، هذا هو', 'ঈহ, হাযা হুয়া', 'eeh, hadha huwa', 'হ্যাঁ, এটাই', "Yes, that's it", 1.44, 1.52, 1.6],
    ]),
  },
  {
    id: 6, slug: 'shop-by-the-kilo', season: S1, ep: 6, ...AS_CUSTOMER,
    hook: {bn: 'কেজি হিসেবে সবজি কিনবে কীভাবে?', en: 'Buying vegetables by the kilo? Say it like this.'},
    hookSec: {bn: 2.4, en: 3.44},
    lines: mk(6, [
      ['you', 'أبغى كيلو طماط', 'আবগা কিলো তামাত', 'abgha kilo tamat', 'এক কেজি টমেটো চাই', 'I want a kilo of tomatoes', 1.6, 1.44, 1.6],
      ['them', 'شي ثاني؟', 'শাই সানি?', 'shay thani?', 'আর কিছু?', 'Anything else?', 1.12, 1.04, 1.12],
      ['you', 'ونص كيلو بصل', 'ওয়া নুস কিলো বাসাল', 'w-nuss kilo basal', 'আর আধা কেজি পেঁয়াজ', 'And half a kilo of onions', 1.52, 1.28, 1.68],
      ['them', 'تمام، بثمانية ريال', 'তামাম, বি-সামানিয়া রিয়াল', 'tamam, b-thamanya riyal', 'ঠিক আছে, আট রিয়াল', 'OK, eight riyals', 1.84, 2.0, 2.08],
    ]),
  },
  {
    id: 7, slug: 'shop-no-change', season: S1, ep: 7, ...AS_SHOPKEEPER,
    hook: {bn: 'ভাংতি না থাকলে কাস্টমারকে কী বলবে?', en: "No change for a big note? Here's what to say."},
    hookSec: {bn: 2.4, en: 3.04},
    lines: mk(7, [
      ['them', 'تفضل، خمسمية', 'তাফাদ্দাল, খামসমিয়া', 'tafaddal, khamsmiya', 'নিন, পাঁচশো রিয়াল', 'Here, five hundred', 1.68, 1.76, 1.92],
      ['you', 'ما عندي صرف', 'মা ইন্দি সারফ', "ma 'indi sarf", 'আমার কাছে ভাংতি নেই', "I don't have change", 1.28, 1.2, 1.28],
      ['them', 'طيب، عندك شبكة؟', 'তাইয়েব, ইন্দাক শাবাকা?', "tayyib, 'indak shabaka?", 'আচ্ছা, কার্ড মেশিন আছে?', 'OK, do you take card?', 1.76, 1.76, 1.92],
      ['you', 'إيه، موجودة', 'ঈহ, মাওজুদা', 'eeh, mawjooda', 'হ্যাঁ, আছে', 'Yes, we do', 1.44, 1.36, 1.6],
    ]),
  },
  {
    id: 8, slug: 'shop-expired', season: S1, ep: 8, ...AS_CUSTOMER,
    hook: {bn: 'মেয়াদ শেষ জিনিস পেলে কীভাবে বদলাবে?', en: 'Bought something expired? Ask to exchange it.'},
    hookSec: {bn: 2.48, en: 3.12},
    lines: mk(8, [
      ['you', 'هذا الحليب منتهي', 'হাযাল হালীব মুনতাহি', 'hadhal haleeb muntahi', 'এই দুধের মেয়াদ শেষ', 'This milk is expired', 1.6, 1.52, 1.84],
      ['them', 'صدق؟ آسف', 'সিদগ? আসিফ', 'sidg? asif', 'সত্যি? দুঃখিত', 'Really? Sorry', 1.6, 1.76, 1.76],
      ['you', 'أبغى أبدله', 'আবগা আবাদ্দিলাহ', 'abgha abaddilah', 'এটা বদলাতে চাই', 'I want to exchange it', 1.2, 1.2, 1.44],
      ['them', 'خذ واحد جديد', 'খুয ওয়াহিদ জাদীদ', 'khudh wahid jadeed', 'একটা নতুন নিন', 'Take a new one', 1.28, 1.2, 1.36],
    ]),
  },
  {
    id: 9, slug: 'shop-phone-credit', season: S1, ep: 9, ...AS_SHOPKEEPER,
    hook: {bn: 'কাস্টমার মোবাইল রিচার্জ চাইলে কী বলবে?', en: 'A customer wants phone credit. What do you say?'},
    hookSec: {bn: 2.48, en: 3.12},
    lines: mk(9, [
      ['them', 'أبغى شحن للجوال', 'আবগা শাহন লিল-জাওয়াল', 'abgha shahn lil-jawwal', 'মোবাইলে রিচার্জ চাই', 'I want phone credit', 1.68, 1.6, 1.84],
      ['you', 'كم تبغى؟', 'কাম তাবগা?', 'kam tabgha?', 'কত রিয়ালের চান?', 'How much do you want?', 0.96, 0.96, 1.04],
      ['them', 'بخمسين', 'বি-খামসীন', 'b-khamseen', 'পঞ্চাশ রিয়ালের', "Fifty riyals' worth", 0.96, 1.04, 1.12],
      ['you', 'وش رقمك؟', 'ওয়েশ রাগমাক?', 'wesh ragmak?', 'আপনার নম্বর কত?', "What's your number?", 1.04, 1.04, 1.2],
    ]),
  },
  {
    id: 10, slug: 'shop-opening-hours', season: S1, ep: 10, ...AS_SHOPKEEPER,
    hook: {bn: 'দোকান কখন বন্ধ হয়? উত্তর দাও আরবিতে!', en: 'When does your shop close? Answer in Arabic!'},
    hookSec: {bn: 3.04, en: 3.04},
    lines: mk(10, [
      ['them', 'متى تسكرون؟', 'মাতা তসাক্কিরূন?', 'mata tsakkiroon?', 'কখন দোকান বন্ধ করেন?', 'When do you close?', 1.36, 1.44, 1.6],
      ['you', 'نسكر نص الليل', 'নসাক্কির নুস আল-লেইল', 'nsakkir nuss al-layl', 'মাঝরাতে বন্ধ করি', 'We close at midnight', 1.6, 1.52, 1.68],
      ['them', 'وتفتحون الجمعة؟', 'ওয়া তিফতাহূন আল-জুমআ?', "w-tiftahoon al-jum'a?", 'শুক্রবার খোলা থাকে?', 'Are you open on Friday?', 1.52, 1.84, 2.08],
      ['you', 'إيه، بعد الصلاة', "ঈহ, বা'দ আস-সালাহ", "eeh, ba'd as-salah", 'হ্যাঁ, নামাজের পরে', 'Yes, after the prayer', 1.68, 1.6, 1.92],
    ]),
  },
];

export const DUI = {
  bn: {
    series: (s: Dialog) => `সিজন ${['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'][s.season.n]} · ${s.season.name.bn}`,
    badge: (n: string) => `পর্ব ${n}`,
    round: 'রাউন্ড',
    rounds: ['শুধু শোনো', 'মানেসহ শোনো', 'এবার তুমি বলো!'],
    youSay: 'তুমি বলো',
    again: 'আবার শোনো',
  },
  en: {
    series: (s: Dialog) => `Season ${s.season.n} · ${s.season.name.en}`,
    badge: (n: string) => `Episode ${n}`,
    round: 'Round',
    rounds: ['Just listen', 'Listen with meaning', 'Now you say it!'],
    youSay: 'You say',
    again: 'Listen again',
  },
};
