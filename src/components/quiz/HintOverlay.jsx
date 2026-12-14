import React from 'react';
import { Lightbulb, Eye, BookOpen } from 'lucide-react';

const RULE_VISUAL_CLUES = {
  "NUMBER SERIES": "Inspect the sequence tiles above and test the difference or multiplier between consecutive numbers.",
  "ALPHABET SERIES": "Count letter positions (A=1..Z=26) between neighboring tiles in the diagram above.",
  "ANALOGY RULE": "Compare the left pair A : B shown above in one short sentence, then apply that exact link to C.",
  "ODD ONE OUT": "Look at the four items shown above and find the property shared by THREE of them.",
  "CIPHER RULE": "Match the first word's letters to its code letter-by-letter to reveal the exact shift or swap.",
  "DIRECTION SENSE": "Trace the N/E/S/W path or right-triangle legs in the diagram above before calculating.",
  "BLOOD RELATIONS": "Follow the generation tiers shown above step-by-step from the speaker to the target.",
  "LOGIC PUZZLE": "List the clue slots shown above and place the most definite clue first to eliminate others.",
  "SYLLOGISM VENN": "Look at the Venn circles above—only accept conclusions forced by EVERY valid diagram.",
  "MASTER LOGIC": "Break the clues into individual sub-steps and verify each digit or relationship in order."
};

export default function HintOverlay({ hint1, ruleTag, explanation, attemptCount = 0 }) {
  if (attemptCount <= 0) return null;

  const hint2 = RULE_VISUAL_CLUES[ruleTag] || "Check the visual diagram above and eliminate options that contradict the clues.";

  return (
    <div className="hint-overlay-container">
      {attemptCount >= 1 && hint1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(255, 193, 7, 0.12)',
            border: '1px solid rgba(255, 193, 7, 0.35)',
          }}
        >
          <Lightbulb size={18} color="#ffd54f" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.92rem', color: '#fff', textAlign: 'left' }}>
            <strong style={{ color: '#ffd54f' }}>Hint 1: </strong>
            {hint1}
          </div>
        </div>
      )}

      {attemptCount >= 2 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(0, 229, 255, 0.12)',
            border: '1px solid rgba(0, 229, 255, 0.35)',
          }}
        >
          <Eye size={18} color="#00e5ff" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.92rem', color: '#fff', textAlign: 'left' }}>
            <strong style={{ color: '#00e5ff' }}>Hint 2 (Visual Clue): </strong>
            {hint2}
          </div>
        </div>
      )}

      {attemptCount >= 3 && explanation && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(76, 175, 80, 0.14)',
            border: '1px solid rgba(76, 175, 80, 0.4)',
          }}
        >
          <BookOpen size={18} color="#81c784" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.92rem', color: '#fff', textAlign: 'left' }}>
            <strong style={{ color: '#81c784' }}>Worked Solution: </strong>
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
}
