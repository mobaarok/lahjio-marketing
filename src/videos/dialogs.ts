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
export type Kind = 'saudi' | 'shop' | 'worker' | 'driver' | 'builder';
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
const S2 = {n: 2, name: {bn: 'ট্যাক্সিতে', en: 'Taxi / Uber'}};
// you = driver, Saudi = passenger
const AS_DRIVER = {
  them: {bn: 'সৌদি যাত্রী', en: 'Saudi passenger'},
  you: {bn: 'তুমি · ড্রাইভার', en: 'You · driver'},
  themKind: 'saudi' as Kind,
  youKind: 'driver' as Kind,
};
// you = passenger, Saudi = driver
const AS_PASSENGER = {
  them: {bn: 'সৌদি ড্রাইভার', en: 'Saudi driver'},
  you: {bn: 'তুমি · যাত্রী', en: 'You · passenger'},
  themKind: 'saudi' as Kind,
  youKind: 'worker' as Kind,
};
const S3 = {n: 3, name: {bn: 'কাজের জায়গায়', en: 'At work'}};
// you = worker (hard hat + hi-vis vest), Saudi = boss
const AS_WORKER = {
  them: {bn: 'সৌদি বস', en: 'Saudi boss'},
  you: {bn: 'তুমি · কর্মী', en: 'You · worker'},
  themKind: 'saudi' as Kind,
  youKind: 'builder' as Kind,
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
  // ───────── Season 2: Taxi / Uber (ids 11–20) ─────────
  {
    id: 11, slug: 'taxi-where-to', season: S2, ep: 1, ...AS_DRIVER,
    hook: {bn: 'যাত্রী উঠলে প্রথমে কী বলবে?', en: 'A passenger gets in. What do you say first?'},
    hookSec: {bn: 2.24, en: 2.96},
    lines: mk(11, [
      ['you', 'وين تبغى؟', 'ওয়েন তাবগা?', 'wein tabgha?', 'কোথায় যাবেন?', 'Where to?', 1.04, 0.96, 1.04],
      ['them', 'البطحاء لو سمحت', 'আল-বাতহা লাও সামাহত', 'al-batha law samaht', 'বাতহা, প্লিজ', 'To Batha, please', 1.84, 1.84, 1.92],
      ['you', 'تمام، اركب', 'তামাম, ইরকাব', 'tamam, irkab', 'ঠিক আছে, উঠুন', 'OK, get in', 1.44, 1.36, 1.84],
      ['them', 'يعطيك العافية', 'ইয়াতীক আল-আফিয়া', "ya'teek al-'afya", 'ধন্যবাদ, আল্লাহ সুস্থ রাখুক', 'Thanks, God bless you', 1.2, 1.28, 1.52],
    ]),
  },
  {
    id: 12, slug: 'taxi-directions', season: S2, ep: 2, ...AS_PASSENGER,
    hook: {bn: 'ড্রাইভারকে রাস্তা বলবে কীভাবে?', en: 'How do you give the driver directions?'},
    hookSec: {bn: 2.08, en: 2.32},
    lines: mk(12, [
      ['you', 'لف يمين هنا', 'লিফ ইয়ামীন হিনা', 'liff yameen hina', 'এখানে ডানে ঘোরেন', 'Turn right here', 1.36, 1.84, 2.16],
      ['them', 'هنا؟', 'হিনা?', 'hina?', 'এখানে?', 'Here?', 0.72, 0.72, 0.8],
      ['you', 'لا، سيدا، بعدين يسار', 'লা, সীদা, বাদেইন ইয়াসার', "la, seeda, ba'dain yasaar", 'না, সোজা, তারপর বামে', 'No, straight, then left', 2.72, 2.4, 2.64],
      ['them', 'تمام', 'তামাম', 'tamam', 'ঠিক আছে', 'OK', 0.64, 0.72, 0.88],
    ]),
  },
  {
    id: 13, slug: 'taxi-cant-find-you', season: S2, ep: 3, ...AS_PASSENGER,
    hook: {bn: 'ড্রাইভার তোমাকে খুঁজে পাচ্ছে না! কী বলবে?', en: "The driver can't find you! What do you say?"},
    hookSec: {bn: 2.72, en: 3.04},
    lines: mk(13, [
      ['them', 'وينك؟', 'ওয়েনাক?', 'weenak?', 'আপনি কোথায়?', 'Where are you?', 0.88, 0.88, 0.8],
      ['you', 'أنا قدام المسجد', 'আনা গুদ্দাম আল-মাসজিদ', 'ana guddaam al-masjid', 'আমি মসজিদের সামনে', "I'm in front of the mosque", 1.6, 1.52, 1.76],
      ['them', 'طيب، دقيقتين', 'তাইয়েব, দাগীগাতেইন', 'tayyib, dagiigatain', 'আচ্ছা, দুই মিনিট', 'OK, two minutes', 1.6, 1.68, 1.84],
      ['you', 'تمام، أنتظرك', 'তামাম, আনতাযিরাক', 'tamam, antadhirak', 'ঠিক আছে, অপেক্ষা করছি', "OK, I'll wait for you", 1.6, 1.68, 1.84],
    ]),
  },
  {
    id: 14, slug: 'taxi-slow-down', season: S2, ep: 4, ...AS_PASSENGER,
    hook: {bn: 'ড্রাইভার খুব জোরে চালাচ্ছে? এটা বলো।', en: 'Driver going too fast? Say this.'},
    hookSec: {bn: 2.72, en: 2.64},
    lines: mk(14, [
      ['you', 'شوي شوي الله يخليك', 'শুওয়াই শুওয়াই, আল্লাহ ইখাল্লীক', 'shway shway, allah ykhalleek', 'আস্তে চালান, প্লিজ', 'Slowly, please', 2.0, 1.92, 2.24],
      ['them', 'أبشر', 'আবশির', 'abshir', 'ঠিক আছে', 'Sure', 0.8, 0.88, 0.8],
      ['you', 'باقي كثير؟', 'বাগী কাসীর?', 'baagi katheer?', 'আর অনেক দূর?', 'Is it still far?', 1.44, 1.28, 1.44],
      ['them', 'لا، خمس دقايق', 'লা, খামস দাগায়েগ', 'la, khams dagaayig', 'না, পাঁচ মিনিট', 'No, five minutes', 1.76, 1.6, 1.92],
    ]),
  },
  {
    id: 15, slug: 'taxi-fix-the-fare', season: S2, ep: 5, ...AS_PASSENGER,
    hook: {bn: 'ট্যাক্সিতে ওঠার আগে ভাড়া ঠিক করো!', en: 'Fix the fare before you get in!'},
    hookSec: {bn: 2.16, en: 2.48},
    lines: mk(15, [
      ['you', 'كم للمطار؟', 'কাম লিল-মাতার?', 'kam lil-mataar?', 'এয়ারপোর্ট যেতে কত?', 'How much to the airport?', 1.2, 1.28, 1.52],
      ['them', 'بمية', 'বি-মিয়া', 'b-miya', 'একশো রিয়াল', 'A hundred', 0.72, 0.88, 0.96],
      ['you', 'كثير، بسبعين؟', 'কাসীর, বি-সাবঈন?', "katheer, b-sab'een?", 'বেশি, সত্তরে হবে?', 'Too much, seventy?', 1.92, 1.92, 2.24],
      ['them', 'خلاص، تعال', 'খালাস, তাআল', "khalas, ta'aal", 'ঠিক আছে, আসেন', 'Fine, come', 1.52, 1.44, 1.68],
    ]),
  },
  {
    id: 16, slug: 'taxi-traffic', season: S2, ep: 6, ...AS_DRIVER,
    hook: {bn: 'জ্যামে আটকে গেছ? যাত্রীকে কী বলবে?', en: 'Stuck in traffic? What do you tell the passenger?'},
    hookSec: {bn: 2.8, en: 3.04},
    lines: mk(16, [
      ['them', 'ليش واقفين؟', 'লেশ ওয়াগফীন?', 'laish waagfeen?', 'থেমে আছি কেন?', 'Why are we stopped?', 1.2, 1.12, 1.28],
      ['you', 'فيه زحمة', 'ফীহ যাহমা', 'feeh zahma', 'জ্যাম আছে', "There's traffic", 1.2, 1.28, 1.28],
      ['them', 'كم باقي؟', 'কাম বাগী?', 'kam baagi?', 'আর কতক্ষণ?', 'How long left?', 0.96, 0.96, 1.04],
      ['you', 'عشر دقايق تقريبا', 'আশর দাগায়েগ তাগরীবান', "'ashr dagaayig tagreeban", 'প্রায় দশ মিনিট', 'About ten minutes', 1.68, 1.44, 1.68],
    ]),
  },
  {
    id: 17, slug: 'taxi-wait-for-me', season: S2, ep: 7, ...AS_PASSENGER,
    hook: {bn: 'ড্রাইভারকে অপেক্ষা করতে বলবে কীভাবে?', en: 'How do you ask the driver to wait?'},
    hookSec: {bn: 2.48, en: 2.24},
    lines: mk(17, [
      ['you', 'انتظرني هنا لو سمحت', 'ইনতাযিরনী হিনা লাও সামাহত', 'intadhirni hina law samaht', 'এখানে আমার জন্য অপেক্ষা করেন', 'Wait for me here, please', 1.92, 1.92, 1.92],
      ['them', 'كم دقيقة؟', 'কাম দাগীগা?', 'kam dagiiga?', 'কত মিনিট?', 'How many minutes?', 1.12, 1.12, 1.2],
      ['you', 'خمس دقايق بس', 'খামস দাগায়েগ বাস', 'khams dagaayig bas', 'মাত্র পাঁচ মিনিট', 'Just five minutes', 1.44, 1.36, 1.52],
      ['them', 'ولا يهمك', 'ওয়ালা ইহিম্মাক', 'wala yhimmak', 'কোনো সমস্যা নেই', 'No problem', 1.36, 1.44, 1.36],
    ]),
  },
  {
    id: 18, slug: 'taxi-ac-please', season: S2, ep: 8, ...AS_DRIVER,
    hook: {bn: 'যাত্রী এসি চালাতে বললে কী বলবে?', en: 'The passenger wants the AC on. What do you say?'},
    hookSec: {bn: 2.4, en: 3.52},
    lines: mk(18, [
      ['them', 'شغل المكيف لو سمحت', 'শাগগিল আল-মুকাইয়িফ লাও সামাহত', 'shaghghil al-mukayyif law samaht', 'এসি চালান, প্লিজ', 'Turn on the AC, please', 1.76, 1.68, 2.0],
      ['you', 'أبشر، كذا زين؟', 'আবশির, কিযা যেইন?', 'abshir, kidha zain?', 'অবশ্যই, এভাবে ঠিক আছে?', 'Sure, is this OK?', 1.84, 1.84, 2.0],
      ['them', 'أبرد شوي', 'আবরাদ শুওয়াই', 'abrad shway', 'আরেকটু ঠান্ডা', 'A bit colder', 1.04, 0.96, 1.04],
      ['you', 'تمام', 'তামাম', 'tamam', 'ঠিক আছে', 'OK', 0.8, 0.72, 0.72],
    ]),
  },
  {
    id: 19, slug: 'taxi-cash-or-card', season: S2, ep: 9, ...AS_DRIVER,
    hook: {bn: 'ভাড়া নেওয়ার সময় কী বলবে?', en: 'Getting paid for the ride? Say this.'},
    hookSec: {bn: 1.84, en: 2.64},
    lines: mk(19, [
      ['them', 'كم الحساب؟', 'কাম আল-হিসাব?', 'kam al-hisaab?', 'ভাড়া কত?', 'How much is it?', 1.2, 1.12, 1.28],
      ['you', 'خمسة وعشرين', 'খামসা ওয়া ইশরীন', "khamsa w 'ishreen", 'পঁচিশ রিয়াল', 'Twenty-five', 1.2, 1.36, 1.6],
      ['them', 'كاش ولا شبكة؟', 'কাশ ওয়াল্লা শাবাকা?', 'kaash walla shabaka?', 'ক্যাশ না কার্ড?', 'Cash or card?', 1.76, 1.52, 1.76],
      ['you', 'اللي يناسبك', 'ইল্লি ইনাসবাক', 'illi ynaasbak', 'যেটা আপনার সুবিধা', 'Whatever suits you', 1.28, 1.28, 1.2],
    ]),
  },
  {
    id: 20, slug: 'taxi-forgot-phone', season: S2, ep: 10, ...AS_PASSENGER,
    hook: {bn: 'গাড়িতে ফোন ফেলে এসেছ? এভাবে বলো।', en: 'Left your phone in the car? Say this.'},
    hookSec: {bn: 2.8, en: 2.64},
    lines: mk(20, [
      ['you', 'نسيت جوالي في السيارة', 'নিসীত জাওয়ালী ফিস-সাইয়ারা', 'nseet jawwaali fis-sayyaara', 'গাড়িতে ফোন ভুলে গেছি', 'I left my phone in the car', 1.92, 1.92, 2.08],
      ['them', 'وين نزلت؟', 'ওয়েন নিযালত?', 'wein nizalt?', 'কোথায় নেমেছিলেন?', 'Where did you get out?', 1.12, 1.04, 1.12],
      ['you', 'عند البقالة', 'ইন্দ আল-বাগালা', "'ind al-bagaala", 'মুদি দোকানের সামনে', 'At the grocery shop', 1.44, 1.36, 1.52],
      ['them', 'طيب، جاي الحين', 'তাইয়েব, জাই আল-হীন', 'tayyib, jaay al-heen', 'আচ্ছা, এখনই আসছি', 'OK, coming now', 1.6, 1.52, 1.76],
    ]),
  },
  // ───────── Season 3: At work / boss (ids 21–30). Everyday Saudi dialect, not MSA ─────────
  {
    id: 21, slug: 'work-start-time', season: S3, ep: 1, ...AS_WORKER,
    hook: {bn: 'কাজ কখন শুরু? বসকে জিজ্ঞেস করো!', en: 'When does work start? Ask your boss!'},
    hookSec: {bn: 2.48, en: 2.64},
    lines: mk(21, [
      ['you', 'يا مدير، متى نبدا بكرة؟', 'ইয়া মুদীর, মিতা নিবদা বুকরা?', 'ya mudeer, mita nibda bukra?', 'বস, কাল কখন শুরু করব?', 'Boss, when do we start tomorrow?', 2.16, 2.08, 2.32],
      ['them', 'الساعة ست الصبح', 'আস-সাআ সিত্ত আস-সুবহ', "as-saa'a sitt as-subh", 'সকাল ছয়টায়', 'At six in the morning', 1.84, 1.76, 2.08],
      ['you', 'وأخلص متى؟', 'ওয়া আখাল্লিস মিতা?', 'w akhallis mita?', 'আর কখন শেষ করব?', 'And when do I finish?', 1.36, 1.36, 1.6],
      ['them', 'الساعة ثنتين الظهر', 'আস-সাআ সিনতেইন আয-যুহর', "as-saa'a thintain ad-dhuhr", 'দুপুর দুইটায়', 'At two in the afternoon', 1.68, 1.92, 2.72],
    ]),
  },
  {
    id: 22, slug: 'work-say-again', season: S3, ep: 2, ...AS_WORKER,
    hook: {bn: 'বসের কথা বোঝোনি? এটা বলো।', en: "Didn't understand your boss? Say this."},
    hookSec: {bn: 2.24, en: 2.88},
    lines: mk(22, [
      ['them', 'ودّ هالكرتون هناك', 'ওয়াদ্দ হাল-কারতূন হিনাক', 'wadd hal-kartoon hnaak', 'এই কার্টনটা ওখানে নিয়ে যাও', 'Take this box over there', 1.6, 1.44, 1.92],
      ['you', 'ما فهمت، عيد لو سمحت', 'মা ফিহিমত, ঈদ লাও সামাহত', "ma fihimt, 'eed law samaht", 'বুঝিনি, আবার বলুন প্লিজ', "I didn't get it, say it again please", 2.4, 2.4, 2.56],
      ['them', 'هذا الكرتون، حطه هناك', 'হাযা আল-কারতূন, হুত্তাহ হিনাক', 'hatha al-kartoon, huttah hnaak', 'এই কার্টনটা, ওখানে রাখো', 'This box, put it there', 2.0, 2.08, 2.32],
      ['you', 'أبشر، فهمت', 'আবশির, ফিহিমত', 'abshir, fihimt', 'ঠিক আছে, বুঝেছি', 'Sure, I got it', 1.6, 1.6, 1.84],
    ]),
  },
  {
    id: 23, slug: 'work-ask-tool', season: S3, ep: 3, ...AS_WORKER,
    hook: {bn: 'কাজের যন্ত্র চাইবে কীভাবে?', en: 'How do you ask for a tool?'},
    hookSec: {bn: 2.0, en: 1.92},
    lines: mk(23, [
      ['you', 'عطني المفك لو سمحت', 'আতনী আল-মাফাক্ক লাও সামাহত', "'atni al-mafakk law samaht", 'স্ক্রু-ড্রাইভারটা দিন প্লিজ', 'Give me the screwdriver, please', 1.76, 1.6, 1.76],
      ['them', 'هذا هو، خذ', 'হাযা হু, খুয', 'hatha hu, khudh', 'এই যে, নাও', 'Here it is, take it', 1.44, 1.52, 1.92],
      ['you', 'وأبغى الشريط بعد', 'ওয়া আবগা আশ-শারীত বাআদ', "w abgha ash-shareet ba'ad", 'টেপটাও লাগবে', 'I need the tape too', 1.36, 1.44, 1.52],
      ['them', 'الشريط في السيارة', 'আশ-শারীত ফিস-সাইয়ারা', 'ash-shareet fis-sayyaara', 'টেপ গাড়িতে আছে', 'The tape is in the car', 1.6, 1.76, 1.76],
    ]),
  },
  {
    id: 24, slug: 'work-too-hot', season: S3, ep: 4, ...AS_WORKER,
    hook: {bn: 'খুব গরম? বসকে এভাবে বলো।', en: 'Too hot to work? Tell your boss.'},
    hookSec: {bn: 2.64, en: 2.56},
    lines: mk(24, [
      ['you', 'الجو حار مرة يا مدير', 'আল-জাও হার মাররা ইয়া মুদীর', 'al-jaw haar marra ya mudeer', 'বস, খুব গরম', "It's really hot, boss", 2.24, 2.0, 2.24],
      ['them', 'ارتاح شوي في الظل', 'ইরতাহ শুওয়াই ফিয-যিল্ল', 'irtaah shway fi ad-dhill', 'ছায়ায় একটু বিশ্রাম নাও', 'Rest a bit in the shade', 1.52, 1.52, 1.76],
      ['you', 'أبغى موية باردة', 'আবগা মোয়া বারদা', 'abgha moya baarda', 'ঠান্ডা পানি চাই', 'I want cold water', 1.6, 1.52, 1.68],
      ['them', 'الموية في الثلاجة', 'আল-মোয়া ফিস-সাল্লাজা', 'al-moya fith-thallaaja', 'পানি ফ্রিজে আছে', 'The water is in the fridge', 1.6, 1.44, 1.6],
    ]),
  },
  {
    id: 25, slug: 'work-prayer-time', season: S3, ep: 5, ...AS_WORKER,
    hook: {bn: 'নামাজের সময়! বসকে কী বলবে?', en: 'Prayer time! What do you tell your boss?'},
    hookSec: {bn: 2.4, en: 3.04},
    lines: mk(25, [
      ['you', 'أذّن العصر، أروح أصلي؟', 'আযযান আল-আসর, আরূহ আসাল্লি?', "adhdhan al-'asr, arooh asalli?", 'আসরের আজান হয়েছে, নামাজে যাব?', 'Asr adhan is on, can I go pray?', 2.24, 2.48, 2.72],
      ['them', 'إيه، روح', 'ঈহ, রূহ', 'eeh, rooh', 'হ্যাঁ, যাও', 'Yes, go', 1.28, 1.28, 1.52],
      ['you', 'عشر دقايق وأرجع', 'আশর দাগায়েগ ওয়া আরজা', "'ashr dagaayig w arja'", 'দশ মিনিটে ফিরে আসব', "I'll be back in ten minutes", 1.68, 1.68, 1.92],
      ['them', 'تمام، لا تتأخر', 'তামাম, লা তিতআখখার', "tamam, la tit'akhkhar", 'ঠিক আছে, দেরি কোরো না', "OK, don't be late", 1.68, 1.76, 2.0],
    ]),
  },
  {
    id: 26, slug: 'work-overtime', season: S3, ep: 6, ...AS_WORKER,
    hook: {bn: 'বস ওভারটাইম করতে বলছে! কী বলবে?', en: 'The boss wants overtime! What do you say?'},
    hookSec: {bn: 3.04, en: 2.8},
    lines: mk(26, [
      ['them', 'نبغاك تجلس ساعتين زيادة اليوم', 'নাবগাক তিজলিস সাআতেইন যিয়াদা আল-ইয়োম', "nabghaak tijlis saa'atain ziyaada al-yoom", 'আজ দুই ঘণ্টা বেশি থাকতে হবে', 'We need you two extra hours today', 2.4, 2.56, 2.72],
      ['you', 'فيه إضافي؟', 'ফীহ ইদাফি?', 'feeh idaafi?', 'ওভারটাইমের টাকা দেবেন?', 'Is it paid as overtime?', 1.52, 1.28, 1.52],
      ['them', 'إيه، الساعة بعشرين', 'ঈহ, আস-সাআ বি-ইশরীন', "eeh, as-saa'a b-'ishreen", 'হ্যাঁ, ঘণ্টায় বিশ রিয়াল', 'Yes, twenty an hour', 1.84, 2.0, 2.08],
      ['you', 'خلاص، تمام', 'খালাস, তামাম', 'khalas, tamam', 'আচ্ছা, ঠিক আছে', 'Fine, OK', 1.52, 1.52, 1.76],
    ]),
  },
  {
    id: 27, slug: 'work-salary', season: S3, ep: 7, ...AS_WORKER,
    hook: {bn: 'বেতন কবে? আরবিতে জিজ্ঞেস করো!', en: 'When is payday? Ask in Arabic!'},
    hookSec: {bn: 2.48, en: 2.56},
    lines: mk(27, [
      ['you', 'يا مدير، متى ينزل الراتب؟', 'ইয়া মুদীর, মিতা ইয়িনযিল আর-রাতিব?', 'ya mudeer, mita yinzil ar-raatib?', 'বস, বেতন কবে আসবে?', 'Boss, when does the salary come?', 2.32, 2.32, 2.56],
      ['them', 'آخر الشهر إن شاء الله', 'আখির আশ-শাহার ইনশাআল্লাহ', 'aakhir ash-shahar inshallah', 'ইনশাআল্লাহ মাসের শেষে', 'End of the month, inshallah', 1.68, 1.84, 1.92],
      ['you', 'الشهر اللي فات ما نزل', 'আশ-শাহার ইল্লি ফাত মা নিযাল', 'ash-shahar illi faat ma nizal', 'গত মাসেরটা আসেনি', "Last month's didn't come", 2.08, 1.68, 1.84],
      ['them', 'أبشر، بكلم المحاسب', 'আবশির, বাকাল্লিম আল-মুহাসিব', 'abshir, bakallim al-muhaasib', 'চিন্তা কোরো না, হিসাবরক্ষককে বলব', "Don't worry, I'll tell the accountant", 2.0, 2.0, 2.24],
    ]),
  },
  {
    id: 28, slug: 'work-sick-leave', season: S3, ep: 8, ...AS_WORKER,
    hook: {bn: 'অসুস্থ? ছুটি চাইবে কীভাবে?', en: "Feeling sick? Here's how to ask for leave."},
    hookSec: {bn: 2.32, en: 3.04},
    lines: mk(28, [
      ['you', 'أنا تعبان اليوم، راسي يعورني', 'আনা তা\'বান আল-ইয়োম, রাসি ইআওয়িরনি', "ana ta'baan al-yoom, raasi y'awwirni", 'আজ অসুস্থ, মাথা ব্যথা করছে', "I'm sick today, my head hurts", 2.88, 2.88, 2.96],
      ['them', 'روح المستوصف', 'রূহ আল-মুস্তাওসাফ', 'rooh al-mustawsaf', 'ক্লিনিকে যাও', 'Go to the clinic', 1.36, 1.44, 1.6],
      ['you', 'أبغى إجازة يومين', 'আবগা ইজাযা ইয়োমেইন', 'abgha ijaaza yomain', 'দুই দিনের ছুটি চাই', 'I want two days off', 1.68, 1.6, 1.76],
      ['them', 'جيب تقرير من الدكتور', 'জীব তাগরীর মিন আদ-দাকতূর', 'jeeb tagreer min ad-daktoor', 'ডাক্তারের রিপোর্ট আনো', "Bring a doctor's report", 1.6, 1.76, 2.0],
    ]),
  },
  {
    id: 29, slug: 'work-job-done', season: S3, ep: 9, ...AS_WORKER,
    hook: {bn: 'কাজ শেষ! বসকে এভাবে বলো।', en: 'Work done! Tell your boss like this.'},
    hookSec: {bn: 2.64, en: 2.88},
    lines: mk(29, [
      ['you', 'خلصت الشغل يا مدير', 'খাল্লাসত আশ-শুগল ইয়া মুদীর', 'khallast ash-shughl ya mudeer', 'বস, কাজ শেষ করেছি', "Boss, I've finished the work", 1.6, 1.52, 1.68],
      ['them', 'كله؟', 'কুল্লাহ?', 'kullah?', 'সবটা?', 'All of it?', 0.8, 0.8, 0.88],
      ['you', 'إيه، تعال شوف', 'ঈহ, তাআল শূফ', "eeh, ta'aal shoof", 'হ্যাঁ, এসে দেখুন', 'Yes, come and see', 1.44, 1.52, 1.44],
      ['them', 'زين، يعطيك العافية', 'যেইন, ইয়াতীক আল-আফিয়া', "zain, ya'teek al-'aafya", 'ভালো, ধন্যবাদ', 'Good, well done', 1.84, 1.92, 2.16],
    ]),
  },
  {
    id: 30, slug: 'work-day-off', season: S3, ep: 10, ...AS_WORKER,
    hook: {bn: 'ছুটি দরকার? আরবিতে বলো।', en: 'Need a day off? Say it in Arabic.'},
    hookSec: {bn: 2.08, en: 2.48},
    lines: mk(30, [
      ['you', 'أبغى إجازة يوم الخميس', 'আবগা ইজাযা ইয়োম আল-খামীস', 'abgha ijaaza yoom al-khamees', 'বৃহস্পতিবার ছুটি চাই', 'I want Thursday off', 1.84, 2.0, 2.32],
      ['them', 'ليش؟ وش عندك؟', 'লেশ? ওয়েশ ইন্দাক?', "laish? wesh 'indak?", 'কেন? কী কাজ আছে?', "Why? What's up?", 1.68, 1.6, 1.84],
      ['you', 'عندي موعد في الجوازات', 'ইন্দি মাওইদ ফিল-জাওয়াযাত', "'indi maw'id fil-jawazaat", 'জাওয়াযাতে অ্যাপয়েন্টমেন্ট আছে', 'I have an appointment at Jawazat', 1.76, 1.76, 2.24],
      ['them', 'طيب، ما عليه', 'তাইয়েব, মা আলেইহ', "tayyib, ma 'alaih", 'আচ্ছা, সমস্যা নেই', 'OK, no problem', 1.44, 1.6, 1.6],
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
