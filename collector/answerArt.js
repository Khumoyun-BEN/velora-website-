// PICTURES FOR THE ANSWER TILES (questions 1–9).
// One prompt per answer. "npm run answer-images" draws the missing pictures once with OpenAI
// and saves them as site/collector/answers/<question>-<answer>.webp.
// To redraw one: delete its file and run the command again.

const STYLE =
  "Luxury editorial still-life photograph for a premium Seoul design brand. Rich textures, soft warm brass rim light, " +
  "gentle shadows, shallow depth of field, quiet and elegant, centered subject with breathing room, cinematic color grade. " +
  "No text, no letters, no logos, no watermark, no visible faces.";
const PLUM = " Deep plum-black backdrop.";

const ANSWER_ART = {
  // Character
  "q1-a": "A stack of old clothbound books on the arm of a velvet armchair, a small reading lamp glowing, a cup of tea." + PLUM,
  "q1-b": "A rooftop terrace at dusk with warm string lights, three champagne glasses raised by hands only, a blurred city skyline.",
  "q1-c": "A winding path through a misty park at golden hour, fallen leaves, a lone small walker seen from far behind.",
  "q1-d": "An artisan workshop table with an open sketchbook, fine brushes and a half-finished ceramic bowl under a warm lamp." + PLUM,
  "q2-a": "A folded vintage subway map with a brass compass and a fountain pen, one route traced in gold ink." + PLUM,
  "q2-b": "Elegant over-ear headphones resting on a folded wool coat, raindrops on a train window, soft city lights beyond.",
  "q2-c": "An open leather notebook with illegible handwriting, a fountain pen and a small coffee, warm lamplight." + PLUM,
  "q2-d": "Two hands passing a warm paper cup of coffee, steam rising, soft bokeh of a station platform.",
  "q3-a": "A jeweler's brass loupe over a tiny pressed flower, extreme macro detail." + PLUM,
  "q3-b": "A single deep red chess queen on a dark marble board under a dramatic spotlight." + PLUM,
  "q3-c": "A cream envelope closed with a burgundy wax seal, a brass seal stamp and a silk ribbon beside it." + PLUM,
  "q3-d": "An antique brass telescope by an open window to a deep starry night sky.",
  // Taste
  "q4-a": "Still life in ink blue, slate grey and silver: folded midnight silk, a slate stone and a silver spoon, moonlit, dark blue backdrop.",
  "q4-b": "Still life in blush pink, ivory and lavender: soft peonies, an ivory porcelain cup and a lavender ribbon, pale pink backdrop.",
  "q4-c": "Bold color-block still life: a cobalt blue ceramic vase, a tangerine slice and a lemon on a vivid blue and orange set, hard light.",
  "q4-d": "Still life in moss green, terracotta and sand: a terracotta pot, dried grasses, moss and a sand-colored linen cloth, warm earthy backdrop.",
  "q5-a": "A single elegant curving ink line drawn on thick cream paper, one fine brush resting beside it." + PLUM,
  "q5-b": "Close-up of an intricate gilded baroque ornament, engraved gold leaf scrolls catching the light." + PLUM,
  "q5-c": "A bold geometric sculpture: a polished brass circle leaning on a matte black cube, hard graphic shadows." + PLUM,
  "q5-d": "Thick expressive gouache brushstrokes in plum, rose and gold on canvas, close up, visible bristle texture.",
  "q6-a": "A smooth matte grey stone in soft light, macro texture of its surface." + PLUM,
  "q6-b": "A deep burgundy glossy lacquer box with mirror-like reflections and a brass hinge." + PLUM,
  "q6-c": "Soft worn cognac leather with fine stitching, macro, warm light raking across the grain." + PLUM,
  "q6-d": "A frosted glass vessel with cool pale blue light passing through it, soft caustics on the surface.",
  // Outlook
  "q7-a": "The curved tiled eave of a traditional Korean hanok roof at dusk with paper lanterns glowing.",
  "q7-b": "Glowing orbital light trails circling a polished chrome sphere, futuristic and calm." + PLUM,
  "q7-c": "A wild mountain ridge rising above a sea of clouds at dawn, vast and untouched.",
  "q7-d": "A Seoul street at night after rain, neon reflections on wet asphalt, rich bokeh.",
  "q8-a": "A paper plane gliding above sea cliffs at golden hour, endless horizon.",
  "q8-b": "A long dinner table with candles, shared dishes and glasses, warm glow, hands only.",
  "q8-c": "A craftsman's hands shaping clay on a spinning pottery wheel, warm workshop light.",
  "q8-d": "A pressed cherry blossom preserved between the pages of an old book, golden light." + PLUM,
  "q9-a": "Sunrise over a still lake, pale gold light and soft mist.",
  "q9-b": "A single cherry blossom petal on a rainy window at dusk, bittersweet mood.",
  "q9-c": "A spiral staircase seen from above, dramatic light and shadow, dizzying curve.",
  "q9-d": "An ornate door left slightly open, warm light pouring into a dark hallway, mysterious.",
};

module.exports = { STYLE, ANSWER_ART };
