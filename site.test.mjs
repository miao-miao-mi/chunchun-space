import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('./site.js', import.meta.url), 'utf8');
assert.match(html, /<title>Chunchun’s Space<\/title>/);
for (const page of ['首页/index.html', 'it’s me/index.html', 'my honors/index.html', 'my works/index.html', 'contact me/index.html']) assert.match(html, new RegExp(page.replace(/[.?]/g, '\\$&')));
assert.match(js, /fitFrame/);
assert.match(js, /chunchun:resize/);
assert.match(js, /if \(frame\) frame\.style\.height/);
