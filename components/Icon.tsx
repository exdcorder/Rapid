/** Uses a <symbol> from <SvgSprite />: i-wa, i-phone, i-pin, i-ig, d-star, d-splat, d-nuke */
export default function Icon({ id, className = "ico" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
