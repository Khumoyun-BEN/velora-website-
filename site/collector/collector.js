/* ==========================================================================
   COLLECTOR'S EDITION SCRIPT
     1. Tumbler drawing (used on every collector page)
     2. Intro → ten questions → drawing → result   (collector page)
     3. Order form                                 (order page)
   ========================================================================== */

// ==================== 1. TUMBLER DRAWING ====================
// Draws a tumbler with the artwork wrapped around its body. Light and shade make it look round.
// Artworks are 2:3 (1024 x 1536); the body shows the middle part, like the front of a real wrap print.

let tumblerCount = 0;

function tumblerSVG(src, options = {}) {
  const id = `t${++tumblerCount}`;
  const engraving = options.engraving || "";
  const number = options.number || "";
  const art = src
    ? `<image href="${src}" x="-43.3" y="96" width="346.7" height="520" preserveAspectRatio="none"/>`
    : `<rect x="40" y="96" width="180" height="520" fill="url(#${id}e)"/>`;

  return `<svg class="tumbler-svg" viewBox="0 0 260 680" role="img" aria-label="${options.label || "VELORA tumbler"}">
<defs>
  <clipPath id="${id}c"><path d="M40 98H220L212 588Q211 612 188 614H72Q49 612 48 588Z"/></clipPath>
  <linearGradient id="${id}s" x1="0" x2="1">
    <stop offset="0" stop-color="#000" stop-opacity=".62"/>
    <stop offset=".1" stop-color="#000" stop-opacity=".18"/>
    <stop offset=".26" stop-color="#fff" stop-opacity=".22"/>
    <stop offset=".33" stop-color="#fff" stop-opacity=".03"/>
    <stop offset=".72" stop-color="#000" stop-opacity=".08"/>
    <stop offset="1" stop-color="#000" stop-opacity=".66"/>
  </linearGradient>
  <linearGradient id="${id}l" x1="0" x2="1">
    <stop offset="0" stop-color="#16120f"/><stop offset=".28" stop-color="#5d5650"/>
    <stop offset=".38" stop-color="#2c2723"/><stop offset="1" stop-color="#0e0c0b"/>
  </linearGradient>
  <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3a2a33"/><stop offset="1" stop-color="#1f171c"/>
  </linearGradient>
</defs>
<ellipse cx="130" cy="640" rx="104" ry="14" fill="#000" opacity=".45"/>
<g clip-path="url(#${id}c)">
  ${art}
  <rect x="40" y="96" width="180" height="520" fill="url(#${id}s)"/>
  <rect x="88" y="96" width="5" height="520" fill="#fff" opacity=".22"/>
  <rect x="40" y="96" width="180" height="10" fill="#000" opacity=".35"/>
  ${engraving ? `<text x="130" y="590" text-anchor="middle" class="engrave">${escapeHTML(engraving)}</text>` : ""}
</g>
<rect x="36" y="20" width="188" height="66" rx="20" fill="url(#${id}l)"/>
<rect x="34" y="78" width="192" height="22" rx="6" fill="url(#${id}l)"/>
<rect x="60" y="28" width="72" height="5" rx="2.5" fill="#fff" opacity=".16"/>
${number ? `<text x="130" y="58" text-anchor="middle" class="edition-mark">${escapeHTML(number)}</text>` : ""}
</svg>`;
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// Draw every <div data-tumbler="image.png"> on the page
document.querySelectorAll("[data-tumbler]").forEach((el) => {
  el.innerHTML = tumblerSVG(el.dataset.tumbler, { number: el.dataset.number, engraving: el.dataset.engraving, label: el.dataset.label });
});

// ==================== 2. COLLECTOR PAGE ====================

const app = document.getElementById("collector");

if (app) {
  const DATA = JSON.parse(document.getElementById("collector-data").textContent);
  const questions = DATA.questions;
  const answers = {};
  let step = 0; // 0..9

  const screens = {
    intro: document.getElementById("screen-intro"),
    quiz: document.getElementById("screen-quiz"),
    drawing: document.getElementById("screen-drawing"),
    result: document.getElementById("screen-result"),
  };

  function show(name) {
    Object.entries(screens).forEach(([key, el]) => (el.hidden = key !== name));
    app.dataset.screen = name;
    window.scrollTo(0, 0);
    const heading = screens[name].querySelector("[data-focus]");
    if (heading) heading.focus({ preventScroll: true });
  }

  // ---------- progress bar: one mark per question, grouped by chapter
  const progress = document.getElementById("progress");
  function drawProgress() {
    progress.querySelectorAll("li").forEach((li, i) => {
      li.dataset.state = i < step ? "done" : i === step ? "now" : "next";
    });
    progress.setAttribute("aria-valuenow", step + 1);
  }

  // ---------- one question
  const qNumber = document.getElementById("q-number");
  const qChapter = document.getElementById("q-chapter");
  const qChapterIntro = document.getElementById("q-chapter-intro");
  const qText = document.getElementById("q-text");
  const qAnswers = document.getElementById("q-answers");
  const qHero = document.getElementById("q-hero");
  const backButton = document.getElementById("q-back");

  function chapterOf(id) {
    return DATA.chapters.find((c) => c.id === id);
  }

  function renderQuestion() {
    drawProgress();
    const isHero = step === questions.length;
    const chapter = chapterOf(isHero ? "hero" : questions[step].chapter);
    qNumber.textContent = String(step + 1).padStart(2, "0");
    qChapter.textContent = chapter.title;
    qChapterIntro.textContent = chapter.intro;
    backButton.hidden = step === 0;
    screens.quiz.dataset.chapter = chapter.id;

    if (isHero) {
      qText.textContent = DATA.heroQuestion.text;
      qAnswers.hidden = true;
      qHero.hidden = false;
      qHero.querySelector("input[name=title]").focus();
      setAmbient(null);
      replayReveal();
      return;
    }

    const question = questions[step];
    qText.textContent = question.text;
    qAnswers.hidden = false;
    qHero.hidden = true;
    qAnswers.innerHTML = question.answers
      .map((a, i) => {
        let picture = "";
        if (a.image) picture = `<span class="pic photo"><img src="${a.image}" alt="" decoding="async"></span>`;
        else if (a.swatch) picture = `<span class="pic swatch">${a.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}</span>`;
        else if (a.surface) picture = `<span class="pic surface" style="background:${a.surface}"></span>`;
        else picture = `<span class="pic">${a.art}</span>`;
        const chips = a.swatch && a.image ? `<span class="chips">${a.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}</span>` : "";
        const checked = answers[question.id] === a.id;
        return `<button type="button" class="answer${a.image ? " has-photo" : ""}" role="radio" aria-checked="${checked}" data-id="${a.id}" data-image="${a.image || ""}" style="--n:${i}">
${picture}<span class="label"><kbd>${i + 1}</kbd><span class="text">${escapeHTML(a.label)}</span>${chips}</span><span class="tick" aria-hidden="true"></span></button>`;
      })
      .join("");
    qText.focus({ preventScroll: true });
    replayReveal();
    const picked = question.answers.find((a) => a.id === answers[question.id]);
    setAmbient(picked ? picked.image : null);
    const next = questions[step + 1];
    if (next) next.answers.forEach((a) => a.image && (new Image().src = a.image));
  }

  // ---------- cinematic backdrop: takes the picture of the answer under the pointer
  const ambientLayers = document.querySelectorAll(".ambient i");
  let ambientIndex = 0;
  let ambientNow = null;
  function setAmbient(src) {
    if (!ambientLayers.length || src === ambientNow) return;
    ambientNow = src;
    const current = ambientLayers[ambientIndex];
    ambientIndex = 1 - ambientIndex;
    const nextLayer = ambientLayers[ambientIndex];
    current.classList.remove("on");
    if (src) {
      nextLayer.style.backgroundImage = `url("${src}")`;
      nextLayer.classList.add("on");
    }
  }
  qAnswers.addEventListener("pointerover", (event) => {
    const tile = event.target.closest(".answer");
    if (tile && tile.dataset.image) setAmbient(tile.dataset.image);
  });
  qAnswers.addEventListener("focusin", (event) => {
    const tile = event.target.closest(".answer");
    if (tile && tile.dataset.image) setAmbient(tile.dataset.image);
  });

  function replayReveal() {
    screens.quiz.classList.remove("enter");
    void screens.quiz.offsetWidth; // restart the animation
    screens.quiz.classList.add("enter");
  }

  function choose(answerId) {
    const question = questions[step];
    answers[question.id] = answerId;
    qAnswers.querySelectorAll(".answer").forEach((b) => b.setAttribute("aria-checked", b.dataset.id === answerId));
    qAnswers.classList.add("chosen");
    setTimeout(() => {
      qAnswers.classList.remove("chosen");
      step += 1;
      renderQuestion();
    }, 380);
  }

  qAnswers.addEventListener("click", (event) => {
    const button = event.target.closest(".answer");
    if (button) choose(button.dataset.id);
  });

  document.addEventListener("keydown", (event) => {
    if (app.dataset.screen !== "quiz" || step >= questions.length) return;
    if (event.target.closest("input, textarea")) return;
    const index = Number(event.key) - 1;
    const answer = questions[step].answers[index];
    if (answer) choose(answer.id);
  });

  backButton.addEventListener("click", () => {
    if (step > 0) {
      step -= 1;
      renderQuestion();
    }
  });

  // ---------- start
  questions[0].answers.forEach((a) => a.image && (new Image().src = a.image));
  document.getElementById("start").addEventListener("click", () => {
    step = 0;
    show("quiz");
    renderQuestion();
  });

  // ---------- question 10 → drawing
  const heroError = document.getElementById("hero-error");
  qHero.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(qHero);
    const hero = {
      medium: form.get("medium"),
      title: form.get("title").trim(),
      character: form.get("character").trim(),
      why: form.get("why").trim(),
    };
    if (!hero.title || !hero.character) {
      heroError.textContent = "Add a title and a character or scene to continue.";
      return;
    }
    heroError.textContent = "";
    await generate(hero);
  });

  // ---------- drawing screen
  const drawingSteps = document.querySelectorAll("#drawing-steps li");
  let drawingTimer;

  function startDrawingAnimation() {
    let i = 0;
    drawingSteps.forEach((li) => (li.dataset.state = "next"));
    drawingSteps[0].dataset.state = "now";
    drawingTimer = setInterval(() => {
      if (i < drawingSteps.length - 1) {
        drawingSteps[i].dataset.state = "done";
        i += 1;
        drawingSteps[i].dataset.state = "now";
      }
    }, DATA.demo ? 800 : 6000);
  }

  async function generate(hero) {
    show("drawing");
    startDrawingAnimation();
    try {
      const response = await fetch("/api/collector/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, hero }),
      });
      const data = await response.json();
      clearInterval(drawingTimer);
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      renderResult(data, hero);
    } catch (error) {
      clearInterval(drawingTimer);
      show("quiz");
      step = questions.length;
      renderQuestion();
      heroError.textContent = error.message === "Failed to fetch" ? "The server is not reachable. Check that it is running and try again." : error.message;
    }
  }

  // ---------- result
  function renderResult(data, hero) {
    const p = data.profile;
    document.getElementById("r-archetype").textContent = p.archetype;
    document.getElementById("r-line").textContent = p.line;
    document.getElementById("r-scales").innerHTML = p.scales
      .map((s) => `<li><span>${s.left}</span><span class="scale-bar" style="--v:${s.value}%" role="img" aria-label="${s.value}% toward ${s.right}"><i></i></span><span>${s.right}</span></li>`)
      .join("");
    document.getElementById("r-taste").innerHTML = `
<div><dt>Palette</dt><dd><span class="mini-swatch">${p.palette.colors.map((c) => `<i style="background:${c}"></i>`).join("")}</span>${p.palette.name}</dd></div>
<div><dt>Style</dt><dd>${p.style.name}</dd></div>
<div><dt>Your world</dt><dd>${p.world.name}</dd></div>
<div><dt>Mood</dt><dd>${p.mood.name}</dd></div>
<div><dt>Inspired by</dt><dd>${escapeHTML(hero.character)}, ${escapeHTML(hero.title)}</dd></div>`;
    document.getElementById("r-title").textContent = data.title ? `“${data.title}”` : "";
    document.getElementById("r-notice").textContent = data.notice || (data.demo ? "Preview designs. AI artwork appears here once the artwork service is connected." : "");

    const designs = document.getElementById("r-designs");
    designs.innerHTML = data.images
      .map((src, i) => `<li><button type="button" role="radio" aria-checked="${i === 0}" data-choice="${i}" style="--i:${i}">
<span class="t">${tumblerSVG(src, { label: `Design ${i + 1}` })}</span><span class="cap">Design ${i + 1}</span></button></li>`)
      .join("");

    const go = document.getElementById("r-continue");
    let choice = 0;
    const update = () => {
      go.href = `/collector/order/${data.id}?choice=${choice}`;
      go.querySelector("span").textContent = `Continue with design ${choice + 1}`;
    };
    designs.querySelectorAll("button").forEach((button) =>
      button.addEventListener("click", () => {
        choice = Number(button.dataset.choice);
        designs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", b === button));
        update();
      })
    );
    update();
    show("result");
  }

  document.getElementById("r-restart").addEventListener("click", () => {
    Object.keys(answers).forEach((k) => delete answers[k]);
    qHero.reset();
    show("intro");
  });

  show("intro");
}

// ==================== 3. ORDER PAGE ====================

const orderForm = document.getElementById("order-form");

if (orderForm) {
  const preview = document.getElementById("order-tumbler");
  const engraving = orderForm.querySelector("[name=engraving]");
  const counter = document.getElementById("engraving-count");
  const redraw = () => {
    preview.innerHTML = tumblerSVG(preview.dataset.tumbler, {
      number: preview.dataset.number,
      engraving: engraving.value.trim(),
      label: "Your chosen design",
    });
    counter.textContent = `${engraving.value.length} / 18`;
  };
  engraving.addEventListener("input", redraw);
  redraw();

  const error = document.getElementById("order-error");
  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    const button = orderForm.querySelector("button[type=submit]");
    button.disabled = true;
    const body = Object.fromEntries(new FormData(orderForm));
    try {
      const response = await fetch("/api/collector/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      const number = `No. ${String(data.edition).padStart(3, "0")}`;
      preview.dataset.number = number;
      redraw();
      document.getElementById("done-number").textContent = `${number} / ${data.editionSize}`;
      document.getElementById("done-email").textContent = body.email;
      orderForm.hidden = true;
      document.getElementById("order-done").hidden = false;
      document.getElementById("order-done").focus();
    } catch (err) {
      error.textContent = err.message || "The order could not be sent. Try again.";
      button.disabled = false;
    }
  });
}
