import React from 'react';

/**
 * Visual diagram renderer for Practice Quiz cards across all 9 Logical Reasoning concepts
 */
export function LogicDiagram({ diagramData }) {
  if (!diagramData) return null;

  const { type } = diagramData;

  if (type === 'sequence') {
    const { items = [] } = diagramData;
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-2">
        {items.map((item, idx) => {
          const isMissing = item === '?';
          return (
            <React.Fragment key={idx}>
              <div
                className={`min-w-[44px] sm:min-w-[54px] h-11 sm:h-12 px-3 rounded-xl flex items-center justify-center font-display font-900 text-base sm:text-xl shadow-md border-2 ${
                  isMissing
                    ? 'bg-amber-400/20 border-amber-400 text-amber-300 animate-pulse shadow-[0_0_16px_rgba(250,204,21,0.45)]'
                    : 'bg-[#1a0d3d] border-cyan-400/50 text-white'
                }`}
              >
                {item}
              </div>
              {idx < items.length - 1 && (
                <span className="text-cyan-400 font-black text-sm sm:text-base">→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  if (type === 'analogy') {
    const { a, b, c } = diagramData;
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-2">
        <div className="bg-[#1a0d3d] border-2 border-purple-400/50 rounded-xl px-3.5 py-2 font-display font-900 text-sm sm:text-base text-white">
          {a}
        </div>
        <span className="text-amber-400 font-black text-lg">:</span>
        <div className="bg-[#1a0d3d] border-2 border-purple-400/50 rounded-xl px-3.5 py-2 font-display font-900 text-sm sm:text-base text-cyan-300">
          {b}
        </div>
        <span className="text-amber-300 font-black text-lg px-1">::</span>
        <div className="bg-[#1a0d3d] border-2 border-cyan-400/50 rounded-xl px-3.5 py-2 font-display font-900 text-sm sm:text-base text-white">
          {c}
        </div>
        <span className="text-amber-400 font-black text-lg">:</span>
        <div className="bg-amber-400/20 border-2 border-amber-400 rounded-xl px-4 py-2 font-display font-900 text-sm sm:text-base text-amber-300 shadow-[0_0_14px_rgba(250,204,21,0.4)]">
          ?
        </div>
      </div>
    );
  }

  if (type === 'odd') {
    const { items = [] } = diagramData;
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#1a0d3d] border-2 border-purple-400/40 rounded-xl px-3.5 py-2 font-display font-900 text-sm sm:text-base text-cyan-200 shadow-inner"
          >
            {item}
          </div>
        ))}
      </div>
    );
  }

  if (type === 'cipher') {
    const { plain, coded, target } = diagramData;
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 my-2">
        <div className="bg-[#1a0d3d] border-2 border-cyan-400/50 rounded-xl px-4 py-2 flex items-center gap-2 font-mono font-bold text-sm sm:text-base">
          <span className="text-white">{plain}</span>
          <span className="text-amber-400">⇒</span>
          <span className="text-cyan-300">{coded}</span>
        </div>
        <div className="bg-[#1a0d3d] border-2 border-amber-400/60 rounded-xl px-4 py-2 flex items-center gap-2 font-mono font-bold text-sm sm:text-base">
          <span className="text-white">{target}</span>
          <span className="text-amber-400">⇒</span>
          <span className="text-amber-300">???</span>
        </div>
      </div>
    );
  }

  if (type === 'compass') {
    const { startDir } = diagramData;
    return (
      <svg width="150" height="125" viewBox="0 0 160 130" className="my-1 drop-shadow-[0_0_16px_rgba(56,189,248,0.45)]">
        <circle cx="80" cy="65" r="46" fill="rgba(26,13,61,0.85)" stroke="#38bdf8" strokeWidth="2.5" />
        <line x1="80" y1="24" x2="80" y2="106" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="39" y1="65" x2="121" y2="65" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="80" y="15" fill={startDir === 'North' ? '#facc15' : '#cbd5e1'} fontSize="13" fontWeight="900" textAnchor="middle">N</text>
        <text x="136" y="70" fill={startDir === 'East' ? '#facc15' : '#cbd5e1'} fontSize="13" fontWeight="900" textAnchor="middle">E</text>
        <text x="80" y="124" fill={startDir === 'South' ? '#facc15' : '#cbd5e1'} fontSize="13" fontWeight="900" textAnchor="middle">S</text>
        <text x="24" y="70" fill={startDir === 'West' ? '#facc15' : '#cbd5e1'} fontSize="13" fontWeight="900" textAnchor="middle">W</text>
        <circle cx="80" cy="65" r="6" fill="#facc15" />
      </svg>
    );
  }

  if (type === 'compass_path') {
    const { north, east } = diagramData;
    return (
      <svg width="170" height="125" viewBox="0 0 180 130" className="my-1 drop-shadow-[0_0_16px_rgba(250,204,21,0.4)]">
        <rect x="20" y="12" width="140" height="106" rx="14" fill="rgba(26,13,61,0.8)" stroke="rgba(168,85,247,0.35)" strokeWidth="2" />
        <line x1="50" y1="98" x2="50" y2="34" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="34" x2="132" y2="34" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="98" x2="132" y2="34" stroke="#facc15" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx="50" cy="98" r="5.5" fill="#facc15" />
        <circle cx="132" cy="34" r="5.5" fill="#f43f5e" />
        <text x="36" y="70" fill="#38bdf8" fontSize="12" fontWeight="900" textAnchor="middle">{north}m</text>
        <text x="92" y="26" fill="#4ade80" fontSize="12" fontWeight="900" textAnchor="middle">{east}m</text>
        <text x="98" y="78" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle">?</text>
      </svg>
    );
  }

  if (type === 'family') {
    const { tiers = [] } = diagramData;
    return (
      <div className="flex flex-col items-center gap-1.5 my-1.5">
        {tiers.map((tierText, idx) => (
          <React.Fragment key={idx}>
            <div className="bg-[#1a0d3d] border border-purple-400/50 rounded-full px-4 py-1 text-xs sm:text-sm font-extrabold text-amber-200 shadow-sm">
              {tierText}
            </div>
            {idx < tiers.length - 1 && (
              <span className="text-purple-300 text-xs font-black leading-none">↓</span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (type === 'puzzle') {
    const { clues = 3 } = diagramData;
    return (
      <div className="flex items-center justify-center gap-2 my-2">
        {Array.from({ length: clues }).map((_, i) => (
          <div
            key={i}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#1a0d3d] border-2 border-amber-400/50 flex items-center justify-center font-display font-900 text-amber-300 text-sm sm:text-base shadow-md"
          >
            #{i + 1}
          </div>
        ))}
      </div>
    );
  }

  if (type === 'venn') {
    const { mode = 'all_nested' } = diagramData;
    return (
      <svg width="210" height="115" viewBox="0 0 220 120" className="my-1 drop-shadow-[0_0_16px_rgba(168,85,247,0.4)]">
        {mode === 'all_nested' && (
          <g>
            <circle cx="110" cy="60" r="50" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="110" cy="62" r="28" fill="rgba(250,204,21,0.2)" stroke="#facc15" strokeWidth="3" />
            <text x="110" y="66" fill="#facc15" fontSize="11" fontWeight="900" textAnchor="middle">Inner ⊂ Outer</text>
          </g>
        )}
        {mode === 'all_no' && (
          <g>
            <circle cx="72" cy="60" r="44" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="3" />
            <circle cx="72" cy="62" r="23" fill="rgba(250,204,21,0.22)" stroke="#facc15" strokeWidth="2.5" />
            <circle cx="164" cy="60" r="36" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="3" />
            <text x="164" y="64" fill="#fda4af" fontSize="11" fontWeight="900" textAnchor="middle">Disjoint</text>
          </g>
        )}
        {(mode === 'some_all' || mode === 'some_some') && (
          <g>
            <circle cx="82" cy="60" r="40" fill="rgba(192,132,252,0.18)" stroke="#c084fc" strokeWidth="3" />
            <circle cx="136" cy="60" r="40" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="3" />
            <text x="109" y="64" fill="#facc15" fontSize="11" fontWeight="900" textAnchor="middle">Overlap?</text>
          </g>
        )}
      </svg>
    );
  }

  return null;
}
