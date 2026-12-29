// "Before you fly" pack: 36 phrases (6 pages x 6), checklist, emergency numbers. Built by scripts/build-fly-pack.mjs.
// Row: [who, arabic, translit bn, translit en, meaning bn, meaning en]; arabic can be [bn, en] when the phrase differs per language.
// Wording from the lahjio.com lessons and the article /{bn,en}/blog/50-phrases-before-flying/. Everyday Saudi, not MSA.
export const PAGES = [
  {
    title: ['ইমিগ্রেশনে', 'At passport control'],
    tip: [['হাতের কাছে রাখো:', 'পাসপোর্ট, ভিসা আর চুক্তিপত্র। বড় ব্যাগে ঢুকিয়ো না।'], ['Keep these in your hand:', 'passport, visa and work contract. Not in the big bag.']],
    rows: [
      ['hear', 'عطني الجواز', 'আতিনি আল-জাওয়ায', "'atni al-jawaaz", 'পাসপোর্টটা দিন', 'Give me your passport'],
      ['say', 'تفضل', 'তাফাদ্দাল', 'tafaddal', 'এই নিন', 'Here you go'],
      ['hear', 'من وين أنت؟', 'মিন ওয়েন ইনতা?', 'min wein inta?', 'আপনি কোথা থেকে এসেছেন?', 'Where are you from?'],
      ['say', ['أنا من بنغلاديش', 'أنا من الهند'], 'আনা মিন বাংলাদেশ', 'ana min al-hind', 'আমি বাংলাদেশ থেকে', "I'm from India (say your country)"],
      ['hear', 'أول مرة؟', 'আওয়াল মাররা?', 'awwal marra?', 'প্রথমবার এসেছেন?', 'Is it your first time?'],
      ['hear', 'البصمة لو سمحت', 'আল-বাসমা লাও সামাহত', 'al-basma law samaht', 'আঙুলের ছাপ দিন, প্লিজ', 'Your fingerprint, please'],
    ],
  },
  {
    title: ['ব্যাগ আর কোম্পানির গাড়ি', 'Bags and your pickup'],
    tip: [['নেট না-ও থাকতে পারে!', 'ড্রাইভারের নম্বর আর কোম্পানির নাম কাগজে লিখে রাখো।'], ['You may have no internet!', "Write the driver's number and the company name on paper."]],
    rows: [
      ['say', 'وين الشنط؟', 'ওয়েন আশ-শুনাত?', 'wein ash-shunat?', 'ব্যাগ কোথায় পাব?', 'Where are the bags?'],
      ['say', 'شنطتي ما وصلت', 'শানতাতি মা ওয়াসালাত', 'shantati ma wasalat', 'আমার ব্যাগ আসেনি', "My bag didn't arrive"],
      ['hear', 'افتح شنطتك', 'ইফতাহ শানতাতাক', 'iftah shantatak', 'আপনার ব্যাগ খুলুন', 'Open your bag'],
      ['hear', 'وينك؟', 'ওয়েনাক?', 'weenak?', 'আপনি কোথায়? (ড্রাইভার ফোনে বলবে)', 'Where are you? (on the phone)'],
      ['say', 'أنا في المطار', 'আনা ফিল-মাতার', 'ana fil-mataar', 'আমি এয়ারপোর্টে', "I'm at the airport"],
      ['say', 'أرسل لي اللوكيشن', 'আরসিল লি আল-লোকেশন', 'arsil li al-lokeshen', 'আমাকে লোকেশন পাঠান', 'Send me the location'],
    ],
  },
  {
    title: ['সিম কার্ড কেনা', 'Buying a SIM card'],
    tip: [['সিম হয় তোমার নামে।', 'অন্য কারও সিমের জন্য নিজের আঙুলের ছাপ দিয়ো না।'], ['The SIM is in your name.', "Don't give your fingerprint for someone else's SIM."]],
    rows: [
      ['say', 'أبغى شريحة جديدة', 'আবগা শারীহা জিদীদা', 'abgha shareeha jdeeda', 'আমি নতুন সিম চাই', 'I want a new SIM'],
      ['hear', 'عندك إقامة؟', 'ইন্দাক ইগামা?', "'indak igaama?", 'ইকামা আছে?', 'Do you have a residence ID?'],
      ['say', 'أبغى باقة نت', 'আবগা বাগাত নেত', 'abgha baagat net', 'ইন্টারনেট প্যাকেজ চাই', 'I want a data package'],
      ['say', 'بكم؟', 'বিকাম?', 'bikam?', 'দাম কত?', 'How much is it?'],
      ['say', 'أبغى أشحن بعشرين', 'আবগা আশহান বি-ইশরীন', "abgha ashhan b-'ishreen", 'বিশ রিয়াল রিচার্জ করতে চাই', 'I want to top up twenty riyals'],
      ['say', 'النت ما يشتغل', 'আন-নেত মা ইশতাগিল', 'an-net ma yishtaghil', 'ইন্টারনেট চলছে না', "The internet isn't working"],
    ],
  },
  {
    title: ['ট্যাক্সি, পানি, টয়লেট', 'Taxi, water, toilet'],
    tip: [['ট্যাক্সিতে ওঠার আগে', 'ভাড়া ঠিক করে নাও। ঠিকানাটা ফোনে খুলে দেখাও।'], ['Before you get in a taxi,', 'agree the price. Show the address on your phone.']],
    rows: [
      ['say', 'أبغى أروح هنا', 'আবগা আরূহ হিনা', 'abgha arooh hina', 'এখানে যেতে চাই (ঠিকানা দেখাও)', 'I want to go here (show it)'],
      ['say', 'كم توصلني؟', 'কাম তিওয়াসসিলনি?', 'kam twassilni?', 'পৌঁছে দিতে কত নেবেন?', 'How much to take me?'],
      ['say', 'وقف هنا', 'ওয়াগ্‌গিফ হিনা', 'waggif hina', 'এখানে থামান', 'Stop here'],
      ['say', 'أبغى موية', 'আবগা মোয়া', 'abgha moya', 'আমি পানি চাই', 'I want water'],
      ['say', 'وين الحمام؟', 'ওয়েন আল-হাম্মাম?', 'wein al-hammam?', 'টয়লেট কোথায়?', 'Where is the toilet?'],
      ['say', 'وين المسجد؟', 'ওয়েন আল-মাসজিদ?', 'wein al-masjid?', 'মসজিদ কোথায়?', 'Where is the mosque?'],
    ],
  },
  {
    title: ['কথা না বুঝলে', "When you don't understand"],
    tip: [['না বুঝে "হ্যাঁ" বোলো না।', '"মা ফিহিমত" বললে কেউ রাগ করে না, কাজেও ভুল কম হয়।'], ['Don\'t say "yes" to be polite.', 'Say "ma fihimt". It saves you from mistakes at work.']],
    rows: [
      ['say', 'ما فهمت', 'মা ফিহিমত', 'ma fihimt', 'আমি বুঝিনি', "I didn't understand"],
      ['say', 'ممكن تعيد؟', 'মুমকিন তিঈদ?', "mumkin t'eed?", 'আবার বলবেন?', 'Can you say it again?'],
      ['say', 'شوي شوي لو سمحت', 'শুওয়াই শুওয়াই, লাও সামাহত', 'shway shway, law samaht', 'আস্তে আস্তে, প্লিজ', 'Slowly, please'],
      ['say', 'أتكلم عربي شوي', 'আতাকাল্লাম আরাবি শুওয়াই', "atkallam 'arabi shway", 'আমি অল্প আরবি বলি', 'I speak a little Arabic'],
      ['say', 'وش يعني؟', 'ওয়েশ ইয়ানি?', "wesh ya'ni?", 'এর মানে কী?', 'What does it mean?'],
      ['say', 'ممكن تساعدني؟', 'মুমকিন তসাইদনি?', "mumkin tsa'idni?", 'একটু সাহায্য করবেন?', 'Can you help me?'],
    ],
  },
  {
    title: ['কাজের প্রথম দিন', 'Your first day at work'],
    tip: [['বস ডাকলে বলো "হাদির"।', 'মানে "জি, এখনই"। সৌদিরা এটা শুনলে খুশি হয়।'], ['When the boss calls, say "haadir":', '"yes, right away". Saudis like to hear it.']],
    rows: [
      ['say', 'أنا جديد هنا', 'আনা জাদীদ হিনা', 'ana jadeed hina', 'আমি এখানে নতুন', "I'm new here"],
      ['hear', 'تعال', 'তাআল', "ta'aal", 'এদিকে আসো', 'Come here'],
      ['say', 'حاضر', 'হাদির', 'haadir', 'জি, এখনই', 'Yes, right away'],
      ['say', 'وش أسوي؟', 'ওয়েশ আসাওয়ি?', 'wesh asawwi?', 'আমি কী করব?', 'What should I do?'],
      ['say', 'وين السكن؟', 'ওয়েন আস-সাকান?', 'wein as-sakan?', 'থাকার জায়গাটা কোথায়?', 'Where is the housing?'],
      ['say', 'ممكن أصلي؟', 'মুমকিন আসাল্লি?', 'mumkin asalli?', 'আমি কি নামাজ পড়তে পারি?', 'May I go and pray?'],
    ],
  },
];

// Checklist before leaving home: [title, detail]. Checked 2026-12-29: controlled medicines need an SFDA permit (cds.sfda.gov.sa) since 1 Nov 2025;
// BMET clearance ("manpower") card is needed to leave Bangladesh on a work visa. Don't add rules here without a source.
export const CHECK = [
  [['পাসপোর্ট, ভিসা, টিকিট', '২ কপি করে রাখো, আর ফোনে ছবি তুলে রাখো'], ['Passport, visa, ticket', 'Make 2 copies and take photos on your phone']],
  [['BMET ক্লিয়ারেন্স কার্ড', 'কাজের ভিসায় দেশ ছাড়তে এটা লাগে'], ['Exit papers from your country', 'Ask your agency which clearance you need']],
  [['চুক্তিপত্র', 'বেতন, কাজ আর ছুটি পড়ে তারপর সই করো'], ['Work contract', 'Read the pay, the job and the leave before you sign']],
  [['ফোন নম্বর কাগজে লেখো', 'কোম্পানি, ড্রাইভার, এজেন্সি, দূতাবাস'], ['Phone numbers on paper', 'Company, driver, agency, your embassy']],
  [['ওষুধ আর প্রেসক্রিপশন', 'কিছু ঘুমের বা কড়া ব্যথার ওষুধে আগে অনুমতি লাগে: cds.sfda.gov.sa'], ['Medicine and prescription', 'Some sleeping pills and strong painkillers need a permit first: cds.sfda.gov.sa']],
  [['অন্যের প্যাকেট নিয়ো না', 'ভেতরে কী আছে না জানলে "না" বলো'], ["Don't carry packets for others", "If you don't know what's inside, say no"]],
];
// 911 areas and numbers: same as lahjio.com/en/blog/emergency-phrases/
export const EMERGENCY = [
  ['911', ['সব জরুরি দরকারে: রিয়াদ, মক্কা, পূর্বাঞ্চল', 'Any emergency: Riyadh, Makkah, Eastern Province']],
  ['999', ['পুলিশ', 'Police']], ['997', ['অ্যাম্বুলেন্স', 'Ambulance']], ['998', ['আগুন লাগলে', 'Fire']],
];
// One-page A4 sheet: [page index, row index] of 12 phrases. English starts with "I speak a little Arabic" (readers come from many countries)
export const SHEET = (lang) => [lang === 'bn' ? [0, 3] : [4, 3], [5, 0], [4, 0], [4, 2], [1, 4], [1, 5], [2, 0], [2, 3], [3, 0], [3, 4], [3, 5], [4, 5]];
