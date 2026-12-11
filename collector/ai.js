// AI AGENT: turns the profile and the visitor's hero into four artworks for the tumbler.
//
// Step 1 (text model): reads the profile and the hero and writes an art brief for an ORIGINAL character.
//         The named character is only used for its spirit (personality, story role, feeling). The brief
//         never names it or copies its look, so the print is our own artwork and can be sold.
// Step 2 (image model): draws four artworks, each in its own art direction (see DIRECTIONS).
//
// Settings in .env:
//   OPENAI_API_KEY       without it the site uses the demo artwork in demoArt.js
//   OPENAI_TEXT_MODEL    default gpt-4.1-mini
//   OPENAI_IMAGE_MODEL   default gpt-image-2,gpt-image-1,gpt-image-1-mini (best first, tried in order)
//   OPENAI_IMAGE_QUALITY default high (low | medium | high)

const API = "https://api.openai.com/v1";

function hasKey() {
  return Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith("sk-"));
}

async function callOpenAI(path, body) {
  const response = await fetch(API + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = (data.error && data.error.message) || `OpenAI error ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.code = data.error && data.error.code;
    throw error;
  }
  return data;
}

// ---------------------------------------------------------------- STEP 1: the art brief
// Four art directions per drawing style. The art director builds one concept on each, so the
// four designs a visitor sees are four genuinely different artworks, not four crops of one idea.
const DIRECTIONS = {
  minimal: ["Japanese sumi-e ink painting with one bold gesture and gold leaf flecks", "Swiss modernist poster, strict grid, two flat colors and one accent", "fine-line gold engraving on a deep lacquer ground", "two-tone risograph print with soft grain and misregistration"],
  ornate: ["Art Nouveau poster with flowing ornamental frame and stylised flora", "Korean minhwa folk painting, rich symbolism and layered patterns", "gilded Byzantine mosaic with tiny glinting tesserae", "botanical copperplate engraving heightened with gold leaf"],
  graphic: ["bold Bauhaus composition of circles, arcs and blocks", "vintage travel poster in screen-print style with crisp flat layers", "layered papercut diorama with real depth and soft shadows", "pop-art halftone with dramatic graphic shadows"],
  painterly: ["dreamy gouache storybook painting with soft edges", "impressionist oil painting with thick impasto strokes", "watercolour blooming into textured cream paper", "cinematic matte painting with volumetric light"],
};

async function writeBrief(profile, hero) {
  const directions = DIRECTIONS[profile.style.id] || DIRECTIONS.painterly;
  const system = `You are the creative director of VELORA, a luxury tumbler brand from Seoul. Each collector receives four one-of-a-kind artworks for a wrap-around print, and each must feel like a gallery piece.
Rules:
- Invent ONE original character. Use the named film, cartoon or anime character only as inspiration for personality, role in the story and emotional tone.
- Never name the source work or character. Never describe its costume, hairstyle, signature colors, logo, emblem, weapon, species design or any other recognizable trait.
- No text, letters, numbers, logos or watermarks in any artwork. Suitable for all ages.
- Be bold and surprising: unusual viewpoints, symbolic objects, poetic metaphors drawn from the collector's profile.
Answer with JSON:
{"title": "poetic 2–4 word name", "character": "1–2 sentences: the original character", "concepts": [ {"composition": "...", "scene": "...", "signature": "..."} x4 ]}
Each concept follows the art direction given for it, in order. "composition": viewpoint and framing. "scene": what happens and where, 1–2 sentences. "signature": one unforgettable detail.`;

  const user = `Collector profile:
- Character type: ${profile.archetype} (${profile.line})
- Taste: palette ${profile.palette.words}; ${profile.finish.words}
- Outlook: protects ${profile.world.words}; values ${profile.value.words}; mood ${profile.mood.words}
Hero they chose (${hero.medium || "story"}): "${hero.character}" from "${hero.title}".
Why it feels like them: "${hero.why || "not given"}".
Art directions, one per concept, in order:
${directions.map((d, i) => `${i + 1}. ${d}`).join("\n")}`;

  const data = await callOpenAI("/chat/completions", {
    model: process.env.OPENAI_TEXT_MODEL || "gpt-4.1-mini",
    response_format: { type: "json_object" },
    temperature: 1,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });
  const brief = JSON.parse(data.choices[0].message.content);
  brief.directions = directions;
  if (!Array.isArray(brief.concepts)) brief.concepts = [];
  return brief;
}

// Fallback compositions when a concept is missing
const COMPOSITIONS = [
  "a large central portrait, half body, facing slightly to the side",
  "a wide scene with the character small in a vast atmospheric landscape",
  "a decorative pattern built from the character's symbols around a small medallion",
  "a bold emblem-like poster, the character in strong silhouette before one big shape",
];

function imagePrompts(profile, brief) {
  const directions = brief.directions || DIRECTIONS[profile.style.id] || DIRECTIONS.painterly;
  return directions.map((direction, i) => {
    const c = brief.concepts[i] || {};
    return `A gallery-quality original artwork for the full wrap-around print of a luxury stainless steel tumbler. Vertical 2:3, the artwork fills the whole canvas edge to edge.
Art direction: ${direction}.
Character: ${brief.character}
Scene: ${c.scene || brief.setting || ""}
Composition: ${c.composition || COMPOSITIONS[i]}.
Signature detail: ${c.signature || brief.details || ""}
Color palette: ${profile.palette.words}. Mood: ${profile.mood.words}; ${profile.finish.words}.
Masterful craft, rich texture, strong focal point, elegant use of negative space, refined luxury feel.
No text, no letters, no numbers, no logos, no watermark, no border or frame, no tumbler or cup in the image.`;
  });
}

// ---------------------------------------------------------------- STEP 2: four images
// OPENAI_IMAGE_MODEL may list several models separated by commas. If the account cannot use one
// (unknown model, not verified for it), the next one is tried.
function imageModels() {
  return (process.env.OPENAI_IMAGE_MODEL || "gpt-image-2,gpt-image-1,gpt-image-1-mini")
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
}

const modelUnavailable = (error) =>
  error.status === 403 || error.status === 404 || /does not exist|must be verified|not have access/i.test(error.message);

async function drawOne(model, prompt) {
  const data = await callOpenAI("/images/generations", {
    model,
    prompt,
    size: "1024x1536",
    quality: process.env.OPENAI_IMAGE_QUALITY || "high",
    n: 1,
  });
  return Buffer.from(data.data[0].b64_json, "base64");
}

async function drawFour(prompts) {
  let lastError;
  for (const model of imageModels()) {
    // Try the first picture alone, so an unusable model is found out after one request, not four
    let first;
    try {
      first = await drawOne(model, prompts[0]);
    } catch (error) {
      lastError = error;
      if (modelUnavailable(error)) {
        console.log(`Collector AI: "${model}" ishlamadi (${error.message}). Keyingi model sinab ko'riladi.`);
        continue;
      }
      throw error;
    }
    console.log(`Collector AI: rasmlar "${model}" bilan chizilmoqda`);
    // Keep the ones that worked; one refused image should not spoil the others
    const rest = await Promise.allSettled(prompts.slice(1).map((prompt) => drawOne(model, prompt)));
    return [first, ...rest.filter((r) => r.status === "fulfilled").map((r) => r.value)];
  }
  if (lastError && /verif/i.test(lastError.message + " " + lastError.code)) {
    lastError.message += " → platform.openai.com/settings/organization/general sahifasida 'Verify Organization' ni bajaring.";
  }
  throw lastError;
}

async function generateArtworks(profile, hero) {
  let brief;
  try {
    brief = await writeBrief(profile, hero);
  } catch (error) {
    if (error.status === 401 || error.status === 429) throw error;
    // If the text step fails, continue with a brief built only from the profile
    brief = {
      character: `An original character with the spirit of ${profile.archetype.toLowerCase()}: ${profile.line}`,
      setting: `A place of ${profile.world.words}.`,
      details: `Symbols of ${profile.value.words}.`,
      title: profile.archetype,
      concepts: [],
    };
  }
  const images = await drawFour(imagePrompts(profile, brief));
  return { brief, images };
}

module.exports = { hasKey, generateArtworks };
