/* =========================================================
   RAPID: data layer
   Every page reads site details, branches, nav and the menu
   from the JSON files in /data through this file. The JSON is
   imported at BUILD time, so all of it ends up in the HTML
   (good for Google and for link previews). No API, no fetch.
   ========================================================= */
import siteJson from "@/data/site.json";
import branchesJson from "@/data/branches.json";
import navJson from "@/data/nav.json";
import menuJson from "@/data/menu.json";

/* ---------------- types ---------------- */
export type Hours = { open: string; close: string; days: string };
export type Branch = {
  id: string;
  label: string;
  city: string;
  area: string;
  address: string;
  streetAddress: string;
  region: string;
  country: string;
  hours: Hours;
  services: string[];
  mapsLink: string;
  mapQuery: string;
  mapTitle: string;
  whatsapp?: string;
};
export type NavLink = { label: string; href: string };
export type Sauce = { id: string; name: string; color: string; hot?: boolean; tagline?: string };
export type Addon = { id: string; name: string; price: number };
export type Size = { id: string; name: string; price: number };
export type Main = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt?: string;
  featured?: boolean;
  sizes?: Size[];
  price?: number;
};
export type SimpleItem = { id: string; name: string; note?: string; price: number };
export type Meal = { enabled: boolean; price: number; label: string; description: string };
export type Menu = {
  sauces: Sauce[];
  addons: Addon[];
  meal: Meal;
  mains: Main[];
  sides: SimpleItem[];
  drinks: SimpleItem[];
  dips: SimpleItem[];
};

export const site = siteJson;
export const branches: Branch[] = branchesJson;
export const nav: { main: NavLink[] } = navJson;
export const menu: Menu = menuJson;

/** The first branch is the "main" one: used for the header status, footer and home page. */
export const primaryBranch: Branch = branches[0];

/* ---------------- formatting ---------------- */
export const fmt = (n: number) => "Rs " + n.toLocaleString("en-PK");

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "03:30" -> "3:30 AM", "12:00" -> "12 PM" */
export const fmt12 = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
};

/** "12 PM – 3:30 AM" */
export const hoursRange = (h: Hours, sep = " – ") => `${fmt12(h.open)}${sep}${fmt12(h.close)}`;

/** Is a branch open right now? Pakistan time (UTC+5, no daylight saving). Closing after midnight is fine. */
export function isOpenNow(h: Hours, now = Date.now()) {
  const pk = new Date(now + 5 * 3600 * 1000);
  const t = pk.getUTCHours() * 60 + pk.getUTCMinutes();
  const o = toMin(h.open);
  const c = toMin(h.close);
  return o <= c ? t >= o && t < c : t >= o || t < c;
}

/* ---------------- links ---------------- */
export const whatsappNumber = (b?: Branch) => b?.whatsapp || site.contact.whatsapp;
export const isPlaceholderNumber = (b?: Branch) => /^920+$/.test(whatsappNumber(b));
export const waUrl = (text: string = site.contact.whatsappGreeting, b?: Branch) =>
  `https://wa.me/${whatsappNumber(b)}${text ? "?text=" + encodeURIComponent(text) : ""}`;
export const telUrl = (b?: Branch) => "tel:+" + whatsappNumber(b);
export const mapEmbedUrl = (b: Branch) =>
  `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery).replace(/%20/g, "+")}&z=15&output=embed`;

/* ---------------- SEO helpers ---------------- */
/** Fills {address}, {area}, {city}, {hours}, {days} from the primary branch. */
export function fillText(text: string, b: Branch = primaryBranch) {
  const vars: Record<string, string> = {
    address: b.address,
    area: b.area,
    city: b.city,
    hours: hoursRange(b.hours, " to "),
    days: b.hours.days,
  };
  return text.replace(/\{(\w+)\}/g, (all, k) => vars[k] ?? all);
}

export const absUrl = (path: string) => new URL(path, site.url).toString();

/* ---------------- menu helpers ---------------- */
export const mainPrices = (m: Main) => (m.sizes ? m.sizes.map((s) => s.price) : [m.price ?? 0]);
export const simpleItems: SimpleItem[] = [...menu.sides, ...menu.drinks, ...menu.dips];
export const featuredMain: Main = menu.mains.find((m) => m.featured) ?? menu.mains[0];

/** Cheapest item -> priciest main as a meal, e.g. "Rs 250 – Rs 1,330" */
export function priceRange() {
  const all = [...menu.mains.flatMap(mainPrices), ...simpleItems.map((i) => i.price)];
  const maxMain = Math.max(...menu.mains.flatMap(mainPrices)) + (menu.meal.enabled ? menu.meal.price : 0);
  return `${fmt(Math.min(...all))} – ${fmt(maxMain)}`;
}
