import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { LogicDiagram } from '../LogicDiagram.jsx';
import HintOverlay from './HintOverlay.jsx';
import { AUDIO_MAP } from '../../audioMap.js';
import { narrate } from '../../audio.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionRenderer({
  question,
  qIndex = 0,
  onAnswer,
  attemptCount = 0,
  wrongIndices = [],
  audioEnabled = true,
}) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    setSelectedIdx(null);
  }, [question?.id]);

  if (!question) return null;

  const tierLabel = qIndex < 3 ? 'Easy' : qIndex < 7 ? 'Medium' : 'Hard';

  const handleListen = () => {
    const qAudio = AUDIO_MAP[`${question.id}_q`];
    if (qAudio) narrate(qAudio, true);
  };

  const handleListenHint = () => {
    const hAudio = AUDIO_MAP[`${question.id}_h`];
    if (hAudio) narrate(hAudio, true);
  };

  return (
    <div className={`question-renderer-card glass-card ${attemptCount > 0 ? 'animate-shake' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="question-type-badge">
          <span>
            {question.ruleTag} · {tierLabel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {attemptCount > 0 && (
            <button
              type="button"
              onClick={handleListenHint}
              title="Listen to Hint"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(255, 193, 7, 0.14)',
                border: '1px solid rgba(255, 193, 7, 0.4)',
                borderRadius: 999,
                padding: '4px 12px',
                color: '#ffd54f',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              <Volume2 size={15} />
              <span>Hint Audio</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleListen}
            title="Listen to question narration"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 999,
              padding: '4px 12px',
              color: '#00e5ff',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            <Volume2 size={16} />
            <span>Listen</span>
          </button>
        </div>
      </div>

      <h3 className="question-text-title">{question.prompt}</h3>

      {question.diagramData && (
        <div className="question-visual-scaffold">
          <LogicDiagram diagramData={question.diagramData} />
        </div>
      )}

      <div className="mcq-options-grid">
        {(question.options || []).map((opt, idx) => {
          const isWrongTried = wrongIndices.includes(idx);
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              disabled={isWrongTried}
              onClick={() => {
                setSelectedIdx(idx);
                onAnswer({ idx, option: opt });
              }}
              className={`mcq-option-btn ${isSelected ? 'selected' : ''}`}
              style={{
                opacity: isWrongTried ? 0.38 : 1,
                borderColor: isWrongTried ? '#ef5350' : undefined,
                cursor: isWrongTried ? 'not-allowed' : 'pointer',
              }}
            >
              <span className="option-letter">{LETTERS[idx]}.</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      <HintOverlay
        hint1={question.hint}
        ruleTag={question.ruleTag}
        explanation={question.explanation}
        attemptCount={attemptCount}
      />
    </div>
  );
}
