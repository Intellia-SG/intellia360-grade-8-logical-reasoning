import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight } from 'lucide-react';
import Mascot from '../Mascot.jsx';

export default function FeedbackOverlay({ feedback, onContinue }) {
  useEffect(() => {
    if (feedback?.isCorrect) {
      try {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.6 },
        });
      } catch {}
    }
  }, [feedback]);

  if (!feedback) return null;

  const { isCorrect, xpEarned, explanation } = feedback;

  return (
    <div className="feedback-overlay-backdrop" role="dialog" aria-modal="true">
      <div className={`feedback-modal-card ${isCorrect ? 'correct' : 'incorrect'}`}>
        <Mascot mood={isCorrect ? 'celebrating' : 'thinking'} size="large" />

        <h3 className="feedback-title">
          {isCorrect ? 'Case Solved! 🎉' : 'Evidence Reviewed 🔍'}
        </h3>

        {isCorrect && xpEarned > 0 && (
          <div className="feedback-xp-burst">
            <span>+{xpEarned} XP Earned! ⚡</span>
          </div>
        )}

        {explanation && <p className="feedback-explanation">{explanation}</p>}

        <button className="btn btn-primary" onClick={onContinue} style={{ minWidth: 190 }}>
          <span>Continue</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
