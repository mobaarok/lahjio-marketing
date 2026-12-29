// Driver phrase PDF (36 phrases, 6 pages x 6) + the 8 phrases on the A4 poster. Built by scripts/build-driver-poster.mjs.
// Row: [who, arabic, translit bn, translit en, meaning bn, meaning en]. who: 'say' = the driver says it, 'hear' = the driver hears it.
// Spelling follows the season videos; wording checked against the lahjio.com lessons (drivers job pack). Everyday Saudi, not MSA.
export const PAGES = [
  {
    title: ['যাত্রী তোলার সময়', 'Picking someone up'],
    tip: [['যাত্রী মহিলা হলে:', '"ওয়েনাক" হয় "ওয়েনিক", আর "তাবগা" হয় "তাবগীন"।'], ['Passenger is a woman?', '"weenak" becomes "weenik", and "tabgha" becomes "tabgheen".']],
    rows: [
      ['say', 'وينك؟', 'ওয়েনাক?', 'weenak?', 'আপনি কোথায়?', 'Where are you?'],
      ['say', 'أرسل لي الموقع', 'আরসিল লি আল-মাওগি', "arsil li al-mawgi'", 'লোকেশনটা পাঠান', 'Send me the location'],
      ['say', 'دقيقتين وأوصل', 'দাগীগাতেইন ওয়া আওসাল', 'dagiigatain w awsal', 'দুই মিনিটে পৌঁছে যাব', "I'll be there in two minutes"],
      ['say', 'أنا برا', 'আনা বাররা', 'ana barra', 'আমি বাইরে আছি', "I'm outside"],
      ['say', 'تمام، اركب', 'তামাম, ইরকাব', 'tamam, irkab', 'ঠিক আছে, উঠুন', 'OK, get in'],
      ['say', 'وين تبغى؟', 'ওয়েন তাবগা?', 'wein tabgha?', 'কোথায় যাবেন?', 'Where to?'],
    ],
  },
  {
    title: ['রাস্তা বলে দিলে', 'Following directions'],
    tip: [['গাড়ি চালানোর সময় না!', 'এই PDF গাড়ি থামিয়ে পড়ো, বা আগের রাতে শিখে নাও।'], ['Not while driving!', 'Read this when you are parked, or learn it the night before.']],
    rows: [
      ['hear', 'لف يمين', 'লিফ ইয়ামীন', 'liff yameen', 'ডানে ঘোরেন', 'Turn right'],
      ['hear', 'لف يسار', 'লিফ ইয়াসার', 'liff yasaar', 'বামে ঘোরেন', 'Turn left'],
      ['hear', 'سيدا', 'সীদা', 'seeda', 'সোজা যান', 'Go straight'],
      ['hear', 'عند الإشارة', 'ইন্দ আল-ইশারা', "'ind al-ishaara", 'সিগন্যালের কাছে', 'At the traffic light'],
      ['hear', 'ارجع ورا', 'ইরজা ওয়ারা', "irja' wara", 'পেছনে যান', 'Back up'],
      ['hear', 'وقّف هنا', 'ওয়াগ্‌গিফ হিনা', 'waggif hina', 'এখানে থামান', 'Stop here'],
    ],
  },
  {
    title: ['গাড়ি চলার সময়', 'During the ride'],
    tip: [['একটা সহজ উত্তর:', 'যাত্রী কিছু চাইলে বলো "আবশির"। মানে "অবশ্যই, এখনই করছি"।'], ['One easy answer:', 'When a passenger asks for something, say "abshir": "sure, right away".']],
    rows: [
      ['say', 'اربط الحزام', 'ইরবুত আল-হিযাম', 'irbut al-hizaam', 'সিটবেল্ট বাঁধুন', 'Fasten your seat belt'],
      ['hear', 'شغل المكيف', 'শাগগিল আল-মুকাইয়িফ', 'shaghghil al-mukayyif', 'এসি চালান', 'Turn on the AC'],
      ['say', 'فيه زحمة', 'ফীহ যাহমা', 'feeh zahma', 'রাস্তায় জ্যাম', "There's traffic"],
      ['hear', 'كم باقي؟', 'কাম বাগী?', 'kam baagi?', 'আর কতক্ষণ লাগবে?', 'How long left?'],
      ['say', 'عشر دقايق', 'আশর দাগায়েগ', "'ashr dagaayig", 'দশ মিনিট', 'Ten minutes'],
      ['say', 'وصلنا الحمد لله', 'ওয়াসালনা, আলহামদুলিল্লাহ', 'wasalna, al-hamdulillah', 'আলহামদুলিল্লাহ, পৌঁছে গেছি', "We've arrived, thank God"],
    ],
  },
  {
    title: ['ভাড়া নেওয়ার সময়', 'Getting paid'],
    tip: [['বিদায়ের সময়:', '"ইয়াতীক আল-আফিয়া" শুনলে উত্তর দাও "আল্লাহ ইয়াফীক"।'], ['Saying goodbye:', 'If they say "ya\'teek al-\'aafya", answer "allah y\'aafeek".']],
    rows: [
      ['hear', 'كم الحساب؟', 'কাম আল-হিসাব?', 'kam al-hisaab?', 'ভাড়া কত?', 'How much is it?'],
      ['say', 'خمسة وعشرين ريال', 'খামসা ওয়া ইশরীন রিয়াল', "khamsa w 'ishreen riyal", 'পঁচিশ রিয়াল', 'Twenty-five riyals'],
      ['say', 'كاش ولا شبكة؟', 'কাশ ওয়াল্লা শাবাকা?', 'kaash walla shabaka?', 'ক্যাশ, না কার্ড?', 'Cash or card?'],
      ['say', 'ما عندي صرف', 'মা ইন্দি সারফ', "ma 'indi sarf", 'আমার কাছে ভাংতি নেই', "I don't have change"],
      ['say', 'حوّل لي', 'হাওয়িল লি', 'hawwil li', 'আমাকে ট্রান্সফার করে দিন', 'Send it to me by transfer'],
      ['hear', 'يعطيك العافية', 'ইয়াতীক আল-আফিয়া', "ya'teek al-'aafya", 'কষ্টের জন্য ধন্যবাদ', 'Thank you for your work'],
    ],
  },
  {
    title: ['বাসার ড্রাইভার ও ডেলিভারি', 'House driver and delivery'],
    tip: [['"ইয়াল" মানে বাচ্চারা।', 'সৌদি বাসায় এই কথাটা প্রতিদিন শুনবে।'], ['"\'iyaal" means the kids.', "You'll hear it every day in a Saudi home."]],
    rows: [
      ['say', 'السيارة جاهزة', 'আস-সাইয়ারা জাহযা', 'as-sayyaara jaahza', 'গাড়ি রেডি', 'The car is ready'],
      ['hear', 'وصّل العيال المدرسة', 'ওয়াসসিল আল-ইয়াল আল-মাদরাসা', "wassil al-'iyaal al-madrasa", 'বাচ্চাদের স্কুলে পৌঁছে দাও', 'Take the kids to school'],
      ['hear', 'انتظرني هنا', 'ইনতাযিরনী হিনা', 'intadhirni hina', 'এখানে আমার জন্য অপেক্ষা করো', 'Wait for me here'],
      ['say', 'أرجع لك بعد ساعة', "আরজা লাক বা'দ সাআ", "arja' lak ba'd saa'a", 'এক ঘণ্টা পরে আসব', "I'll be back in an hour"],
      ['say', 'طلبك وصل', 'তালাবাক ওয়াসাল', 'talabak wasal', 'আপনার অর্ডার এসে গেছে', 'Your order is here'],
      ['say', 'كم الدور؟', 'কাম আদ-দোর?', 'kam ad-dor?', 'কয় তলা?', 'Which floor?'],
    ],
  },
  {
    title: ['পেট্রোল, গ্যারেজ, পুলিশ', 'Petrol, garage, police'],
    tip: [['অ্যাক্সিডেন্ট হলে:', 'শান্ত থাকো, গাড়ির ছবি তোলো, আর কফিল বা কোম্পানিকে ফোন দাও।'], ['If there is an accident:', 'stay calm, take photos of the cars, and call your sponsor or company.']],
    rows: [
      ['say', 'عبّها فل', 'আব্বিহা ফুল', "'abbha full", 'ট্যাংক ফুল করে দিন', 'Fill it up'],
      ['say', 'وين محطة البنزين؟', 'ওয়েন মাহাত্তাত আল-বানযীন?', 'wein mahattat al-banzeen?', 'পেট্রোল পাম্প কোথায়?', 'Where is the petrol station?'],
      ['say', 'السيارة خربانة', 'আস-সাইয়ারা খারবানা', 'as-sayyaara kharbaana', 'গাড়ি নষ্ট হয়ে গেছে', 'The car has broken down'],
      ['hear', 'وقف على جنب', 'ওয়াগ্‌গিফ আলা জাম্ব', "waggif 'ala jamb", 'পাশে থামাও (পুলিশ বলবে)', 'Pull over (police say this)'],
      ['hear', 'الرخصة والاستمارة', 'আর-রুখসা ওয়াল-ইসতিমারা', 'ar-rukhsa wal-istimaara', 'লাইসেন্স আর গাড়ির কাগজ', 'Licence and registration'],
      ['say', 'صار حادث', 'সার হাদিস', 'saar haadith', 'অ্যাক্সিডেন্ট হয়েছে', "There's been an accident"],
    ],
  },
];

// Numbers for the fare: [n, arabic, bn, en]
export const NUMBERS = [
  [5, 'خمسة', 'খামসা', 'khamsa'], [10, 'عشرة', 'আশারা', "'ashara"], [15, 'خمسطعش', 'খামাসতাআশ', "khamasta'ash"],
  [20, 'عشرين', 'ইশরীন', "'ishreen"], [30, 'ثلاثين', 'সালাসীন', 'thalaatheen'], [40, 'أربعين', 'আরবাঈন', "arba'een"],
  [50, 'خمسين', 'খামসীন', 'khamseen'], [60, 'ستين', 'সিত্তীন', 'sitteen'], [70, 'سبعين', 'সাবঈন', "sab'een"],
  [80, 'ثمانين', 'সামানীন', 'thamaaneen'], [90, 'تسعين', 'তিসঈন', "tis'een"], [100, 'مية', 'মিয়া', 'miya'],
];

// The poster: [arabic, translit bn, translit en, meaning bn, meaning en]
export const POSTER = [
  ['بكم؟', 'বিকাম?', 'bikam?', 'দাম কত?', 'How much is it?'],
  ['أبغى هذا', 'আবগা হাযা', 'abgha hadha', 'আমি এটা চাই', 'I want this'],
  ['وين المسجد؟', 'ওয়েন আল-মাসজিদ?', 'wein al-masjid?', 'মসজিদ কোথায়?', "Where's the mosque?"],
  ['ما فهمت', 'মা ফিহিমত', 'ma fihimt', 'আমি বুঝিনি', "I didn't understand"],
  ['شوي شوي', 'শুওয়াই শুওয়াই', 'shway shway', 'আস্তে আস্তে', 'Slowly, please'],
  ['أبشر', 'আবশির', 'abshir', 'অবশ্যই, করে দিচ্ছি', 'Sure, right away'],
  ['ما في مشكلة', 'মা ফি মুশকিলা', 'ma fi mushkila', 'কোনো সমস্যা নেই', 'No problem'],
  ['يعطيك العافية', 'ইয়াতীক আল-আফিয়া', "ya'teek al-'aafya", 'কাজের জন্য ধন্যবাদ', 'Thanks, well done'],
];
