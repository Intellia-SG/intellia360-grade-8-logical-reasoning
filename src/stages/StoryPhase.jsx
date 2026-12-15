import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import Mascot from '../components/Mascot.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration, playClick } from '../audio.js';
import { isImageReady, preloadImage, preloadStoryImages } from '../utils/imagePreloader.js';

const STORY_SLIDES = [
  {
    id: 1,
    badge: "Concept Overview",
    title: "What is Logical Reasoning?",
    audioKey: "story_1",
    image: "/assets/images/slide1.jpg",
    body: "Logical reasoning is the art of spotting patterns and proving conclusions using clear rules. From cracking codes to solving detective mysteries, strong logic helps you think clearly in math, science, and everyday decisions.",
    quote: "Good logic turns hidden clues into certain answers!",
    bubble: "Let's unlock all 9 reasoning tools step by step!"
  },
  {
    id: 2,
    badge: "Concept 1 · Number Series",
    title: "Number Series: Spotting the Growth Rule",
    audioKey: "story_2",
    image: "/assets/images/slide2.jpg",
    body: "A number series follows a hidden arithmetic or geometric rule. Check the gap between neighbors first: it might add a constant step, grow step by step (+4, +6, +8), multiply by a factor, or follow squares like 1, 4, 9, 16!",
    quote: "Example: 2, 6, 12, 20, 30 → gaps are +4, +6, +8, +10!",
    bubble: "Always write the differences between neighbors first!"
  },
  {
    id: 3,
    badge: "Concept 2 · Alphabet Series",
    title: "Alphabet Series: Letters as Positions",
    audioKey: "story_3",
    image: "/assets/images/slide3.jpg",
    body: "An alphabet series turns letters into positions from A = 1 to Z = 26. Count forward or backward jumps between letters, or watch for alternating pairs moving in opposite directions.",
    quote: "Example: A (+2) → C (+3) → F (+4) → J (+5) → O!",
    bubble: "Memorizing EJOTY (5, 10, 15, 20, 25) makes letter jumps fast!"
  },
  {
    id: 4,
    badge: "Concept 3 · Analogies",
    title: "Analogies: Matching Relationships",
    audioKey: "story_4",
    image: "/assets/images/slide4.jpg",
    body: "Analogies compare two pairs that share the exact same relationship, written as A : B :: C : D. Identify the precise link—such as tool and action, part and whole, or opposite—and apply it to the second pair.",
    quote: "Key : Padlock :: Thermometer : Heat   (tool ↔ target!)",
    bubble: "Make a short sentence linking A to B, then test that same sentence on C!"
  },
  {
    id: 5,
    badge: "Concept 4 · Classification",
    title: "Classification & Odd One Out",
    audioKey: "story_5",
    image: "/assets/images/slide5.jpg",
    body: "In classification and odd one out, three items belong to one shared family while one breaks the rule. Compare properties like prime numbers, shapes, categories, or letter patterns to spot the outlier.",
    quote: "17, 23, 29, 27 → 27 is the odd one out (composite, while others are prime)!",
    bubble: "Look for what unites THREE items—not just one random difference!"
  },
  {
    id: 6,
    badge: "Concept 5 · Coding-Decoding",
    title: "Coding-Decoding: Secret Ciphers",
    audioKey: "story_6",
    image: "/assets/images/slide6.jpg",
    body: "Coding and decoding transforms words or numbers using a secret cipher rule. Test letter shifts like +2, reversed alphabets where A pairs with Z (sum = 27), or direct letter-to-number substitutions.",
    quote: "If LOGIC (+1) → MPHJD, then CODE (+1) → DPEF!",
    bubble: "Check letter-by-letter alignment before jumping to conclusions!"
  },
  {
    id: 7,
    badge: "Concept 6 · Direction Sense",
    title: "Direction Sense: Navigating the Grid",
    audioKey: "story_7",
    image: "/assets/images/slide7.jpg",
    body: "Direction sense tracks movement across North, East, South, and West. Sketch every 90-degree left or right turn carefully, and use a right triangle shortcut (a² + b² = c²) to find the straight-line distance back to start.",
    quote: "3 m North + 4 m East = √(3² + 4²) = 5 m from start!",
    bubble: "Right turns go clockwise (N→E→S→W); left turns go counter-clockwise!"
  },
  {
    id: 8,
    badge: "Concept 7 · Blood Relations",
    title: "Blood Relations: Generation Trees",
    audioKey: "story_8",
    image: "/assets/images/slide8.jpg",
    body: "Blood relations map family connections across generations. Draw a quick tree separating grandparents, parents, and children, and trace step by step from the speaker to the target relative.",
    quote: "Mother's only brother's son = Your Cousin!",
    bubble: "Break long sentences backward from 'my' to trace every link cleanly!"
  },
  {
    id: 9,
    badge: "Concept 8 · Logical Puzzles",
    title: "Logical Puzzles: Clue Elimination",
    audioKey: "story_9",
    image: "/assets/images/slide9.jpg",
    body: "Logical puzzles combine multiple clues into one consistent picture without guessing. Use ordered slots for seating clues and elimination grids (✓ and ✗) to cross out impossible matches.",
    quote: "Rule of Elimination: Crossing out what CANNOT be true reveals what MUST be true!",
    bubble: "Start with the most fixed clue first, like 'Zara sits at Seat 4'!"
  },
  {
    id: 10,
    badge: "Concept 9 · Syllogisms",
    title: "Syllogisms: Proving With Venn Circles",
    audioKey: "story_10",
    image: "/assets/images/slide10.jpg",
    body: "Syllogisms test what must follow from All, Some, and No statements. Draw Venn circles to visualize every valid overlap—never assume anything outside the given premises! Now step into the Logic Labs!",
    quote: "All A are B + All B are C ⇒ All A are C (Always True!)",
    bubble: "Ready to test all 9 skills inside the Detective Logic Labs?"
  }
];

export function StoryPhase({ muted, wonderVote, onDone }) {
  const [panelIdx, setPanelIdx] = useState(0);
  const slide = STORY_SLIDES[panelIdx];
  const imgRef = useRef(null);
  const [imgLoaded, setImgLoaded] = useState(() => isImageReady(slide.image));

  useEffect(() => {
    preloadStoryImages(panelIdx);

    if (isImageReady(slide.image)) {
      setImgLoaded(true);
      return;
    }

    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
      return;
    }

    setImgLoaded(false);
    let cancelled = false;
    preloadImage(slide.image, { highPriority: true }).then(() => {
      if (!cancelled) setImgLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [panelIdx, slide.image]);

  useEffect(() => {
    const audioData = AUDIO_MAP[slide.audioKey];
    if (audioData && !muted) {
      narrate(audioData, true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [panelIdx, muted, slide.audioKey]);

  const handleNext = () => {
    playClick();
    stopNarration();
    if (panelIdx < STORY_SLIDES.length - 1) {
      setPanelIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const handlePrev = () => {
    playClick();
    stopNarration();
    if (panelIdx > 0) setPanelIdx(i => i - 1);
  };

  return (
    <div className="phase-container">
      <div className="glass-card phase-card">
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 2 — STORY</span>
            <h2>The 9 Tools of Logical Deduction</h2>
          </div>
          <div className="panel-dots">
            {STORY_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Panel ${i + 1}`}
                onClick={() => {
                  playClick();
                  stopNarration();
                  setPanelIdx(i);
                }}
                className={`panel-dot ${i === panelIdx ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

        <div className="story-content-wrapper">
          {/* Left Visual Card */}
          <div className="story-visual-card">
            <div className="story-card-top-bar">
              <span className="story-location-badge">
                <Sparkles size={15} />
                <span>{slide.badge}</span>
              </span>
              <span className="panel-counter-badge">
                Panel {panelIdx + 1} / {STORY_SLIDES.length}
              </span>
            </div>

            <div className="visual-graphic-container">
              {!imgLoaded && <div className="story-img-skeleton" aria-hidden="true" />}
              <img
                ref={imgRef}
                key={slide.id}
                src={slide.image}
                alt={slide.title}
                decoding="async"
                loading="eager"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgLoaded(true)}
                className={`story-panel-img ${imgLoaded ? 'is-ready' : 'is-loading'}`}
              />
            </div>
          </div>

          {/* Right Narrative Card */}
          <div className="story-text-card">
            <h3 className="story-title">{slide.title}</h3>

            {panelIdx === 0 && wonderVote && (
              <div
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  background: 'rgba(0, 229, 255, 0.12)',
                  border: '1px solid rgba(0, 229, 255, 0.35)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#00e5ff',
                }}
              >
                {wonderVote === 'deduction'
                  ? 'Your Wonder prediction: Patterns + rules give 100% certainty — let us prove why!'
                  : 'Your Wonder prediction: You wondered if guessing is needed — let us show how logic proves every digit!'}
              </div>
            )}

            <div className="story-dialog-box">
              <p className="story-body-text">{slide.body}</p>
            </div>

            <div
              style={{
                background: 'rgba(255, 193, 7, 0.12)',
                border: '1px solid rgba(255, 193, 7, 0.45)',
                borderRadius: 14,
                padding: '10px 16px',
                color: '#ffd54f',
                fontWeight: 800,
                fontSize: '0.95rem',
                textAlign: 'center',
              }}
            >
              ✨ {slide.quote} ✨
            </div>

            <div className="story-mascot-companion">
              <div className="flex items-center gap-3 flex-1">
                <Mascot mood={panelIdx === STORY_SLIDES.length - 1 ? 'celebrating' : 'curious'} size="medium" />
                <span className="text-sm font-bold text-slate-200 italic">"{slide.bubble}"</span>
              </div>

              <div className="story-nav-buttons">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={panelIdx === 0}
                >
                  <ArrowLeft size={16} />
                  <span>Prev</span>
                </button>
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  <span>{panelIdx < STORY_SLIDES.length - 1 ? 'Next Panel' : 'Enter Detective Lab'}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
