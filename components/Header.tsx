import Link from "next/link";
import Icon from "./Icon";
import NavLinks from "./NavLinks";
import StatusBadge from "./StatusBadge";
import { site, waUrl } from "@/lib/data";

export default function Header() {
  return (
    <header className="topbar">
      <Link href="/" className="topbar__logo" aria-label={`${site.name} home`}>
        <img src="/assets/doodles/rapid-marker.webp" alt={site.name} width={728} height={283} />
      </Link>
      <StatusBadge />
      <NavLinks />
      <a className="btn btn--wa btn--sm topbar__wa" href={waUrl()} target="_blank" rel="noopener">
        <Icon id="i-wa" />
        <span>Order</span>
      </a>
    </header>
  );
}
