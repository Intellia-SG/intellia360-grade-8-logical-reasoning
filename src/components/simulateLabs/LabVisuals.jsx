import React from 'react';

/**
 * Crisp custom illustrated SVG artwork for selectable characters & items in Simulation Labs
 */
export function AnimePortrait({ name, size = 38 }) {
  const palettes = {
    Maya: { hair: '#4c1d95', skin: '#fde6d8', shirt: '#ec4899', bg: '#31105e', accent: '#f9a8d4' },
    Liam: { hair: '#1e293b', skin: '#f5d0b5', shirt: '#0284c7', bg: '#0c2d57', accent: '#7dd3fc' },
    Noah: { hair: '#92400e', skin: '#fde6d8', shirt: '#059669', bg: '#064e3b', accent: '#6ee7b7' },
    Zara: { hair: '#be123c', skin: '#f5d0b5', shirt: '#7c3aed', bg: '#3b0764', accent: '#ddd6fe' },
    Aarav: { hair: '#0f172a', skin: '#e8b896', shirt: '#d97706', bg: '#451a03', accent: '#fde68a' },
    Ethan: { hair: '#3f6212', skin: '#fde6d8', shirt: '#2563eb', bg: '#172554', accent: '#93c5fd' }
  };
  const p = palettes[name] || palettes.Maya;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="rounded-full shrink-0 border-2 border-white/30 shadow-md">
      <circle cx="32" cy="32" r="32" fill={p.bg} />
      {/* Shoulders / Academy Blazer */}
      <path d="M12 62 C14 46, 50 46, 52 62 Z" fill={p.shirt} />
      <path d="M26 48 L32 58 L38 48 Z" fill="#ffffff" />
      {/* Back Hair */}
      <circle cx="32" cy="27" r="16" fill={p.hair} />
      {/* Face */}
      <circle cx="32" cy="30" r="12.5" fill={p.skin} />
      {/* Anime Hair Bangs */}
      <path d="M18 27 C20 14, 44 14, 46 27 C41 21, 35 20, 32 25 C28 20, 22 21, 18 27 Z" fill={p.hair} />
      {/* Expressive Anime Eyes */}
      <ellipse cx="27" cy="31" rx="2.3" ry="2.8" fill="#0f172a" />
      <ellipse cx="37" cy="31" rx="2.3" ry="2.8" fill="#0f172a" />
      <circle cx="27.8" cy="30" r="0.9" fill="#ffffff" />
      <circle cx="37.8" cy="30" r="0.9" fill="#ffffff" />
      {/* Smile */}
      <path d="M28 37 Q32 40 36 37" fill="none" stroke="#9f1239" strokeWidth="1.8" strokeLinecap="round" />
      {/* Accent Collar Pin */}
      <circle cx="32" cy="54" r="2.2" fill={p.accent} />
    </svg>
  );
}

export function VaultKeyArt({ kind, size = 34 }) {
  if (kind === 'Gold Key') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0 drop-shadow-[0_0_8px_rgba(250,204,21,0.7)]">
        <circle cx="15" cy="24" r="9" fill="#facc15" stroke="#fef08a" strokeWidth="2.5" />
        <circle cx="15" cy="24" r="3.5" fill="#451a03" />
        <rect x="23" y="21.5" width="18" height="5" rx="2.5" fill="#facc15" />
        <rect x="31" y="26" width="3.5" height="6" rx="1" fill="#eab308" />
        <rect x="37" y="26" width="3.5" height="8" rx="1" fill="#eab308" />
      </svg>
    );
  }
  if (kind === 'Cyber Key') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]">
        <polygon points="15,13 24,18 24,30 15,35 6,30 6,18" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.5" />
        <circle cx="15" cy="24" r="4" fill="#e0f2fe" />
        <rect x="24" y="21.5" width="18" height="5" rx="2" fill="#38bdf8" />
        <rect x="33" y="26" width="3" height="6" fill="#7dd3fc" />
        <rect x="38" y="26" width="3" height="7" fill="#7dd3fc" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)]">
      <polygon points="15,12 24,24 15,36 6,24" fill="#e11d48" stroke="#fda4af" strokeWidth="2.5" />
      <circle cx="15" cy="24" r="3.2" fill="#ffe4e6" />
      <rect x="22" y="21.5" width="20" height="5" rx="2.5" fill="#fb7185" />
      <rect x="32" y="26" width="3.5" height="6" fill="#fda4af" />
      <rect x="38" y="26" width="3.5" height="8" fill="#fda4af" />
    </svg>
  );
}

export function OddItemIllustration({ id, size = 54 }) {
  if (id === 'telescope') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">
        <line x1="30" y1="36" x2="18" y2="56" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="34" y1="36" x2="46" y2="56" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="32" y1="36" x2="32" y2="58" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <g transform="rotate(-24 32 28)">
          <rect x="14" y="21" width="34" height="12" rx="4" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
          <rect x="46" y="19" width="8" height="16" rx="2" fill="#facc15" />
          <rect x="8" y="23" width="8" height="8" rx="2" fill="#1e293b" />
        </g>
      </svg>
    );
  }
  if (id === 'microscope') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="drop-shadow-[0_0_10px_rgba(192,132,252,0.6)]">
        <rect x="16" y="50" width="32" height="7" rx="3" fill="#c084fc" />
        <path d="M40 50 C48 44, 48 24, 38 18" fill="none" stroke="#a855f7" strokeWidth="5" strokeLinecap="round" />
        <rect x="24" y="12" width="11" height="22" rx="3" transform="rotate(18 29 22)" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        <rect x="19" y="38" width="20" height="4" rx="2" fill="#facc15" />
      </svg>
    );
  }
  if (id === 'compass') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className="drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]">
        <circle cx="32" cy="34" r="21" fill="#1e1b4b" stroke="#facc15" strokeWidth="3.5" />
        <circle cx="32" cy="10" r="4" fill="none" stroke="#facc15" strokeWidth="2.5" />
        <polygon points="32,18 37,34 32,31 27,34" fill="#ef4444" />
        <polygon points="32,50 37,34 32,37 27,34" fill="#e2e8f0" />
        <circle cx="32" cy="34" r="3" fill="#facc15" />
      </svg>
    );
  }
  // guitar (odd one out!)
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="drop-shadow-[0_0_10px_rgba(251,146,60,0.65)]">
      <line x1="48" y1="10" x2="31" y2="27" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
      <rect x="46" y="6" width="8" height="8" rx="2" fill="#fb923c" />
      <circle cx="23" cy="40" r="13" fill="#ea580c" stroke="#fed7aa" strokeWidth="2.5" />
      <circle cx="32" cy="31" r="9" fill="#ea580c" stroke="#fed7aa" strokeWidth="2.5" />
      <circle cx="25" cy="38" r="4.5" fill="#431407" stroke="#fde047" strokeWidth="1.5" />
    </svg>
  );
}
