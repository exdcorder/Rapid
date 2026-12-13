"use client";
/* Cart sheet + checkout form -> pre-written WhatsApp order. */
import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import { fmt, fmt12, isOpenNow, isPlaceholderNumber, primaryBranch, waUrl } from "@/lib/data";
import { buildMessage, cartCount, cartTotal, lineOptions, lineTitle, unitPrice, type Customer } from "@/lib/cart";
import { useDialog } from "@/lib/useDialog";
import { useCart } from "./CartProvider";

const PKEY = "rapid-customer-v1";
const hours = primaryBranch.hours;

export default function CartDialog({ openKey }: { openKey: number }) {
  const { cart, changeQty, toast } = useCart();
  const [open, setOpen] = useState(true);
  const { ref, close, onBackdropClick } = useDialog(openKey, () => setOpen(isOpenNow(hours)));
  const [f, setF] = useState<Customer>({ mode: "Delivery", name: "", address: "", note: "" });
  const [error, setError] = useState<"name" | "address" | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const addrRef = useRef<HTMLTextAreaElement>(null);

  // Remember name/address for next time
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PKEY) || "{}");
      setF((cur) => ({
        ...cur,
        name: p.name || "",
        address: p.address || "",
        mode: p.mode === "Takeaway" ? "Takeaway" : "Delivery",
      }));
    } catch {}
  }, []);

  const set = <K extends keyof Customer>(k: K, v: Customer[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (error === k) setError(null);
  };

  const n = cartCount(cart);
  const sum = fmt(cartTotal(cart));
  const delivery = f.mode === "Delivery";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    const c: Customer = { ...f, name: f.name.trim(), address: f.address.trim(), note: f.note.trim() };
    const bad = !c.name ? "name" : delivery && !c.address ? "address" : null;
    if (bad) {
      setError(bad);
      (bad === "name" ? nameRef : addrRef).current?.focus();
      toast(bad === "name" ? "Apna naam likh do 🙂" : "Address chahiye delivery ke liye 📍");
      return;
    }
    try {
      localStorage.setItem(PKEY, JSON.stringify({ name: c.name, address: c.address, mode: c.mode }));
    } catch {}

    const message = buildMessage(cart, c);
    const url = waUrl(message);
    if (isPlaceholderNumber()) {
      console.info("[Rapid] Placeholder WhatsApp number in data/site.json. Message preview:\n\n" + message);
      toast("Demo: WhatsApp number abhi placeholder hai", 3200);
    }
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  }

  return (
    <dialog className="sheet" id="cart" aria-labelledby="cart-title" ref={ref} onClick={onBackdropClick}>
      <form className="sheet__form" noValidate onSubmit={onSubmit}>
        <header className="sheet__head">
          <h2 id="cart-title" className="chunky chunky--ink chunky--sm">
            Tumhara order
          </h2>
          <button className="sheet__close" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
        </header>

        <div className="sheet__body">
          <p className="closed-note" hidden={open}>
            Abhi band hai. Order bhej do, {fmt12(hours.open)} pe khulte hi confirm karenge.
          </p>

          <ul className="lines">
            {cart.map((l, idx) => {
              const opts = lineOptions(l);
              return (
                <li className="line" key={idx}>
                  <span className="line__name">
                    {l.qty}× {lineTitle(l)}
                  </span>
                  <span className="line__price">{fmt(unitPrice(l) * l.qty)}</span>
                  {opts.length > 0 && <span className="line__opts">{opts.join(" · ")}</span>}
                  <span className="line__ctrl qty qty--sm">
                    <button type="button" aria-label="One less" onClick={() => changeQty(idx, -1)}>
                      −
                    </button>
                    <output>{l.qty}</output>
                    <button type="button" aria-label="One more" onClick={() => changeQty(idx, 1)}>
                      +
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="empty hand" hidden={n > 0}>
            Cart khaali hai… <br />
            bhook nahi lagi?
          </p>

          <fieldset className="field field--seg" hidden={n === 0}>
            <legend>Kaise chahiye?</legend>
            {(["Delivery", "Takeaway"] as const).map((m) => (
              <label key={m}>
                <input type="radio" name="mode" value={m} checked={f.mode === m} onChange={() => set("mode", m)} />
                <span>{m}</span>
              </label>
            ))}
          </fieldset>

          <div hidden={n === 0}>
            <label className={"field" + (error === "name" ? " is-error" : "")}>
              <span>Naam</span>
              <input
                ref={nameRef}
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                value={f.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </label>
            <label className={"field" + (error === "address" ? " is-error" : "")} hidden={!delivery}>
              <span>Delivery address</span>
              <textarea
                ref={addrRef}
                name="address"
                rows={2}
                autoComplete="street-address"
                placeholder="House #, street, area, landmark"
                required
                value={f.address}
                onChange={(e) => set("address", e.target.value)}
              />
            </label>
            <label className="field">
              <span>
                Kuch aur? <small>(optional)</small>
              </span>
              <input
                name="note"
                placeholder="e.g. extra tissues, no onions, gate pe call karna"
                value={f.note}
                onChange={(e) => set("note", e.target.value)}
              />
            </label>
          </div>
        </div>

        <footer className="sheet__foot" hidden={n === 0}>
          <div className="sheet__total">
            <span>Total</span>
            <b>{sum}</b>
          </div>
          <p className="sheet__fine" hidden={!delivery}>
            Delivery charges WhatsApp pe confirm honge.
          </p>
          <button className="btn btn--wa btn--block btn--lg" type="submit">
            <Icon id="i-wa" /> Send order on WhatsApp
          </button>
        </footer>
      </form>
    </dialog>
  );
}
