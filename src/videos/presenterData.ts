// Data for the realistic AI presenter video (Presenter.tsx). Word timings come from ElevenLabs (seconds inside each line).
// Same male presenter in both languages. Voices: BN Shadhin, EN Mason Reed.
export type PLang = 'bn' | 'en';
export type W = [text: string, start: number, end: number];

// One voice track per language: line 1 | 2.2 s pause (Saudi clip plays) | line 2 | 0.25 s | line 3 | 0.6 s
export const P_LEN: Record<PLang, [number, number, number]> = {bn: [5.486, 11.546, 8.046], en: [5.251, 10.841, 8.281]};
export const P_GAP = 2.2;
export const lineAt = (l: PLang) => {
  const [a, b] = P_LEN[l];
  return [0, a + P_GAP, a + P_GAP + b + 0.25];
};
// presenter clip length = whole 25 fps frames of the HeyGen render
export const P_TALK: Record<PLang, number> = {bn: 28, en: 27.24};

// captions: one array per caption chunk
export const P_WORDS: Record<PLang, W[][][]> = {
  bn: [
    [
      [['সৌদিতে', 0.16, 0.56], ['থাকো,', 0.6, 1.2]],
      [['কিন্তু', 1.28, 1.76], ['দোকানে', 1.84, 2.24], ['গিয়ে', 2.28, 2.48]],
      [['দাম', 2.56, 2.8], ['জিজ্ঞেস', 2.84, 3.12], ['করতে', 3.16, 3.36], ['পারো', 3.44, 3.6], ['না?', 3.64, 4.08]],
      [['শুধু', 4.16, 4.48], ['এটুকু', 4.56, 4.88], ['বলো', 4.92, 5.45]],
    ],
    [
      [['মানে,', 0.16, 0.76], ['দাম', 0.96, 1.12], ['কত?', 1.2, 1.76]],
      [['দেখলে,', 2, 2.56], ['কত', 2.72, 3.04], ['সোজা!', 3.2, 4]],
      [['Lahjio', 4.16, 4.64], ['তোমাকে', 4.66, 4.96], ['শেখায়', 5, 5.44]],
      [['সৌদিদের', 5.52, 6], ['মুখের', 6.04, 6.36], ['আরবি,', 6.4, 6.96]],
      [['সহজ', 7.04, 7.36], ['বাংলায়', 7.4, 8.1]],
      [['আরবি', 8.16, 8.4], ['অক্ষর', 8.44, 8.68], ['জানা', 8.72, 8.88], ['লাগবে', 8.96, 9.2], ['না,', 9.24, 9.48]],
      [['আর', 9.52, 9.68], ['প্রতিটা', 9.76, 10.16], ['শব্দের', 10.24, 10.64], ['অডিও', 10.72, 10.96], ['আছে', 11.04, 11.5]],
    ],
    [
      [['দিনে', 0.16, 0.32], ['মাত্র', 0.36, 0.72], ['পাঁচ', 0.75, 0.96], ['মিনিট', 1.04, 1.68]],
      [['দোকানে,', 1.76, 2.4], ['ট্যাক্সিতে,', 2.42, 3.12], ['কাজে,', 3.2, 3.84]],
      [['সব', 3.92, 4.08], ['জায়গার', 4.16, 4.4], ['কথা', 4.44, 4.64], ['শিখবে', 4.68, 5.28]],
      [['lahjio.com-এ', 5.36, 6.16], ['যাও,', 6.24, 6.64]],
      [['আজই', 6.72, 6.96], ['ফ্রি', 7.04, 7.2], ['শুরু', 7.24, 7.41], ['করো!', 7.44, 7.9]],
    ],
  ],
  en: [
    [
      [["You", 0.16, 0.24], ["live", 0.32, 0.48], ["in", 0.52, 0.56], ["Saudi", 0.64, 0.88], ["Arabia,", 0.96, 1.64]],
      [["but", 1.76, 1.92], ["you", 2, 2.16], ["still", 2.24, 2.48], ["can't", 2.56, 2.72], ["ask", 2.8, 2.96]],
      [["the", 3.04, 3.12], ["price", 3.24, 3.36], ["at", 3.4, 3.44], ["the", 3.52, 3.6], ["shop?", 3.76, 4.12]],
      [["Just", 4.32, 4.48], ["say", 4.56, 4.64], ["this", 4.72, 5.2]],
    ],
    [
      [["It", 0.08, 0.24], ["means,", 0.32, 0.76], ["what's", 0.88, 1.12], ["the", 1.16, 1.2], ["price?", 1.28, 1.92]],
      [["See", 2.16, 2.24], ["how", 2.32, 2.48], ["easy", 2.56, 2.8], ["that", 2.88, 2.96], ["was?", 3.04, 3.48]],
      [["Lahjio", 3.68, 4.16], ["teaches", 4.2, 4.48], ["you", 4.56, 4.64]],
      [["the", 4.72, 4.8], ["Arabic", 4.88, 5.28], ["that", 5.36, 5.44], ["Saudis", 5.52, 6.08], ["really", 6.16, 6.4], ["speak", 6.48, 7.15]],
      [["You", 7.24, 7.28], ["don't", 7.36, 7.44], ["need", 7.52, 7.6], ["to", 7.64, 7.68], ["read", 7.76, 7.92], ["Arabic", 8, 8.32], ["letters,", 8.4, 8.88]],
      [["and", 8.96, 9.04], ["every", 9.12, 9.44], ["word", 9.52, 9.76], ["has", 9.84, 10], ["audio", 10.08, 10.75]],
    ],
    [
      [["Just", 0.08, 0.32], ["five", 0.4, 0.64], ["minutes", 0.72, 0.96], ["a", 1, 1.04], ["day", 1.12, 1.64]],
      [["Learn", 1.84, 2], ["what", 2.08, 2.24], ["to", 2.28, 2.32], ["say", 2.4, 2.48]],
      [["at", 2.56, 2.64], ["the", 2.68, 2.72], ["shop,", 2.8, 3.28], ["in", 3.32, 3.36], ["the", 3.44, 3.48], ["taxi,", 3.52, 4.16]],
      [["and", 4.24, 4.32], ["at", 4.4, 4.48], ["work", 4.56, 5.08]],
      [["Go", 5.28, 5.36], ["to", 5.44, 5.52], ["lahjio.com", 5.68, 6.8]],
      [["and", 6.84, 6.88], ["start", 6.96, 7.2], ["free", 7.28, 7.52], ["today!", 7.6, 8.25]],
    ],
  ],
};

// on-screen graphics; `at` = [line, seconds inside that line]
export const P_UI = {
  bn: {
    hook: ['দোকানে দাম জিজ্ঞেস', 'করতে পারো না?'],
    tr: 'কাম আস-সির?', mean: 'দাম কত?', meanAt: 0.9,
    chips: [['সৌদিদের মুখের আরবি', 5.5], ['আরবি অক্ষর লাগবে না', 8.2], ['প্রতিটা শব্দের অডিও', 9.8]] as [string, number][],
    five: '৫ মিনিট', fiveSub: 'প্রতিদিন',
    places: [['দোকান', 1.76], ['ট্যাক্সি', 2.42], ['কাজ', 3.2]] as [string, number][],
    ctaAt: 5.36, cta: 'ফ্রি শুরু করো', endTitle: 'আজই আরবি বলা শুরু করো',
    stats: ['২৬০০+ শব্দ ও বাক্য', '২৫৭টি লেসন'], ai: 'এআই উপস্থাপক',
  },
  en: {
    hook: ["Can't ask the price", 'in Arabic?'],
    tr: "kam as-si'r?", mean: "What's the price?", meanAt: 0.85,
    chips: [['The Arabic Saudis speak', 4.8], ['No Arabic letters needed', 7.3], ['Audio for every word', 9.1]] as [string, number][],
    five: '5 minutes', fiveSub: 'a day',
    places: [['Shop', 2.8], ['Taxi', 3.52], ['Work', 4.56]] as [string, number][],
    ctaAt: 5.4, cta: 'Start free', endTitle: 'Start speaking Arabic today',
    stats: ['2,600+ words & phrases', '257 lessons'], ai: 'AI presenter',
  },
};
