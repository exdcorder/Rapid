"use client";
/* Cart state shared by every page: saved in localStorage, with the
   item builder, cart sheet, bottom dock and toast mounted once here. */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { isValidLine, keyOf, type CartLine } from "@/lib/cart";
import Dock from "./Dock";
import BuilderDialog from "./BuilderDialog";
import CartDialog from "./CartDialog";
import Toast from "./Toast";

type CartApi = {
  cart: CartLine[];
  add: (line: CartLine) => void;
  changeQty: (index: number, delta: number) => void;
  openBuilder: (mainId: string) => void;
  openCart: () => void;
  toast: (msg: string, ms?: number) => void;
  /** Goes up by one on every add; the dock uses it to bump the cart button. */
  addTick: number;
};

const CartContext = createContext<CartApi | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

const KEY = "rapid-cart-v1";

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [addTick, setAddTick] = useState(0);
  const [builderId, setBuilderId] = useState<string | null>(null);
  const [builderKey, setBuilderKey] = useState(0);
  const [cartOpenKey, setCartOpenKey] = useState(0);
  const [toastState, setToastState] = useState({ msg: "", on: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Load the saved cart after the first render (the static HTML has an empty cart)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setCart(saved.filter(isValidLine));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, loaded]);

  const add = useCallback((line: CartLine) => {
    setCart((prev) => {
      const k = keyOf(line);
      const i = prev.findIndex((l) => keyOf(l) === k);
      if (i === -1) return [...prev, line];
      return prev.map((l, j) => (j === i ? { ...l, qty: l.qty + line.qty } : l));
    });
    setAddTick((t) => t + 1);
  }, []);

  const changeQty = useCallback((index: number, delta: number) => {
    setCart((prev) =>
      prev.flatMap((l, i) => (i !== index ? [l] : l.qty + delta <= 0 ? [] : [{ ...l, qty: l.qty + delta }]))
    );
  }, []);

  const toast = useCallback((msg: string, ms = 2200) => {
    setToastState({ msg, on: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastState((t) => ({ ...t, on: false })), ms);
  }, []);

  const openBuilder = useCallback((id: string) => {
    setBuilderId(id);
    setBuilderKey((k) => k + 1);
  }, []);
  const openCart = useCallback(() => setCartOpenKey((k) => k + 1), []);

  const api: CartApi = { cart, add, changeQty, openBuilder, openCart, toast, addTick };

  return (
    <CartContext.Provider value={api}>
      {children}
      <Dock />
      <BuilderDialog mainId={builderId} openKey={builderKey} />
      <CartDialog openKey={cartOpenKey} />
      <Toast msg={toastState.msg} on={toastState.on} />
    </CartContext.Provider>
  );
}
