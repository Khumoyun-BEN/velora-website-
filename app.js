console.log("VELORA serverini boshlash");

const path = require("path");
const express = require("express");
const app = express();

const SITE = path.join(__dirname, "site");
const collector = require("./collector/routes");
const store = require("./collector/store");

// 1 - Kirish kodlari
// Dev rejimida brauzer o'zi yangilanadi (style.css, site/*.js, views/*.ejs yoki rasm o'zgarsa)
if (process.env.NODE_ENV !== "production") {
  try {
    const livereload = require("livereload");
    const lrServer = livereload.createServer({ exts: ["html", "css", "js", "ejs", "webp", "jpg", "svg"], delay: 200 });
    lrServer.watch([SITE, path.join(__dirname, "views")]);
    app.use(require("connect-livereload")());
  } catch (err) {
    console.log("livereload o'rnatilmagan, avtomatik yangilanishsiz ishlaymiz");
  }
}

app.use(express.static(SITE, { redirect: false })); // site/ papkasidagi tayyor sahifalar
app.use("/generated", express.static(store.GENERATED, { maxAge: "7d" })); // AI chizgan rasmlar
app.use(express.json({ limit: "100kb" })); // JSON datani objectga aylantiradi
app.use(express.urlencoded({ extended: true }));

// 2 - Session kodlari (keyinroq, kerak bo'lsa)

// 3 - Views (EJS): Collector's Edition sahifalari
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// 4 - Routerlar
app.get("/health", (req, res) => {
  res.json({ state: "success", app: "VELORA" });
});
app.use(collector); // /collector, /collector/order/:id, /api/collector/...

// Topilmagan sahifa
app.use((req, res) => {
  res.status(404).sendFile(path.join(SITE, "index.html"));
});

store.connect();

module.exports = app;
