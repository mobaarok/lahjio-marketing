// Pulls the phrases for the job sheets out of the app's own content packs (sibling project, read only):
// node scripts/import-job-phrases.mjs [../lahjio-web/project-files/content-packs] → src/insta/jobsData.json
// "h" = you'll hear, "s" = you say, "k" = words to know. An id comes from the packs; an array is a phrase from our own videos.
import fs from 'node:fs';
const dir = process.argv[2] ?? '../lahjio-web/project-files/content-packs';
const PICK = {
  driver: {h: ['jd-l3-02', 'jd-l3-05', 'jd-l3-07', 'jd-l4-07'], s: ['jd-l3-01', 'jd-l1-03', 'jr-l4-04', 'jd-l4-09']},
  delivery: {h: ['jr-l1-03', 'jr-l1-09', 'jr-l4-01'], s: ['jr-l1-02', 'jr-l2-06', 'jr-l2-08', 'jr-l3-01', 'jr-l3-07']},
  construction: {h: ['jc-l3-01', 'jc-l3-02', 'jc-l4-01', 'jc-l4-03', 'jc-l3-10'], s: [['وين أحط هذا؟', 'ওয়েন আহুত্ত হাযা?', 'wein ahutt hadha?', 'এটা কোথায় রাখব?', 'Where do I put this?'], 'jc-l4-08', ['خلصت الشغل', 'খাল্লাসত আশ-শুগল', 'khallast ash-shughl', 'কাজ শেষ করেছি', "I've finished the work"]]},
  restaurant: {h: ['jf-l3-05', 'jf-l3-06', 'jf-l3-07'], s: ['jf-l2-02', 'jf-l2-01', 'jf-l2-08', 'jf-l2-09', 'jf-l2-10']},
  cleaning: {h: ['jn-l2-02', 'jn-l2-03', 'jn-l2-04', 'jn-l2-05'], s: ['jn-l4-02', 'jn-l4-03', 'jn-l4-06', 'jn-l4-07']},
  security: {h: ['js-l3-04', 'js-l3-08', 'js-l3-09'], s: ['js-l1-01', 'js-l1-02', 'js-l1-03', 'js-l1-06', 'js-l2-02']},
  sales: {h: ['jsl-l2-01', ['فيه خصم؟', 'ফীহ খাসিম?', 'feeh khasim?', 'ডিসকাউন্ট আছে?', 'Is there a discount?'], 'jsl-l4-03'], s: ['jsl-l1-01', 'jsl-l1-05', 'jsl-l1-03', 'jsl-l1-06', 'jsl-l2-07']},
  optical: {k: ['jo-l2-01', 'jo-l1-02', 'jo-l1-05'], s: ['jo-l2-03', 'jo-l2-04', 'jo-l2-05', 'jo-l1-10', 'jo-l4-01']},
  office: {h: ['jt-l2-03', 'jt-l2-01', 'jt-l2-05', 'jt-l2-06', 'jt-l4-03'], s: ['jt-l1-09', 'jt-l4-04', 'jt-l4-08']},
  warehouse: {h: ['jw-l3-03', 'jw-l3-04', 'jw-l2-02', 'jw-l2-06', 'jw-l3-09'], s: ['jw-l3-02', 'jw-l2-04', 'jw-l4-06']},
  mechanic: {h: ['jm-l2-01', 'jm-l2-02', 'jm-l4-01'], s: ['jm-l2-08', 'jm-l2-09', 'jm-l4-06', 'jm-l4-07', 'jm-l4-08']},
  farm: {h: ['ja-l2-04', 'ja-l2-05', 'ja-l3-03', 'ja-l4-02', 'ja-l4-04'], s: ['ja-l2-06', 'ja-l4-05', 'ja-l4-06']},
};
const items = {};
for (const f of fs.readdirSync(dir).filter((x) => /^job-.*\.json$/.test(x))) for (const i of JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8')).items) items[i.id] = i;
// the app writes long vowels with macrons; the images use aa / ee / oo and plain letters
const en = (s) => s.normalize('NFC').replace(/wēn/g, 'wein').replace(/ẓẓ/g, 'ddh').replace(/ẓ/g, 'dh').replace(/ā/g, 'aa').replace(/ī/g, 'ee').replace(/ū/g, 'oo').replace(/ē/g, 'ai').replace(/ō/g, 'o').replace(/[ʿʾ]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\bmaa\b/g, 'ma').replace(/\bmoo\b/g, 'mu').replace('hammaam', 'hammam').replace('wagguf', 'waggif').replace('tfaddal', 'tafaddal');
const bn = (s) => s.replace(/(^| )ওশ(?=[ ?]|$)/g, '$1ওয়েশ').replace('ইনতাদির', 'ইনতাযির').replace(/হাদা(?= |$)/g, 'হাযা').replace('মোইয়া', 'মোয়া');
const row = (x) => {
  if (Array.isArray(x)) return x;
  const i = items[x];
  if (!i) throw new Error('no phrase ' + x);
  return [i.arabic, bn(i.bn_transliteration), en(i.en_transliteration), i.bangla.replace(/ \(.*\)$/, ''), i.english];
};
const out = Object.fromEntries(Object.entries(PICK).map(([job, p]) => [job, Object.fromEntries(Object.entries(p).map(([k, l]) => [k, l.map(row)]))]));
for (const [j, p] of Object.entries(out)) if (Object.values(p).flat().length !== 8) throw new Error(j + ' needs 8 phrases');
fs.writeFileSync('src/insta/jobsData.json', JSON.stringify(out, null, 1).replace(/\[\n\s+("(?:[^\n]*)\n\s+){5}\]/g, (m) => '[' + JSON.parse(m).map((v) => JSON.stringify(v)).join(', ') + ']') + '\n');
for (const [j, p] of Object.entries(out)) for (const [k, l] of Object.entries(p)) for (const r of l) console.log(j, k, r.join(' | '));
