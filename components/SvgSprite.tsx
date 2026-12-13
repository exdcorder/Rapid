/* Small shapes + icons, used through <Icon id="..." />.
   The characters are Rapid's own doodles: public/assets/doodles/*.webp */
export default function SvgSprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <style>{`.df{fill:currentColor}`}</style>
      </defs>

      {/* Ink splat */}
      <symbol id="d-splat" viewBox="0 0 100 90">
        <path className="df" d="M48 14 C58 8 62 22 70 20 C80 18 86 28 80 36 C76 42 90 46 86 56 C82 66 70 60 66 68 C62 78 50 80 44 72 C38 64 28 74 20 66 C12 58 22 50 16 42 C10 34 20 24 30 28 C38 31 40 18 48 14 Z" />
        <circle className="df" cx="88" cy="18" r="5" />
        <circle className="df" cx="10" cy="72" r="4" />
        <circle className="df" cx="76" cy="82" r="3" />
        <circle className="df" cx="22" cy="14" r="3" />
      </symbol>

      {/* Star */}
      <symbol id="d-star" viewBox="0 0 40 40">
        <path className="df" d="M20 2 L25 15 L38 16 L28 25 L31 38 L20 31 L9 38 L12 25 L2 16 L15 15 Z" />
      </symbol>

      {/* Radiation sign (Nuclear sauce) */}
      <symbol id="d-nuke" viewBox="0 0 40 40">
        <circle className="df" cx="20" cy="20" r="4" />
        <path className="df" d="M20 20 L12 6 A16 16 0 0 1 28 6 Z" />
        <path className="df" d="M20 20 L36 20 A16 16 0 0 1 28 34 Z" />
        <path className="df" d="M20 20 L12 34 A16 16 0 0 1 4 20 Z" />
      </symbol>

      <symbol id="i-wa" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
      </symbol>
      <symbol id="i-phone" viewBox="0 0 24 24">
        <path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
      </symbol>
      <symbol id="i-ig" viewBox="0 0 24 24">
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
        </g>
        <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor" />
      </symbol>
    </svg>
  );
}
