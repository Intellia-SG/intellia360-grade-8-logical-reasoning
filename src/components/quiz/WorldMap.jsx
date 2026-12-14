import React from 'react';
import { Lock, Star, MapPin } from 'lucide-react';
import { PRACTICE_WORLDS } from '../../logicData.js';
import { calcStars, canUnlockWorld } from '../../utils/scoring.js';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld }) {
  return (
    <div className="world-map-wrapper">
      <div className="world-map-header">
        <MapPin size={18} color="#00e5ff" />
        <h3>Logical Reasoning Expedition (10 Worlds — 6/10 Unlocks Next World)</h3>
      </div>

      <div className="world-scroll-container custom-scroll">
        {PRACTICE_WORLDS.map((w, idx) => {
          const isUnlocked = idx === 0 || canUnlockWorld(worldScores[idx - 1]);
          const score = worldScores[idx];
          const stars = calcStars(score);
          const isActive = idx === currentWorld;

          return (
            <button
              key={w.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectWorld(idx)}
              className={`world-card-chip ${isActive ? 'active-world' : ''} ${!isUnlocked ? 'locked' : ''}`}
              title={isUnlocked ? `${w.name} (${w.concept})` : 'Score 6/10 in previous world to unlock'}
            >
              <div className="flex items-center justify-between w-full">
                <span className="world-num-badge">World {idx + 1}</span>
                <span>{isUnlocked ? w.icon : <Lock size={13} color="rgba(255,255,255,0.45)" />}</span>
              </div>
              <div className="world-landmark-title">{w.name}</div>
              <div className="world-country-name">{w.concept}</div>

              {isUnlocked ? (
                <div className="world-stars-row">
                  {[1, 2, 3].map(s => (
                    <Star
                      key={s}
                      size={14}
                      className={s <= stars ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                  {score !== null && score !== undefined && (
                    <span style={{ marginLeft: 6, fontSize: '0.72rem', color: '#ffd54f', fontWeight: 800 }}>
                      {score}/10
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-[11px] text-slate-400 font-bold mt-1">Need 6/10</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
