import React, { useState, useEffect, useMemo } from 'react';
import { Flame, Zap, Star, RotateCcw, ArrowRight } from 'lucide-react';
import WorldMap from '../components/quiz/WorldMap.jsx';
import QuestionRenderer from '../components/quiz/QuestionRenderer.jsx';
import FeedbackOverlay from '../components/shared/FeedbackOverlay.jsx';
import Mascot from '../components/Mascot.jsx';
import { PRACTICE_WORLDS, makeQuestion } from '../logicData.js';
import { calcXP, calcStars, calcTotalStars, canUnlockWorld } from '../utils/scoring.js';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, playChime, playBuzz, playClick } from '../audio.js';

export function PracticePhase({
  state,
  muted,
  onSelectWorld,
  onRecordAnswer,
  onFinishWorld,
  onRetryWorld,
  onNextPhase,
}) {
  const {
    currentWorld = 0,
    worldScores = Array(10).fill(null),
    xp = 0,
    streak = 0,
  } = state;

  const [qIndex, setQIndex] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [wrongIndices, setWrongIndices] = useState([]);
  const [worldCorrectCount, setWorldCorrectCount] = useState(0);
  const [worldComplete, setWorldComplete] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [runKey, setRunKey] = useState(0);

  // Build 10 deterministic questions for the current world & run
  const worldQuestions = useMemo(
    () => Array.from({ length: 10 }, (_, idx) => makeQuestion(currentWorld, idx)),
    [currentWorld, runKey]
  );

  const currentQuestion = worldQuestions[qIndex];
  const worldMeta = PRACTICE_WORLDS[currentWorld] || PRACTICE_WORLDS[0];
  const totalStars = calcTotalStars(worldScores);
  const anyWorldCompleted = worldScores.some(s => s !== null && s >= 6);

  // Reset per-world state when switching worlds
  useEffect(() => {
    setQIndex(0);
    setAttemptCount(0);
    setWrongIndices([]);
    setWorldCorrectCount(0);
    setWorldComplete(false);
    setFeedback(null);
    return () => stopNarration();
  }, [currentWorld]);

  // Narrate ONLY the currently displayed on-screen question
  useEffect(() => {
    if (worldComplete || feedback || !currentQuestion) {
      stopNarration();
      return;
    }
    const qAudio = AUDIO_MAP[`${currentQuestion.id}_q`];
    if (!muted && qAudio) {
      narrate(qAudio, true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [currentQuestion?.id, muted, worldComplete, feedback]);

  const handleAnswer = ({ idx }) => {
    if (!currentQuestion || feedback || worldComplete) return;

    stopNarration();
    const isCorrect = idx === currentQuestion.correctIndex;

    if (isCorrect) {
      playChime();
      const attempt = attemptCount + 1;
      const usedHint = attemptCount > 0;
      const xpEarned = calcXP(attempt, usedHint, streak);
      const countsAsSolved = attempt === 1 || attempt <= 2;

      if (countsAsSolved) {
        setWorldCorrectCount(c => c + 1);
      }

      onRecordAnswer({ isCorrect: true, xpEarned });

      setFeedback({
        isCorrect: true,
        xpEarned,
        explanation: currentQuestion.explanation,
      });
    } else {
      playBuzz();
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);
      setWrongIndices(prev => (prev.includes(idx) ? prev : [...prev, idx]));
      onRecordAnswer({ isCorrect: false, xpEarned: 0 });

      if (nextAttempt === 1 && !muted) {
        const hAudio = AUDIO_MAP[`${currentQuestion.id}_h`];
        if (hAudio) narrate(hAudio, true);
      }

      if (nextAttempt >= 3) {
        setFeedback({
          isCorrect: false,
          xpEarned: 0,
          explanation: currentQuestion.explanation,
        });
      }
    }
  };

  const handleContinueFeedback = () => {
    playClick();
    stopNarration();
    setFeedback(null);
    setAttemptCount(0);
    setWrongIndices([]);

    if (qIndex < 9) {
      setQIndex(i => i + 1);
    } else {
      setWorldComplete(true);
      onFinishWorld({ worldIndex: currentWorld, score: worldCorrectCount });
    }
  };

  const handleRetryCurrentWorld = () => {
    playClick();
    stopNarration();
    setQIndex(0);
    setAttemptCount(0);
    setWrongIndices([]);
    setWorldCorrectCount(0);
    setWorldComplete(false);
    setFeedback(null);
    setRunKey(k => k + 1);
    if (onRetryWorld) onRetryWorld(currentWorld);
  };

  const earnedStars = calcStars(worldCorrectCount);
  const canGoNextWorld = currentWorld < 9 && canUnlockWorld(worldCorrectCount);

  return (
    <div className="phase-container">
      {/* Top Stats Pill Bar */}
      <div className="play-stats-bar justify-between">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="stat-pill xp-pill">
            <Zap size={16} />
            <span>{xp} XP</span>
          </div>
          <div className="stat-pill streak-pill">
            <Flame size={16} />
            <span>{streak} Streak</span>
          </div>
          <div className="stat-pill">
            <Star size={16} className="star-filled" />
            <span>{totalStars} / 30 Stars</span>
          </div>
        </div>

        {anyWorldCompleted && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              playClick();
              stopNarration();
              onNextPhase();
            }}
          >
            <span>Go to Reflect &amp; Exit Ticket</span>
            <ArrowRight size={17} />
          </button>
        )}
      </div>

      {/* Horizontal World Map */}
      <WorldMap
        worldScores={worldScores}
        currentWorld={currentWorld}
        onSelectWorld={(wIdx) => {
          playClick();
          stopNarration();
          if (wIdx === currentWorld && worldComplete) {
            handleRetryCurrentWorld();
          } else {
            onSelectWorld(wIdx);
          }
        }}
      />

      {/* Active World Header & Question or World Complete Card */}
      {worldComplete ? (
        <div className="glass-card phase-card flex flex-col items-center text-center gap-4 fade-in-up">
          <Mascot mood={earnedStars > 0 ? 'celebrating' : 'encouraging'} size="large" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: '#ffd54f' }}>
            {worldMeta.icon} {worldMeta.name} Complete!
          </h2>
          <p className="text-lg font-extrabold text-white">
            Score: <span className="text-cyan-300">{worldCorrectCount} / 10</span> · Stars Earned:{' '}
            <span className="text-amber-300">
              {'★'.repeat(earnedStars)}{'☆'.repeat(3 - earnedStars)}
            </span>
          </p>
          <p className="text-sm text-slate-300 max-w-md">
            {earnedStars > 0
              ? currentWorld < 9
                ? 'Awesome deduction! You unlocked the next Logical Reasoning world!'
                : 'Incredible! You conquered Grand Master Spire!'
              : 'Score at least 6/10 to earn a star and unlock the next world. Try again with hints!'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <button type="button" className="btn btn-secondary" onClick={handleRetryCurrentWorld}>
              <RotateCcw size={16} />
              <span>Retry World</span>
            </button>
            {canGoNextWorld && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  playClick();
                  onSelectWorld(currentWorld + 1);
                }}
              >
                <span>Next World: {PRACTICE_WORLDS[currentWorld + 1].name}</span>
                <ArrowRight size={16} />
              </button>
            )}
            {anyWorldCompleted && (
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  playClick();
                  onNextPhase();
                }}
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1 text-sm font-extrabold text-slate-300">
            <span>
              {worldMeta.icon} World {currentWorld + 1}: <strong className="text-white">{worldMeta.name}</strong> ({worldMeta.concept})
            </span>
            <span className="text-cyan-300">Question {qIndex + 1} / 10</span>
          </div>

          <QuestionRenderer
            key={`${currentWorld}-${runKey}-${qIndex}`}
            question={currentQuestion}
            qIndex={qIndex}
            onAnswer={handleAnswer}
            attemptCount={attemptCount}
            wrongIndices={wrongIndices}
            audioEnabled={!muted}
          />
        </div>
      )}

      <FeedbackOverlay feedback={feedback} onContinue={handleContinueFeedback} />
    </div>
  );
}
