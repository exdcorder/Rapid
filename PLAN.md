# Rapid: Website Plan (v2, based on the Images folder)

## 1. What the images tell us

### 1.1 The material (9 files, 8 unique)

| File | What it is |
|---|---|
| `912268463_…jpg` | **The full menu.** A doodle-style poster on white grid paper. |
| `501495770_…jpg` (and an identical `(1)` copy) | Product shot: **Fillet** burger on a red background. |
| `500761416_…jpg` | Product shot: **Wrap** in branded paper on red. |
| `501671276_…jpg` | Product shot: **Funky Fries** in a branded box on red. |
| `501466189_…jpg` | Product shot: **Fries** spilling from a branded cup on red. |
| `543811356_…jpg` | **Logo:** a handwritten "RAPID" with a doodle character peeking underneath. Only 150×150 px. |
| `Ab to Ammi bhi bolegi…jpg` | **Timings post:** 12 PM to 3:30 AM, open every day, a delivery-rider illustration and a checkered strip. |
| `SHER VICH NAWA AYA EE SONEYA.jpg` | **Packaging photo:** stacks of white cups printed with doodles and "Sher vich nawa aya ee soneya??" |

### 1.2 Full menu (from the menu poster)

**Mains:** every main comes with a sauce of your choice.

| Item | Description | Price (Rs) |
|---|---|---|
| **Junkie** ✱ | Crispy thigh, Mighty Bun, lettuce, sauce of choice | Single 700 · Double 950 |
| **Fillet** | Breast fillet, cornmeal bun, lettuce, sauce of choice | Single 620 · Double 850 |
| **Wrap** ✱ | Tender, fries, tortilla wrap, lettuce, sauce of choice | 980 |
| **Funky Fries** | Crinkle fries, crispy chicken topping, sauce of choice | 950 |

✱ The poster puts a star next to these two. They're probably the best sellers, but we need to confirm this.

**Sauces:** Garlic · Chipotle · **Nuclear** (shown with a radiation symbol, so it's the hottest)

**Sides:** Fries (original or salted) Rs 250 · Masala Fries Rs 250

**Xtras:** Add-ons Rs 50 (jalapeños, pickles or sweet corn) · Extra dip Rs 80 · Cheese slice Rs 70 · Drinks Rs 100 (Coke, Sprite) · Diet Coke Rs 150

**Meal deal:** "Make it a meal in just Rs 350!!!" (what's included is not stated; probably fries and a drink)

With only 4 mains, every option fits on one screen. Each item has a few choices, though: single or double, a sauce, add-ons, and the meal upgrade. The ordering flow is built around those choices.

### 1.3 Brand identity: two visual styles

The brand uses two distinct looks, and the website needs both.

**A. The doodle style** (the personality, used for the menu, timings and packaging)
- Black-and-white **hand-drawn blob characters** reacting to the food ("Me after eating Rapid", "Haan bol foran", "Hey BBG!", "*cha-ching*").
- A **white grid-paper** background, **ink splats**, stars, and a **black-and-white checkered strip**.
- A **handwritten marker "RAPID"** wordmark. On the timings post it has a **blue offset shadow**.
- Black header bars with handwritten titles (MAINS / XTRAS / SIDES), with item names in a **tall condensed bold** font.

**B. The product style** (the appetite appeal, used for the food posts)
- A flat **brick-red** background with fine white speckles.
- **Chunky, rounded, white** headline type (FILLET, WRAP, FRIES, FUNKY FRIES).
- A single hero item in the centre, in branded white packaging with a distressed stamp-style "RAPID" logo. The wrap paper has a partly visible tagline ("fuel your inner …").

**Colours (sampled from the images):**

| Role | Colour |
|---|---|
| Brand red (product backgrounds) | `#9A2726`, from samples #972524 and #A12B2B |
| Ink black | `#000000` / `#111111` |
| Paper white | `#FFFFFF` with a light grid `#EDEDED` |
| Accent blue (logo shadow) | `#619DF5` |

**Fonts (free Google Fonts that are close matches):**
- Chunky product headlines: *Lilita One* or *Titan One*
- Condensed item names: *Bebas Neue* or *Anton*
- Handwritten and doodle text: *Gochi Hand* or *Caveat*
- Marker "RAPID": use their **real logo** artwork, not a font

### 1.4 Brand voice

The brand speaks in playful Roman Urdu and Punjabi with some English, and it talks to customers like a friend.
- "Matlab Tu Rapid Nahi Khaiga?" (the Instagram bio)
- "Sher vich nawa aya ee soneya??" (on the cups)
- "Morning se hi RAPID? Jee haan." / "You asked for lunch, we heard you."
- "Ab to Ammi bhi bolegi 'Lunch main bhi RAPID'"
- "Haan bol foran" / "Me after eating Rapid"

Every button and heading on the site should keep this voice. For example: "Order Kar Do", "Nuclear try karne ki himmat hai?", "Abhi khula hai ✅".

### 1.5 Business facts
- Delivery and takeaway, **12 PM to 3:30 AM, open every day**. The hours run past midnight, so the open/closed logic must handle that.
- West Canal Road, near Faisal Valley / Qabla Clothing (Faisalabad). There's a Google Maps link.
- About 25.7K Instagram followers, plus collaborations with food vloggers.

## 2. Gaps (still needed)

1. **High-resolution logo.** The current file is 150×150, which is too blurry for the website header. A PNG or SVG from their designer would be ideal.
2. **WhatsApp or phone number** for orders. **Without it, the ordering flow can't work.**
3. **A Junkie photo**, plus Masala Fries and drinks if they have them. We have no picture of their likely best seller.
4. What the **Rs 350 meal** includes, and whether the ✱ stars mean best sellers.
5. **Delivery area and delivery charge**, and whether they're on Foodpanda.
6. The **doodle characters.** These look like the popular "Flork" meme style. For the website, we should either use the outlet's own artwork files or draw simple original doodles in the same spirit, rather than copying the meme characters.
7. The **owner's permission** to use the brand, photos and menu on the site.
8. The full tagline on the packaging ("fuel your inner …").

## 3. What the website will be

**One page, designed for phones first,** with one job: get customers to send an order on WhatsApp.

1. **Hero** (doodle style): the RAPID logo on grid paper, with "Matlab Tu Rapid Nahi Khaiga?" and an **Open now / Closed** badge driven by the 12 PM to 3:30 AM hours. Two buttons: **Order on WhatsApp** and **Call**.
2. **Menu showcase** (product style): four big red cards using their own photos. Each card has the chunky white title, the price, and an **Add** button.
3. **Item builder:** tapping Add opens a small panel where the customer picks:
   - Single or Double (Junkie and Fillet)
   - A sauce: Garlic, Chipotle or ☢ Nuclear
   - Add-ons: jalapeños, pickles, sweet corn, cheese, extra dip
   - "Make it a meal +Rs 350"
4. **Sides and drinks:** quick-add chips.
5. **Cart, then WhatsApp:** a running total. The checkout button opens WhatsApp with the order already written out, for example: *"Hi Rapid! 1× Junkie Double (Nuclear, +cheese) + Meal … Total Rs 1,370. Name / Address: …"*. There's no backend and no online payment.
6. **"Sher vich nawa aya ee?" section:** a playful doodle band showing the packaging photo and their story or vibe.
7. **Timings and location:** a checkered strip, the hours, a Google Map and a Directions button.
8. **As seen on:** embedded vlogger reels.
9. **Footer and sticky bottom bar** on mobile: WhatsApp · Call · Directions · Instagram.

**How the two styles fit together:** the white grid-paper and doodle style is the base of the page, and the brick-red product style is used for the menu cards. The page alternates between them, like their Instagram grid does. Blue is used sparingly, only as a highlight.

## 4. Tech

- **HTML, CSS and plain JavaScript.** There's no framework, no server and no database, and it's fast even on cheap phones.
- **`data/menu.js`** holds every item, price, sauce, add-on, the WhatsApp number and the meal deal, so a price change is a one-line edit. (It's a .js file rather than .json so the site also works when opened straight from disk.)
- Images are converted to compressed **WebP** files.
- **Google search:** `Restaurant` schema markup (address, hours, menu, price range), a page title like "Rapid | Crispy Chicken Burgers & Wraps, West Canal Road Faisalabad", and an Open Graph image so the link looks good when shared on WhatsApp.
- **Hosting:** Netlify or Cloudflare Pages (free), with a domain such as rapidpk.com.

## 5. Folder structure

```
Website/
├── index.html
├── css/style.css
├── js/app.js         (menu rendering, item builder, cart, WhatsApp message, open/closed badge)
├── data/menu.js      (settings + full menu: the only file to edit)
├── assets/img/       (optimised product photos, packaging, og.jpg)
├── favicon.ico, site.webmanifest, assets/favicon-32.png, apple-touch-icon.png, icon-192/512.png  (cap-guy doodle)
├── assets/doodles/   (Rapid's own doodles, cut from their artwork as transparent WebP)
└── Images/           (original source files, kept as they are)
```

## 6. Build steps

| # | Step | Can start now? |
|---|---|---|
| 1 | Brand kit: colour and font settings, grid-paper and checkered backgrounds, doodle SVGs | ✅ |
| 2 | Enter the menu above into `menu.json` | ✅ |
| 3 | Build the page layout: hero, menu cards, timings, map, footer | ✅ |
| 4 | Item builder, cart, and the WhatsApp message (with a placeholder number) | ✅ |
| 5 | Open/closed badge for 12 PM to 3:30 AM, Pakistan time | ✅ |
| 6 | Swap in the real logo, number, Junkie photo and meal details | ⏳ needs section 2 |
| 7 | Google search setup, image compression, testing on phones | ✅ |
| 8 | Go live, then add the link to the Instagram bio and Google Maps | ⏳ needs the owner's OK |

Later upgrades: an Urdu/English toggle, a menu the owner can edit from a Google Sheet, a Foodpanda link, and a customer reviews section.
