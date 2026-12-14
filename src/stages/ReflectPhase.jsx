import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import Mascot from '../components/Mascot.jsx';
import { BADGES } from '../utils/badgeEngine.js';
import { getDetectiveRank, calcTotalStars } from '../utils/scoring.js';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, playChime, playBuzz, playClick } from '../audio.js';

const EXIT_TICKET_QUESTIONS = [
  {
    id: 'et1',
    concept: 'Number Series',
    prompt: 'What is the next number in 3, 8, 15, 24, 35, ?',
    options: ['46', '48', '49', '50'],
    correct: 1,
    explanation: 'Gaps grow by +2 (+5, +7, +9, +11, +13). 35 + 13 = 48 (also n² − 1: 7² − 1 = 48).'
  },
  {
    id: 'et2',
    concept: 'Blood Relations',
    prompt: "Priya is the mother of Sam. Karan is Priya's brother. How is Karan related to Sam?",
    options: ['Father', 'Uncle', 'Cousin', 'Grandfather'],
    correct: 1,
    explanation: "Your mother's brother is your maternal uncle."
  },
  {
    id: 'et3',
    concept: 'Syllogisms',
    prompt: 'All squares are rectangles. All rectangles have 4 right angles. What MUST follow?',
    options: [
      'All rectangles are squares.',
      'All squares have 4 right angles.',
      'Some squares lack right angles.',
      'No shape has 4 right angles.'
    ],
    correct: 1,
    explanation: 'Squares sit inside Rectangles, which sit inside 4-right-angle shapes.'
  }
];

export function ReflectPhase({
  xp = 0,
  worldScores = [],
  unlockedBadges = [],
  bestStreak = 0,
  muted,
  onCompleteReflect,
  onRestart,
}) {
  const [reflectionText, setReflectionText] = useState('');
  const [saved, setSaved] = useState(false);
  const [ticketIdx, setTicketIdx] = useState(0);
  const [ticketAnswers, setTicketAnswers] = useState({});
  const [ticketDone, setTicketDone] = useState(false);

  const totalStars = calcTotalStars(worldScores);
  const rank = getDetectiveRank(xp);
  const curTicket = EXIT_TICKET_QUESTIONS[ticketIdx];
  const curPick = ticketAnswers[curTicket.id];

  useEffect(() => {
    if (!muted) {
      narrate(AUDIO_MAP.reflect_1, true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [muted]);

  const handleSaveJournal = () => {
    playChime();
    stopNarration();
    setSaved(true);
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.55 } });
    } catch {}
    if (onCompleteReflect) onCompleteReflect();
  };

  const handleTicketSelect = (optIdx) => {
    if (curPick !== undefined) return;
    const isOk = optIdx === curTicket.correct;
    if (isOk) playChime();
    else playBuzz();
    setTicketAnswers(prev => ({ ...prev, [curTicket.id]: optIdx }));
  };

  const nextTicket = () => {
    playClick();
    if (ticketIdx < EXIT_TICKET_QUESTIONS.length - 1) {
      setTicketIdx(i => i + 1);
    } else {
      setTicketDone(true);
    }
  };

  const ticketCorrectCount = EXIT_TICKET_QUESTIONS.filter(
    q => ticketAnswers[q.id] === q.correct
  ).length;

  return (
    <div className="phase-container">
      <div className="glass-card completion-certificate-card">
        {/* Header & Rank */}
        <div className="cert-header justify-between">
          <div className="flex items-center gap-4">
            <Mascot mood="celebrating" size="large" />
            <div>
              <span className="phase-tag">PHASE 5 — REFLECT &amp; MASTERY</span>
              <h2 className="cert-title">Detective Mastery Report</h2>
              <p className="cert-subtitle">
                Current Rank: <strong style={{ color: '#ffd54f' }}>{rank}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              playClick();
              stopNarration();
              onRestart();
            }}
          >
            <RotateCcw size={16} />
            <span>Restart Investigation</span>
          </button>
        </div>

        {/* 3 Summary Stat Boxes */}
        <div className="cert-stats-row">
          <div className="cert-stat-box">
            <span className="stat-value">{xp}</span>
            <span className="stat-label">Total XP Earned</span>
          </div>
          <div className="cert-stat-box">
            <span className="stat-value">{totalStars} / 30</span>
            <span className="stat-label">Stars Collected</span>
          </div>
          <div className="cert-stat-box">
            <span className="stat-value">{bestStreak}x</span>
            <span className="stat-label">Best Streak</span>
          </div>
        </div>

        {/* 8 Achievement Badges */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#ffffff' }}>
            Achievement Badges ({unlockedBadges.length} / {BADGES.length})
          </h3>
          <div className="badges-flex-row">
            {BADGES.map(b => {
              const unlocked = unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  title={b.description}
                  className={`badge-chip-card ${unlocked ? 'badge-unlocked' : 'badge-locked'}`}
                >
                  {b.icon} {b.name}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3-Question Exit Ticket Assessment */}
        <div className="reflection-journal-box">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#00e5ff' }}>
              <Sparkles size={16} className="inline mr-1.5" />
              Exit Ticket Check ({ticketDone ? 'Completed' : `${ticketIdx + 1} / ${EXIT_TICKET_QUESTIONS.length}`})
            </h3>
            {ticketDone && (
              <span className="text-sm font-extrabold text-emerald-300">
                Score: {ticketCorrectCount} / {EXIT_TICKET_QUESTIONS.length}
              </span>
            )}
          </div>

          {ticketDone ? (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-400/40 text-emerald-200 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 size={18} />
              <span>
                Exit Ticket finished ({ticketCorrectCount}/{EXIT_TICKET_QUESTIONS.length} correct)! Complete your reflection journal below to earn your final sign-off.
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="text-xs font-extrabold uppercase text-amber-300">{curTicket.concept}</div>
              <p className="text-base font-bold text-white">{curTicket.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {curTicket.options.map((opt, idx) => {
                  let bg = 'rgba(255,255,255,0.06)';
                  let border = 'rgba(255,255,255,0.18)';
                  if (curPick !== undefined) {
                    if (idx === curTicket.correct) {
                      bg = 'rgba(76,175,80,0.28)';
                      border = '#4caf50';
                    } else if (idx === curPick) {
                      bg = 'rgba(239,83,80,0.28)';
                      border = '#ef5350';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={curPick !== undefined}
                      onClick={() => handleTicketSelect(idx)}
                      className="p-3 rounded-xl border text-left text-sm font-bold text-white cursor-pointer transition"
                      style={{ background: bg, borderColor: border }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {curPick !== undefined && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-black/30 border border-white/15">
                  <span className="text-xs sm:text-sm text-slate-200 font-bold">
                    {curTicket.explanation}
                  </span>
                  <button type="button" className="btn btn-primary" onClick={nextTicket}>
                    {ticketIdx < EXIT_TICKET_QUESTIONS.length - 1 ? 'Next Check →' : 'Finish Exit Ticket ✓'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Reflection Journal */}
        <div className="reflection-journal-box">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: '#ffd54f' }}>
            Detective Reflection Journal
          </h3>
          <p className="text-sm text-slate-200">
            In your own words, explain one logical reasoning strategy you mastered today and how you would use it to solve a tricky puzzle.
          </p>
          <textarea
            rows={3}
            className="journal-textarea"
            value={reflectionText}
            onChange={e => setReflectionText(e.target.value)}
            placeholder="Dear Nova, one logical reasoning strategy I mastered today was..."
          />
          <div className="flex items-center justify-between flex-wrap gap-3 mt-1">
            <span className="text-xs font-bold text-slate-300">
              {reflectionText.trim().length} / 10 min characters
            </span>
            {saved ? (
              <span className="text-emerald-300 font-extrabold text-sm flex items-center gap-1.5">
                <CheckCircle2 size={18} />
                Investigation Logged! Grade 8 Logical Reasoning Complete 🎉
              </span>
            ) : (
              <button
                type="button"
                className="btn-gold"
                disabled={reflectionText.trim().length < 10}
                onClick={handleSaveJournal}
              >
                Save Journal &amp; Complete Module 🎉
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
