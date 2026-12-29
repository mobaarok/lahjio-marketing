// "50 Saudi phrases for your first week": the free PDF (user asked 2026-12-29). Built by scripts/build-pdf.mjs.
// Every phrase already appears in the videos or Instagram posts (src/daily, src/videos/dialogs.ts, src/insta/more.tsx).
// Row: [Arabic, Bangla transliteration, English transliteration, Bangla meaning, English meaning]
export const DAYS = [
  {
    title: ['সালাম আর পরিচয়', 'Hello and nice to meet you'],
    mission: ['আজ একজন সৌদিকে সালাম দিয়ে নাম জিজ্ঞেস করো।', 'Greet one Saudi today and ask their name.'],
    rows: [
      ['السلام عليكم', 'আস-সালামু আলাইকুম', "as-salamu 'alaykum", 'আসসালামু আলাইকুম', 'Hello (peace be upon you)'],
      ['هلا', 'হালা', 'hala', 'হাই', 'Hi'],
      ['صباح الخير', 'সাবাহ আল-খাইর', 'sabah al-khair', 'সুপ্রভাত', 'Good morning'],
      ['وش اسمك؟', 'ওয়েশ ইসমাক?', 'wesh ismak?', 'তোমার নাম কী?', "What's your name?"],
      ['أنا جديد هنا', 'আনা জাদীদ হিনা', 'ana jadeed hina', 'আমি এখানে নতুন', "I'm new here"],
      ['تشرفنا', 'তাশাররাফনা', 'tasharrafna', 'পরিচিত হয়ে খুশি হলাম', 'Nice to meet you'],
      ['شكراً', 'শুকরান', 'shukran', 'ধন্যবাদ', 'Thank you'],
      ['مع السلامة', "মা'আ আস-সালামা", "ma'a as-salama", 'বিদায়', 'Goodbye'],
    ],
  },
  {
    title: ['কথা না বুঝলে', "When you're stuck"],
    mission: ['আজ চুপ না থেকে একবার বলো: "মা ফিহিমত"।', 'Don\'t stay silent today. Say "ma fihimt" once.'],
    rows: [
      ['ما فهمت', 'মা ফিহিমত', 'ma fihimt', 'আমি বুঝিনি', "I didn't understand"],
      ['عيد لو سمحت', 'ঈদ লাও সামাহত', "'eed law samaht", 'আবার বলুন, প্লিজ', 'Say it again, please'],
      ['شوي شوي', 'শুওয়াই শুওয়াই', 'shway shway', 'আস্তে আস্তে', 'Slowly, slowly'],
      ['ممكن تساعدني؟', 'মুমকিন তসাইদনি?', "mumkin tsa'idni?", 'একটু সাহায্য করবেন?', 'Can you help me?'],
      ['ممكن تعلّمني؟', 'মুমকিন তআল্লিমনি?', "mumkin t'allimni?", 'দেখিয়ে দেবেন?', 'Can you show me how?'],
      ['تمام', 'তামাম', 'tamam', 'ঠিক আছে', 'OK, all good'],
      ['ما في مشكلة', 'মা ফি মুশকিলা', 'ma fi mushkila', 'কোনো সমস্যা নেই', 'No problem'],
    ],
  },
  {
    title: ['দোকানে', 'At the shop'],
    mission: ['আজ কিছু কেনার সময় দাম জিজ্ঞেস করো: "বিকাম?"', 'Buy something today and ask the price: "bikam?"'],
    rows: [
      ['بكم؟', 'বিকাম?', 'bikam?', 'দাম কত?', 'How much?'],
      ['أبغى هذا', 'আবগা হাযা', 'abgha hadha', 'এটা চাই', 'I want this'],
      ['أبغى موية', 'আবগা মোয়া', 'abgha moya', 'আমি পানি চাই', 'I want water'],
      ['فيه أرخص؟', 'ফীহ আরখাস?', 'feeh arkhas?', 'এর চেয়ে সস্তা আছে?', 'Is there a cheaper one?'],
      ['أدفع بالشبكة؟', 'আদফা বিশ-শাবাকা?', "adfa' bish-shabaka?", 'কার্ডে টাকা দিতে পারি?', 'Can I pay by card?'],
      ['عندك صرف؟', 'ইন্দাক সারফ?', "'indak sarf?", 'ভাংতি আছে?', 'Do you have change?'],
      ['خلاص', 'খালাস', 'khalas', 'ব্যস, আর লাগবে না', "That's all, enough"],
    ],
  },
  {
    title: ['ট্যাক্সি আর রাস্তায়', 'Taxi and finding your way'],
    mission: ['আজ কাউকে একটা জায়গা কোথায়, জিজ্ঞেস করো: "ওয়েন…?"', 'Ask someone where a place is today: "wein…?"'],
    rows: [
      ['وين الحمام؟', 'ওয়েন আল-হাম্মাম?', 'wein al-hammam?', 'টয়লেট কোথায়?', 'Where is the toilet?'],
      ['وين المسجد؟', 'ওয়েন আল-মাসজিদ?', 'wein al-masjid?', 'মসজিদ কোথায়?', 'Where is the mosque?'],
      ['بكم المشوار؟', 'বিকাম আল-মিশওয়ার?', 'bikam al-mishwar?', 'ভাড়া কত?', 'How much for the ride?'],
      ['لف يمين', 'লিফ ইয়ামীন', 'liff yameen', 'ডানে ঘোরেন', 'Turn right'],
      ['سيدا', 'সীদা', 'seeda', 'সোজা', 'Straight ahead'],
      ['وقّف هنا', 'ওয়াগ্‌গিফ হিনা', 'waggif hina', 'এখানে থামান', 'Stop here'],
      ['باقي كثير؟', 'বাগী কাসীর?', 'baagi katheer?', 'আর অনেক দূর?', 'Is it still far?'],
    ],
  },
  {
    title: ['কাজের জায়গায়', 'At work'],
    mission: ['আজ কাজ শেষ করে বসকে বলো: "খাল্লাসত"।', 'Finish a job today and tell your boss: "khallast".'],
    rows: [
      ['متى نبدا بكرة؟', 'মিতা নিবদা বুকরা?', 'mita nibda bukra?', 'কাল কখন শুরু করব?', 'When do we start tomorrow?'],
      ['وش أسوي؟', 'ওয়েশ আসাওয়ি?', 'wesh asawwi?', 'আমি কী করব?', 'What should I do?'],
      ['وين أحط هذا؟', 'ওয়েন আহুত্ত হাযা?', 'wein ahutt hadha?', 'এটা কোথায় রাখব?', 'Where do I put this?'],
      ['أبشر', 'আবশির', 'abshir', 'অবশ্যই, হয়ে যাবে!', 'Sure, consider it done'],
      ['دقيقة', 'দাগীগা', 'dagiiga', 'এক মিনিট', 'One minute'],
      ['خلّصت', 'খাল্লাসত', 'khallast', 'শেষ করেছি', "I've finished"],
      ['يعطيك العافية', 'ইয়াতীক আল-আফিয়া', "ya'teek al-'aafya", 'কাজের জন্য ধন্যবাদ', 'Thank you for your work'],
    ],
  },
  {
    title: ['খাবারের দোকানে', 'Eating out'],
    mission: ['আজ নিজের খাবার আরবিতে অর্ডার করো।', 'Order your own food in Arabic today.'],
    rows: [
      ['أبغى شاورما دجاج', 'আবগা শাওয়ারমা দাজাজ', 'abgha shawarma dajaj', 'একটা চিকেন শাওয়ারমা চাই', 'I want a chicken shawarma'],
      ['حار ولا عادي؟', 'হার ওয়াল্লা আদি?', "har walla 'aadi?", 'ঝাল, না সাধারণ? (দোকানদার বলবে)', 'Spicy or regular? (they ask you)'],
      ['سفري', 'সাফারি', 'safari', 'নিয়ে যাব', 'Takeaway'],
      ['أبغى موية باردة', 'আবগা মোয়া বারদা', 'abgha moya baarda', 'ঠান্ডা পানি চাই', 'I want cold water'],
      ['كم الحساب؟', 'কাম আল-হিসাব?', 'kam al-hisaab?', 'বিল কত হলো?', 'How much is the bill?'],
      ['تفضّل', 'তাফাদ্দাল', 'tafaddal', 'এই নিন', 'Here you go'],
      ['أشوفك بكرة', 'আশূফাক বুকরা', 'ashoofak bukra', 'কাল দেখা হবে', 'See you tomorrow'],
    ],
  },
  {
    title: ['শরীর, ছুটি আর বেতন', 'Health, leave and pay'],
    mission: ['৭ দিন শেষ! যে নতুন এসেছে, তাকে এই PDF-টা পাঠাও।', '7 days done! Send this PDF to someone who just arrived.'],
    rows: [
      ['أنا تعبان', "আনা তা'বান", "ana ta'baan", 'আমার শরীর খারাপ', "I'm not feeling well"],
      ['عندي صداع', 'ইন্দি সুদা', "'indi suda'", 'আমার মাথাব্যথা', 'I have a headache'],
      ['من أمس', 'মিন আমস', 'min ams', 'গতকাল থেকে', 'Since yesterday'],
      ['أبغى إجازة', 'আবগা ইজাযা', 'abgha ijaaza', 'আমি ছুটি চাই', 'I want some leave'],
      ['متى ينزل الراتب؟', 'মিতা ইয়িনযিল আর-রাতিব?', 'mita yinzil ar-raatib?', 'বেতন কবে আসবে?', 'When does the salary come?'],
      ['فيه إضافي؟', 'ফীহ ইদাফি?', 'feeh idaafi?', 'ওভারটাইমের টাকা আছে?', 'Is there overtime pay?'],
      ['نسيت جوالي في السيارة', 'নিসীত জাওয়ালী ফিস-সাইয়ারা', 'nseet jawwaali fis-sayyaara', 'গাড়িতে ফোন ভুলে গেছি', 'I left my phone in the car'],
    ],
  },
];
const total = DAYS.reduce((a, d) => a + d.rows.length, 0);
if (total !== 50) throw new Error('expected 50 phrases, got ' + total);
if (new Set(DAYS.flatMap((d) => d.rows.map((r) => r[0]))).size !== 50) throw new Error('a phrase is repeated');
