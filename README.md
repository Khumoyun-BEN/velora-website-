# VELORA website

## Ishga tushirish (Node + nodemon)

1. `velora.code-workspace` faylini ikki marta bosing (VS Code ochiladi, tavsiya etilgan extensionlarni o'rnating).
2. VS Code terminalida bir marta: `npm install`
3. `npm run dev` → http://localhost:3000

`npm run dev` nima qiladi: `products.py` yoki `build.py` o'zgarsa sahifalarni qayta yasaydi va serverni qayta ishga tushiradi (nodemon);
`site/style.css`, `site/app.js` yoki rasm o'zgarsa brauzer o'zi yangilanadi (livereload).

| Buyruq | Vazifasi |
|---|---|
| `npm run dev` | Ishlab chiqish rejimi (nodemon + livereload) |
| `npm start` | Oddiy server (`node server.js`) |
| `npm run build` | Faqat sahifalarni yasash (`python3 build.py`) |

Tuzilma: `server.js` (http server) → `app.js` (Express, `site/` ni beradi, `views/` EJS uchun tayyor).
Sozlamalar `.env` faylida (`.env.example` dan nusxa). MongoDB keyingi bosqichda (waitlist) ulanadi.

## Collector's Edition (yangi bo'lim)

Bosh sahifadagi "Open the Collector's Edition" tugmasi `/collector` sahifasini yangi oynada ochadi:
intro → 10 savol (1–3 xarakter, 4–6 did, 7–9 dunyoqarash, 10 qahramon) → profil va 4 ta dizayn → buyurtma.

| Fayl | Vazifasi |
|---|---|
| `collector/questions.js` | Savollar va javoblar matni |
| `collector/profile.js` | Javoblardan profil (arxetip, palitra, uslub, kayfiyat) |
| `collector/ai.js` | AI agent: brief yozadi (matn modeli) va 4 ta rasm chizadi (rasm modeli) |
| `collector/demoArt.js` | API kalit yo'q paytda ko'rsatiladigan demo rasmlar |
| `collector/store.js` | Dizayn va buyurtmalarni saqlash (MongoDB yoki `data/orders.json`) |
| `collector/routes.js` | Sahifa va API manzillari |
| `views/*.ejs` | Collector va buyurtma sahifalari |
| `site/collector/` | Dizayn (CSS), skript (JS) va shriftlar |

**AI ni ulash:** `.env` faylida `OPENAI_API_KEY=sk-...` ni to'ldiring va serverni qayta ishga tushiring.
Kalit bo'lmasa sayt demo rasmlar bilan to'liq ishlaydi. Buyurtmalar `data/orders.json` ga yoziladi
(`MONGO_URL` berilsa, MongoDB'ga).

---

## Start without Node (Python only)

1. Double-click `velora.code-workspace` to open the project in VS Code.
2. Choose **Terminal > Run Task... > Preview site (Python)**, then open http://localhost:5500 in your browser.

You need Python 3 and VS Code. There is nothing else to install.

## What to edit

| I want to change... | File | Build needed? |
|---|---|---|
| Prices, product texts, finishes, specifications | `products.py` | Yes |
| Order of the products or of the opening line-up | `products.py` | Yes |
| Headlines and texts on the home page | `build.py`, part 5 | Yes |
| Layout or fixed texts of the product pages | `build.py`, part 6 | Yes |
| Menu, footer, fonts address | `build.py`, parts 1 and 3 | Yes |
| Colors, fonts, sizes, spacing | `site/style.css` | No |
| Filter and finish picker behavior | `site/app.js` | No |
| Photos | `site/img/` | No, if name and size stay the same |

**To build:** press `Cmd+Shift+B` (Windows/Linux: `Ctrl+Shift+B`), or run `python3 build.py`. Then reload the browser.

Do not edit the `.html` files in `site/`. They are made by the build, so your changes would be lost.

## Common changes

**Change a price:** in `products.py`, find the product and edit `"price_krw": 55000,`. Digits only.

**Change the main colors:** at the top of `site/style.css`, edit `--black`, `--fog` and the others.

**Replace a photo:** save the new one under the same name in `site/img/`. Tumbler images are named
`product-number.webp`, where the number is the position of the finish, starting at 0. They need a transparent
background. If the size in pixels is different, update `"image_size"` in `products.py`.

**Add a product:** copy a whole `{ ... },` block in `products.py`, change its values, add its images
(one `.webp` per finish, plus `-poster.jpg` and `-board.jpg`), and add its slug to `HERO_ORDER` if it should
appear in the opening line-up. Texts that say "seven" are in `build.py`.

## Put it online

Upload everything inside the `site` folder to your web host. The other files are only for editing.
