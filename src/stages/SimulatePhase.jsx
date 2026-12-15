import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle, Volume2 } from 'lucide-react';
import Mascot from '../components/Mascot.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, playClick, playChime } from '../audio.js';
import { MissingNumberLab, CrackCodeLab, OddOneOutLab } from '../components/simulateLabs/Station1Labs.jsx';
import { DirectionDetectiveLab, FamilyPuzzleLab, AlphabetAnalogyLab } from '../components/simulateLabs/Station2Labs.jsx';
import { SyllogismVennLab, SeatingPuzzleLab, MysteryGridLab } from '../components/simulateLabs/Station3Labs.jsx';

const STATIONS = [
  {
    id: 1,
    tag: "Concrete · Station 1",
    name: "Pattern & Code Lab",
    desc: "Missing Number, Secret Cipher & Visual Odd One Out",
    icon: "🔐",
  },
  {
    id: 2,
    tag: "Pictorial · Station 2",
    name: "Spatial & Tree Lab",
    desc: "Direction Detective, Family Trees & Analogy Forge",
    icon: "🧭",
  },
  {
    id: 3,
    tag: "Abstract · Station 3",
    name: "Deduction Arena",
    desc: "Syllogism Venn Lab, Seating & Detective Grid",
    icon: "🧩",
  },
];

const STATION_ACTIVITIES = {
  1: [
    {
      id: 1,
      title: "Missing Number Challenge",
      desc: "Analyze step gaps between neighbors to uncover the hidden rule and fill in the missing number!",
      render: () => <MissingNumberLab />,
    },
    {
      id: 2,
      title: "Crack the Secret Code",
      desc: "Spin the interactive Cipher Shift Dial to match the clue, then encode the target word!",
      render: () => <CrackCodeLab />,
    },
    {
      id: 3,
      title: "Find the Odd One Out",
      desc: "Three items share one hidden logical rule. Spot and select the single rule-breaker!",
      render: () => <OddOneOutLab />,
    },
  ],
  2: [
    {
      id: 1,
      title: "Direction Detective",
      desc: "Step through Nova's compass turns on the grid and calculate final facing or straight-line distance!",
      render: () => <DirectionDetectiveLab />,
    },
    {
      id: 2,
      title: "Family Relationship Puzzle",
      desc: "Inspect the multi-generation tree and deduce the exact relationship between family members!",
      render: () => <FamilyPuzzleLab />,
    },
    {
      id: 3,
      title: "Alphabet & Analogy Forge",
      desc: "Use the A=1..Z=26 position ruler to check letter jumps and match precise word analogies!",
      render: () => <AlphabetAnalogyLab />,
    },
  ],
  3: [
    {
      id: 1,
      title: "Syllogism Venn Lab",
      desc: "Inspect live Venn circles for All, Some, and No premises, and test whether conclusions hold!",
      render: () => <SyllogismVennLab />,
    },
    {
      id: 2,
      title: "Logical Mystery: Lineup",
      desc: "Use three seating clues to place Maya, Liam, Noah, and Zara into the correct order!",
      render: () => <SeatingPuzzleLab />,
    },
    {
      id: 3,
      title: "Logical Mystery: Detective Grid",
      desc: "Use ✓ and ✗ elimination in the 3×3 logic grid to deduce who holds each vault key!",
      render: () => <MysteryGridLab />,
    },
  ],
};

export function SimulatePhase({
  muted,
  completedStations = [false, false, false],
  setCompletedStations,
  onNext,
}) {
  const [stationIdx, setStationIdx] = useState(0);
  const [actIdx, setActIdx] = useState(0);

  const stationNum = stationIdx + 1;
  const currentActivity = STATION_ACTIVITIES[stationNum][actIdx];
  const audioKey = `sim_${stationNum}_${actIdx + 1}`;
  const allDone = completedStations.every(Boolean);

  // Narrate ONLY the currently visible lab's guidance
  useEffect(() => {
    if (!muted && AUDIO_MAP[audioKey]) {
      narrate(AUDIO_MAP[audioKey], true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [audioKey, muted]);

  const handleStationComplete = () => {
    playChime();
    stopNarration();
    const updated = [...completedStations];
    updated[stationIdx] = true;
    setCompletedStations(updated);

    const nextIncomplete = updated.findIndex(done => !done);
    if (nextIncomplete !== -1) {
      setStationIdx(nextIncomplete);
      setActIdx(0);
    } else {
      try {
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
      } catch {}
    }
  };

  return (
    <div className="phase-container">
      <div className="glass-card phase-card">
        {/* Top Bar + 3 Station Hub Cards */}
        <div className="simulate-phase-top-bar">
          <div>
            <span className="phase-tag">PHASE 3 — SIMULATE</span>
            <h2 className="simulate-main-title">The Logic Detective Lab</h2>
            <p className="simulate-tagline">
              Explore the interactive labs and complete all 3 Concrete → Pictorial → Abstract stations to unlock the 10-World Practice Tour!
            </p>
          </div>

          <div className="simulate-stations-hub">
            {STATIONS.map((st, i) => {
              const isActive = i === stationIdx;
              const isDone = completedStations[i];
              return (
                <div
                  key={st.id}
                  className={`station-hub-card ${isActive ? 'is-active-station' : ''} ${isDone ? 'is-station-done' : ''}`}
                  onClick={() => {
                    playClick();
                    stopNarration();
                    setStationIdx(i);
                    setActIdx(0);
                  }}
                >
                  <div className="station-card-icon-row">
                    <span className="station-icon-badge">{st.icon}</span>
                    <span className="station-tag-label">{st.tag}</span>
                    {isDone && <CheckCircle size={16} className="done-check-icon" />}
                  </div>
                  <h4 className="station-hub-name">{st.name}</h4>
                  <p className="station-hub-desc">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Station Workspace */}
        <div className="glass-card p-4 sm:p-5 flex flex-col gap-3">
          <div className="station-beat-nav items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {STATION_ACTIVITIES[stationNum].map((act, idx) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    stopNarration();
                    setActIdx(idx);
                  }}
                  className={`beat-tab-btn ${actIdx === idx ? 'active' : ''}`}
                >
                  Lab {idx + 1}: {act.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => !muted && AUDIO_MAP[audioKey] && narrate(AUDIO_MAP[audioKey], true)}
              className="chip-btn flex items-center gap-1.5"
              title="Replay simulation guidance"
            >
              <Volume2 size={15} />
              <span>Guide</span>
            </button>
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-200">
            {currentActivity.desc}
          </p>

          {currentActivity.render()}
        </div>

        {/* Bottom Practice Gate & Station Completion Bar */}
        <div
          className="glass-card p-4 mt-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <Mascot mood={allDone ? 'celebrating' : 'encouraging'} size="small" />
            <div>
              <h4 style={{ color: '#ffd54f', margin: 0, fontWeight: 800 }}>
                {allDone
                  ? 'All 3 Stations Completed! Practice Unlocked 🎓'
                  : `Station ${stationNum} of 3: ${STATIONS[stationIdx].name}`}
              </h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                {allDone
                  ? 'You can now launch the 10-World Logical Reasoning Expedition!'
                  : 'Test the labs above, then mark this station complete to unlock Practice.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {!completedStations[stationIdx] && (
              <button
                type="button"
                className="btn-gold text-sm"
                onClick={handleStationComplete}
              >
                <CheckCircle size={16} className="inline mr-1.5" />
                <span>
                  {stationIdx < 2 ? 'Complete Station & Next →' : 'Complete Final Station ✓'}
                </span>
              </button>
            )}

            <button
              type="button"
              className="btn btn-primary"
              disabled={!allDone}
              onClick={() => {
                playClick();
                stopNarration();
                onNext();
              }}
            >
              <span>Enter Practice Worlds</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
