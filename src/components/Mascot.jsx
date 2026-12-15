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
        background: 'radial-gradient(circle at 30% 30%, #3b2d6b, #141038)',
        border: `2.5px solid ${eyeColor}`,
        boxShadow: `0 0 18px ${eyeColor}55`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={`Robot-ant mascot (${mood})`}
    >
      <svg width={dim * 0.78} height={dim * 0.78} viewBox="0 0 64 64">
        {/* Dual Ant Antennae */}
        <path d="M24 18 Q18 8 13 10" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M40 18 Q46 8 51 10" fill="none" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="13" cy="10" r="2.6" fill={eyeColor} />
        <circle cx="51" cy="10" r="2.6" fill={eyeColor} />

        {/* Silver Metallic Head */}
        <ellipse cx="32" cy="30" rx="18" ry="15" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="2" />
        <rect x="17" y="21" width="30" height="15" rx="7.5" fill="#0f172a" />

        {/* Glowing Cyan Eyes */}
        {mood === 'celebrating' ? (
          <>
            <path d="M21 29 Q24.5 24 28 29" fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M36 29 Q39.5 24 43 29" fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="24.5" cy="28.5" r="3.6" fill={eyeColor} />
            <circle cx="39.5" cy="28.5" r="3.6" fill={eyeColor} />
            <circle cx="25.5" cy="27.5" r="1.2" fill="#ffffff" />
            <circle cx="40.5" cy="27.5" r="1.2" fill="#ffffff" />
          </>
        )}

        {/* Smile */}
        <path
          d={mood === 'thinking' ? 'M26 40 L38 40' : 'M25 38 Q32 43 39 38'}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Metallic Neck & Chest */}
        <rect x="24" y="45" width="16" height="10" rx="4" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="32" cy="50" r="2.2" fill={eyeColor} />
      </svg>
    </div>
  );
}
