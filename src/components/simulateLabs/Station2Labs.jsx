import React, { useState } from 'react';
import { AnimePortrait } from './LabVisuals.jsx';

/* =========================================================================
   STATION 2, ACTIVITY 1: DIRECTION DETECTIVE (INTERACTIVE SVG COMPASS GRID)
   ========================================================================= */
const COMPASS_CASES = [
  {
    name: "Case 1: The Right-Triangle Shortcut",
    clues: [
      { label: "Start at Origin (0, 0) facing North", x: 0, y: 0, dir: "N" },
      { label: "Walk 3 units North → (0, 3)", x: 0, y: 3, dir: "N" },
      { label: "Turn 90° Right (East) & walk 4 units → (4, 3)", x: 4, y: 3, dir: "E" }
    ],
    question: "What is the shortest straight-line distance from Start (0,0) to (4,3)?",
    options: ["7 units", "5 units", "4 units", "6 units"],
    correct: 1,
    explanation: "3 units North and 4 units East form a 90° triangle: √(3² + 4²) = √25 = 5 units!"
  },
  {
    name: "Case 2: Turns & Final Facing",
    clues: [
      { label: "Start at (0, 0) facing East", x: 0, y: 0, dir: "E" },
      { label: "Walk 3 units East → (3, 0)", x: 3, y: 0, dir: "E" },
      { label: "Turn 90° Left (North) & walk 2 units → (3, 2)", x: 3, y: 2, dir: "N" },
      { label: "Turn 90° Left again → Facing West!", x: 3, y: 2, dir: "W" }
    ],
    question: "After turning 90° Left twice from East, which direction is Nova facing?",
    options: ["North", "South", "West", "East"],
    correct: 2,
    explanation: "East → 90° Left = North → 90° Left = West!"
  }
];

const DIR_ARROWS = { N: "↑", E: "→", S: "↓", W: "←" };

export function DirectionDetectiveLab() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState(null);

  const cur = COMPASS_CASES[caseIdx];
  const visiblePoints = cur.clues.slice(0, stepIdx + 1);
  const currentPos = cur.clues[stepIdx];

  const toSvg = (x, y) => ({
    sx: 45 + x * 32,
    sy: 145 - y * 32
  });

  const switchCase = (idx) => {
    setCaseIdx(idx);
    setStepIdx(0);
    setPicked(null);
  };

  return (
    <div className="flex flex-col items-center gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30">
        <div className="flex gap-2">
          {COMPASS_CASES.map((c, idx) => (
            <button
              key={c.name}
              onClick={() => switchCase(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-black cursor-pointer ${
                caseIdx === idx ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
              }`}
            >
              Case {idx + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setStepIdx(0)}
            className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 text-xs font-black cursor-pointer hover:bg-white/20"
          >
            ↺ Reset
          </button>
          <button
            onClick={() => setStepIdx(s => Math.max(0, s - 1))}
            disabled={stepIdx === 0}
            className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs font-black disabled:opacity-30 cursor-pointer"
          >
            ◀ Step
          </button>
          <button
            onClick={() => setStepIdx(s => Math.min(cur.clues.length - 1, s + 1))}
            disabled={stepIdx === cur.clues.length - 1}
            className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-black disabled:opacity-40 cursor-pointer"
          >
            Trace Next ▶
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 w-full items-center">
        <div className="sm:col-span-6 flex justify-center">
          <svg width="240" height="175" viewBox="0 0 240 175" className="bg-[#12072b] rounded-2xl border border-purple-400/40 shadow-inner">
            {[0, 1, 2, 3, 4, 5].map(g => (
              <React.Fragment key={g}>
                <line x1={45 + g * 32} y1="15" x2={45 + g * 32} y2="155" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="30" y1={145 - g * 32} x2="215" y2={145 - g * 32} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </React.Fragment>
            ))}
            <text x="215" y="24" fill="#38bdf8" fontSize="11" fontWeight="900" textAnchor="end">N ↑</text>

            {visiblePoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={visiblePoints.map(p => {
                  const { sx, sy } = toSvg(p.x, p.y);
                  return `${sx},${sy}`;
                }).join(' ')}
              />
            )}

            {caseIdx === 0 && stepIdx === cur.clues.length - 1 && (
              <line
                x1={toSvg(0, 0).sx}
                y1={toSvg(0, 0).sy}
                x2={toSvg(4, 3).sx}
                y2={toSvg(4, 3).sy}
                stroke="#facc15"
                strokeWidth="3"
                strokeDasharray="5 4"
              />
            )}

            <circle cx={toSvg(0, 0).sx} cy={toSvg(0, 0).sy} r="5.5" fill="#4ade80" />
            <circle
              cx={toSvg(currentPos.x, currentPos.y).sx}
              cy={toSvg(currentPos.x, currentPos.y).sy}
              r="8.5"
              fill="#facc15"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvg(currentPos.x, currentPos.y).sx}
              y={toSvg(currentPos.x, currentPos.y).sy - 13}
              fill="#facc15"
              fontSize="11"
              fontWeight="900"
              textAnchor="middle"
            >
              Facing {currentPos.dir} {DIR_ARROWS[currentPos.dir]}
            </text>
          </svg>
        </div>

        <div className="sm:col-span-6 flex flex-col gap-2 text-left">
          <div className="bg-[#14082c] border border-purple-400/30 rounded-xl p-2.5 text-xs font-extrabold text-cyan-200">
            Step {stepIdx + 1}/{cur.clues.length}: {currentPos.label}
          </div>
          <p className="text-xs sm:text-sm font-900 text-white">{cur.question}</p>
          <div className="grid grid-cols-2 gap-2">
            {cur.options.map((opt, idx) => (
              <button
                key={opt}
                onClick={() => setPicked(idx)}
                className={`py-2 px-3 rounded-xl text-xs font-black border-2 cursor-pointer transition ${
                  picked === idx
                    ? idx === cur.correct
                      ? 'bg-emerald-600 border-emerald-300 text-white'
                      : 'bg-rose-600 border-rose-300 text-white'
                    : 'bg-[#14082c] border-purple-400/30 text-white hover:border-cyan-400'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {picked != null && (
        <div className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          picked === cur.correct
            ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
        }`}>
          {picked === cur.correct ? `🧭 Correct! ${cur.explanation}` : `Not quite — ${cur.explanation}`}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   STATION 2, ACTIVITY 2: FAMILY RELATIONSHIP PUZZLE
   ========================================================================= */
const FAMILY_CASES = [
  {
    clue: "Meera is the mother of Rohan. Vikram is Meera's only brother. Tara is Vikram's daughter.",
    question: "How is Tara related to Rohan?",
    options: ["Sister", "Cousin", "Aunt", "Niece"],
    correct: 1,
    explanation: "Vikram is Rohan's maternal uncle. The daughter of your uncle is your cousin!"
  },
  {
    clue: "Arjun is the father of Kavya. Kavya is the sister of Dev. Maya is Arjun's mother.",
    question: "How is Maya related to Dev?",
    options: ["Mother", "Aunt", "Grandmother", "Sister"],
    correct: 2,
    explanation: "Arjun is Dev's father (since Kavya and Dev are siblings), and Maya is Arjun's mother—making Maya Dev's grandmother!"
  }
];

export function FamilyPuzzleLab() {
  const [idx, setIdx] = useState(0);
  const [showTree, setShowTree] = useState(true);
  const [picked, setPicked] = useState(null);

  const cur = FAMILY_CASES[idx];

  return (
    <div className="flex flex-col items-center gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30">
        <div className="flex gap-2">
          {FAMILY_CASES.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIdx(i); setPicked(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-black cursor-pointer ${
                idx === i ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
              }`}
            >
              Family Tree {i + 1}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowTree(t => !t)}
          className="px-3 py-1 rounded-lg text-xs font-black bg-purple-900/70 border border-purple-400/40 text-purple-200 cursor-pointer"
        >
          {showTree ? 'Hide Visual Tree' : 'Show Visual Tree'}
        </button>
      </div>

      <p className="text-xs sm:text-sm font-extrabold text-slate-100 bg-[#14082c]/80 px-4 py-2 rounded-xl border border-white/10 w-full text-center">
        Clue: {cur.clue}
      </p>

      {showTree && (
        <div className="w-full bg-[#12072b] rounded-2xl border border-purple-400/35 p-3 flex flex-col items-center gap-2">
          {idx === 0 ? (
            <>
              <div className="flex items-center justify-center gap-4 sm:gap-8">
                <div className="flex items-center gap-2 bg-[#1e1342] border border-purple-400 rounded-xl px-3 py-1.5">
                  <AnimePortrait name="Maya" size={28} />
                  <span className="text-xs font-black text-white">Meera</span>
                </div>
                <span className="text-xs font-black text-cyan-300">↔ Siblings ↔</span>
                <div className="flex items-center gap-2 bg-[#1e1342] border border-purple-400 rounded-xl px-3 py-1.5">
                  <AnimePortrait name="Liam" size={28} />
                  <span className="text-xs font-black text-white">Vikram</span>
                </div>
              </div>
              <div className="flex items-center justify-around w-full max-w-xs text-amber-300 text-xs font-black">
                <span>↓ Child</span>
                <span>↓ Child</span>
              </div>
              <div className="flex items-center justify-center gap-10 sm:gap-16">
                <div className="flex items-center gap-2 bg-[#1e1342] border-2 border-amber-400 rounded-xl px-3 py-1.5">
                  <AnimePortrait name="Noah" size={28} />
                  <span className="text-xs font-black text-amber-200">Rohan</span>
                </div>
                <div className="flex items-center gap-2 bg-[#1e1342] border-2 border-emerald-400 rounded-xl px-3 py-1.5">
                  <AnimePortrait name="Zara" size={28} />
                  <span className="text-xs font-black text-emerald-200">Tara</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 bg-[#1e1342] border-2 border-emerald-400 rounded-xl px-3 py-1">
                <AnimePortrait name="Maya" size={26} />
                <span className="text-xs font-black text-emerald-200">Maya (Gen 1)</span>
              </div>
              <span className="text-amber-300 text-xs font-black leading-none">↓</span>
              <div className="flex items-center gap-2 bg-[#1e1342] border border-purple-400 rounded-xl px-3 py-1">
                <AnimePortrait name="Aarav" size={26} />
                <span className="text-xs font-black text-white">Arjun (Gen 2)</span>
              </div>
              <span className="text-amber-300 text-xs font-black leading-none">↙ ↘</span>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-[#1e1342] border border-cyan-400 rounded-xl px-3 py-1">
                  <AnimePortrait name="Zara" size={26} />
                  <span className="text-xs font-black text-cyan-200">Kavya</span>
                </div>
                <div className="flex items-center gap-2 bg-[#1e1342] border-2 border-amber-400 rounded-xl px-3 py-1">
                  <AnimePortrait name="Ethan" size={26} />
                  <span className="text-xs font-black text-amber-200">Dev</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <div className="w-full flex flex-col items-center gap-2">
        <p className="text-sm font-black text-amber-300">{cur.question}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
          {cur.options.map((opt, i) => (
            <button
              key={opt}
              onClick={() => setPicked(i)}
              className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition ${
                picked === i
                  ? i === cur.correct
                    ? 'bg-emerald-600 border-emerald-300 text-white'
                    : 'bg-rose-600 border-rose-300 text-white'
                  : 'bg-[#14082c] border-purple-400/35 text-white hover:border-cyan-400'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {picked != null && (
        <div className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          picked === cur.correct
            ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
        }`}>
          {picked === cur.correct ? `🌳 Correct! ${cur.explanation}` : `Not quite — ${cur.explanation}`}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   STATION 2, ACTIVITY 3: ALPHABET & ANALOGY FORGE (3 ROUNDS)
   ========================================================================= */
const ALPHABET_RULER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

const ANALOGY_FORGE_ROUNDS = [
  {
    a: "Temperature", b: "Thermometer", c: "Air Pressure",
    options: ["Barometer", "Anemometer", "Compass", "Chronometer"],
    correct: 0,
    exp: "Temperature is measured by a Thermometer; Air Pressure is measured by a Barometer!"
  },
  {
    a: "4", b: "64", c: "5",
    options: ["25", "100", "125", "150"],
    correct: 2,
    exp: "64 is 4 cubed (4³); similarly 5 cubed (5³) = 125!"
  },
  {
    a: "BD", b: "FH", c: "CE",
    options: ["GI", "HJ", "IK", "FH"],
    correct: 0,
    exp: "Use the A–Z ruler above: B(2)→F(6) and D(4)→H(8) shift +4. C(3)+4=G(7) and E(5)+4=I(9) → GI!"
  }
];

export function AlphabetAnalogyLab() {
  const [selectedLetter, setSelectedLetter] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [analogyPick, setAnalogyPick] = useState(null);

  const cur = ANALOGY_FORGE_ROUNDS[roundIdx];

  return (
    <div className="flex flex-col items-center gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      {/* Interactive A=1..Z=26 Position Explorer */}
      <div className="w-full bg-[#14082c] border border-cyan-400/30 rounded-2xl p-2.5 sm:p-3 flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black text-cyan-300">
          <span>Interactive A–Z Ruler (Tap any letter)</span>
          <span className="text-amber-300">
            {ALPHABET_RULER[selectedLetter]} = #{selectedLetter + 1} · Mirror = {ALPHABET_RULER[25 - selectedLetter]} (#{26 - selectedLetter})
          </span>
        </div>
        <div className="w-full overflow-x-auto custom-scroll pb-1">
          <div className="grid grid-cols-13 gap-1 w-full min-w-[340px]" style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}>
            {ALPHABET_RULER.map((ch, idx) => (
              <button
                key={ch}
                onClick={() => setSelectedLetter(idx)}
                className={`py-1 rounded text-[10px] sm:text-[11px] font-mono font-black cursor-pointer transition ${
                  selectedLetter === idx
                    ? 'bg-amber-400 text-slate-950 scale-105 shadow'
                    : idx === 25 - selectedLetter
                      ? 'bg-cyan-500/30 border border-cyan-400 text-cyan-200'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <div>{ch}</div>
                <div className="text-[9px] opacity-75">{idx + 1}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Analogy Pair Forge */}
      <div className="w-full bg-[#12072b] border border-purple-400/40 rounded-2xl p-3 flex flex-col items-center gap-2">
        <div className="w-full flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-purple-300">
            Analogy Forge
          </span>
          <div className="flex gap-1.5">
            {ANALOGY_FORGE_ROUNDS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setRoundIdx(i); setAnalogyPick(null); }}
                className={`px-2.5 py-0.5 rounded-md text-xs font-black cursor-pointer ${
                  roundIdx === i ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
                }`}
              >
                R{i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-display font-900">
          <span className="bg-[#1e1342] border border-purple-400/50 px-3 py-1 rounded-xl text-white">{cur.a}</span>
          <span className="text-amber-400">:</span>
          <span className="bg-[#1e1342] border border-purple-400/50 px-3 py-1 rounded-xl text-cyan-300">{cur.b}</span>
          <span className="text-amber-300 px-1">::</span>
          <span className="bg-[#1e1342] border border-cyan-400/50 px-3 py-1 rounded-xl text-white">{cur.c}</span>
          <span className="text-amber-400">:</span>
          <span className="bg-amber-400/20 border-2 border-amber-400 px-3 py-1 rounded-xl text-amber-300">
            {analogyPick === cur.correct ? cur.options[cur.correct] : "?"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
          {cur.options.map((opt, i) => (
            <button
              key={opt}
              onClick={() => setAnalogyPick(i)}
              className={`py-2 px-3 rounded-xl text-xs font-black border-2 cursor-pointer transition ${
                analogyPick === i
                  ? i === cur.correct
                    ? 'bg-emerald-600 border-emerald-300 text-white'
                    : 'bg-rose-600 border-rose-300 text-white'
                  : 'bg-[#14082c] border-purple-400/35 text-white hover:border-cyan-400'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {analogyPick != null && (
        <div className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          analogyPick === cur.correct
            ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
        }`}>
          {analogyPick === cur.correct ? `⚖️ Correct! ${cur.exp}` : `Not quite — ${cur.exp}`}
        </div>
      )}
    </div>
  );
}
