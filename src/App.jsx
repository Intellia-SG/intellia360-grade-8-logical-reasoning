import React, { useReducer, useEffect, useState } from 'react';
import { Home, Volume2, VolumeX } from 'lucide-react';
import { setMuted, stopNarration, unlockAudio, playClick } from './audio.js';
import FloatingSymbols from './components/FloatingSymbols.jsx';
import JourneyBar from './components/JourneyBar.jsx';
import IntroScreen from './components/IntroScreen.jsx';
import { WonderPhase } from './stages/WonderPhase.jsx';
import { StoryPhase } from './stages/StoryPhase.jsx';
import { SimulatePhase } from './stages/SimulatePhase.jsx';
import { PracticePhase } from './stages/PracticePhase.jsx';
import { ReflectPhase } from './stages/ReflectPhase.jsx';
import { BADGES, checkNewBadges } from './utils/badgeEngine.js';
import { preloadStoryImages } from './utils/imagePreloader.js';

const STORAGE_KEY = 'logicquest_state_v1';

const INITIAL_STATE = {
  phase: 'intro',
  audioEnabled: true,
  wonderVote: null,
  simStationsComplete: [false, false, false],
  phaseComplete: {
    wonder: false,
    story: false,
    simulate: false,
    practice: false,
    reflect: false,
  },
  currentWorld: 0,
  worldScores: Array(10).fill(null),
  xp: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      phaseComplete: { ...INITIAL_STATE.phaseComplete, ...(parsed.phaseComplete || {}) },
      simStationsComplete: Array.isArray(parsed.simStationsComplete)
        ? parsed.simStationsComplete
        : [false, false, false],
      worldScores: Array.isArray(parsed.worldScores)
        ? parsed.worldScores
        : Array(10).fill(null),
    };
  } catch {
    return INITIAL_STATE;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PHASE':
      return { ...state, phase: action.payload };
    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled };
    case 'SET_WONDER_VOTE':
      return { ...state, wonderVote: action.payload };
    case 'UPDATE_SIM_STATIONS': {
      const allDone = action.payload.every(Boolean);
      return {
        ...state,
        simStationsComplete: action.payload,
        phaseComplete: {
          ...state.phaseComplete,
          simulate: state.phaseComplete.simulate || allDone,
        },
      };
    }
    case 'COMPLETE_PHASE_AND_GO':
      return {
        ...state,
        phase: action.payload.next,
        phaseComplete: {
          ...state.phaseComplete,
          [action.payload.completed]: true,
        },
      };
    case 'SET_WORLD':
      return { ...state, currentWorld: action.payload };
    case 'RECORD_ANSWER': {
      const nextStreak = action.payload.isCorrect ? state.streak + 1 : 0;
      const nextMax = Math.max(state.maxStreak, nextStreak);
      return {
        ...state,
        xp: state.xp + (action.payload.xpEarned || 0),
        streak: nextStreak,
        maxStreak: nextMax,
      };
    }
    case 'FINISH_WORLD': {
      const nextScores = [...state.worldScores];
      const prev = nextScores[action.payload.worldIndex];
      nextScores[action.payload.worldIndex] =
        prev === null ? action.payload.score : Math.max(prev, action.payload.score);
      const anyPassed = nextScores.some(s => s !== null && s >= 6);
      return {
        ...state,
        worldScores: nextScores,
        phaseComplete: {
          ...state.phaseComplete,
          practice: state.phaseComplete.practice || anyPassed,
        },
      };
    }
    case 'COMPLETE_REFLECT':
      return {
        ...state,
        phaseComplete: { ...state.phaseComplete, reflect: true },
      };
    case 'UNLOCK_BADGES':
      return {
        ...state,
        badges: [...new Set([...state.badges, ...action.payload])],
      };
    case 'RESET_SESSION':
      return { ...INITIAL_STATE };
    default:
      return state;
  }
}

export function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);
  const [toastBadge, setToastBadge] = useState(null);

  useEffect(() => {
    setMuted(!state.audioEnabled);
  }, [state.audioEnabled]);

  useEffect(() => {
    const startPreload = () => preloadStoryImages(0);
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(startPreload, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(startPreload, 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  useEffect(() => {
    const newIds = checkNewBadges(state);
    if (newIds.length > 0) {
      dispatch({ type: 'UNLOCK_BADGES', payload: newIds });
      const firstBadge = BADGES.find(b => b.id === newIds[0]);
      if (firstBadge) {
        setToastBadge(firstBadge);
      }
    }
  }, [
    state.wonderVote,
    state.phaseComplete,
    state.simStationsComplete,
    state.worldScores,
    state.maxStreak,
    state.badges,
  ]);

  useEffect(() => {
    if (!toastBadge) return;
    const timer = setTimeout(() => setToastBadge(null), 3500);
    return () => clearTimeout(timer);
  }, [toastBadge]);

  const toggleAudio = () => {
    unlockAudio();
    if (state.audioEnabled) stopNarration();
    dispatch({ type: 'TOGGLE_AUDIO' });
  };

  const goPhase = (p) => {
    unlockAudio();
    playClick();
    stopNarration();
    dispatch({ type: 'SET_PHASE', payload: p });
  };

  return (
    <div className="app-container custom-scroll">
      <FloatingSymbols />

      {state.phase !== 'intro' && (
        <button
          type="button"
          className="home-btn"
          onClick={() => goPhase('intro')}
          title="Return to Home Screen"
        >
          <Home size={18} />
          <span>Home</span>
        </button>
      )}

      {state.phase === 'intro' && (
        <button
          type="button"
          className="audio-toggle-btn"
          onClick={toggleAudio}
          title={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
          aria-label={state.audioEnabled ? 'Mute Voice Audio' : 'Enable Voice Audio'}
        >
          {state.audioEnabled ? (
            <Volume2 size={22} color="#ffd54f" />
          ) : (
            <VolumeX size={22} color="#ff6b6b" />
          )}
        </button>
      )}

      <JourneyBar
        currentPhase={state.phase}
        onSelectPhase={goPhase}
        completedPhases={state.phaseComplete}
        audioEnabled={state.audioEnabled}
        onToggleAudio={toggleAudio}
      />

      <main className="main-stage">
        {state.phase === 'intro' && (
          <IntroScreen
            simulateComplete={state.phaseComplete.simulate}
            onStart={() => goPhase('wonder')}
            onSelectPhase={goPhase}
          />
        )}

        {state.phase === 'wonder' && (
          <WonderPhase
            muted={!state.audioEnabled}
            wonderVote={state.wonderVote}
            onVote={(v) => dispatch({ type: 'SET_WONDER_VOTE', payload: v })}
            onNext={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'wonder', next: 'story' },
              });
            }}
          />
        )}

        {state.phase === 'story' && (
          <StoryPhase
            muted={!state.audioEnabled}
            wonderVote={state.wonderVote}
            onDone={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'story', next: 'simulate' },
              });
            }}
          />
        )}

        {state.phase === 'simulate' && (
          <SimulatePhase
            muted={!state.audioEnabled}
            completedStations={state.simStationsComplete}
            setCompletedStations={(arr) =>
              dispatch({ type: 'UPDATE_SIM_STATIONS', payload: arr })
            }
            onNext={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'simulate', next: 'practice' },
              });
            }}
          />
        )}

        {state.phase === 'practice' && (
          <PracticePhase
            state={state}
            muted={!state.audioEnabled}
            onSelectWorld={(w) => dispatch({ type: 'SET_WORLD', payload: w })}
            onRecordAnswer={(p) => dispatch({ type: 'RECORD_ANSWER', payload: p })}
            onFinishWorld={(p) => dispatch({ type: 'FINISH_WORLD', payload: p })}
            onNextPhase={() => {
              stopNarration();
              dispatch({
                type: 'COMPLETE_PHASE_AND_GO',
                payload: { completed: 'practice', next: 'reflect' },
              });
            }}
          />
        )}

        {state.phase === 'reflect' && (
          <ReflectPhase
            xp={state.xp}
            worldScores={state.worldScores}
            unlockedBadges={state.badges}
            bestStreak={state.maxStreak}
            muted={!state.audioEnabled}
            onCompleteReflect={() => dispatch({ type: 'COMPLETE_REFLECT' })}
            onRestart={() => {
              stopNarration();
              try {
                localStorage.removeItem(STORAGE_KEY);
              } catch {}
              dispatch({ type: 'RESET_SESSION' });
            }}
          />
        )}
      </main>

      {toastBadge && (
        <div className="badge-toast" role="status">
          <span style={{ fontSize: '1.8rem' }}>{toastBadge.icon}</span>
          <div>
            <div style={{ fontSize: '0.78rem', color: '#ffd54f', fontWeight: 800 }}>
              BADGE UNLOCKED!
            </div>
            <div style={{ fontWeight: 800, color: '#ffffff' }}>{toastBadge.name}</div>
          </div>
        </div>
      )}
    </div>
  );
}
