"use client";
import { useCallback, useRef } from "react";

/** Replays the little "bump" CSS animation on an element each time it's called. */
export function useBump<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const bump = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("is-bump");
    void el.offsetWidth; // restart the animation
    el.classList.add("is-bump");
  }, []);
  return [ref, bump] as const;
}
