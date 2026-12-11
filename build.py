#!/usr/bin/env python3
"""
PAGE BUILDER: turns products.py into the finished pages in site/.

    python3 build.py

What is in this file, from top to bottom:
    1. Settings and icons
    2. Small helpers      (product name, price, image tag)
    3. page()             header and footer shared by every page
    4. card()             one product card
    5. build_home()       the home page, section by section
    6. build_product()    one product page, section by section
    7. check_links()      stops with a message if a link or image is missing
    8. Run everything

How the templates work: the text between f''' and ''' is normal HTML.
Anything in {curly brackets} is filled in by Python.

Do not edit site/*.html by hand: the next build overwrites them.
site/style.css, site/app.js and site/img/ are never overwritten, so edit those directly.
"""
import re
from html import escape          # makes characters such as & and < safe inside HTML
from pathlib import Path

from products import FILTERS, HERO_ORDER, PRODUCTS


# ============================================================ 1. SETTINGS AND ICONS

# Folder the finished website is written to. Upload this folder to put the site online.
SITE = Path(__file__).parent / "site"

# Menu links, used in the header and footer: (where it goes, text).
# The part after # is the id="" of a section on the home page.
MENU = [
    ("index.html#collection", "Collection"),
    ("index.html#lid", "The lid"),
    ("index.html#find", "Find yours"),
    ("index.html#care", "Care"),
    ("index.html#collector", "Collector's Edition"),
]

# Google Fonts address. To change fonts, change it here and in --display / --text in style.css.
FONTS = "https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@800&family=Sofia+Sans:wght@400;500;600&display=swap"

# Small diagonal arrow used on buttons and cards.
ARROW = '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>'

# VELORA flower symbol in the header. It takes the color of the text around it.
LOGO = '<svg viewBox="0 0 40 33" aria-hidden="true"><path fill="currentColor" d="M20 31Q2 24 5 8Q19 11 20 31M20 31Q38 24 35 8Q21 11 20 31M20 22Q10 10 20 1Q30 10 20 22"/></svg>'


# ============================================================ 2. SMALL HELPERS

def full_name(product):
    """("Urban", "Arc") becomes "Urban Arc"; ("K-", "Friend") becomes "K-Friend"."""
    first, second = product["name_parts"]
    return first + second if first.endswith("-") else f"{first} {second}"


def price(product):
    """55000 becomes ₩55,000."""
    return f"₩{product['price_krw']:,}"


def image(product, finish=None, alt="", lazy=True, extra=""):
    """The <img> tag for one tumbler.

    finish  which finish to show; leave empty for the default one
    alt     description for screen readers; leave empty if the name is already next to it
    lazy    True = load only when the visitor scrolls near it
    extra   any additional HTML attributes
    """
    if finish is None:
        finish = product["default_finish"]
    width, height = product["image_size"]
    loading = " loading=lazy" if lazy else ""
    return (f'<img src="img/{product["slug"]}-{finish}.webp" width="{width}" height="{height}" '
            f'alt="{escape(alt)}"{loading}{extra}>')


def menu_links():
    return "".join(f'<a href="{address}">{text}</a>' for address, text in MENU)


# ============================================================ 3. SHARED PAGE FRAME

def page(filename, title, description, content):
    """Puts the header and footer around `content` and saves the page.

    title        text on the browser tab and in Google results
    description  short summary for Google results
    """
    product_links = "".join(f'<a href="{p["slug"]}.html">{escape(full_name(p))}</a>' for p in PRODUCTS)

    html = f'''<!doctype html>
<!-- Made by build.py. Edit build.py or products.py instead of this file. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)}</title>
<meta name="description" content="{escape(description)}">
<meta name="theme-color" content="#0b0b0c">
<link rel="icon" href="favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- Appears only for keyboard users: jumps over the menu -->
<a class="skip" href="#main">Skip to content</a>

<!-- HEADER -->
<header class="top">
<a class="logo" href="index.html" aria-label="VELORA home">{LOGO}<span>VELORA</span></a>
<nav aria-label="Main">{menu_links()}</nav>
</header>

<main id="main">
{content}
</main>

<!-- FOOTER -->
<footer>
<p class="sign">Everyday hydration, elevated.</p>
<nav aria-label="Products">{product_links}</nav>
<nav aria-label="Sections">{menu_links()}</nav>
<p class="fine">Design preview. No orders accepted. Prices, availability and specifications are subject to validation.</p>
<p class="word" aria-hidden="true">VELORA</p>
</footer>

<script src="app.js"></script>
</body>
</html>
'''
    (SITE / filename).write_text(html, encoding="utf-8")


# ============================================================ 4. PRODUCT CARD

def card(product, wide=False):
    """One product card. Used in the collection and under "You might also like".

    wide  True = the card takes two columns (Sakura Blossom, because its photo includes the box)
    """
    # One small colored square per finish
    squares = "".join(f'<i style="background:{color}"></i>' for _, color in product["finishes"])

    return f'''<li class="card{" wide" if wide else ""}" data-cats="{" ".join(product["categories"])}"><a href="{product["slug"]}.html">
<span class="shot">{image(product)}</span>
<span class="meta">
<strong>{escape(full_name(product))}</strong>
<span>{escape(product["tagline"])}</span>
<span class="row"><span>{price(product)} <small>proposed</small></span><span class="dots" role="img" aria-label="{len(product["finishes"])} finishes">{squares}</span></span>
</span>
<span class="go">{ARROW}</span>
</a></li>'''


# ============================================================ 5. HOME PAGE

def build_home():
    by_slug = {p["slug"]: p for p in PRODUCTS}
    sakura = by_slug["sakura-blossom"]

    # --- Tumblers in the opening line-up ---
    # --mm is the real height in millimetres (style.css uses it to draw them to scale).
    # --i is the position, so they rise one after another.
    lineup = ""
    for position, slug in enumerate(HERO_ORDER):
        p = by_slug[slug]
        millimetres = re.findall(r"\d+", p["specs"]["height"])[-1]
        lineup += (f'<li style="--mm:{millimetres};--i:{position}"><a href="{slug}.html">{image(p, lazy=False)}'
                   f'<span>{escape(full_name(p))}<sup>{len(p["finishes"])}<b class="sr"> finishes</b></sup></span></a></li>\n')

    # --- Filter buttons. app.js makes them work ---
    filters = ""
    for code, label in FILTERS:
        selected = "true" if code == "all" else "false"
        filters += f'<button type="button" data-filter="{code}" aria-pressed="{selected}">{escape(label)}</button>\n'

    # --- Product cards ---
    cards = "\n".join(card(p, wide=p is sakura) for p in PRODUCTS)

    # --- Lines in "What matters most to you?" ---
    finder = ""
    for p in PRODUCTS:
        finder += (f'<li><a href="{p["slug"]}.html"><span class="want">{escape(p["finder_label"])}</span>'
                   f'<span class="match">{escape(full_name(p))} {ARROW}</span>{image(p)}</a></li>\n')

    page(
        "index.html",
        title="VELORA: Objects of character",
        description="Seven original tumbler designs. Explore every finish, detail and specification.",
        content=f'''
<!-- OPENING: big headline and all seven tumblers -->
<section class="hero">
<h1>Objects of character</h1>
<ul class="lineup">
{lineup}</ul>
<div class="intro">
<p>Seven original tumbler designs, from a numbered sakura edition to a sport bottle built for movement.</p>
<a class="btn" href="#collection">View the collection {ARROW}</a>
</div>
</section>

<!-- COLLECTION: filter buttons and product cards -->
<section class="collection" id="collection">
<h2 class="split"><span>The</span> <span>collection</span></h2>
<div class="filters" role="group" aria-label="Filter the collection">
{filters}</div>
<ul class="cards">
{cards}
</ul>
<p class="note">Concept previews. Prices are proposed and nothing is on sale yet.</p>
</section>

<!-- SAKURA FEATURE: shows finish 1 (Plum Sakura) -->
<section class="edition">
<div class="edition-art">{image(sakura, 1, "Sakura Blossom tumbler in Plum Sakura beside its numbered gift box")}</div>
<div class="edition-copy">
<h2>A gift as rare as the moment</h2>
<p>{escape(sakura["description"])}</p>
<p>Sakura Blossom is planned as 50 numbered pieces.</p>
<a class="btn" href="{sakura["slug"]}.html">See Sakura Blossom {ARROW}</a>
</div>
</section>

<!-- THE LID: text on the left, the four separated parts on the right -->
<section class="lid" id="lid">
<div class="lid-copy">
<h2>Built to come apart</h2>
<p>Every lid is designed around parts you can remove, wash and replace, so a worn seal doesn’t have to mean a new tumbler.</p>
<dl>
<div><dt>Lid cover</dt><dd>Pops open and locks shut.</dd></div>
<div><dt>Hidden straw</dt><dd>Stays inside the lid until you open it. For cold drinks.</dd></div>
<div><dt>Sealing gasket</dt><dd>Comes off for washing. Matching replacements are planned.</dd></div>
<div><dt>Steel body</dt><dd>Ceramic-coated inside, for easy cleaning.</dd></div>
</dl>
<p class="note">Shown on Comfy Commute. These are design targets, still to be confirmed with the supplier.</p>
</div>
<div class="stack" role="img" aria-label="Comfy Commute lid taken apart: cover, hidden straw module, sealing gasket and steel body">
<img src="img/lid-cover.webp" width="599" height="317" alt="">
<img src="img/lid-module.webp" width="593" height="309" alt="">
<img src="img/lid-gasket.webp" width="581" height="186" alt="">
<img src="img/lid-neck.webp" width="244" height="117" alt="">
</div>
</section>

<!-- COLLECTOR'S EDITION: opens /collector in a new window (served by the Node server, see app.js) -->
<section class="collector-teaser" id="collector">
<div class="ct-copy">
<h2>Your story, on one tumbler</h2>
<p>Answer ten questions about your character, your taste and a story you love. We paint four original artworks from your answers. Choose one and it is printed on a single numbered tumbler, made for you alone.</p>
<a class="btn" href="/collector" target="_blank" rel="noopener">Open the Collector's Edition {ARROW}</a>
<p class="note">Opens in a new window. Limited to 100 numbered pieces.</p>
</div>
<ol class="ct-steps">
<li><b>10</b><span>questions about you</span></li>
<li><b>4</b><span>original artworks painted for you</span></li>
<li><b>1</b><span>numbered tumbler, yours alone</span></li>
</ol>
</section>

<!-- FINDER: each line leads to the matching product -->
<section class="find" id="find">
<h2>What matters most to you?</h2>
<ul>
{finder}</ul>
</section>

<!-- PASSPORT AND CARE -->
<section class="care" id="care">
<div class="passport">
<img src="img/passport-concept.svg" width="180" height="180" alt="Concept artwork for the VELORA Passport code. It is not a working QR code." loading="lazy">
<div>
<h2>One product. Its own story.</h2>
<p>VELORA Passport is a planned QR identity for every tumbler: serial registration, care guidance and replacement parts in one place. It is a concept and is not live yet.</p>
</div>
</div>
<div class="care-list">
<div><h3>Wash and dry</h3><p>Remove the washable lid parts and follow the care instructions supplied with the final product.</p></div>
<div><h3>Replace the gasket</h3><p>Compatible seals and lids are planned. Availability and fit are still being verified.</p></div>
<div><h3>Use with care</h3><p>Use the straw for cold drinks only until the final safety instructions are validated.</p></div>
</div>
</section>''',
    )


# ============================================================ 6. PRODUCT PAGE

def build_product(product):
    slug = product["slug"]
    name = full_name(product)
    first_word, second_word = product["name_parts"]
    default = product["default_finish"]
    default_name, default_color = product["finishes"][default]

    # --- Finish buttons. app.js reads the data-... values when one is chosen ---
    finishes = ""
    for number, (finish, color) in enumerate(product["finishes"]):
        checked = " checked" if number == default else ""
        finishes += (f'<label><input type="radio" name="finish" value="{number}" data-hex="{color}" '
                     f'data-src="img/{slug}-{number}.webp" data-alt="{escape(name)} in {escape(finish)}"{checked}>'
                     f'<i style="background:{color}"></i>{escape(finish)}</label>\n')

    # --- Highlights beside the description ---
    features = "\n".join(f"<div><dt>{escape(title)}</dt><dd>{escape(text)}</dd></div>" for title, text in product["features"])

    # --- Specifications table: (row title, value). The last three rows are the same for every product ---
    specs = product["specs"]
    rows = [
        ("Capacity", specs["capacity"]),
        ("Height", specs["height"]),
        ("Width", specs["width"]),
        ("Empty weight", specs["weight"]),
        ("Lid", specs["lid"]),
        ("Interior", "Ceramic-coated stainless steel (target)"),
        ("Insulation", "6 h hot / 12 h cold (target, untested)"),
        ("Care", "Removable seal and washable parts (proposed)"),
    ]
    table = "\n".join(f"<tr><th scope=row>{title}</th><td>{escape(value)}</td></tr>" for title, value in rows)

    # --- "You might also like": the next three products in the list ---
    here = PRODUCTS.index(product)
    others = "\n".join(card(PRODUCTS[(here + step) % len(PRODUCTS)]) for step in (1, 2, 3))

    # --- Extra sentence when the poster shows an earlier brand name ---
    old_brand = product["old_brand_in_poster"]
    old_note = f" It was made earlier in the project and shows the {old_brand} name." if old_brand else ""

    # --- Values for style.css: --fin = light color, --len = longest word, used to size the name ---
    longest = max(len(first_word), len(second_word))
    # The Sakura photo is wider because it includes the box, so it gets its own size rules
    boxed = " boxed" if slug == "sakura-blossom" else ""
    main_image = image(product, alt=f"{name} in {default_name}", lazy=False, extra=' id="shot"')

    page(
        f"{slug}.html",
        title=f"{name} | VELORA",
        description=f'{product["tagline"]} {product["description"]}',
        content=f'''
<!-- STAGE: name, tumbler, finish picker and price -->
<section class="stage" style="--fin:{default_color};--len:{longest}">
<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">VELORA</a><a href="index.html#collection">Collection</a><span aria-current="page">{escape(name)}</span></nav>
<h1 aria-label="{escape(name)}"><span>{escape(first_word)}</span><span>{escape(second_word)}</span></h1>
<div class="big{boxed}">{main_image}</div>
<fieldset class="finishes">
<legend>Finish</legend>
{finishes}</fieldset>
<div class="buy">
<p class="price">{price(product)} <small>proposed price</small></p>
<p>{escape(product["status"])}. Not on sale yet.</p>
</div>
</section>

<!-- DESCRIPTION AND HIGHLIGHTS -->
<section class="about">
<div>
<h2>{escape(product["tagline"])}</h2>
<p class="lead">{escape(product["description"])}</p>
</div>
<dl>
{features}
</dl>
</section>

<!-- SPECIFICATIONS -->
<section class="specs">
<h2>Specifications</h2>
<div>
<table>
{table}
</table>
<p class="note">All measurements are approximate design targets. Finish colors are digital previews and may differ on the final product.</p>
</div>
</section>

<!-- ORIGINAL ARTWORK: click to open full size -->
<section class="artwork">
<h2>Original artwork</h2>
<div class="plates">
<a href="img/{slug}-poster.jpg"><img src="img/{slug}-poster.jpg" alt="{escape(name)} campaign poster. Opens full size." loading="lazy"></a>
<a href="img/{slug}-board.jpg"><img src="img/{slug}-board.jpg" alt="{escape(name)} design board with parts, interior and color options. Opens full size." loading="lazy"></a>
</div>
<p class="note">This is concept artwork.{old_note} Codes in it are illustrative and its performance claims are unverified; the specifications above are the current design targets.</p>
</section>

<!-- OTHER PRODUCTS -->
<section class="more">
<h2 class="split"><span>You might</span> <span>also like</span></h2>
<ul class="cards three">
{others}
</ul>
</section>''',
    )


# ============================================================ 7. CHECK

def check_links():
    """Stops the build with a message if a page points to a file or section that does not exist."""
    home = (SITE / "index.html").read_text(encoding="utf-8")
    for file in SITE.glob("*.html"):
        html = file.read_text(encoding="utf-8")
        for target in re.findall(r'(?:href|src)="(?!https?:|#|/)([^"#]+)', html):
            if not (SITE / target).exists():
                raise SystemExit(f"{file.name} uses site/{target}, but that file does not exist.")
        for section in re.findall(r'href="index\.html#([\w-]+)', html):
            if f'id="{section}"' not in home:
                raise SystemExit(f'{file.name} links to #{section}, but the home page has no id="{section}".')


# ============================================================ 8. RUN

if __name__ == "__main__":
    build_home()
    for item in PRODUCTS:
        build_product(item)
    check_links()
    print(f"Done: {len(PRODUCTS) + 1} pages written to {SITE}")
