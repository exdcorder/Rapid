"use client";
/* "Open · 3:30 AM tak" / "Closed · 12 PM pe khulega", in Pakistan time.
   The static HTML can't know the time, so it shows "…" until the page loads. */
import { useEffect, useState } from "react";
import { fmt12, isOpenNow, primaryBranch, type Hours } from "@/lib/data";

export default function StatusBadge({ hours = primaryBranch.hours }: { hours?: Hours }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow(hours));
    update();
    const t = setInterval(update, 60 * 1000);
    return () => clearInterval(t);
  }, [hours]);

  const cls = open === null ? "" : open ? " is-open" : " is-closed";
  const text = open === null ? "…" : open ? `Open · ${fmt12(hours.close)} tak` : `Closed · ${fmt12(hours.open)} pe khulega`;

  return (
    <span className={"status" + cls}>
      <span className="status__dot" />
      <span>{text}</span>
    </span>
  );
}
