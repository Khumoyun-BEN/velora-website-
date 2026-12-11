// AI AGENT: turns the profile and the visitor's hero into four artworks for the tumbler.
//
// Step 1 (text model): reads the profile and the hero and writes an art brief for an ORIGINAL character.
//         The named character is only used for its spirit (personality, story role, feeling). The brief
//         never names it or copies its look, so the print is our own artwork and can be sold.
// Step 2 (image model): draws four different compositions from that brief.
//
// Settings in .env:
//   OPENAI_API_KEY       without it the site uses the demo artwork in demoArt.js
//   OPENAI_TEXT_MODEL    default gpt-4.1-mini
//   OPENAI_IMAGE_MODEL   default gpt-image-1-mini,gpt-image-1,gpt-image-2 (tried in order)
//   OPENAI_IMAGE_QUALITY default medium (low | medium | high)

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
async function writeBrief(profile, hero) {
  const system = `You are the art director of VELORA, a premium tumbler brand from Seoul.
You write briefs for an image model that paints one wrap-around artwork for a stainless steel tumbler.
Rules:
- Invent an ORIGINAL character. Use the named film, cartoon or anime character only as inspiration for personality, role in the story and emotional tone.
- Never name the source work or character. Never describe its costume, hairstyle, colors, logo, emblem, weapon, species design or any other recognizable trait.
- No text, letters, numbers, logos or watermarks in the artwork.
- Keep everything suitable for all ages.
Answer with JSON: {"character": "...", "setting": "...", "details": "...", "title": "..."}.
"character": 1–2 sentences describing the new original character and their pose.
"setting": 1 sentence about the place around them.
"details": 1 sentence of small symbolic details.
"title": a short poetic name for the artwork, 2–4 words, no names from the source.`;

  const user = `Collector profile:
- Character type: ${profile.archetype} (${profile.line})
- Taste: palette ${profile.palette.words}; style ${profile.style.words}; ${profile.finish.words}
- Outlook: protects ${profile.world.words}; values ${profile.value.words}; mood ${profile.mood.words}
Hero they chose (${hero.medium || "story"}): "${hero.character}" from "${hero.title}".
Why it feels like them: "${hero.why || "not given"}".`;

  const data = await callOpenAI("/chat/completions", {
    model: process.env.OPENAI_TEXT_MODEL || "gpt-4.1-mini",
    response_format: { type: "json_object" },
    temperature: 0.9,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });
  return JSON.parse(data.choices[0].message.content);
}

// Four compositions, so the four examples are really different from each other
const COMPOSITIONS = [
  "Composition: the character as a large central portrait, half body, facing slightly to the side.",
  "Composition: a wide scene with the character small in the landscape, lots of atmosphere.",
  "Composition: a decorative repeating pattern built from the character's symbols, with a small medallion of the character in the middle.",
  "Composition: a bold emblem-like poster, the character in a strong silhouette with one big shape behind.",
];

function imagePrompt(profile, brief, composition) {
  return `Original illustration for a full wrap-around print on a premium stainless steel tumbler. Vertical 2:3 artwork that fills the whole canvas edge to edge.
Character: ${brief.character}
Setting: ${brief.setting}
Details: ${brief.details}
${composition}
Style: ${profile.style.words}. Colors: ${profile.palette.words}. Feeling: ${profile.mood.words}; ${profile.finish.words}.
No text, no letters, no numbers, no logos, no watermark, no frame, no tumbler or cup drawn in the image. Print-ready, crisp, high quality.`;
}

// ---------------------------------------------------------------- STEP 2: four images
// OPENAI_IMAGE_MODEL may list several models separated by commas. If the account cannot use one
// (unknown model, not verified for it), the next one is tried.
function imageModels() {
  return (process.env.OPENAI_IMAGE_MODEL || "gpt-image-1-mini,gpt-image-1,gpt-image-2")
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
    quality: process.env.OPENAI_IMAGE_QUALITY || "medium",
    n: 1,
  });
  return Buffer.from(data.data[0].b64_json, "base64");
}

async function drawFour(profile, brief) {
  const prompts = COMPOSITIONS.map((composition) => imagePrompt(profile, brief, composition));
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
    };
  }
  const images = await drawFour(profile, brief);
  return { brief, images };
}

module.exports = { hasKey, generateArtworks };
