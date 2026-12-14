export const BADGES = [
  {
    id: 'curiosity_spark',
    icon: '🔍',
    name: 'Vault Inquisitor',
    description: 'Cast your deduction prediction in the Wonder phase',
    check: (s) => Boolean(s.wonderVote),
  },
  {
    id: 'story_scholar',
    icon: '📖',
    name: 'Lore Decoder',
    description: 'Complete all 10 Logical Reasoning story panels',
    check: (s) => Boolean(s.phaseComplete?.story),
  },
  {
    id: 'lab_master',
    icon: '🧪',
    name: 'Lab Alchemist',
    description: 'Complete all 3 Logic Simulation stations',
    check: (s) => Array.isArray(s.simStationsComplete) && s.simStationsComplete.every(Boolean),
  },
  {
    id: 'pattern_ace',
    icon: '🔢',
    name: 'Pattern Ace',
    description: 'Score 6/10+ in both Number Nexus and Alphabet Citadel',
    check: (s) => (s.worldScores?.[0] ?? 0) >= 6 && (s.worldScores?.[1] ?? 0) >= 6,
  },
  {
    id: 'cipher_breaker',
    icon: '🔐',
    name: 'Cipher Breaker',
    description: 'Score 8/10+ in Cipher Vault (Coding-Decoding)',
    check: (s) => (s.worldScores?.[4] ?? 0) >= 8,
  },
  {
    id: 'syllogism_sage',
    icon: '⭕',
    name: 'Venn Sage',
    description: 'Clear Venn Sanctuary (Syllogisms) with 6/10+',
    check: (s) => (s.worldScores?.[8] ?? 0) >= 6,
  },
  {
    id: 'perfect_logic',
    icon: '💎',
    name: 'Flawless Deduction',
    description: 'Score 10/10 in any Practice World',
    check: (s) => Array.isArray(s.worldScores) && s.worldScores.some((w) => w === 10),
  },
  {
    id: 'streak_star',
    icon: '🔥',
    name: 'Streak Star',
    description: 'Reach a streak of 10 correct answers in a row',
    check: (s) => (s.maxStreak || 0) >= 10,
  },
];

export const checkNewBadges = (s) =>
  BADGES.filter((b) => !(s.badges || []).includes(b.id) && b.check(s)).map((b) => b.id);
