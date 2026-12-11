// Turns the nine answers into a collector profile.
//   Questions 1–3 → three character scales: energy (calm…bold), social (solitary…together), mode (planned…spontaneous)
//   Questions 4–6 → taste: palette, drawing style, surface finish
//   Questions 7–9 → outlook: what to protect, what a good life is, how a story should end

const { QUESTIONS } = require("./questions");

// Names for each combination of the three character scales: [energy][social][mode]
// key: energy (c = calm, b = bold) + social (s = solitary, t = together) + mode (p = planned, f = free)
const ARCHETYPES = {
  csp: { name: "The Keeper", line: "Patient, precise and loyal to the things that last." },
  csf: { name: "The Wanderer", line: "Quiet on the outside, restless with curiosity inside." },
  ctp: { name: "The Host", line: "Steady and warm; people gather where you are." },
  ctf: { name: "The Confidant", line: "Gentle, open and easy to tell a secret to." },
  bsp: { name: "The Architect", line: "Driven and exact; you build your own path." },
  bsf: { name: "The Maverick", line: "Independent and bold; rules are suggestions." },
  btp: { name: "The Captain", line: "Clear and energetic; others follow your lead." },
  btf: { name: "The Spark", line: "Bright, quick and impossible to ignore." },
};

const PALETTES = {
  night: { name: "Night", colors: ["#121726", "#2c3554", "#9aa6c7", "#e6e9f2"], words: "deep ink blue, slate, moonlit silver" },
  petal: { name: "Petal", colors: ["#f3e6e8", "#e5b9c3", "#b9a7cf", "#7d5f86"], words: "blush pink, ivory, soft lavender, dusty plum" },
  signal: { name: "Signal", colors: ["#101436", "#1f3fbf", "#ff7a2f", "#ffd84a"], words: "cobalt blue, tangerine orange, lemon yellow, midnight" },
  earth: { name: "Earth", colors: ["#3d4a2f", "#a65f3c", "#d9c49a", "#f2ead8"], words: "moss green, terracotta clay, sand, bone white" },
};

const STYLES = {
  minimal: { name: "Minimal line", words: "minimalist illustration, few clean lines, generous empty space" },
  ornate: { name: "Ornamental", words: "intricate ornamental illustration, fine decorative linework, rich detail" },
  graphic: { name: "Bold graphic", words: "bold graphic poster style, flat shapes, strong geometry, screen-print look" },
  painterly: { name: "Painterly", words: "painterly illustration, visible brushstrokes, soft gouache texture" },
};

const FINISHES = {
  matte: "matte stone-like finish",
  gloss: "deep glossy lacquer finish",
  organic: "warm, natural, slightly worn texture",
  translucent: "airy, frosted, light-filled atmosphere",
};

const WORLDS = {
  tradition: { name: "Tradition", words: "old architecture, heritage patterns, lanterns" },
  future: { name: "Future", words: "orbits, light trails, imagined machines" },
  nature: { name: "Nature", words: "mountains, wind, wild plants, open sky" },
  city: { name: "City", words: "night streets, windows lit up, rooftops" },
};

const VALUES = {
  freedom: "freedom and open horizons",
  belonging: "closeness and the people you love",
  mastery: "skill, focus and craft",
  legacy: "beauty that outlasts you",
};

const MOODS = {
  hopeful: { name: "Hopeful", words: "quiet, hopeful, dawn light" },
  melancholic: { name: "Bittersweet", words: "bittersweet, nostalgic, soft dusk light" },
  dramatic: { name: "Dramatic", words: "dramatic, dynamic, strong contrast" },
  mysterious: { name: "Mysterious", words: "mysterious, dreamlike, a hint of the unknown" },
};

function buildProfile(answers) {
  const scales = { energy: 0, social: 0, mode: 0 };
  const picks = {};

  for (const question of QUESTIONS) {
    const answer = question.answers.find((a) => a.id === answers[question.id]);
    if (!answer) throw new Error(`Missing answer for ${question.id}`);
    for (const [key, value] of Object.entries(answer.score)) {
      if (typeof value === "number") scales[key] += value;
      else picks[key] = value;
    }
  }

  const key = (scales.energy > 0 ? "b" : "c") + (scales.social > 0 ? "t" : "s") + (scales.mode > 0 ? "f" : "p");
  const archetype = ARCHETYPES[key];

  // Scales from −6..+6 to 0..100 for the bars on the result page
  const percent = (v) => Math.round(((Math.max(-6, Math.min(6, v)) + 6) / 12) * 100);

  return {
    archetype: archetype.name,
    line: archetype.line,
    scales: [
      { left: "Calm", right: "Bold", value: percent(scales.energy) },
      { left: "Solitary", right: "Together", value: percent(scales.social) },
      { left: "Planned", right: "Spontaneous", value: percent(scales.mode) },
    ],
    palette: { id: picks.palette, ...PALETTES[picks.palette] },
    style: { id: picks.style, ...STYLES[picks.style] },
    finish: { id: picks.finish, words: FINISHES[picks.finish] },
    world: { id: picks.world, ...WORLDS[picks.world] },
    value: { id: picks.value, words: VALUES[picks.value] },
    mood: { id: picks.mood, ...MOODS[picks.mood] },
  };
}

module.exports = { buildProfile };
