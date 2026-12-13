# Rapid website

A Next.js site, built as **plain static HTML** (`output: "export"`). Running `npm run build` writes the finished site to `out/`. Upload that folder to any static host (Vercel, Netlify, Cloudflare Pages, cPanel…). No server or database is needed.

## Editing content: the `data/` folder

All shared details live in JSON files. They are read when the site is **built**, so every price, link and address ends up in the page HTML, where Google and WhatsApp/Instagram link previews can see it. After editing, rebuild and redeploy. If the host is linked to Git, pushing does both.

| File | What's in it |
|---|---|
| `data/site.json` | Brand name, **site URL**, WhatsApp number, phone, Instagram, marquee announcements, page titles & descriptions (SEO) |
| `data/branches.json` | One entry per branch: address, city, area, hours, services, Google Maps link and map search text |
| `data/menu.json` | Sauces, add-ons, meal deal, mains (with sizes), sides, drinks, dips |
| `data/nav.json` | Header / footer page links |

Rules (JSON has no comments, so they're written down here):

- **WhatsApp number**: country code + number, digits only, no `+` or leading 0. `0300 1234567` → `"923001234567"`.
- **Hours**: 24-hour Pakistan time, e.g. `"open": "12:00", "close": "03:30"`. Closing after midnight is fine. The open/closed badge, the hours shown on the pages and Google's structured data are all worked out from these.
- **Prices**: whole rupees, no commas (`950`, not `"Rs 950"`).
- **First branch** in `branches.json` is the main one. It's used for the header badge, the footer and the home page. Adding a branch to the list adds it to the Locations page and to Google's structured data.
- **SEO text** in `site.json` can contain `{address}`, `{area}`, `{city}`, `{hours}` and `{days}`. These are filled from the first branch.
- **Meal deal**: set `meal.description` (e.g. `"Fries + Drink"`) once confirmed; it shows in the builder and the WhatsApp message.
- An item's `id` must stay unique. Customers' saved carts use it.
- ⚠️ **`site.url` is still `https://example.com`.** Set the real domain before going live. Canonical links, the sitemap and preview images use it.

## Code layout

```
app/            pages (page.tsx = Home, menu/, locations/), layout, sitemap, robots, manifest, globals.css
components/     Header, Footer, marquee, menu sections, JSON-LD, order/ (cart, builder, dock, toast)
lib/data.ts     loads the JSON + helpers (prices, hours, WhatsApp links)
lib/cart.ts     cart maths + WhatsApp order message
public/assets/  images, doodles, icons
Images/         original source photos (not used by the site)
```

## Commands

```bash
npm install       # first time
npm run dev       # local preview with live reload: http://localhost:3000
npm run build     # static site -> out/
npm start         # preview the built out/ folder
npm run deploy    # build + upload to Cloudflare Pages
```

## Deploying to Cloudflare

`npm run deploy` builds the site and uploads `out/` with Wrangler (Cloudflare's tool, installed in this project).

- **First time:** run `npx wrangler login`. A browser window opens and you sign in to your Cloudflare account. If Wrangler asks to create the project `rapid-website`, say yes.
- The site goes live at `https://rapid-website.pages.dev` (Cloudflare may add a suffix if that name is taken; it prints the real address).
- Put the final address (or your own domain, added under *Workers & Pages → rapid-website → Custom domains* in the Cloudflare dashboard) in `url` in `data/site.json`, then deploy again.
- Every later change: edit, then `npm run deploy`.
