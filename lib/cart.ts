/* Cart maths + WhatsApp message. Pure functions, no React. */
import { fmt, menu, simpleItems, type Main } from "@/lib/data";

export type CartLine =
  | { type: "simple"; id: string; qty: number }
  | {
      type: "main";
      id: string;
      size: string | null;
      sauce: string | null;
      addons: string[];
      meal: boolean;
      qty: number;
    };

export type Customer = { mode: "Delivery" | "Takeaway"; name: string; address: string; note: string };

export const findMain = (id: string) => menu.mains.find((m) => m.id === id);
export const findSimple = (id: string) => simpleItems.find((i) => i.id === id);
const findSauce = (id: string | null) => menu.sauces.find((s) => s.id === id);
const findAddon = (id: string) => menu.addons.find((a) => a.id === id);
const pickSize = (m: Main, id: string | null) => m.sizes?.find((s) => s.id === id) ?? m.sizes?.[0];

/** Drop lines whose item no longer exists in the menu (e.g. after an edit to menu.json). */
export const isValidLine = (l: CartLine) => (l.type === "main" ? !!findMain(l.id) : !!findSimple(l.id));

export function unitPrice(l: CartLine) {
  if (l.type === "simple") return findSimple(l.id)!.price;
  const m = findMain(l.id)!;
  const base = m.sizes ? pickSize(m, l.size)!.price : m.price ?? 0;
  const extras = l.addons.reduce((sum, a) => sum + (findAddon(a)?.price ?? 0), 0);
  return base + extras + (l.meal ? menu.meal.price : 0);
}

export function lineTitle(l: CartLine) {
  if (l.type === "simple") {
    const i = findSimple(l.id)!;
    return i.name + (i.note ? ` (${i.note})` : "");
  }
  const m = findMain(l.id)!;
  const size = m.sizes ? pickSize(m, l.size)!.name : "";
  return m.name + (size ? ` ${size}` : "");
}

export function lineOptions(l: CartLine) {
  if (l.type === "simple") return [];
  const out: string[] = [];
  const sauce = findSauce(l.sauce);
  if (sauce) out.push(`${sauce.name} sauce`);
  l.addons.forEach((a) => {
    const ad = findAddon(a);
    if (ad) out.push("+ " + ad.name);
  });
  if (l.meal) {
    const label = menu.meal.label.replace(/^Make it a /i, "").replace(/^./, (c) => c.toUpperCase());
    out.push(label + (menu.meal.description ? ` (${menu.meal.description})` : ""));
  }
  return out;
}

export const keyOf = (l: CartLine) =>
  l.type === "simple"
    ? JSON.stringify([l.type, l.id])
    : JSON.stringify([l.type, l.id, l.size ?? "", l.sauce ?? "", [...l.addons].sort(), l.meal]);

export const cartTotal = (cart: CartLine[]) => cart.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
export const cartCount = (cart: CartLine[]) => cart.reduce((s, l) => s + l.qty, 0);

export function buildMessage(cart: CartLine[], f: Customer) {
  const lines = cart.map((l, i) => {
    const opts = lineOptions(l);
    return `${i + 1}. ${l.qty}× ${lineTitle(l)}: ${fmt(unitPrice(l) * l.qty)}` + (opts.length ? `\n    ${opts.join(" | ")}` : "");
  });
  const parts = [
    "*New order: Rapid website* 🍔",
    "",
    ...lines,
    "",
    `*Total: ${fmt(cartTotal(cart))}*` + (f.mode === "Delivery" ? " + delivery" : ""),
    "",
    `*${f.mode}*`,
    `Name: ${f.name}`,
  ];
  if (f.mode === "Delivery") parts.push(`Address: ${f.address}`);
  if (f.note) parts.push(`Note: ${f.note}`);
  return parts.join("\n");
}
