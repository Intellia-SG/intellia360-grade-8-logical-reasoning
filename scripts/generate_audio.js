/**
 * Offline ElevenLabs Audio Generator (Alice — Xb7hH8MSUJpSbSDYk0k2)
 * Usage:
 *   Set ELEVENLABS_API_KEY (or VITE_ELEVENLABS_API_KEY) in .env.local
 *   Run: node scripts/generate_audio.js
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUDIO_MAP } from '../src/audioMap.js';
import { VOICE_ID, MODEL_ID, STYLE_SETTINGS } from '../src/audio.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');

function loadEnvLocal() {
  const envPath = path.join(rootDir, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.+?)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
  }
}

loadEnvLocal();
const apiKey = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;

if (!apiKey) {
  console.error('Missing ELEVENLABS_API_KEY or VITE_ELEVENLABS_API_KEY in environment or .env.local');
  process.exit(1);
}

fs.mkdirSync(audioDir, { recursive: true });

const delay = ms => new Promise(res => setTimeout(res, ms));
const forceRegen = process.argv.includes('--force');

async function generateOne(key, entry, attempt = 1) {
  const outFile = path.join(rootDir, 'public', entry.file.replace(/^\//, ''));
  if (!forceRegen && fs.existsSync(outFile) && fs.statSync(outFile).size > 500) {
    return 'skipped';
  }

  const cfg = STYLE_SETTINGS[entry.style] || STYLE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg'
    },
    body: JSON.stringify({
      text: entry.text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: cfg.stability,
        similarity_boost: cfg.similarity_boost,
        style: cfg.style,
        use_speaker_boost: true
      }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt <= 3) {
      console.warn(`Retrying ${key} after HTTP ${res.status} (attempt ${attempt})...`);
      await delay(1500 * attempt);
      return generateOne(key, entry, attempt + 1);
    }
    throw new Error(`ElevenLabs API error (${res.status}) for ${key}: ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outFile, buf);
  return 'generated';
}

async function run() {
  const entries = Object.entries(AUDIO_MAP);
  let generated = 0;
  let skipped = 0;

  console.log(`Total audio entries: ${entries.length}`);

  for (let i = 0; i < entries.length; i++) {
    const [key, entry] = entries[i];
    const status = await generateOne(key, entry);
    if (status === 'generated') {
      generated++;
      console.log(`[${i + 1}/${entries.length}] Generated ${key} -> ${entry.file}`);
      await delay(250);
    } else {
      skipped++;
    }
  }

  console.log(`Done! Generated: ${generated}, Skipped existing: ${skipped}, Total: ${entries.length}`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
