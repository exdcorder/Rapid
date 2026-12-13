import Link from "next/link";
import { hoursRange, nav, primaryBranch, site, telUrl, waUrl } from "@/lib/data";

export default function Footer() {
  const b = primaryBranch;
  const pageLinks = nav.main.filter((l) => l.href !== "/");
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__logo">
          <img className="dd--white" src="/assets/doodles/rapid-marker.webp" alt={site.name} width={728} height={283} loading="lazy" />
        </p>
        <p className="hand">{site.tagline}</p>
        <p className="footer__meta">
          {b.address}
          <br />
          {b.services.join(" & ")} · Open {b.hours.days}, {hoursRange(b.hours)}
        </p>
        <p className="footer__links">
          {pageLinks.map((l) => (
            <span key={l.href}>
              <Link href={l.href}>{l.label}</Link> ·{" "}
            </span>
          ))}
          <a href={waUrl()} target="_blank" rel="noopener">
            WhatsApp
          </a>{" "}
          · <a href={telUrl()}>Call</a> ·{" "}
          <a href={site.social.instagram.url} target="_blank" rel="noopener">
            Instagram
          </a>{" "}
          ·{" "}
          <a href={b.mapsLink} target="_blank" rel="noopener">
            Directions
          </a>
        </p>
        <p className="footer__copy">
          © {new Date().getFullYear()} {site.name} · {b.city}.
        </p>
      </div>
      <div className="footer__crowd">
        <p className="footer__crowd-label">
          <svg className="footer__arrow" viewBox="0 0 120 80" aria-hidden="true">
            <path d="M112 12 C82 2 48 12 31 38 C23 50 17 61 12 72" />
            <path d="M12 72 C10 66 9 62 9 57 M12 72 C16 69 20 66 24 64" />
          </svg>
          <span>Rapid dai bina log</span>
        </p>
        <img className="dd dd--crowd dd--white" src="/assets/doodles/crowd.webp" alt="" width={1254} height={287} loading="lazy" />
      </div>
    </footer>
  );
}
