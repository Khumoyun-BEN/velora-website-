// DEMO ARTWORK: used while no OpenAI key is set in .env.
// Draws four different SVG artworks (1024 x 1536) from the visitor's profile, so the whole flow
// can be tried and shown without spending anything. With a key, ai.js draws real AI artwork instead.

function rng(seed) {
  // Small repeatable random number generator: the same seed gives the same picture
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hashText(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

const W = 1024;
const H = 1536;

// ---------------------------------------------------------------- motifs for "what is worth protecting"
function worldMotif(world, [c0, c1, c2, c3], r, base) {
  if (world === "nature") {
    let out = "";
    for (let layer = 0; layer < 3; layer++) {
      const y = base + layer * 70;
      let d = `M0 ${H}L0 ${y}`;
      for (let x = 0; x <= W; x += 128) d += `L${x} ${y - 60 - r() * 220 + layer * 40}`;
      d += `L${W} ${H}Z`;
      out += `<path d="${d}" fill="${[c1, c2, c0][layer]}" opacity="${0.55 + layer * 0.2}"/>`;
    }
    return out;
  }
  if (world === "city") {
    let out = "";
    for (let x = -20; x < W; ) {
      const w = 70 + r() * 110;
      const h = 220 + r() * 420;
      out += `<rect x="${x}" y="${base + 260 - h}" width="${w}" height="${h + 600}" fill="${r() > 0.5 ? c1 : c0}"/>`;
      for (let wy = base + 280 - h; wy < base + 240; wy += 46)
        for (let wx = x + 14; wx < x + w - 20; wx += 30)
          if (r() > 0.55) out += `<rect x="${wx}" y="${wy}" width="12" height="18" fill="${c3}" opacity=".85"/>`;
      x += w + 6;
    }
    return out;
  }
  if (world === "tradition") {
    let out = `<rect x="0" y="${base + 140}" width="${W}" height="${H}" fill="${c1}"/>`;
    for (let i = 0; i < 4; i++) {
      const cx = 128 + i * 256;
      out += `<path d="M${cx - 92} ${base + 160}V${base - 20}A92 92 0 0 1 ${cx + 92} ${base - 20}V${base + 160}Z" fill="none" stroke="${c2}" stroke-width="10"/>`;
      out += `<circle cx="${cx}" cy="${base - 150}" r="14" fill="${c3}"/>`;
    }
    out += `<path d="M120 ${base - 260}H904L512 ${base - 420}Z" fill="${c2}" opacity=".6"/>`;
    return out;
  }
  // future
  let out = "";
  for (let i = 0; i < 5; i++) {
    out += `<ellipse cx="512" cy="${base - 80}" rx="${200 + i * 90}" ry="${60 + i * 26}" fill="none" stroke="${i % 2 ? c2 : c3}" stroke-width="3" opacity=".7" transform="rotate(${-18 + i * 6} 512 ${base - 80})"/>`;
    out += `<circle cx="${512 + (200 + i * 90) * Math.cos(r() * 6.28)}" cy="${base - 80 + (60 + i * 26) * Math.sin(r() * 6.28)}" r="${10 + r() * 10}" fill="${c3}"/>`;
  }
  return out;
}

// ---------------------------------------------------------------- light from "how a story should end"
function moodLight(mood, [c0, c1, c2, c3], cx, cy, size) {
  if (mood === "hopeful") return `<circle cx="${cx}" cy="${cy}" r="${size}" fill="${c3}" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="${size * 1.5}" fill="${c3}" opacity=".18"/>`;
  if (mood === "melancholic")
    return `<circle cx="${cx}" cy="${cy}" r="${size}" fill="${c3}" opacity=".85"/><circle cx="${cx + size * 0.45}" cy="${cy - size * 0.2}" r="${size * 0.92}" fill="${c0}"/>`;
  if (mood === "dramatic") return `<path d="M${cx - size * 0.3} -40L${cx + size * 0.3} -40L${cx + size * 2.4} ${H}L${cx - size * 2.4} ${H}Z" fill="${c3}" opacity=".16"/><circle cx="${cx}" cy="${cy}" r="${size * 0.7}" fill="${c2}"/>`;
  return `<rect x="${cx - size * 0.6}" y="${cy - size}" width="${size * 1.2}" height="${size * 2}" rx="${size * 0.6}" fill="${c3}" opacity=".85"/><rect x="${cx - size * 0.6}" y="${cy - size}" width="${size * 1.2}" height="${size * 2}" rx="${size * 0.6}" fill="none" stroke="${c3}" stroke-width="4" opacity=".4" transform="scale(1.25) translate(${-cx * 0.2} ${-cy * 0.2})"/>`;
}

// ---------------------------------------------------------------- a small standing figure
function figure(x, y, scale, color) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${color}">
<circle cx="0" cy="-118" r="22"/>
<path d="M-26 -92Q0 -100 26 -92L34 -10Q36 6 20 8L16 60H4L0 10L-4 60H-16L-20 8Q-36 6 -34 -10Z"/>
<path d="M30 -84Q70 -70 84 -110" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
</g>`;
}

function ornaments(r, color, count) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = r() * W;
    const y = r() * H;
    const s = 10 + r() * 26;
    out += `<g transform="translate(${x} ${y}) rotate(${r() * 360})" fill="none" stroke="${color}" stroke-width="2" opacity=".55"><path d="M0 ${-s}C${s} ${-s} ${s} 0 0 0S${-s} ${s} 0 ${s}"/><circle r="${s / 4}"/></g>`;
  }
  return out;
}

// ---------------------------------------------------------------- one artwork
function demoArtwork(profile, hero, variant) {
  const r = rng(hashText(JSON.stringify(profile) + (hero.title || "") + (hero.character || "")) + variant * 7919);
  const colors = profile.palette.colors;
  const [c0, c1, c2, c3] = colors;
  const dark = ["night", "signal"].includes(profile.palette.id);
  const bg = dark ? c0 : c3;
  const ink = dark ? c3 : c0;
  const style = profile.style.id;
  const painterly = style === "painterly";
  const filter = painterly ? ' filter="url(#paint)"' : "";

  let scene = "";
  const horizon = 980 + r() * 160;

  if (variant === 0) {
    // Character in front of its world
    scene += moodLight(profile.mood.id, colors, 512, 520, 230);
    scene += worldMotif(profile.world.id, colors, r, horizon);
    scene += figure(512, horizon + 40, 2.6, ink);
  } else if (variant === 1) {
    // Wide scene, the figure small in the distance
    scene += `<rect width="${W}" height="${H}" fill="${c1}" opacity="${dark ? 0.6 : 0.25}"/>`;
    scene += moodLight(profile.mood.id, colors, 300 + r() * 420, 360, 150);
    scene += worldMotif(profile.world.id, colors, r, horizon - 160);
    scene += figure(260 + r() * 500, horizon + 120, 1.2, ink);
  } else if (variant === 2) {
    // Repeating pattern around a central medallion
    for (let y = 60; y < H; y += 180)
      for (let x = (y / 180) % 2 ? 90 : 0; x < W + 100; x += 180)
        scene += `<circle cx="${x}" cy="${y}" r="${style === "graphic" ? 46 : 30}" fill="${[c1, c2][(x + y) % 2]}" opacity=".5"/>`;
    scene += `<circle cx="512" cy="768" r="330" fill="${bg}"/><circle cx="512" cy="768" r="330" fill="none" stroke="${c2}" stroke-width="10"/>`;
    scene += moodLight(profile.mood.id, colors, 512, 650, 110);
    scene += figure(512, 960, 1.6, ink);
  } else {
    // Emblem: big shape, strong contrast
    scene += `<rect x="0" y="${H * 0.55}" width="${W}" height="${H}" fill="${c1}"/>`;
    scene += `<path d="M512 140L860 820L512 1400L164 820Z" fill="${c2}" opacity=".85"/>`;
    scene += moodLight(profile.mood.id, colors, 512, 700, 170);
    scene += figure(512, 1060, 2, ink);
  }

  if (style === "ornate") scene += ornaments(r, ink, 46);
  if (style === "minimal") scene = `<g opacity=".92">${scene}</g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<filter id="paint"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="${variant + 3}"/><feDisplacementMap in="SourceGraphic" scale="38"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="${bg}"/>
<g${filter}>${scene}</g>
<rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

module.exports = { demoArtwork };
