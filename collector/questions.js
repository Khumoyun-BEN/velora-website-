// COLLECTOR'S EDITION: the ten questions.
// Questions 1–9 have four answers each. Every answer adds points to the profile (see profile.js).
// Question 10 is written by the visitor: a film, cartoon or anime and a character or scene from it.
//
// To change a question: edit its "text" or an answer's "label". Keep the "id" values as they are.
// "art" is a small picture drawn in the answer tile (SVG, 120 x 90).

const CHAPTERS = [
  { id: "character", title: "Character", intro: "Three questions about how you move through a day." },
  { id: "taste", title: "Taste", intro: "Three questions about what you like to look at and hold." },
  { id: "outlook", title: "Outlook", intro: "Three questions about what you believe in." },
  { id: "hero", title: "Your hero", intro: "One story that feels like yours." },
];

// Small helper for the answer pictures
const svg = (body) =>
  `<svg viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const QUESTIONS = [
  // ---------------------------------------------------------------- CHARACTER
  {
    id: "q1",
    chapter: "character",
    text: "A free Saturday. Where do you end up?",
    answers: [
      { id: "a", label: "A quiet corner of a bookshop", score: { energy: -2, social: -2 },
        art: svg('<rect x="22" y="22" width="12" height="50"/><rect x="36" y="30" width="10" height="42"/><rect x="48" y="18" width="14" height="54"/><path d="M66 72 L80 26 L90 29 L76 74"/><path d="M14 72H106"/>') },
      { id: "b", label: "A rooftop with friends", score: { energy: 2, social: 2 },
        art: svg('<path d="M10 70H110"/><path d="M20 70V52H48V70M72 70V44H100V70"/><circle cx="50" cy="30" r="5"/><circle cx="62" cy="26" r="5"/><circle cx="74" cy="30" r="5"/><path d="M28 20l2 4M90 16l-2 4M40 12v4"/>') },
      { id: "c", label: "A long walk with no plan", score: { mode: 2, social: -1 },
        art: svg('<path d="M14 74C34 74 30 54 52 54S70 34 88 34 100 18 108 16"/><circle cx="108" cy="16" r="3"/><circle cx="20" cy="66" r="2"/>') },
      { id: "d", label: "A class where I learn something new", score: { mode: -2, social: 1 },
        art: svg('<rect x="22" y="18" width="76" height="44"/><path d="M34 32H70M34 42H84M34 52H58"/><path d="M48 62L40 76M72 62L80 76"/>') },
    ],
  },
  {
    id: "q2",
    chapter: "character",
    text: "The subway stops between stations. What do you do?",
    answers: [
      { id: "a", label: "Plan another route right away", score: { mode: -2, energy: 1 },
        art: svg('<circle cx="24" cy="66" r="5"/><circle cx="96" cy="24" r="5"/><path d="M29 66H60V24H91"/><path d="M29 66C50 66 70 50 91 26" stroke-dasharray="3 5"/>') },
      { id: "b", label: "Put my headphones on and wait", score: { energy: -2, social: -1 },
        art: svg('<path d="M36 54V44a24 24 0 0 1 48 0v10"/><rect x="28" y="52" width="12" height="22" rx="5"/><rect x="80" y="52" width="12" height="22" rx="5"/>') },
      { id: "c", label: "Turn it into a story for later", score: { social: 2, mode: 1 },
        art: svg('<path d="M18 22H82V56H46L32 68V56H18Z"/><path d="M90 36H104V66H96V76L86 66H62"/><path d="M30 34H70M30 44H58"/>') },
      { id: "d", label: "Check if someone near me needs help", score: { social: 2, energy: -1 },
        art: svg('<path d="M60 74C32 56 22 44 22 32a14 14 0 0 1 38-6 14 14 0 0 1 38 6c0 12-10 24-38 42Z"/>') },
    ],
  },
  {
    id: "q3",
    chapter: "character",
    text: "Which sentence sounds most like you?",
    answers: [
      { id: "a", label: "I notice the small details", score: { energy: -1, mode: -1 },
        art: svg('<circle cx="52" cy="42" r="20"/><path d="M66 56L88 76"/><circle cx="52" cy="42" r="3"/>') },
      { id: "b", label: "I set the pace in a room", score: { energy: 2, social: 1 },
        art: svg('<path d="M18 70L46 40L62 54L100 18"/><path d="M84 18H100V34"/>') },
      { id: "c", label: "I keep the promises I make to myself", score: { mode: -2, energy: 0 },
        art: svg('<rect x="34" y="40" width="52" height="36" rx="4"/><path d="M44 40V30a16 16 0 0 1 32 0v10"/><circle cx="60" cy="56" r="4"/>') },
      { id: "d", label: "I follow my curiosity", score: { mode: 2, energy: 1 },
        art: svg('<circle cx="60" cy="45" r="28"/><path d="M60 17V27M60 63V73M32 45H42M78 45H88"/><path d="M52 53L56 41L68 37L64 49Z"/>') },
    ],
  },

  // ---------------------------------------------------------------- TASTE
  {
    id: "q4",
    chapter: "taste",
    text: "Which colors would you live with?",
    answers: [
      { id: "a", label: "Night: ink, slate and silver", score: { palette: "night" }, swatch: ["#121726", "#2c3554", "#9aa6c7", "#e6e9f2"] },
      { id: "b", label: "Petal: blush, ivory and lavender", score: { palette: "petal" }, swatch: ["#f3e6e8", "#e5b9c3", "#b9a7cf", "#7d5f86"] },
      { id: "c", label: "Signal: cobalt, tangerine and lemon", score: { palette: "signal" }, swatch: ["#101436", "#1f3fbf", "#ff7a2f", "#ffd84a"] },
      { id: "d", label: "Earth: moss, clay and sand", score: { palette: "earth" }, swatch: ["#3d4a2f", "#a65f3c", "#d9c49a", "#f2ead8"] },
    ],
  },
  {
    id: "q5",
    chapter: "taste",
    text: "Which line would you draw?",
    answers: [
      { id: "a", label: "One clean, quiet line", score: { style: "minimal" },
        art: svg('<path d="M16 60C40 60 52 30 104 30"/>') },
      { id: "b", label: "An ornament with many details", score: { style: "ornate" },
        art: svg('<circle cx="60" cy="45" r="10"/><path d="M60 35C60 20 74 16 80 24M60 55C60 70 46 74 40 66M50 45C35 45 31 31 39 25M70 45C85 45 89 59 81 65"/><circle cx="60" cy="45" r="24" stroke-dasharray="2 4"/>') },
      { id: "c", label: "A bold geometric shape", score: { style: "graphic" },
        art: '<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="22" y="20" width="44" height="44" fill="currentColor"/><circle cx="76" cy="52" r="22" fill="none" stroke="currentColor" stroke-width="6"/></svg>' },
      { id: "d", label: "A loose brushstroke", score: { style: "painterly" },
        art: '<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 56C30 30 52 64 70 40S100 30 108 38C96 44 82 62 62 60S28 70 14 56Z" fill="currentColor" opacity=".85"/></svg>' },
    ],
  },
  {
    id: "q6",
    chapter: "taste",
    text: "Which surface would you rather hold?",
    answers: [
      { id: "a", label: "Cool matte stone", score: { finish: "matte" }, surface: "linear-gradient(135deg,#8d8a86,#5f5c59)" },
      { id: "b", label: "Deep polished lacquer", score: { finish: "gloss" }, surface: "linear-gradient(120deg,#2a0f17 20%,#7a2a3e 48%,#2a0f17 62%)" },
      { id: "c", label: "Soft worn leather", score: { finish: "organic" }, surface: "radial-gradient(circle at 30% 30%,#a8754f,#6b4129 70%)" },
      { id: "d", label: "Frosted glass", score: { finish: "translucent" }, surface: "linear-gradient(160deg,rgba(220,235,245,.9),rgba(150,180,205,.55))" },
    ],
  },

  // ---------------------------------------------------------------- OUTLOOK
  {
    id: "q7",
    chapter: "outlook",
    text: "What is most worth protecting?",
    answers: [
      { id: "a", label: "Traditions passed down to us", score: { world: "tradition" },
        art: svg('<path d="M20 30H100L60 14Z"/><path d="M28 30V74M92 30V74M44 30V74M76 30V74"/><path d="M16 74H104"/>') },
      { id: "b", label: "Inventions no one has made yet", score: { world: "future" },
        art: svg('<circle cx="60" cy="45" r="8"/><ellipse cx="60" cy="45" rx="40" ry="14"/><ellipse cx="60" cy="45" rx="40" ry="14" transform="rotate(60 60 45)"/>') },
      { id: "c", label: "Wild places with no roads", score: { world: "nature" },
        art: svg('<path d="M8 74L40 30L58 54L74 36L112 74Z"/><circle cx="92" cy="20" r="6"/>') },
      { id: "d", label: "A city awake at night", score: { world: "city" },
        art: svg('<path d="M10 74H110"/><path d="M16 74V40H32V74M36 74V24H54V74M58 74V48H70V74M74 74V30H92V74M96 74V52H106V74"/><path d="M42 32h4M42 42h4M80 38h4M80 50h4"/>') },
    ],
  },
  {
    id: "q8",
    chapter: "outlook",
    text: "A good life is mostly about…",
    answers: [
      { id: "a", label: "Freedom to go anywhere", score: { value: "freedom" },
        art: svg('<path d="M14 56C34 40 46 40 60 50C74 40 86 40 106 56"/><path d="M60 50V66"/>') },
      { id: "b", label: "The people I love close by", score: { value: "belonging" },
        art: svg('<circle cx="46" cy="40" r="16"/><circle cx="74" cy="40" r="16"/><circle cx="60" cy="58" r="16"/>') },
      { id: "c", label: "Mastering one craft", score: { value: "mastery" },
        art: svg('<path d="M30 70L78 22"/><path d="M70 14L90 34L82 42L62 22Z"/><path d="M24 76L34 66"/>') },
      { id: "d", label: "Leaving something beautiful behind", score: { value: "legacy" },
        art: svg('<path d="M60 76V40"/><path d="M60 40C60 24 44 18 36 22C38 34 48 42 60 40ZM60 48C60 32 76 26 84 30C82 42 72 50 60 48Z"/>') },
    ],
  },
  {
    id: "q9",
    chapter: "outlook",
    text: "How do you like a story to end?",
    answers: [
      { id: "a", label: "Quiet and hopeful", score: { mood: "hopeful" },
        art: svg('<path d="M10 66H110"/><path d="M34 66a26 26 0 0 1 52 0"/><path d="M60 26V32M36 36l4 4M84 36l-4 4"/>') },
      { id: "b", label: "Bittersweet", score: { mood: "melancholic" },
        art: svg('<path d="M60 18C74 32 80 44 80 54a20 20 0 0 1-40 0c0-10 6-22 20-36Z"/>') },
      { id: "c", label: "With a twist I never saw coming", score: { mood: "dramatic" },
        art: svg('<path d="M18 70C18 30 60 20 70 40S50 70 40 56 70 16 102 22"/>') },
      { id: "d", label: "With a door left open", score: { mood: "mysterious" },
        art: svg('<path d="M36 76V18H84V76"/><path d="M36 18L64 26V82L36 76"/><circle cx="58" cy="52" r="2"/>') },
    ],
  },
];

// Question 10 (free answer)
const HERO_QUESTION = {
  id: "q10",
  chapter: "hero",
  text: "Which character or moment feels like you?",
  media: ["Film", "Animation", "Anime", "Series"],
};

module.exports = { CHAPTERS, QUESTIONS, HERO_QUESTION };
