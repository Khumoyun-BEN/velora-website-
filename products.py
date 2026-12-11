"""
PRODUCT DATA: everything you are most likely to change lives in this file.

After any change, run the build so the pages in site/ are updated:
    VS Code:   Cmd+Shift+B   (Windows/Linux: Ctrl+Shift+B)
    Terminal:  python3 build.py

Rules for editing:
  - Keep the quotes "..." around text and the comma at the end of each line.
  - Text after a # is a comment. It is only for you and never appears on the website.
"""

# The filter buttons above the collection on the home page, in order.
# Left = short code used in each product's "categories". Right = text on the button.
FILTERS = [
    ("all", "All"),  # keep "all" first: it shows every product
    ("limited", "Limited edition"),
    ("gift", "Luxury gifting"),
    ("cute", "Cute design"),
    ("commute", "Daily commuting"),
    ("sport", "Sport & fitness"),
    ("art", "Modern art"),
]

# Left-to-right order of the tumblers in the big line-up at the top of the home page.
# Each entry is a product "slug" from the list below.
HERO_ORDER = [
    "active-lift",
    "aero-loop",
    "k-friend",
    "sakura-blossom",
    "muse-flow",
    "comfy-commute",
    "urban-arc",
]

# The products. Their order here is their order in the collection, the finder and the footer.
PRODUCTS = [

    # ---------------------------------------------------------------- Sakura Blossom
    {
        # Page address and image names: sakura-blossom.html, img/sakura-blossom-0.webp ...
        # If you change it, rename the image files too.
        "slug": "sakura-blossom",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Sakura", "Blossom"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "A gift as rare as the moment.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "A quiet, dark silhouette with a small cherry-blossom branch. A numbered gift box makes this the flagship for meaningful occasions.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 89000,

        # Launch status, shown under the price on the product page.
        "status": "Flagship · numbered edition of 50",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["limited", "gift"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "A special gift",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Midnight Sakura", "#302d30"),  # img/sakura-blossom-0.webp
            ("Plum Sakura", "#56434d"),  # img/sakura-blossom-1.webp
            ("Stone Sakura", "#57504b"),  # img/sakura-blossom-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 0,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Subtle blossom artwork", "A restrained floral accent on a dark matte body."),
            ("Numbered gift edition", "Only 50 planned pieces, each with its own edition number."),
            ("Individual locking lid", "A concealed pop-up straw concept for cold drinks."),
            ("Gift presentation", "Matching dark box and collector card."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "500 ml",  # How much it holds
            "height": "178 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "78 mm",  # Width
            "weight": "320 g",  # Weight when empty
            "lid": "Locking concealed straw",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": "Tumbler Court",

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (774, 870),
    },

    # ---------------------------------------------------------------- K-Friend
    {
        # Page address and image names: k-friend.html, img/k-friend-0.webp ...
        # If you change it, rename the image files too.
        "slug": "k-friend",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("K-", "Friend"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "A little happiness in every sip.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "An understated cat illustration, soft neutral colors and a friendly personality for study, cafés and thoughtful gifts.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 69000,

        # Launch status, shown under the price on the product page.
        "status": "Launch model",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["cute", "commute", "gift"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "Cute & cozy",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Warm Ivory", "#e5d4bd"),  # img/k-friend-0.webp
            ("Blush Beige", "#d8b0a7"),  # img/k-friend-1.webp
            ("Lavender Mist", "#b9a7bf"),  # img/k-friend-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 0,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Original cat motif", "A small playful illustration rather than busy character graphics."),
            ("Soft carry loop", "Designed for an easy everyday hold."),
            ("Color-matched lid", "Protected pop-up straw concept and a locking cover."),
            ("Gift-ready finish", "Gentle colors and optional personalized messaging."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "480–500 ml",  # How much it holds
            "height": "175–178 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "76–78 mm",  # Width
            "weight": "310–340 g",  # Weight when empty
            "lid": "Color-matched pop-up lid",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": "AeroLoop",

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (360, 838),
    },

    # ---------------------------------------------------------------- Urban Arc
    {
        # Page address and image names: urban-arc.html, img/urban-arc-0.webp ...
        # If you change it, rename the image files too.
        "slug": "urban-arc",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Urban", "Arc"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "Inspired by the city.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "Architectural lines and a slim city-ready silhouette, designed for work and public transport.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 75000,

        # Launch status, shown under the price on the product page.
        "status": "Upcoming concept",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["commute"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "City commute",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Sand Mist", "#d7c6b0"),  # img/urban-arc-0.webp
            ("Rust Earth", "#a65e41"),  # img/urban-arc-1.webp
            ("Midnight Stone", "#34363b"),  # img/urban-arc-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 2,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Slide-lock lid", "Slide and press concept with visible lock marker."),
            ("Architectural grip", "Fine curved grooves add tactile detail."),
            ("Compact carry loop", "Low-profile handling for daily travel."),
            ("Interchangeable sleeve", "Proposed external styling that can be refreshed."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "480 ml",  # How much it holds
            "height": "178 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "74 mm",  # Width
            "weight": "320 g",  # Weight when empty
            "lid": "Slide & press lock",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": "Tumbler Court",

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (303, 668),
    },

    # ---------------------------------------------------------------- Aero Loop
    {
        # Page address and image names: aero-loop.html, img/aero-loop-0.webp ...
        # If you change it, rename the image files too.
        "slug": "aero-loop",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Aero", "Loop"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "Light. Secure. Always with you.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "A narrow, vertically ribbed body with a subtle waist, intended for comfortable carrying and quick access.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 75000,

        # Launch status, shown under the price on the product page.
        "status": "Upcoming concept",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["commute"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "Light & compact",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Frost Linen", "#e1d6c5"),  # img/aero-loop-0.webp
            ("Clay Ember", "#b77358"),  # img/aero-loop-1.webp
            ("Deep Moss", "#535a49"),  # img/aero-loop-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 2,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Slim profile", "A 72 mm target width for compact handling."),
            ("Rotating safety tab", "Visible lock marker and flip-top sip cover."),
            ("Vertical ribbing", "Tactile grip along the body."),
            ("Slim carry loop", "Designed for quick pickup and mobility."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "460 ml",  # How much it holds
            "height": "182 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "72 mm",  # Width
            "weight": "320 g",  # Weight when empty
            "lid": "Flip-top with rotating safety tab",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": None,

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (346, 789),
    },

    # ---------------------------------------------------------------- Comfy Commute
    {
        # Page address and image names: comfy-commute.html, img/comfy-commute-0.webp ...
        # If you change it, rename the image files too.
        "slug": "comfy-commute",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Comfy", "Commute"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "Comfort in every journey.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "Gentle waist contours and a soft-touch exterior designed around daily commuting comfort.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 72000,

        # Launch status, shown under the price on the product page.
        "status": "Upcoming concept",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["commute"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "Everyday comfort",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Warm Ivory", "#e4d6c3"),  # img/comfy-commute-0.webp
            ("Muted Terracotta", "#ae6950"),  # img/comfy-commute-1.webp
            ("Charcoal Slate", "#454446"),  # img/comfy-commute-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 2,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Contoured waist", "Curves intended to sit naturally in the hand."),
            ("Pop-open straw", "Protected when closed; rises when opened in the proposed mechanism."),
            ("Flexible carry loop", "Comfortable wrist carrying concept."),
            ("Quiet base", "Anti-slip base intended for desks and tables."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "480–500 ml",  # How much it holds
            "height": "178 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "78 mm",  # Width
            "weight": "320 g",  # Weight when empty
            "lid": "Pop-open locking lid",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": None,

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (401, 822),
    },

    # ---------------------------------------------------------------- Active Lift
    {
        # Page address and image names: active-lift.html, img/active-lift-0.webp ...
        # If you change it, rename the image files too.
        "slug": "active-lift",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Active", "Lift"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "Built for movement.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "Athletic ribs, a navy body and orange accents for an energetic gym and outdoor concept.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 79000,

        # Launch status, shown under the price on the product page.
        "status": "Upcoming concept",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["sport"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "Sport & fitness",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Midnight Navy", "#24354c"),  # img/active-lift-0.webp
            ("Ice White", "#e6e4dd"),  # img/active-lift-1.webp
            ("Coral Orange", "#df773c"),  # img/active-lift-2.webp
            ("Deep Forest", "#274b46"),  # img/active-lift-3.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 0,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Athletic grip zone", "Textured ribs intended for grip during movement."),
            ("Sport lid", "One-handed opening concept with a prominent orange latch."),
            ("Hidden pop-up straw", "Convenient cold-drink sipping without removing the lid."),
            ("Larger capacity", "520–560 ml target for active routines."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "520–560 ml",  # How much it holds
            "height": "185 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "76 mm",  # Width
            "weight": "330 g",  # Weight when empty
            "lid": "Sport one-touch locking lid",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": None,

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (399, 904),
    },

    # ---------------------------------------------------------------- Muse Flow
    {
        # Page address and image names: muse-flow.html, img/muse-flow-0.webp ...
        # If you change it, rename the image files too.
        "slug": "muse-flow",

        # Product name in two parts. On the product page the tumbler stands between them.
        # If the first part ends with "-", the parts are joined without a space (K-Friend).
        "name_parts": ("Muse", "Flow"),

        # Short slogan: on the collection card and as the headline on the product page.
        "tagline": "Art you can carry.",

        # One or two sentences about the product. Also used as the description in Google results.
        "description": "Sculptural flowing contours inspired by modern art, with a tactile matte finish and warm copper accents.",

        # Price in Korean won. Digits only: the site adds the currency sign and the comma.
        "price_krw": 85000,

        # Launch status, shown under the price on the product page.
        "status": "Upcoming concept",

        # Which filter buttons show this product. Use the codes from FILTERS above.
        "categories": ["art", "gift"],

        # Its line in "What matters most to you?" on the home page.
        "finder_label": "Art & design",

        # Available finishes: (name, color of the small square and of the page lighting).
        # Their order matches the images: first = -0.webp, second = -1.webp, third = -2.webp ...
        "finishes": [
            ("Soft Stone", "#dcc7ad"),  # img/muse-flow-0.webp
            ("Copper Clay", "#a76b4d"),  # img/muse-flow-1.webp
            ("Blue Graphite", "#46566a"),  # img/muse-flow-2.webp
        ],

        # Finish shown first. Counting starts at 0, so 0 = first finish, 1 = second, 2 = third.
        "default_finish": 0,

        # Highlights beside the description on the product page: (title, explanation).
        "features": [
            ("Sculptural waves", "An artistic exterior with flowing relief."),
            ("Ergonomic hold", "Contoured form intended for a natural grip."),
            ("Concealed straw", "Pop-open locking lid concept."),
            ("Soft strap", "A coordinated carry loop completes the gallery-inspired aesthetic."),
        ],

        # Specifications table.
        "specs": {
            "capacity": "480–500 ml",  # How much it holds
            "height": "178 mm",  # Height. The last number also sets how tall it stands in the home line-up
            "width": "78 mm",  # Width
            "weight": "330 g",  # Weight when empty
            "lid": "Pop-open locking lid",  # Type of lid
        },

        # Earlier brand name still visible in the poster. Adds a note under the artwork.
        # Use None (without quotes) if the poster has no old name.
        "old_brand_in_poster": None,

        # Width and height of the product images in pixels. Only change this if you replace
        # the images with a different size. All finishes of one product must share one size.
        "image_size": (375, 860),
    },
]
