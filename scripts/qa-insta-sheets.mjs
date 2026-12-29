// Tile out/qa/instagram previews into review sheets → out/qa/sheets/ig-<lang>-<n>.png (32 per sheet)
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const chrome = fs.globSync('node_modules/.remotion/**/chrome-headless-shell.exe')[0];
fs.mkdirSync('out/qa/sheets', {recursive: true});
for (const lang of ['bangla', 'english']) {
  const files = fs.globSync(`out/qa/instagram/${lang}/**/*.png`).sort();
  for (let i = 0; i * 32 < files.length; i++) {
    const html = path.resolve(`out/qa/sheets/_ig-${lang}-${i}.html`);
    fs.writeFileSync(html, `<meta charset=utf8><body style="margin:0;background:#888;font:11px Arial;display:grid;gap:6px;grid-template-columns:repeat(8,232px)">${files.slice(i * 32, i * 32 + 32).map((f) => `<div style="background:#ddd"><img style="width:232px;height:290px;object-fit:contain;display:block" src="file:///${path.resolve(f).replaceAll('\\', '/')}">${path.relative(`out/qa/instagram/${lang}`, f)}</div>`).join('')}`);
    execFileSync(chrome, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1900,1250', `--screenshot=${path.resolve(`out/qa/sheets/ig-${lang}-${i}.png`)}`, 'file:///' + html.replaceAll('\\', '/')], {stdio: 'ignore'});
  }
}
