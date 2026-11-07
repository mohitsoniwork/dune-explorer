import fs from 'fs';
import path from 'path';
import { imageManifest } from '../src/data/imageManifest.js';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.git') && !full.includes('dist')) {
        results = results.concat(walk(full));
      }
    } else if (/\.(jsx?|tsx?|json|css|html)$/.test(file)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Audit imageManifest specifically
console.log('=== AUDITING IMAGE MANIFEST ===');
let manifestMissing = 0;
for (const [city, imgs] of Object.entries(imageManifest)) {
  for (const img of imgs) {
    const decoded = decodeURIComponent(img.replace(/^\//, ''));
    const diskPath = path.join(process.cwd(), 'public', decoded);
    if (!fs.existsSync(diskPath)) {
      console.log(`[MANIFEST BROKEN] City: ${city} -> ${img} (Decoded: ${decoded})`);
      manifestMissing++;
    }
  }
}
console.log(`Manifest check done: ${manifestMissing} broken images.`);

// 2. Audit all literal strings in src/
console.log('\n=== AUDITING ALL SOURCE FILES IN src/ ===');
const files = walk('src');
// Match "/images/..." or "images/..."
const imageRegex = /["'`]((\/?images\/[^"'`?#\s\\]+\.(?:webp|jpg|jpeg|png|svg|avif)))["'`]/gi;
const missing = new Map();

for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  let match;
  while ((match = imageRegex.exec(content)) !== null) {
    const rawImg = match[1];
    const decoded = decodeURIComponent(rawImg.replace(/^\//, ''));
    const diskPath = path.join(process.cwd(), 'public', decoded);
    if (!fs.existsSync(diskPath)) {
      if (!missing.has(rawImg)) missing.set(rawImg, new Set());
      missing.get(rawImg).add(path.relative(process.cwd(), f));
    }
  }
}

console.log(`Total missing images in source files: ${missing.size}`);
for (const [img, refFiles] of missing.entries()) {
  console.log(`BROKEN: ${img}`);
  console.log(`  Referenced in: ${Array.from(refFiles).join(', ')}`);
}
