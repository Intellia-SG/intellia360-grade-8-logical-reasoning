import React from 'react';

export default function Mascot({ mood = 'curious', size = 'medium' }) {
  const dim = size === 'small' ? 46 : size === 'large' ? 84 : 62;
  const eyeColor = mood === 'celebrating' ? '#00e676' : mood === 'thinking' ? '#ffd54f' : '#00e5ff';

  return (
    <div
      style={{
        width: dim,
        height: dim,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 30%, #2d1b69, #120933)',
        border: `2.5px solid ${eyeColor}`,
        boxShadow: `0 0 18px ${eyeColor}55`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={`Nova mascot (${mood})`}
    >
      <svg width={dim * 0.72} height={dim * 0.72} viewBox="0 0 64 64">
        <line x1="32" y1="6" x2="32" y2="14" stroke="#ffd54f" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="5" r="3.5" fill="#ffd54f" />
        <rect x="12" y="14" width="40" height="36" rx="14" fill="#1e144b" stroke="#a78bfa" strokeWidth="2.5" />
        <rect x="17" y="21" width="30" height="17" rx="7" fill="#090520" />
        {mood === 'celebrating' ? (
          <>
            <path d="M21 30 Q24 25 27 30" fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M37 30 Q40 25 43 30" fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="24" cy="29.5" r="3.2" fill={eyeColor} />
            <circle cx="40" cy="29.5" r="3.2" fill={eyeColor} />
          </>
        )}
        <path
          d={mood === 'thinking' ? 'M26 43 L38 43' : 'M24 41 Q32 47 40 41'}
          fill="none"
          stroke="#ffd54f"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
