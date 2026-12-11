// COLLECTOR'S EDITION routes
//   GET  /collector                 intro, ten questions, result (one page)
//   POST /api/collector/generate    answers → profile + four artworks
//   GET  /collector/order/:id       order page for the chosen design
//   POST /api/collector/order       saves the order

const fs = require("fs");
const path = require("path");
const express = require("express");
const { CHAPTERS, QUESTIONS, HERO_QUESTION } = require("./questions");
const { buildProfile } = require("./profile");
const { demoArtwork } = require("./demoArt");
const ai = require("./ai");
const store = require("./store");

const router = express.Router();

const PRICE_KRW = Number(process.env.COLLECTOR_PRICE_KRW || 120000);
const LIMIT_PER_HOUR = Number(process.env.COLLECTOR_LIMIT_PER_HOUR || 4); // AI generations per visitor per hour
const won = (n) => `₩${n.toLocaleString("en-US")}`;

// Questions without their scores: the browser does not need to see how answers are weighed
// Each answer also gets its picture (site/collector/answers/q1-a.webp) once "npm run answer-images" has drawn it
const ANSWER_DIR = path.join(__dirname, "..", "site", "collector", "answers");
function publicQuestions() {
  return QUESTIONS.map(({ id, chapter, text, answers }) => ({
    id,
    chapter,
    text,
    answers: answers.map(({ id: answerId, label, art, swatch, surface }) => {
      const file = `${id}-${answerId}.webp`;
      const image = fs.existsSync(path.join(ANSWER_DIR, file)) ? `/collector/answers/${file}` : null;
      return { id: answerId, label, art, swatch, surface, image };
    }),
  }));
}

// ---------------------------------------------------------------- simple limit per visitor
const recent = new Map();
function allowGeneration(ip) {
  const hourAgo = Date.now() - 3600_000;
  const times = (recent.get(ip) || []).filter((t) => t > hourAgo);
  if (times.length >= LIMIT_PER_HOUR) return false;
  times.push(Date.now());
  recent.set(ip, times);
  return true;
}

const clean = (value, max) => String(value || "").replace(/\s+/g, " ").trim().slice(0, max);

// ---------------------------------------------------------------- pages
router.get("/collector", async (req, res) => {
  const edition = await store.nextEditionNumber();
  res.render("collector", {
    chapters: CHAPTERS,
    questions: publicQuestions(),
    heroQuestion: HERO_QUESTION,
    demo: !ai.hasKey(),
    price: won(PRICE_KRW),
    editionSize: store.EDITION_SIZE,
    nextEdition: edition,
  });
});

router.get("/collector/order/:id", async (req, res) => {
  const design = await store.getDesign(req.params.id);
  const choice = Number(req.query.choice);
  if (!design || !(choice >= 0 && choice < design.images.length)) return res.redirect("/collector");
  const edition = await store.nextEditionNumber();
  res.render("order", {
    design,
    choice,
    image: design.images[choice],
    price: won(PRICE_KRW),
    editionSize: store.EDITION_SIZE,
    nextEdition: edition,
  });
});

// ---------------------------------------------------------------- API
router.post("/api/collector/generate", async (req, res) => {
  const answers = req.body.answers || {};
  const hero = {
    medium: clean(req.body.hero && req.body.hero.medium, 20),
    title: clean(req.body.hero && req.body.hero.title, 80),
    character: clean(req.body.hero && req.body.hero.character, 120),
    why: clean(req.body.hero && req.body.hero.why, 300),
  };
  if (!hero.title || !hero.character) {
    return res.status(400).json({ error: "Add a title and a character or scene to continue." });
  }

  let profile;
  try {
    profile = buildProfile(answers);
  } catch {
    return res.status(400).json({ error: "Some answers are missing. Go back and answer every question." });
  }

  const useAI = ai.hasKey();
  if (useAI && !allowGeneration(req.ip)) {
    return res.status(429).json({ error: "You have created several designs this hour. Try again later." });
  }

  let images;
  let brief;
  let demo = !useAI;
  let notice = null;

  if (useAI) {
    try {
      const result = await ai.generateArtworks(profile, hero);
      brief = result.brief;
      images = result.images.map((data) => ({ type: "png", data }));
    } catch (error) {
      console.log("Collector AI xatosi:", error.message);
      demo = true;
      notice = "The artwork service is unavailable right now, so these are preview designs.";
    }
  }

  if (demo) {
    await new Promise((resolve) => setTimeout(resolve, 2600)); // lets the drawing animation play
    brief = brief || { title: `${profile.mood.name} ${profile.world.name}` };
    images = [0, 1, 2, 3].map((variant) => ({ type: "svg", data: demoArtwork(profile, hero, variant) }));
  }

  const design = await store.saveDesign({ answers, hero, profile, brief, images, demo });
  res.json({ id: design.id, profile, title: brief.title, images: design.images, demo, notice });
});

router.post("/api/collector/order", async (req, res) => {
  const design = await store.getDesign(clean(req.body.designId, 20));
  const choice = Number(req.body.choice);
  if (!design || !(choice >= 0 && choice < design.images.length)) {
    return res.status(400).json({ error: "This design is no longer available. Start a new one." });
  }
  const order = {
    designId: design.id,
    image: design.images[choice],
    name: clean(req.body.name, 80),
    email: clean(req.body.email, 120),
    phone: clean(req.body.phone, 30),
    engraving: clean(req.body.engraving, 18),
    address: clean(req.body.address, 240),
    giftMessage: clean(req.body.giftMessage, 200),
    priceKrw: PRICE_KRW,
  };
  if (!order.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(order.email) || !order.address) {
    return res.status(400).json({ error: "Add your name, a valid email and a delivery address." });
  }
  const saved = await store.saveOrder(order);
  if (!saved) return res.status(409).json({ error: "All numbered pieces are reserved." });
  res.json({ orderId: saved.orderId, edition: saved.edition, editionSize: store.EDITION_SIZE });
});

module.exports = router;
