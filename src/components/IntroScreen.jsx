import React from 'react';
import { Lock } from 'lucide-react';

const PHASE_CARDS = [
  { id: 'wonder', emoji: '🔍', title: 'Wonder', subtitle: 'The 3-Clue Vault Mystery' },
  { id: 'story', emoji: '📖', title: 'Story', subtitle: 'Master 9 Logic Concepts' },
  { id: 'simulate', emoji: '🧪', title: 'Simulate', subtitle: '3 Station Logic Lab' },
  { id: 'practice', emoji: '🎮', title: 'Practice', subtitle: '100 Reasoning Challenges' },
  { id: 'reflect', emoji: '📝', title: 'Reflect', subtitle: 'Badges & Exit Ticket' },
];

export default function IntroScreen({ onStart, onSelectPhase, simulateComplete = false }) {
  return (
    <div className="intro-screen-layout">
      {/* Top Grade Pill */}
      <div className="grade-badge-pill">
        <span>✨ Grade 8 • Logical Reasoning</span>
      </div>

      {/* Main Title & Subtitle */}
      <h1 className="hero-main-title">LogicQuest — The 3-Clue Vault Mystery</h1>
      <h2 className="hero-subtitle">Predict, Decode &amp; Prove with Pure Logic!</h2>

      {/* Intro Description Box */}
      <div className="hero-description-box">
        <p>
          Every puzzle has a hidden rule — let&apos;s uncover it! Join Nova to master Number &amp; Alphabet Series, Analogies, Odd One Out, Coding-Decoding, Direction Sense, Blood Relations, Logical Puzzles, and Syllogisms across ten themed worlds. 🧠🔍
        </p>
      </div>

      {/* 5 Clickable Phase Cards Row */}
      <div className="phase-cards-row">
        {PHASE_CARDS.map((card) => {
          const isLocked = card.id === 'practice' && !simulateComplete;
          return (
            <div
              key={card.id}
              className={`home-phase-card ${isLocked ? 'locked' : ''}`}
              style={{ opacity: isLocked ? 0.58 : 1, cursor: isLocked ? 'not-allowed' : 'pointer' }}
              title={isLocked ? 'Complete all 3 Simulation stations first!' : `Open ${card.title}`}
              onClick={() => {
                if (isLocked) return;
                if (onSelectPhase) onSelectPhase(card.id);
                else onStart();
              }}
            >
              <div className="phase-card-emoji">
                {isLocked ? <Lock size={28} color="#ffd54f" /> : card.emoji}
              </div>
              <h3 className="phase-card-title">{card.title}</h3>
              <span className="phase-card-subtitle">{card.subtitle}</span>
            </div>
          );
        })}
      </div>

      {/* Main CTA Button */}
      <button className="btn-begin-journey" onClick={onStart}>
        <span>🚀</span>
        <span>Begin Your Investigation!</span>
      </button>

      {/* Bottom Feature Tags */}
      <div className="bottom-feature-tags">
        <div className="feature-tag-pill">
          <span>🎯 100 Unique Questions</span>
        </div>
        <div className="feature-tag-pill">
          <span>🧪 9 Interactive Logic Labs</span>
        </div>
        <div className="feature-tag-pill">
          <span>🏆 8 Badges &amp; Detective Ranks</span>
        </div>
      </div>
    </div>
  );
}
