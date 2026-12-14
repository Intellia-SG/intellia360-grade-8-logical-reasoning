import React from 'react';
import { Lock, Volume2, VolumeX } from 'lucide-react';

const JOURNEY_ITEMS = [
  { id: 'wonder', label: 'Wonder', icon: '🔍' },
  { id: 'story', label: 'Story', icon: '📖' },
  { id: 'simulate', label: 'Simulate', icon: '🧪' },
  { id: 'practice', label: 'Practice', icon: '🎮' },
  { id: 'reflect', label: 'Reflect', icon: '📝' },
];

export default function JourneyBar({
  currentPhase,
  onSelectPhase,
  completedPhases = {},
  audioEnabled = true,
  onToggleAudio,
}) {
  if (currentPhase === 'intro') return null;

  const simulateDone = Boolean(completedPhases.simulate);

  return (
    <nav className="journey-bar" aria-label="Learning Journey">
      {JOURNEY_ITEMS.map((item, index) => {
        const isActive = currentPhase === item.id;
        const isCompleted = Boolean(completedPhases[item.id]);
        const isLocked = item.id === 'practice' && !simulateDone;
        const status = isActive ? 'active' : isCompleted ? 'completed' : '';
        const prevCompleted = index > 0 && Boolean(completedPhases[JOURNEY_ITEMS[index - 1].id]);

        return (
          <React.Fragment key={item.id}>
            {index > 0 && (
              <div className={`journey-connector ${prevCompleted ? 'filled' : ''}`} />
            )}
            <div
              className={`journey-step ${status} ${isLocked ? 'locked' : ''}`}
              onClick={() => !isLocked && onSelectPhase(item.id)}
              style={{
                cursor: isLocked ? 'not-allowed' : 'pointer',
                opacity: isLocked ? 0.52 : 1,
              }}
              title={
                isLocked
                  ? 'Complete all 3 Simulation stations to unlock Practice'
                  : `Switch to ${item.label}`
              }
              role="button"
              tabIndex={isLocked ? -1 : 0}
              aria-disabled={isLocked}
              onKeyDown={(e) => {
                if (!isLocked && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectPhase(item.id);
                }
              }}
            >
              <div className="journey-step-dot">
                {isLocked ? <Lock size={13} /> : status === 'completed' ? '✓' : item.icon}
              </div>
              <span className="journey-step-label">{item.label}</span>
            </div>
          </React.Fragment>
        );
      })}

      {onToggleAudio && (
        <button
          type="button"
          className="journey-audio-btn"
          onClick={onToggleAudio}
          title={audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
          aria-label={audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
        >
          {audioEnabled ? (
            <Volume2 size={17} color="#ffd54f" />
          ) : (
            <VolumeX size={17} color="#ff6b6b" />
          )}
        </button>
      )}
    </nav>
  );
}
