// Data for the realistic AI presenter video (Presenter.tsx). Word timings come from ElevenLabs (seconds inside each line).
// Only BN is made. The EN text is a draft: an English version needs a male voice, new P_LEN / P_WORDS timings and a new HeyGen render.
export type PLang = 'bn' | 'en';
export type W = [text: string, start: number, end: number];

// One voice track per language: line 1 | 2.2 s pause (Saudi clip plays) | line 2 | 0.25 s | line 3 | 0.6 s
export const P_LEN: Record<PLang, [number, number, number]> = {bn: [5.486, 11.546, 8.046], en: [5.407, 11.233, 8.438]};
export const P_GAP = 2.2;
export const lineAt = (l: PLang) => {
  const [a, b] = P_LEN[l];
  return [0, a + P_GAP, a + P_GAP + b + 0.25];
};
export const P_TALK = 28; // presenter clip length (HeyGen render, first 28.00 s)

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
      [['You', 0.16, 0.24], ['live', 0.32, 0.4], ['in', 0.48, 0.56], ['Saudi', 0.64, 0.88], ['Arabia,', 0.96, 1.64]],
      [['but', 1.76, 1.92], ['you', 2, 2.16], ['still', 2.24, 2.48], ["can't", 2.56, 2.72], ['ask', 2.8, 2.96]],
      [['the', 3.04, 3.12], ['price', 3.24, 3.36], ['at', 3.44, 3.52], ['the', 3.56, 3.6], ['shop?', 3.68, 4.24]],
      [['Just', 4.4, 4.56], ['say', 4.64, 4.8], ['this', 4.88, 5.4]],
    ],
    [
      [['It', 0.12, 0.16], ['means,', 0.24, 0.76], ["what's", 0.88, 1.08], ['the', 1.12, 1.16], ['price?', 1.2, 1.96]],
      [['See', 2.24, 2.4], ['how', 2.52, 2.64], ['easy', 2.72, 2.96], ['that', 3.04, 3.12], ['was?', 3.32, 3.76]],
      [['Lahjio', 4, 4.48], ['teaches', 4.56, 4.88], ['you', 4.92, 4.96]],
      [['the', 5.04, 5.12], ['Arabic', 5.2, 5.6], ['that', 5.68, 5.76], ['Saudis', 5.84, 6.32], ['really', 6.4, 6.72], ['speak', 6.76, 7.5]],
      [['You', 7.6, 7.68], ["don't", 7.72, 7.84], ['need', 7.92, 8], ['to', 8.04, 8.08], ['read', 8.16, 8.32], ['Arabic', 8.36, 8.64], ['letters,', 8.72, 9.28]],
      [['and', 9.4, 9.52], ['every', 9.6, 9.92], ['word', 10, 10.24], ['has', 10.36, 10.48], ['audio', 10.56, 11.2]],
    ],
    [
      [['Just', 0.08, 0.32], ['five', 0.48, 0.72], ['minutes', 0.8, 1.04], ['a', 1.08, 1.12], ['day', 1.2, 1.76]],
      [['Learn', 2, 2.16], ['what', 2.24, 2.32], ['to', 2.4, 2.48], ['say', 2.56, 2.64]],
      [['at', 2.72, 2.8], ['the', 2.85, 2.9], ['shop,', 2.96, 3.44], ['in', 3.52, 3.6], ['the', 3.64, 3.68], ['taxi,', 3.76, 4.4]],
      [['and', 4.48, 4.56], ['at', 4.6, 4.64], ['work', 4.72, 5.4]],
      [['Go', 5.48, 5.52], ['to', 5.6, 5.76], ['lahjio.com', 5.84, 7.04]],
      [['and', 7.08, 7.12], ['start', 7.2, 7.44], ['free', 7.52, 7.76], ['today!', 7.84, 8.4]],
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
    chips: [['The Arabic Saudis speak', 5.1], ['No Arabic letters needed', 7.7], ['Audio for every word', 9.6]] as [string, number][],
    five: '5 minutes', fiveSub: 'a day',
    places: [['Shop', 2.96], ['Taxi', 3.76], ['Work', 4.72]] as [string, number][],
    ctaAt: 5.6, cta: 'Start free', endTitle: 'Start speaking Arabic today',
    stats: ['2,600+ words & phrases', '257 lessons'], ai: 'AI presenter',
  },
};
