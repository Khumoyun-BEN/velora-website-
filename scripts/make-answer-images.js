// Draws the pictures for the answer tiles once: npm run answer-images
// Needs OPENAI_API_KEY in .env. Pictures that already exist are skipped, so it is safe to run again.
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { STYLE, ANSWER_ART } = require("../collector/answerArt");

const OUT = path.join(__dirname, "..", "site", "collector", "answers");
const MODELS = (process.env.OPENAI_IMAGE_MODEL || "gpt-image-2,gpt-image-1,gpt-image-1-mini").split(",").map((m) => m.trim()).filter(Boolean);
const QUALITY = process.env.ANSWER_IMAGE_QUALITY || "medium";

async function draw(model, prompt) {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model, prompt, size: "1024x1024", quality: QUALITY, n: 1, output_format: "webp", output_compression: 82 }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error((data.error && data.error.message) || `OpenAI ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return Buffer.from(data.data[0].b64_json, "base64");
}

async function main() {
  if (!process.env.OPENAI_API_KEY) return console.log(".env faylida OPENAI_API_KEY yo'q.");
  fs.mkdirSync(OUT, { recursive: true });
  const todo = Object.entries(ANSWER_ART).filter(([id]) => !fs.existsSync(path.join(OUT, `${id}.webp`)));
  if (!todo.length) return console.log("Hamma rasmlar tayyor.");
  console.log(`${todo.length} ta rasm chiziladi (sifat: ${QUALITY})…`);

  // Find a model this account can use, with the first picture
  let model;
  for (const candidate of MODELS) {
    try {
      const [id, prompt] = todo[0];
      fs.writeFileSync(path.join(OUT, `${id}.webp`), await draw(candidate, `${prompt} ${STYLE}`));
      model = candidate;
      console.log(`✓ ${id}  (model: ${model})`);
      break;
    } catch (error) {
      console.log(`"${candidate}" ishlamadi: ${error.message}`);
    }
  }
  if (!model) return console.log("Hech bir model ishlamadi. Kalit va hisob tasdiqlanganini tekshiring.");

  // The rest, three at a time
  const queue = todo.slice(1);
  let failed = 0;
  async function worker() {
    while (queue.length) {
      const [id, prompt] = queue.shift();
      try {
        fs.writeFileSync(path.join(OUT, `${id}.webp`), await draw(model, `${prompt} ${STYLE}`));
        console.log(`✓ ${id}`);
      } catch (error) {
        failed += 1;
        console.log(`✗ ${id}: ${error.message}`);
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  console.log(failed ? `Tayyor, ${failed} ta rasm chiqmadi: buyruqni yana ishga tushiring.` : "Tayyor! Brauzerni yangilang.");
}

main();
