#!/bin/sh
# Preview sheets of the viral image posts: sh scripts/qa-viral-images.sh [id-regex]  → out/qa/sheets/_v-{bangla,english}.png (4 per row)
export BUNDLE="$(cygpath -m "$TEMP")/lahjio-insta"
rm -rf out/qa/instagram/*/07-viral
npx remotion bundle src/insta/root.tsx --out-dir "$BUNDLE" >/dev/null 2>&1
node scripts/render-insta.mjs "${1:-07-viral}" 0.45 2>/dev/null
R="$(pwd -W)/out/qa"; CH=$(ls node_modules/.remotion/chrome-headless-shell/win64/*/chrome-headless-shell.exe)
mkdir -p out/qa/sheets
for l in bangla english; do
  (echo "<body style='margin:0;background:#888;display:grid;gap:6px;grid-template-columns:repeat(4,470px)'>"; for f in out/qa/instagram/$l/07-viral/*.png; do echo "<img width=470 src='../instagram/$l/07-viral/$(basename $f)'>"; done) > out/qa/sheets/_v-$l.html
  "$CH" --headless --hide-scrollbars --allow-file-access-from-files --window-size=1898,1182 --screenshot="$R/sheets/_v-$l.png" "file:///$R/sheets/_v-$l.html" 2>/dev/null
done
