"use client";
/* Bottom bar on mobile: quick actions, plus the "View order" button once the cart has items. */
import { useEffect } from "react";
import Icon from "@/components/Icon";
import { fmt, primaryBranch, telUrl, waUrl } from "@/lib/data";
import { cartCount, cartTotal } from "@/lib/cart";
import { useBump } from "@/lib/useBump";
import { useCart } from "./CartProvider";

export default function Dock() {
  const { cart, openCart, addTick } = useCart();
  const [btnRef, bump] = useBump<HTMLButtonElement>();
  const n = cartCount(cart);

  useEffect(() => {
    if (addTick) bump();
  }, [addTick, bump]);

  return (
    <div className={"dock" + (n > 0 ? " has-cart" : "")}>
      <div className="dock__quick">
        <a className="dock__btn dock__btn--wa" href={waUrl()} target="_blank" rel="noopener">
          <Icon id="i-wa" />
          WhatsApp
        </a>
        <a className="dock__btn" href={telUrl()}>
          <Icon id="i-phone" />
          Call
        </a>
        <a className="dock__btn" href={primaryBranch.mapsLink} target="_blank" rel="noopener">
          <Icon id="i-pin" />
          Directions
        </a>
      </div>
      <button ref={btnRef} className="dock__cart" type="button" hidden={n === 0} onClick={openCart}>
        <span className="dock__count">{n}</span>
        <span className="dock__label">View order</span>
        <span className="dock__total">{fmt(cartTotal(cart))}</span>
      </button>
    </div>
  );
}
