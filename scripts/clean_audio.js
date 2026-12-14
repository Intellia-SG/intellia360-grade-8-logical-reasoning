/**
 * Removes orphaned .mp3 files in public/assets/audio not referenced in src/audioMap.js
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUDIO_MAP } from '../src/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');

if (!fs.existsSync(audioDir)) {
  console.log('No public/assets/audio directory present. Nothing to clean.');
  process.exit(0);
}

const activeFiles = new Set(
  Object.values(AUDIO_MAP).map(e => path.basename(e.file))
);

let removed = 0;
for (const file of fs.readdirSync(audioDir)) {
  if (file.endsWith('.mp3') && !activeFiles.has(file)) {
    fs.unlinkSync(path.join(audioDir, file));
    console.log(`Removed orphaned audio: ${file}`);
    removed++;
  }
}

console.log(`Cleanup complete. Removed ${removed} file(s).`);
