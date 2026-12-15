import React, { useState } from 'react';
import { OddItemIllustration } from './LabVisuals.jsx';

/* =========================================================================
   STATION 1, ACTIVITY 1: MISSING NUMBER CHALLENGE
   ========================================================================= */
const NUMBER_CHALLENGES = [
  {
    level: "Easy",
    seq: [5, 11, 17, 23, 29],
    gaps: ["+6", "+6", "+6", "+6"],
    answer: 35,
    hint: "Find the difference between every pair of neighbors.",
    explanation: "Each term adds +6! So 29 + 6 = 35."
  },
  {
    level: "Medium",
    seq: [2, 6, 12, 20, 30],
    gaps: ["+4", "+6", "+8", "+10"],
    answer: 42,
    hint: "The gap increases by +2 each step (+4, +6, +8, +10...).",
    explanation: "Growing differences! Next gap is +12, so 30 + 12 = 42."
  },
  {
    level: "Hard",
    seq: [3, 7, 15, 31, 63],
    gaps: ["×2+1", "×2+1", "×2+1", "×2+1"],
    answer: 127,
    hint: "Try doubling each number and adding 1!",
    explanation: "Rule: (previous × 2) + 1. So (63 × 2) + 1 = 127."
  }
];

export function MissingNumberLab() {
  const [round, setRound] = useState(0);
  const [showGaps, setShowGaps] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const item = NUMBER_CHALLENGES[round];

  const selectRound = (idx) => {
    setRound(idx);
    setShowGaps(false);
    setInputVal('');
    setFeedback(null);
    setShowHint(false);
  };

  const checkAnswer = () => {
    const num = Number(inputVal.trim());
    if (inputVal.trim() === '' || Number.isNaN(num)) return;
    if (num === item.answer) {
      setFeedback({ ok: true, text: `Correct! ${item.explanation}` });
    } else {
      setFeedback({ ok: false, text: `Not quite (${num}). Try checking the gap rule!` });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="flex flex-wrap items-center justify-between gap-2 w-full bg-[#14082c] px-3 sm:px-4 py-2 rounded-xl border border-cyan-400/30 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-xs font-extrabold text-slate-300">Challenge:</span>
          {NUMBER_CHALLENGES.map((c, idx) => (
            <button
              key={c.level}
              onClick={() => selectRound(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-black transition cursor-pointer ${
                round === idx ? 'bg-cyan-400 text-slate-950 shadow-md' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {c.level}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowGaps(g => !g)}
          className={`px-3 py-1 rounded-lg text-xs font-black border transition cursor-pointer ${
            showGaps
              ? 'bg-amber-400/20 border-amber-400 text-amber-300'
              : 'bg-white/5 border-white/20 text-slate-300 hover:text-white'
          }`}
        >
          {showGaps ? '👁️ Hide Step Gaps' : '🔎 Reveal Step Gaps'}
        </button>
      </div>

      {/* Sequence Display with Optional Step Arcs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2 w-full">
        {item.seq.map((val, idx) => (
          <React.Fragment key={idx}>
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-[#12072b] border-2 border-cyan-400/60 flex items-center justify-center font-display font-900 text-base sm:text-2xl text-white shadow-lg">
              {val}
            </div>
            {idx < item.seq.length - 1 && (
              <div className="flex flex-col items-center">
                {showGaps && (
                  <span className="text-[10px] sm:text-[11px] font-mono font-black text-amber-300 bg-amber-400/15 px-2 py-0.5 rounded-full mb-1 border border-amber-400/40 fade-in-up">
                    {item.gaps[idx]}
                  </span>
                )}
                <span className="text-cyan-400 font-black text-sm sm:text-base">→</span>
              </div>
            )}
          </React.Fragment>
        ))}
        <span className="text-cyan-400 font-black text-sm sm:text-base">→</span>
        <div
          className={`w-12 sm:w-16 h-11 sm:h-14 px-2 rounded-2xl border-2 flex items-center justify-center font-display font-900 text-lg sm:text-2xl transition-all ${
            feedback?.ok
              ? 'bg-emerald-600/30 border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.5)]'
              : 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_18px_rgba(250,204,21,0.45)]'
          }`}
        >
          {feedback?.ok ? item.answer : '?'}
        </div>
      </div>

      {/* Input & Check Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 w-full shrink-0">
        <input
          type="number"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && checkAnswer()}
          placeholder="Missing number"
          className="bg-[#14082c] border-2 border-cyan-400/70 rounded-xl px-4 py-2 text-white font-display font-900 text-base text-center outline-none focus:border-amber-400 w-40 sm:w-44"
        />
        <button onClick={checkAnswer} className="btn-gold text-sm px-6 py-2">
          Check ✨
        </button>
        <button
          onClick={() => setShowHint(h => !h)}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-900 text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition"
        >
          💡 Hint
        </button>
      </div>

      {showHint && (
        <div className="w-full p-2.5 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold text-center fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {feedback && (
        <div className={`w-full p-3 rounded-2xl text-xs sm:text-sm font-900 text-center fade-in-up flex flex-wrap items-center justify-center gap-3 ${
          feedback.ok
            ? 'bg-emerald-950/90 text-emerald-300 border-2 border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border-2 border-rose-400/60'
        }`}>
          <span>{feedback.text}</span>
          {feedback.ok && round < NUMBER_CHALLENGES.length - 1 && (
            <button
              onClick={() => selectRound(round + 1)}
              className="px-3 py-1 rounded-full bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer hover:brightness-110"
            >
              Try {NUMBER_CHALLENGES[round + 1].level} →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   STATION 1, ACTIVITY 2: CRACK THE SECRET CODE (FULL A–Z CIPHER WHEEL)
   ========================================================================= */
const CIPHER_PUZZLES = [
  { plainSample: "SPARK", shift: 2, targetPlain: "LOGIC", targetCoded: "NQIKE" },
  { plainSample: "BRAIN", shift: 3, targetPlain: "CODE", targetCoded: "FRGH" }
];

const FULL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

function shiftText(str, shift) {
  return str
    .toUpperCase()
    .split('')
    .map(ch => {
      if (ch < 'A' || ch > 'Z') return ch;
      const idx = (ch.charCodeAt(0) - 65 + shift + 26) % 26;
      return String.fromCharCode(65 + idx);
    })
    .join('');
}

export function CrackCodeLab() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [dialShift, setDialShift] = useState(1);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);

  const puzzle = CIPHER_PUZZLES[caseIdx];
  const samplePreview = shiftText(puzzle.plainSample, dialShift);
  const isMatchedShift = dialShift === puzzle.shift;
  const highlightSet = new Set(puzzle.targetPlain.split(''));

  const checkCode = () => {
    const cleaned = answer.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === puzzle.targetCoded) {
      setFeedback({
        ok: true,
        text: `🔓 Vault Decoded! Every letter shifts +${puzzle.shift}, turning "${puzzle.targetPlain}" into "${puzzle.targetCoded}".`
      });
    } else {
      setFeedback({
        ok: false,
        text: `Not quite! Align the Shift Dial until "${puzzle.plainSample}" matches "${shiftText(puzzle.plainSample, puzzle.shift)}", then read the highlighted letters for "${puzzle.targetPlain}".`
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30">
        <div className="flex items-center gap-2">
          {CIPHER_PUZZLES.map((p, idx) => (
            <button
              key={p.plainSample}
              onClick={() => { setCaseIdx(idx); setAnswer(''); setFeedback(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-black cursor-pointer transition ${
                caseIdx === idx ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
              }`}
            >
              Mission {idx + 1}
            </button>
          ))}
        </div>
        <div className="text-xs sm:text-sm font-mono font-bold text-amber-300">
          Clue: "{puzzle.plainSample}" ⇒ "{shiftText(puzzle.plainSample, puzzle.shift)}"
        </div>
      </div>

      {/* Full A-Z Interactive Shift Dial */}
      <div className="w-full bg-[#12072b] border border-purple-400/40 rounded-2xl p-3 flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDialShift(s => Math.max(0, s - 1))}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-black text-base cursor-pointer"
          >
            −
          </button>
          <span className="font-display font-900 text-sm sm:text-base text-cyan-300">
            Test Cipher Shift: <span className="text-amber-300">+{dialShift}</span>
          </span>
          <button
            onClick={() => setDialShift(s => Math.min(8, s + 1))}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-black text-base cursor-pointer"
          >
            +
          </button>
        </div>

        {/* Full 26-letter Wheel Mapping (2 rows of 13) */}
        <div className="w-full overflow-x-auto custom-scroll pb-1">
          <div className="grid grid-cols-13 gap-1 w-full min-w-[340px]" style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}>
            {FULL_ALPHABET.map(ch => {
              const isTargetLetter = highlightSet.has(ch);
              return (
                <div
                  key={ch}
                  className={`rounded-md py-0.5 text-center font-mono text-[10px] sm:text-[11px] border ${
                    isTargetLetter
                      ? 'bg-amber-400/15 border-amber-400/60'
                      : 'bg-[#1e1342] border-white/10'
                  }`}
                >
                  <div className={isTargetLetter ? 'text-amber-200 font-black' : 'text-slate-300 font-bold'}>{ch}</div>
                  <div className="text-cyan-300 font-black">{shiftText(ch, dialShift)}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`text-xs font-mono font-bold px-3.5 py-1 rounded-full border ${
          isMatchedShift
            ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
            : 'bg-purple-950/70 border-purple-400/30 text-slate-200'
        }`}>
          Dial Output for "{puzzle.plainSample}": {samplePreview} {isMatchedShift ? '✓ Shift Matched!' : ''}
        </div>
      </div>

      {/* Encode Target Input */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
        <span className="text-xs sm:text-sm font-extrabold text-white">
          Encode <span className="text-amber-300 font-mono">"{puzzle.targetPlain}"</span>:
        </span>
        <input
          type="text"
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && checkCode()}
          placeholder="Type coded word"
          className="bg-[#14082c] border-2 border-cyan-400/70 rounded-xl px-3.5 py-1.5 text-white font-mono font-black text-sm sm:text-base uppercase text-center outline-none focus:border-amber-400 w-40"
        />
        <button onClick={checkCode} className="btn-gold text-xs sm:text-sm px-5 py-2">
          Crack Code 🔐
        </button>
      </div>

      {feedback && (
        <div className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          feedback.ok
            ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
        }`}>
          {feedback.text}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   STATION 1, ACTIVITY 3: FIND THE ODD ONE OUT (VISUAL ITEMS + LOGIC ROUNDS)
   ========================================================================= */
const ODD_ROUNDS = [
  {
    title: "Round 1 (Visual): Select the Odd Object",
    isVisual: true,
    items: [
      { id: "telescope", label: "Telescope", tag: "Science Tool" },
      { id: "microscope", label: "Microscope", tag: "Science Tool" },
      { id: "guitar", label: "Guitar", tag: "Music Instrument" },
      { id: "compass", label: "Compass", tag: "Science / Nav Tool" }
    ],
    oddIdx: 2,
    explanation: "Telescope, Microscope, and Compass are scientific/navigation instruments. The Guitar is a musical instrument!"
  },
  {
    title: "Round 2 (Easy): Number Property",
    isVisual: false,
    items: [
      { label: "16", tag: "4²" },
      { label: "25", tag: "5²" },
      { label: "36", tag: "6²" },
      { label: "48", tag: "Not a square" }
    ],
    oddIdx: 3,
    explanation: "16, 25, and 36 are perfect squares (4², 5², 6²). 48 is not a perfect square!"
  },
  {
    title: "Round 3 (Medium): Letter Jumps",
    isVisual: false,
    items: [
      { label: "ACE", tag: "+2, +2" },
      { label: "BDF", tag: "+2, +2" },
      { label: "CEG", tag: "+2, +2" },
      { label: "DFG", tag: "+2, +1" }
    ],
    oddIdx: 3,
    explanation: "ACE, BDF, and CEG each step +2 between every letter; DFG steps +2 then +1."
  },
  {
    title: "Round 4 (Hard): Number Pairs",
    isVisual: false,
    items: [
      { label: "3 : 27", tag: "3³" },
      { label: "4 : 64", tag: "4³" },
      { label: "5 : 100", tag: "5² × 4" },
      { label: "2 : 8", tag: "2³" }
    ],
    oddIdx: 2,
    explanation: "Three pairs follow n : n³ (2³=8, 3³=27, 4³=64). 5³ is 125, not 100!"
  }
];

export function OddOneOutLab() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState(null);

  const round = ODD_ROUNDS[roundIdx];
  const isCorrect = picked === round.oddIdx;

  return (
    <div className="flex flex-col items-center gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30">
        <span className="text-xs sm:text-sm font-black text-amber-300">{round.title}</span>
        <div className="flex gap-1.5">
          {ODD_ROUNDS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setRoundIdx(i); setPicked(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-black cursor-pointer ${
                roundIdx === i ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
              }`}
            >
              R{i + 1}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs sm:text-base font-extrabold text-slate-200 text-center">
        Select the ONE item that breaks the shared category or rule of the other three:
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
        {round.items.map((card, idx) => {
          const selected = picked === idx;
          const revealTags = picked != null && isCorrect;
          let style = "bg-[#14082c] border-purple-400/40 text-white hover:border-cyan-400 hover:scale-[1.03]";
          if (selected) {
            style = idx === round.oddIdx
              ? "bg-emerald-600/90 border-emerald-300 text-white shadow-[0_0_20px_rgba(52,211,153,0.6)] scale-[1.03]"
              : "bg-rose-600/90 border-rose-300 text-white animate-shake";
          } else if (revealTags) {
            style = "bg-cyan-950/70 border-cyan-400/60 text-cyan-100";
          }

          return (
            <button
              key={card.label}
              onClick={() => setPicked(idx)}
              className={`p-3 sm:p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all min-h-[104px] ${style}`}
            >
              {round.isVisual && <OddItemIllustration id={card.id} size={50} />}
              <span className={`font-display font-900 ${round.isVisual ? 'text-sm sm:text-base' : 'text-xl sm:text-2xl'}`}>
                {card.label}
              </span>
              {revealTags && (
                <span className="text-[11px] font-mono font-bold bg-black/30 px-2.5 py-0.5 rounded-full">
                  {card.tag}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {picked != null && (
        <div className={`w-full p-3 rounded-2xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          isCorrect
            ? 'bg-emerald-950/90 text-emerald-300 border-2 border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border-2 border-rose-400/60'
        }`}>
          {isCorrect ? `💎 Correct! ${round.explanation}` : "Not quite! Look closely at what three items share in common."}
        </div>
      )}
    </div>
  );
}
