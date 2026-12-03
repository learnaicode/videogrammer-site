// Pull the latest site from GitHub into this Bolt project. No AI, no credits.
// In Bolt: Code view, Terminal, run `node sync.mjs`, then Publish, Update.
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';
import { dirname } from 'path';
import { createHash } from 'crypto';
const R = 'learnaicode/videogrammer-site';
const tree = await (await fetch(`https://api.github.com/repos/${R}/git/trees/main?recursive=1`)).json();
const sha = b => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
let changed = 0, same = 0;
for (const f of tree.tree) {
  if (f.type !== 'blob' || f.path === 'package-lock.json') continue;
  if (existsSync(f.path) && sha(readFileSync(f.path)) === f.sha) { same++; continue; }
  const buf = Buffer.from(await (await fetch(`https://raw.githubusercontent.com/${R}/main/${f.path}?x=${Date.now()}`)).arrayBuffer());
  mkdirSync(dirname(f.path), { recursive: true }); writeFileSync(f.path, buf); changed++; console.log('updated', f.path);
}
console.log(`done: ${changed} updated, ${same} already current`);
