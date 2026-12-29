// Loads the brand fonts from public/fonts/ (copies of the Google Fonts files, OFL licence) instead of
// fonts.gstatic.com, so renders work offline and in sandboxes. Same families, weights and unicode ranges
// as @remotion/google-fonts. To add a weight/subset: download it into public/fonts/<Family>-<weight>-<subset>.woff2.
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';
import {getInfo as bnInfo} from '@remotion/google-fonts/HindSiliguri';
import {getInfo as arInfo} from '@remotion/google-fonts/NotoNaskhArabic';

type Info = {fontFamily: string; unicodeRanges: Record<string, string>};

// Retries, then stops the render: a video must never be finished with a fallback font.
const loadFace = (family: string, file: string, weight: string, unicodeRange: string) => {
  const handle = delayRender(`font ${file}`);
  const attempt = async () => {
    for (let n = 1; ; n++) {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)}) format('woff2')`, {weight, style: 'normal', unicodeRange});
      try {
        document.fonts.add(await face.load());
        return;
      } catch (e) {
        if (n === 5) throw new Error(`Font ${file} failed to load: ${e}`);
        await new Promise((r) => setTimeout(r, 300 * n));
      }
    }
  };
  attempt().then(() => continueRender(handle), cancelRender);
};

const load = (info: Info, file: string, weights: string[], subsets: string[]) => {
  if (typeof document !== 'undefined')
    for (const w of weights) for (const s of subsets) loadFace(info.fontFamily, `${file}-${w}-${s}`, w, info.unicodeRanges[s]);
  return info.fontFamily;
};

// Latin text + digits: Bricolage Grotesque (variable), same as the lahjio.com headings. Bengali falls through to Hind Siliguri.
const BRIC = 'Bricolage Grotesque';
if (typeof document !== 'undefined') {
  loadFace(BRIC, 'BricolageGrotesque-var-latin', '200 800', 'U+0-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215');
  loadFace(BRIC, 'BricolageGrotesque-var-latin-ext', '200 800', 'U+100-130, U+132-151, U+154-2BA, U+2BD-2C5, U+2C7-2CC, U+1E00-1E9F, U+1EF2-1EFF');
}

const HIND = load(bnInfo(), 'HindSiliguri', ['400', '500', '600', '700'], ['bengali', 'latin']);
export const FBN = `"${BRIC}", "${HIND}"`;
export const FAR = load(arInfo(), 'NotoNaskhArabic', ['400', '600', '700'], ['arabic']);
