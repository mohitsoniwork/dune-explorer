import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

const MAX_DIMENSION = 1400;
const JPEG_QUALITY = 74;

let totalBefore = 0;
let totalAfter = 0;
let optimizedCount = 0;
let skippedCount = 0;

async function processDirectory(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);
      continue;
    }

    if (!entry.isFile() || !/\.(jpg|jpeg)$/i.test(entry.name)) {
      continue;
    }

    try {
      const stats = await fs.stat(fullPath);
      totalBefore += stats.size;

      // Skip already tiny images under 60 KB
      if (stats.size < 60 * 1024) {
        totalAfter += stats.size;
        skippedCount++;
        continue;
      }

      const inputBuffer = await fs.readFile(fullPath);
      const outputBuffer = await sharp(inputBuffer)
        .rotate()
        .resize({
          width: MAX_DIMENSION,
          height: MAX_DIMENSION,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .jpeg({ quality: JPEG_QUALITY, mozjpeg: true, progressive: true })
        .toBuffer();

      // Only replace if strictly smaller than original
      if (outputBuffer.length < stats.size) {
        await fs.writeFile(fullPath, outputBuffer);
        totalAfter += outputBuffer.length;
        optimizedCount++;
      } else {
        totalAfter += stats.size;
        skippedCount++;
      }
    } catch (err) {
      console.error(`[optimize] Error on ${entry.name}: ${err.message}`);
    }
  }
}

async function run() {
  console.log(`Optimizing JPEGs in ${IMAGES_DIR} (max ${MAX_DIMENSION}px, mozjpeg q=${JPEG_QUALITY})...`);
  await processDirectory(IMAGES_DIR);
  const beforeMB = (totalBefore / (1024 * 1024)).toFixed(2);
  const afterMB = (totalAfter / (1024 * 1024)).toFixed(2);
  const savedMB = ((totalBefore - totalAfter) / (1024 * 1024)).toFixed(2);
  const pct = totalBefore > 0 ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1) : '0.0';
  console.log(`Optimized ${optimizedCount} files (skipped ${skippedCount}).`);
  console.log(`JPEG total: ${beforeMB} MB -> ${afterMB} MB (saved ${savedMB} MB, -${pct}%).`);
}

run();
