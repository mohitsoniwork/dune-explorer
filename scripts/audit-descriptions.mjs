import fs from 'fs';

const code = fs.readFileSync('scripts/prerender-routes.mjs', 'utf8');
const matches = [...code.matchAll(/description:\s*'([^']+)'/g)];

console.log('Total descriptions in scripts/prerender-routes.mjs:', matches.length);
let count = 0;
matches.forEach((m, idx) => {
  const desc = m[1];
  if (desc.length > 160 || desc.length < 25) {
    console.log(`[ROUTE ISSUE #${idx+1}] len=${desc.length}: "${desc}"`);
    count++;
  }
});
console.log(`Found ${count} descriptions with length issues (>160 or <25) in prerender-routes.`);

// Also check index.html
const indexHtml = fs.readFileSync('index.html', 'utf8');
const indexMatch = indexHtml.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
if (indexMatch) {
  const desc = indexMatch[1];
  console.log(`index.html meta description len=${desc.length}: "${desc}"`);
  if (desc.length > 160 || desc.length < 25) {
    console.log('  -> ISSUED in index.html!');
  }
}

// Also check all files in src/
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = dir + '/' + file;
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (/\.(jsx?|tsx?)$/.test(file)) {
      results.push(full);
    }
  }
  return results;
}

const srcFiles = walk('src');
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const m = content.match(/description:\s*['"`]([^'"`]+)['"`]/);
  if (m) {
    const desc = m[1].replace(/\s+/g, ' ').trim();
    if (desc.length > 160 || desc.length < 25) {
      console.log(`[SRC ISSUE] ${file} len=${desc.length}: "${desc}"`);
    }
  }
}
