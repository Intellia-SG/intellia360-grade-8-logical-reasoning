import React, { useState } from 'react';
import { AnimePortrait, VaultKeyArt } from './LabVisuals.jsx';

/* =========================================================================
   STATION 3, ACTIVITY 1: SYLLOGISM VENN LAB
   ========================================================================= */
const VENN_SCENARIOS = [
  {
    label: "All + All",
    p1: "All A (Coders) are B (Thinkers).",
    p2: "All B (Thinkers) are C (Solvers).",
    conclusion: "Therefore, All A (Coders) are C (Solvers).",
    valid: true,
    explanation: "Valid! Since Circle A sits inside B, and B sits inside C, every element of A must lie inside C."
  },
  {
    label: "Some + Some Trap",
    p1: "Some A (Robots) are B (Helpers).",
    p2: "Some B (Helpers) are C (Flyers).",
    conclusion: "Therefore, Some A (Robots) MUST be C (Flyers).",
    valid: false,
    explanation: "Does NOT follow! Circle A and Circle C can overlap opposite sides of B without touching each other."
  },
  {
    label: "All + No",
    p1: "All A (Whales) are B (Mammals).",
    p2: "No B (Mammals) are C (Reptiles).",
    conclusion: "Therefore, No A (Whales) are C (Reptiles).",
    valid: true,
    explanation: "Valid! A is completely inside B, and B is completely separate from C—so A and C can never overlap."
  }
];

export function SyllogismVennLab() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [verdict, setVerdict] = useState(null);

  const cur = VENN_SCENARIOS[scenarioIdx];

  return (
    <div className="flex flex-col items-center gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30">
        <span className="text-xs font-black text-cyan-300">Premise Mode:</span>
        <div className="flex gap-2">
          {VENN_SCENARIOS.map((s, idx) => (
            <button
              key={s.label}
              onClick={() => { setScenarioIdx(idx); setVerdict(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-black cursor-pointer ${
                scenarioIdx === idx ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 w-full items-center">
        <div className="sm:col-span-5 flex justify-center">
          <svg width="215" height="140" viewBox="0 0 220 140" className="bg-[#12072b] rounded-2xl border border-purple-400/40">
            {scenarioIdx === 0 && (
              <g>
                <circle cx="110" cy="70" r="58" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="2.5" />
                <circle cx="110" cy="72" r="40" fill="rgba(192,132,252,0.18)" stroke="#c084fc" strokeWidth="2.5" />
                <circle cx="110" cy="74" r="22" fill="rgba(250,204,21,0.25)" stroke="#facc15" strokeWidth="2.5" />
                <text x="110" y="24" fill="#38bdf8" fontSize="11" fontWeight="900" textAnchor="middle">C</text>
                <text x="110" y="45" fill="#c084fc" fontSize="11" fontWeight="900" textAnchor="middle">B</text>
                <text x="110" y="78" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle">A</text>
              </g>
            )}
            {scenarioIdx === 1 && (
              <g>
                <circle cx="58" cy="70" r="36" fill="rgba(250,204,21,0.18)" stroke="#facc15" strokeWidth="2.5" />
                <circle cx="110" cy="70" r="36" fill="rgba(192,132,252,0.18)" stroke="#c084fc" strokeWidth="2.5" />
                <circle cx="162" cy="70" r="36" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="2.5" />
                <text x="44" y="74" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle">A</text>
                <text x="110" y="74" fill="#c084fc" fontSize="12" fontWeight="900" textAnchor="middle">B</text>
                <text x="176" y="74" fill="#38bdf8" fontSize="12" fontWeight="900" textAnchor="middle">C</text>
                <text x="110" y="126" fill="#fda4af" fontSize="10" fontWeight="800" textAnchor="middle">A &amp; C need not overlap!</text>
              </g>
            )}
            {scenarioIdx === 2 && (
              <g>
                <circle cx="68" cy="70" r="46" fill="rgba(192,132,252,0.16)" stroke="#c084fc" strokeWidth="2.5" />
                <circle cx="68" cy="74" r="24" fill="rgba(250,204,21,0.24)" stroke="#facc15" strokeWidth="2.5" />
                <circle cx="166" cy="70" r="38" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="2.5" />
                <text x="68" y="38" fill="#c084fc" fontSize="11" fontWeight="900" textAnchor="middle">B</text>
                <text x="68" y="78" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle">A</text>
                <text x="166" y="74" fill="#fda4af" fontSize="12" fontWeight="900" textAnchor="middle">C</text>
                <text x="166" y="124" fill="#fda4af" fontSize="10" fontWeight="800" textAnchor="middle">No Overlap</text>
              </g>
            )}
          </svg>
        </div>

        <div className="sm:col-span-7 flex flex-col gap-2 text-left">
          <div className="bg-[#14082c] border border-white/15 rounded-xl p-3 text-xs sm:text-sm font-extrabold text-slate-200 space-y-1">
            <p><span className="text-cyan-300">Premise 1:</span> {cur.p1}</p>
            <p><span className="text-purple-300">Premise 2:</span> {cur.p2}</p>
            <p className="text-amber-300 pt-1 border-t border-white/10">Test: {cur.conclusion}</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setVerdict(true)}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition ${
                verdict === true
                  ? cur.valid ? 'bg-emerald-600 border-emerald-300 text-white' : 'bg-rose-600 border-rose-300 text-white'
                  : 'bg-[#14082c] border-emerald-400/40 text-emerald-200 hover:border-emerald-300'
              }`}
            >
              ✓ Definitely Follows
            </button>
            <button
              onClick={() => setVerdict(false)}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black border-2 cursor-pointer transition ${
                verdict === false
                  ? !cur.valid ? 'bg-emerald-600 border-emerald-300 text-white' : 'bg-rose-600 border-rose-300 text-white'
                  : 'bg-[#14082c] border-rose-400/40 text-rose-200 hover:border-rose-300'
              }`}
            >
              ✕ Does Not Follow
            </button>
          </div>
        </div>
      </div>

      {verdict != null && (
        <div className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up ${
          verdict === cur.valid
            ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60'
            : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
        }`}>
          {cur.explanation}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   STATION 3, ACTIVITY 2: LOGICAL MYSTERY CHALLENGE — SEATING ARRANGEMENT
   ========================================================================= */
const FRIENDS = ["Maya", "Liam", "Noah", "Zara"];
const EXPECTED_SEATS = ["Maya", "Liam", "Noah", "Zara"];

export function SeatingPuzzleLab() {
  const [seats, setSeats] = useState([null, null, null, null]);
  const [selectedFriend, setSelectedFriend] = useState("Maya");
  const [feedback, setFeedback] = useState(null);

  const placeInSeat = (seatIdx) => {
    setFeedback(null);
    setSeats(prev => {
      const next = prev.map(p => (p === selectedFriend ? null : p));
      next[seatIdx] = selectedFriend;
      return next;
    });
  };

  // Live clue validation helpers
  const clue1Ok = seats[3] === "Zara";
  const mayaIdx = seats.indexOf("Maya");
  const liamIdx = seats.indexOf("Liam");
  const noahIdx = seats.indexOf("Noah");
  const zaraIdx = seats.indexOf("Zara");
  const clue2Ok = mayaIdx !== -1 && liamIdx !== -1 && mayaIdx === liamIdx - 1;
  const clue3Ok = liamIdx !== -1 && noahIdx !== -1 && zaraIdx !== -1 && noahIdx === liamIdx + 1 && zaraIdx === noahIdx + 1;

  const verifySeating = () => {
    if (seats.some(s => !s)) {
      setFeedback({ ok: false, text: "Place all 4 friends into Seats 1–4 before verifying!" });
      return;
    }
    if (seats.every((name, idx) => name === EXPECTED_SEATS[idx])) {
      setFeedback({ ok: true, text: "🎉 Case Solved! Maya (1) → Liam (2) → Noah (3) → Zara (4) satisfies every clue!" });
    } else if (!clue1Ok) {
      setFeedback({ ok: false, text: "Clue 1 not satisfied: Zara must sit at the far right end (Seat 4)." });
    } else if (!clue3Ok) {
      setFeedback({ ok: false, text: "Clue 3 not satisfied: Noah must sit directly between Liam and Zara." });
    } else {
      setFeedback({ ok: false, text: "Clue 2 not satisfied: Maya must sit immediately to the left of Liam." });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full bg-[#14082c] border border-purple-400/35 rounded-xl p-2.5 text-left text-xs font-extrabold text-slate-200 space-y-1">
        <p className="flex items-center gap-2">
          <span className={clue1Ok ? "text-emerald-400" : "text-amber-300"}>{clue1Ok ? "✓" : "•"} Clue 1:</span>
          <span>Zara sits at the far right end (Seat 4).</span>
        </p>
        <p className="flex items-center gap-2">
          <span className={clue2Ok ? "text-emerald-400" : "text-amber-300"}>{clue2Ok ? "✓" : "•"} Clue 2:</span>
          <span>Maya sits immediately to the left of Liam.</span>
        </p>
        <p className="flex items-center gap-2">
          <span className={clue3Ok ? "text-emerald-400" : "text-amber-300"}>{clue3Ok ? "✓" : "•"} Clue 3:</span>
          <span>Noah sits directly between Liam and Zara.</span>
        </p>
      </div>

      {/* Friend Selector Chips with Anime Portraits */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-black text-slate-300">1. Select character:</span>
        {FRIENDS.map(f => (
          <button
            key={f}
            onClick={() => setSelectedFriend(f)}
            className={`pl-1.5 pr-3.5 py-1 rounded-full text-xs sm:text-sm font-display font-900 border-2 cursor-pointer transition flex items-center gap-1.5 ${
              selectedFriend === f
                ? 'bg-amber-400 border-white text-slate-950 scale-105 shadow-md'
                : 'bg-[#14082c] border-purple-400/40 text-white hover:border-cyan-400'
            }`}
          >
            <AnimePortrait name={f} size={24} />
            <span>{f}</span>
          </button>
        ))}
      </div>

      {/* 4 Interactive Seat Slots */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
        {seats.map((occupant, idx) => (
          <button
            key={idx}
            onClick={() => placeInSeat(idx)}
            className={`p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 min-h-[82px] cursor-pointer transition ${
              occupant
                ? 'bg-cyan-950/70 border-cyan-400 text-white'
                : 'bg-[#12072b] border-dashed border-white/30 text-slate-400 hover:border-amber-400'
            }`}
          >
            <span className="text-[10px] font-black text-amber-300">Seat {idx + 1}</span>
            {occupant ? (
              <div className="flex items-center gap-1.5">
                <AnimePortrait name={occupant} size={28} />
                <span className="font-display font-900 text-sm">{occupant}</span>
              </div>
            ) : (
              <span className="font-display font-900 text-xs">Tap to Place</span>
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button onClick={verifySeating} className="btn-gold text-xs sm:text-sm px-6 py-2">
          Verify Lineup ✨
        </button>
        <button
          onClick={() => { setSeats([null, null, null, null]); setFeedback(null); }}
          className="btn-secondary text-xs px-4 py-1.5"
        >
          Reset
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
   STATION 3, ACTIVITY 3: LOGICAL MYSTERY CHALLENGE — 3×3 ELIMINATION GRID
   ========================================================================= */
const SUSPECTS = ["Aarav", "Maya", "Ethan"];
const KEYS = ["Gold Key", "Cyber Key", "Ruby Key"];
const SOLUTION_COLS = [1, 2, 0];

export function MysteryGridLab() {
  const [grid, setGrid] = useState([
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ]);
  const [feedback, setFeedback] = useState(null);

  const cycleCell = (r, c) => {
    setFeedback(null);
    setGrid(prev => {
      const next = prev.map(row => [...row]);
      next[r][c] = (next[r][c] + 1) % 3;
      return next;
    });
  };

  const verifyGrid = () => {
    const eachRowOne = grid.every(row => row.filter(v => v === 2).length === 1);
    if (!eachRowOne) {
      setFeedback({ ok: false, text: "Mark exactly one ✓ (match) in each person's row before verifying!" });
      return;
    }

    const colSet = new Set(grid.map(row => row.indexOf(2)));
    if (colSet.size !== 3) {
      setFeedback({ ok: false, text: "Each vault key belongs to a different person—no two rows can share the same key!" });
      return;
    }

    const ok = grid.every((row, rIdx) => row.indexOf(2) === SOLUTION_COLS[rIdx]);
    if (ok) {
      setFeedback({
        ok: true,
        text: "🕵️ Mystery Cracked! Ethan holds the Gold Key, Aarav holds the Cyber Key, and Maya holds the Ruby Key!"
      });
    } else if (grid[0][0] === 2 || grid[1][0] === 2) {
      setFeedback({ ok: false, text: "Clue 1 violated: Neither Aarav nor Maya holds the Gold Key!" });
    } else {
      setFeedback({ ok: false, text: "Clue 2 violated: Aarav does NOT hold the Ruby Key!" });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between overflow-y-auto custom-scroll">
      <div className="w-full bg-[#14082c] border border-purple-400/35 rounded-xl p-2.5 text-left text-xs font-extrabold text-slate-200 space-y-1">
        <p><span className="text-amber-300">Clue 1:</span> Neither Aarav nor Maya holds the Gold Key.</p>
        <p><span className="text-amber-300">Clue 2:</span> Aarav does NOT hold the Ruby Key.</p>
        <p className="text-cyan-300 text-[11px]">Tap grid cells to cycle: ⬜ Blank → ✗ Eliminated → ✓ Match</p>
      </div>

      {/* 3x3 Interactive Logic Grid with Character & Key Artwork */}
      <div className="w-full max-w-lg bg-[#12072b] border border-purple-400/40 rounded-2xl p-3">
        <div className="grid grid-cols-4 gap-2 items-center text-center">
          <div />
          {KEYS.map(k => (
            <div key={k} className="flex flex-col items-center gap-0.5">
              <VaultKeyArt kind={k} size={26} />
              <span className="text-[10px] sm:text-xs font-black text-amber-300">{k}</span>
            </div>
          ))}
          {SUSPECTS.map((s, r) => (
            <React.Fragment key={s}>
              <div className="flex items-center justify-end gap-1.5 pr-1">
                <AnimePortrait name={s} size={24} />
                <span className="text-xs sm:text-sm font-display font-900 text-white">{s}</span>
              </div>
              {KEYS.map((_, c) => {
                const state = grid[r][c];
                return (
                  <button
                    key={c}
                    onClick={() => cycleCell(r, c)}
                    className={`h-10 rounded-xl border-2 font-black text-base cursor-pointer transition ${
                      state === 2
                        ? 'bg-emerald-600/80 border-emerald-300 text-white'
                        : state === 1
                          ? 'bg-rose-950/80 border-rose-400/50 text-rose-300'
                          : 'bg-[#1e1342] border-white/15 text-slate-400 hover:border-cyan-400'
                    }`}
                  >
                    {state === 2 ? '✓' : state === 1 ? '✗' : ''}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={verifyGrid} className="btn-gold text-xs sm:text-sm px-6 py-2">
          Verify Grid 🕵️
        </button>
        <button
          onClick={() => { setGrid([[0, 0, 0], [0, 0, 0], [0, 0, 0]]); setFeedback(null); }}
          className="btn-secondary text-xs px-4 py-1.5"
        >
          Clear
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
