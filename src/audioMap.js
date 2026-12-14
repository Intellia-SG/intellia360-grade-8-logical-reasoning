/* =========================================================================
   AUDIO MAP — Complete Pre-generated ElevenLabs Audio Registry
   Includes:
     - Phase narrations (Wonder, Story 1-10, Reflect)
     - Per-Lab Simulation Guidance (sim_1_1 .. sim_3_3)
     - All 100 Practice Questions (w0_q0_q .. w9_q9_q)
     - All 100 Practice Hints (w0_q0_h .. w9_q9_h)
   ========================================================================= */
import { PRACTICE_BANK } from './logicData.js';

const BASE_AUDIO_MAP = {
  wonder_1: {
    text: "Imagine a vault with three clues, and only one code opens it. How can Grade 8 thinkers solve mysteries with 100 percent certainty instead of guessing?",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Logical reasoning is the art of spotting patterns and proving conclusions using clear rules. From cracking codes to solving detective mysteries, strong logic helps you think clearly in math, science, and everyday decisions.",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "A number series follows a hidden arithmetic or geometric rule. Check the gap between neighbors first: it might add a constant step, grow step by step like plus 4, plus 6, plus 8, multiply by a factor, or follow squares like 1, 4, 9, 16!",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "An alphabet series turns letters into positions from A equals 1 to Z equals 26. Count forward or backward jumps between letters, or watch for alternating pairs moving in opposite directions.",
    style: "statement",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "Analogies compare two pairs that share the exact same relationship, written as A is to B, as C is to D. Identify the precise link, such as tool and action, part and whole, or opposite, and apply it to the second pair.",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "In classification and odd one out, three items belong to one shared family while one breaks the rule. Compare properties like prime numbers, shapes, categories, or letter patterns to spot the outlier.",
    style: "statement",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "Coding and decoding transforms words or numbers using a secret cipher rule. Test letter shifts like plus 2, reversed alphabets where A pairs with Z, or direct letter-to-number substitutions.",
    style: "encouragement",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "Direction sense tracks movement across North, East, South, and West. Sketch every 90 degree left or right turn carefully, and use the right triangle shortcut, a squared plus b squared equals c squared, to find the straight-line distance back to start.",
    style: "emphasis",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Blood relations map family connections across generations. Draw a quick tree separating grandparents, parents, and children, and trace step by step from the speaker to the target relative.",
    style: "statement",
    file: "/assets/audio/story_8.mp3"
  },
  story_9: {
    text: "Logical puzzles combine multiple clues into one consistent picture without guessing. Use ordered slots for seating clues and elimination grids with checkmarks and crosses to rule out impossible matches.",
    style: "encouragement",
    file: "/assets/audio/story_9.mp3"
  },
  story_10: {
    text: "Syllogisms test what must follow from All, Some, and No statements. Draw Venn circles to visualize every valid overlap, and never assume anything outside the given premises! Now step into the Logic Labs!",
    style: "celebration",
    file: "/assets/audio/story_10.mp3"
  },

  /* Simulation Guidance (Station 1..3 × Lab 1..3) */
  sim_1_1: {
    text: "Welcome to Missing Number Challenge! Analyze the step gaps between neighbors, click Reveal Step Gaps if you want a visual clue, and enter the missing number.",
    style: "encouragement",
    file: "/assets/audio/sim_1_1.mp3"
  },
  sim_1_2: {
    text: "Welcome to Crack the Secret Code! Spin the interactive cipher shift dial until the sample clue aligns, then encode the target word and verify.",
    style: "encouragement",
    file: "/assets/audio/sim_1_2.mp3"
  },
  sim_1_3: {
    text: "Welcome to Find the Odd One Out! Three cards share one hidden logical rule. Spot and click the single rule-breaker across all three rounds.",
    style: "encouragement",
    file: "/assets/audio/sim_1_3.mp3"
  },
  sim_2_1: {
    text: "Welcome to Direction Detective! Click Trace Next to step through Nova's compass turns on the grid, then answer the facing or distance question.",
    style: "statement",
    file: "/assets/audio/sim_2_1.mp3"
  },
  sim_2_2: {
    text: "Welcome to the Family Relationship Puzzle! Read the clue, inspect the multi-generation tree, and deduce the exact relationship between family members.",
    style: "statement",
    file: "/assets/audio/sim_2_2.mp3"
  },
  sim_2_3: {
    text: "Welcome to the Alphabet and Analogy Forge! Click any letter on the A to Z ruler to inspect its position and opposite pair, then complete the analogy below.",
    style: "statement",
    file: "/assets/audio/sim_2_3.mp3"
  },
  sim_3_1: {
    text: "Welcome to the Syllogism Venn Lab! Switch between premise modes, inspect the overlapping Venn circles, and test whether the conclusion definitely follows.",
    style: "question",
    file: "/assets/audio/sim_3_1.mp3"
  },
  sim_3_2: {
    text: "Welcome to the Logical Mystery Lineup! Pick a friend chip and tap Seats 1 through 4 to satisfy every seating clue, then verify your lineup.",
    style: "encouragement",
    file: "/assets/audio/sim_3_2.mp3"
  },
  sim_3_3: {
    text: "Welcome to the Detective Elimination Grid! Tap grid cells to mark crosses and checkmarks based on the clues, and deduce who holds each vault key.",
    style: "question",
    file: "/assets/audio/sim_3_3.mp3"
  },

  reflect_1: {
    text: "Outstanding work completing the Logic Quest! In your own words, explain one logical reasoning strategy you mastered today and how you would use it to solve a tricky puzzle.",
    style: "thinking",
    file: "/assets/audio/reflect_1.mp3"
  }
};

// Register all 100 practice questions + 100 hints automatically
for (const worldBank of PRACTICE_BANK) {
  for (const item of worldBank) {
    BASE_AUDIO_MAP[`${item.id}_q`] = {
      text: item.spokenPrompt || item.prompt,
      style: "question",
      file: `/assets/audio/${item.id}_q.mp3`
    };
    BASE_AUDIO_MAP[`${item.id}_h`] = {
      text: item.spokenHint || item.hint,
      style: "thinking",
      file: `/assets/audio/${item.id}_h.mp3`
    };
  }
}

export const AUDIO_MAP = BASE_AUDIO_MAP;
