"use client";
import { useCallback, useEffect, useRef, type MouseEvent } from "react";

/** Opens a native <dialog> as a modal every time `openKey` goes up. Click on the backdrop closes it. */
export function useDialog(openKey: number, onOpen?: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  useEffect(() => {
    const dlg = ref.current;
    if (!openKey || !dlg) return;
    if (!dlg.open) dlg.showModal();
    onOpenRef.current?.();
  }, [openKey]);

  const close = useCallback(() => ref.current?.close(), []);
  const onBackdropClick = useCallback((e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  }, []);

  return { ref, close, onBackdropClick };
}
