"use client";
/* The only interactive bits of the menu. The menu itself is rendered on the server. */
import { useCart } from "@/components/order/CartProvider";
import { findSimple } from "@/lib/cart";
import { useBump } from "@/lib/useBump";

export function BuildButton({ id }: { id: string }) {
  const { openBuilder } = useCart();
  return (
    <button className="btn" type="button" onClick={() => openBuilder(id)}>
      + Add &amp; customise
    </button>
  );
}

export function QuickAddButton({ id, label }: { id: string; label: string }) {
  const { add, toast } = useCart();
  const [ref, bump] = useBump<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      className="add-mini"
      type="button"
      aria-label={`Add ${label}`}
      onClick={() => {
        const item = findSimple(id)!;
        add({ type: "simple", id, qty: 1 });
        bump();
        toast(`${item.name}${item.note ? " (" + item.note + ")" : ""} added ✓`);
      }}
    >
      +
    </button>
  );
}
