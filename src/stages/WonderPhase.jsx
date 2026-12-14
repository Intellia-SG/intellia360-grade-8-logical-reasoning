import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Lock, Unlock } from 'lucide-react';
import Mascot from '../components/Mascot.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, playClick, playChime } from '../audio.js';

const VAULT_CLUES = [
  { id: 1, title: "Clue 1: Sequence", detail: "2, 6, 12, 20, ?", revealed: "Gap grows +4, +6, +8 → +10 = 30!" },
  { id: 2, title: "Clue 2: Cipher", detail: "A (+3) → ?", revealed: "A(1) + 3 = 4 → D!" },
  { id: 3, title: "Clue 3: Deduction", detail: "Knight never lies", revealed: "Only ONE valid combination exists!" },
];

export function WonderPhase({ muted, wonderVote, onVote, onNext }) {
  const [testedClues, setTestedClues] = useState([false, false, false]);

  useEffect(() => {
    if (!muted) {
      narrate(AUDIO_MAP.wonder_1, true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [muted]);

  const toggleClue = (idx) => {
    playClick();
    setTestedClues(prev => {
      const next = [...prev];
      next[idx] = true;
      if (next.every(Boolean)) playChime();
      return next;
    });
  };

  const allTested = testedClues.every(Boolean);

  return (
    <div className="phase-container wonder-phase">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 1 — WONDER</span>
            <h2>The 3-Clue Vault Mystery</h2>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.92rem', fontWeight: 700 }}>
            Logic Detective Briefing 🧠
          </span>
        </div>

        <div className="wonder-content-grid">
          {/* Interactive Vault Clue Tester */}
          <div className="wonder-visual-panel">
            <div
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(255, 193, 7, 0.16)',
                border: '1px solid #ffd54f',
                color: '#ffd54f',
                fontWeight: 800,
                fontSize: '0.88rem',
              }}
            >
              {allTested ? '🔓 VAULT CODE PROVEN: 30-D-100%' : '🔐 CLICK ALL 3 CLUES TO TEST THE VAULT'}
            </div>

            <div className="w-full flex flex-col gap-2.5 my-1">
              {VAULT_CLUES.map((c, idx) => {
                const open = testedClues[idx];
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleClue(idx)}
                    className="w-full text-left p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3"
                    style={{
                      background: open ? 'rgba(0, 229, 255, 0.14)' : 'rgba(255, 255, 255, 0.06)',
                      borderColor: open ? '#00e5ff' : 'rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    <div>
                      <div className="text-xs font-extrabold uppercase text-amber-300">{c.title}</div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {open ? c.revealed : c.detail}
                      </div>
                    </div>
                    {open ? <Unlock size={18} color="#00e676" /> : <Lock size={18} color="#ffd54f" />}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-bold text-slate-300 text-center">
              {allTested
                ? 'Zero guessing needed — pure deduction locks in the exact code!'
                : `Tested ${testedClues.filter(Boolean).length} / 3 clues`}
            </div>
          </div>

          {/* Speech Bubble + Prediction Vote */}
          <div className="wonder-text-panel">
            <div className="flex items-start gap-3">
              <Mascot mood={allTested ? 'celebrating' : 'curious'} size="medium" />
              <div className="wonder-speech-bubble">
                <p style={{ margin: 0 }}>
                  Imagine a vault with three clues, and only one code opens it. How can Grade 8 thinkers solve mysteries with <strong style={{ color: '#ffd54f' }}>100% certainty</strong> instead of guessing?
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                Cast Your Prediction Before Investigating:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onVote('deduction');
                  }}
                  className={`p-3 rounded-xl border-2 text-left text-sm font-bold cursor-pointer transition ${
                    wonderVote === 'deduction'
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:border-cyan-400/60'
                  }`}
                >
                  <Sparkles size={15} className="inline mr-1.5 text-amber-300" />
                  Patterns + Logic Rules guarantee 100% certainty
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    onVote('guessing');
                  }}
                  className={`p-3 rounded-xl border-2 text-left text-sm font-bold cursor-pointer transition ${
                    wonderVote === 'guessing'
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:border-cyan-400/60'
                  }`}
                >
                  🎲 You still have to guess some clues
                </button>
              </div>
            </div>

            <div className="flex justify-end mt-1">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  playClick();
                  stopNarration();
                  onNext();
                }}
              >
                <span>Explore the Story (10 Panels)</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
