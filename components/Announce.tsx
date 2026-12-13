"use client";
/* Scrolling announcement strip. Lines come from data/site.json. */
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/data";

const { lines, speed, highlight } = site.announcements;

function Line({ text }: { text: string }) {
  const parts = highlight ? text.split(highlight) : [text];
  return (
    <>
      <span className="announce__item">
        {parts.map((p, i) => (
          <Fragment key={i}>
            {i > 0 && <b>{highlight}</b>}
            {p}
          </Fragment>
        ))}
      </span>
      <svg className="announce__sep" aria-hidden="true">
        <use href="#d-star" />
      </svg>
    </>
  );
}

function Group({ reps, hidden }: { reps: number; hidden?: boolean }) {
  return (
    <div className="announce__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: reps }, (_, r) => lines.map((t, i) => <Line key={`${r}-${i}`} text={t} />))}
    </div>
  );
}

// useLayoutEffect warns during the static build; it only matters in the browser
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Announce() {
  const boxRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [reps, setReps] = useState(1);
  const [dur, setDur] = useState<string>();

  // One group = all lines. Repeat the lines inside a group until it is wider than
  // the screen, then put two identical groups side by side: sliding the track left
  // by exactly one group (-50%) loops with no visible jump.
  useEffect(() => {
    const measure = () => {
      const one = measureRef.current?.scrollWidth || 1;
      setReps(Math.max(1, Math.ceil((boxRef.current?.clientWidth || 0) / one)));
    };
    measure();
    // Re-measure once the handwritten font has loaded, and when the screen width changes
    document.fonts?.ready.then(measure);
    let t: ReturnType<typeof setTimeout>;
    let lastW = innerWidth;
    const onResize = () => {
      if (innerWidth === lastW) return; // ignore mobile address-bar height changes
      lastW = innerWidth;
      clearTimeout(t);
      t = setTimeout(measure, 200);
    };
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("resize", onResize);
      clearTimeout(t);
    };
  }, []);

  useIsoLayoutEffect(() => {
    const w = (trackRef.current?.firstElementChild as HTMLElement | null)?.scrollWidth;
    if (w) setDur((w / (speed || 70)).toFixed(1) + "s");
  }, [reps]);

  if (!lines.length) return null;

  return (
    <aside className="announce" aria-label="Announcements" ref={boxRef}>
      <div className="announce__track" ref={trackRef} style={dur ? ({ "--marquee-dur": dur } as CSSProperties) : undefined}>
        <Group reps={reps} />
        <Group reps={reps} hidden />
      </div>
      <div
        ref={measureRef}
        className="announce__group announce__measure"
        aria-hidden="true"
      >
        {lines.map((t, i) => (
          <Line key={i} text={t} />
        ))}
      </div>
    </aside>
  );
}
