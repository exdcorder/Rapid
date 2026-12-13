"use client";
/* Item builder: size / sauce / add-ons / meal / quantity for a main. */
import { useRef, useState, type FormEvent } from "react";
import { fmt, menu } from "@/lib/data";
import { findMain, lineTitle, unitPrice, type CartLine } from "@/lib/cart";
import { useDialog } from "@/lib/useDialog";
import { useCart } from "./CartProvider";

export default function BuilderDialog({ mainId, openKey }: { mainId: string | null; openKey: number }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const { ref, close, onBackdropClick } = useDialog(openKey, () => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  });
  const main = mainId ? findMain(mainId) : undefined;

  return (
    <dialog className="sheet" id="builder" aria-labelledby="builder-title" ref={ref} onClick={onBackdropClick}>
      {main && <BuilderForm key={openKey} mainId={main.id} bodyRef={bodyRef} close={close} />}
    </dialog>
  );
}

function BuilderForm({
  mainId,
  bodyRef,
  close,
}: {
  mainId: string;
  bodyRef: React.RefObject<HTMLDivElement | null>;
  close: () => void;
}) {
  const m = findMain(mainId)!;
  const { add, toast } = useCart();
  const [size, setSize] = useState<string | null>(m.sizes?.[0]?.id ?? null);
  const [sauce, setSauce] = useState<string | null>(null);
  const [addons, setAddons] = useState<string[]>([]);
  const [meal, setMeal] = useState(false);
  const [qty, setQty] = useState(1);
  const [sauceError, setSauceError] = useState(false);
  const sauceRef = useRef<HTMLFieldSetElement>(null);

  const line: CartLine = { type: "main", id: m.id, size, sauce, addons, meal, qty };

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sauce) {
      setSauceError(true);
      sauceRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      toast("Sauce choose karo pehle! 🥫");
      return;
    }
    add(line);
    close();
    toast(`${qty}× ${lineTitle(line)} added ✓`);
  }

  const toggleAddon = (id: string, on: boolean) =>
    setAddons((prev) => (on ? [...prev, id] : prev.filter((a) => a !== id)));

  return (
    <form className="sheet__form" noValidate onSubmit={onSubmit}>
      <div className="bh">
        <img src={m.image} alt="" />
        <button className="sheet__close" type="button" aria-label="Close" onClick={close}>
          ×
        </button>
        <div className="bh__text">
          <h2 id="builder-title" className="bh__name">
            {m.name}
          </h2>
          <p className="bh__desc">{m.description}</p>
        </div>
      </div>

      <div className="sheet__body" ref={bodyRef}>
        {m.sizes && (
          <fieldset className="opt">
            <legend>
              Size <span className="req">Required</span>
            </legend>
            <div className="opt__grid">
              {m.sizes.map((s) => (
                <label className="choice" key={s.id}>
                  <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} />
                  <span>
                    {s.name}
                    <em>{fmt(s.price)}</em>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset className={"opt" + (sauceError ? " is-error" : "")} ref={sauceRef}>
          <legend>
            Sauce <small>Pick one</small>
            <span className="req">Required</span>
          </legend>
          <div className="opt__grid">
            {menu.sauces.map((s) => (
              <label className="choice" key={s.id}>
                <input
                  type="radio"
                  name="sauce"
                  value={s.id}
                  checked={sauce === s.id}
                  onChange={() => {
                    setSauce(s.id);
                    setSauceError(false);
                  }}
                />
                <span>
                  <i className="dot" style={{ "--c": s.color } as React.CSSProperties} />
                  {s.name}
                  {s.hot ? " ☢️" : ""}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="opt">
          <legend>
            Add-ons <small>Optional</small>
          </legend>
          <div className="opt__grid">
            {menu.addons.map((a) => (
              <label className="choice" key={a.id}>
                <input
                  type="checkbox"
                  name="addon"
                  value={a.id}
                  checked={addons.includes(a.id)}
                  onChange={(e) => toggleAddon(a.id, e.target.checked)}
                />
                <span>
                  {a.name}
                  <em>+{a.price}</em>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {menu.meal.enabled && (
          <fieldset className="opt">
            <legend>
              Meal <small>Optional</small>
            </legend>
            <label className="choice choice--meal">
              <input type="checkbox" name="meal" checked={meal} onChange={(e) => setMeal(e.target.checked)} />
              <span>
                {menu.meal.label}
                {menu.meal.description && (
                  <>
                    {" "}
                    <small>({menu.meal.description})</small>
                  </>
                )}
                <em>+{fmt(menu.meal.price)}</em>
              </span>
            </label>
          </fieldset>
        )}
      </div>

      <footer className="sheet__foot builder-foot">
        <span className="qty">
          <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output>{qty}</output>
          <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(20, q + 1))}>
            +
          </button>
        </span>
        <button className="btn btn--ink" type="submit">
          Add · {fmt(unitPrice(line) * qty)}
        </button>
      </footer>
    </form>
  );
}
