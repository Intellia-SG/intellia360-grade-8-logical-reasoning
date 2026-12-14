import React from 'react';

const SYMBOLS = [
  { text: '∴', top: '12%', left: '8%', delay: '0s' },
  { text: 'P → Q', top: '24%', left: '82%', delay: '3s' },
  { text: 'A : B :: C : D', top: '73%', left: '10%', delay: '6s' },
  { text: '∀', top: '80%', left: '78%', delay: '9s' },
  { text: '∧ ∨', top: '46%', left: '89%', delay: '12s' },
  { text: '∃', top: '18%', left: '46%', delay: '15s' },
  { text: '¬P', top: '62%', left: '52%', delay: '18s' },
  { text: '1, 4, 9, 16', top: '86%', left: '34%', delay: '21s' },
];

export default function FloatingSymbols() {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {SYMBOLS.map((s, idx) => (
        <span
          key={idx}
          className="floating-number"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}
