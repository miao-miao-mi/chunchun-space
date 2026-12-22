import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const pages = ['首页', 'it’s me', 'my honors', 'my works', 'contact me', '菜单栏'];
for (const page of pages) {
  const html = await readFile(new URL(`./${page}/index.html`, import.meta.url), 'utf8');
  assert.match(html, /src="\.\.\/背景\/index\.html"/);
}

await access(new URL('./背景/assets/floating-whale.png', import.meta.url));
await access(new URL('./背景/ocean/index.html', import.meta.url));
