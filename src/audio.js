/* =========================================================================
   ZERO-OVERLAP AUDIO & SFX ENGINE
   - Plays pre-generated MP3s from audioMap.js (with Web Speech fallback)
   - Never overlaps audio streams; stops immediately on phase/slide/lab skip
   - Includes Web Audio API SFX (click, chime/correct, buzz/wrong)
   ========================================================================= */
export const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";
export const MODEL_ID = "eleven_multilingual_v2";

export const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, rate: 1.06, pitch: 1.12 },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, rate: 1.0, pitch: 1.06 },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, rate: 0.98, pitch: 1.04 },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, rate: 0.95, pitch: 1.02 },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, rate: 0.94, pitch: 0.98 },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, rate: 1.0, pitch: 1.0 }
};

export let audioMuted = false;
let ttsVoice = null;
let currentAudioElement = null;
let activePlayResolve = null;
let currentQueue = 0;
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  getAudioContext();
}

export function playSFX(type = 'click') {
  if (audioMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'correct') {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.11, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.24);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(170, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch {}
}

export const playClick = () => playSFX('click');
export const playChime = () => playSFX('correct');
export const playBuzz = () => playSFX('wrong');

function pickVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(v => /female|alice|zira|samantha|victoria|google us english/i.test(v.name)) ||
    voices.find(v => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    ttsVoice = pickVoice();
  };
  ttsVoice = pickVoice();
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

export function preloadSegment(seg) {
  if (!seg || !seg.file || typeof Audio === 'undefined') return;
  const pre = new Audio();
  pre.preload = 'auto';
  pre.src = seg.file;
}

function cleanupCurrentAudio() {
  if (currentAudioElement) {
    try {
      currentAudioElement.onended = null;
      currentAudioElement.onerror = null;
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
      currentAudioElement.removeAttribute('src');
      currentAudioElement.load();
    } catch {}
    currentAudioElement = null;
  }
  if (activePlayResolve) {
    const res = activePlayResolve;
    activePlayResolve = null;
    res();
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

export function stopNarration() {
  currentQueue++;
  cleanupCurrentAudio();
}

function fallbackSpeech(seg, queueId) {
  return new Promise((resolve) => {
    if (
      audioMuted ||
      queueId !== currentQueue ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !seg?.text
    ) {
      return resolve();
    }
    try {
      window.speechSynthesis.cancel();
    } catch {}

    const cfg = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
    const utter = new SpeechSynthesisUtterance(seg.text);
    if (ttsVoice) utter.voice = ttsVoice;
    utter.rate = cfg.rate;
    utter.pitch = cfg.pitch;
    utter.volume = 1;
    activePlayResolve = resolve;

    const done = () => {
      if (activePlayResolve === resolve) activePlayResolve = null;
      resolve();
    };
    utter.onend = done;
    utter.onerror = done;

    if (queueId !== currentQueue || audioMuted) return done();
    window.speechSynthesis.speak(utter);
  });
}

function playSegment(seg, queueId) {
  return new Promise((resolve) => {
    if (audioMuted || queueId !== currentQueue || !seg) {
      return resolve();
    }

    cleanupCurrentAudio();
    if (audioMuted || queueId !== currentQueue) {
      return resolve();
    }

    if (seg.file) {
      const audio = new Audio(seg.file);
      currentAudioElement = audio;
      activePlayResolve = resolve;

      const finish = () => {
        if (currentAudioElement === audio) {
          audio.onended = null;
          audio.onerror = null;
          currentAudioElement = null;
        }
        if (activePlayResolve === resolve) activePlayResolve = null;
        resolve();
      };

      audio.onended = finish;
      audio.onerror = () => {
        if (currentAudioElement === audio) {
          audio.onended = null;
          audio.onerror = null;
          currentAudioElement = null;
        }
        if (activePlayResolve === resolve) activePlayResolve = null;
        if (queueId === currentQueue && !audioMuted) {
          fallbackSpeech(seg, queueId).then(resolve);
        } else {
          resolve();
        }
      };

      audio.play().catch((err) => {
        if (currentAudioElement === audio) {
          audio.onended = null;
          audio.onerror = null;
          currentAudioElement = null;
        }
        if (activePlayResolve === resolve) activePlayResolve = null;
        if (err && err.name === 'NotAllowedError') {
          resolve();
          return;
        }
        if (queueId === currentQueue && !audioMuted) {
          fallbackSpeech(seg, queueId).then(resolve);
        } else {
          resolve();
        }
      });
      return;
    }

    fallbackSpeech(seg, queueId).then(resolve);
  });
}

export async function narrate(segments, autoplay = true) {
  if (!autoplay || audioMuted || !segments) return;
  stopNarration();
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];

  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    const seg = segList[i];
    if (!seg || (!seg.file && !seg.text)) continue;

    if (i + 1 < segList.length) {
      preloadSegment(segList[i + 1]);
    }
    await playSegment(seg, myQueue);
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'celebration' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = text => ({ text, style: 'encouragement' });
