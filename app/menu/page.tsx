import Link from "next/link";
import Icon from "@/components/Icon";
import JsonLd, { menuLd } from "@/components/JsonLd";
import { ExtrasSection, MainsSection } from "@/components/menu/MenuSections";
import { fmt12, primaryBranch } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("menu", "/menu/");

export default function MenuPage() {
  const h = primaryBranch.hours;
  return (
    <>
      <JsonLd data={menuLd()} />

      <MainsSection headingLevel={1} />
      <ExtrasSection />

      <div className="checker" aria-hidden="true" />

      {/* ============ WHERE TO GET IT ============ */}
      <section className="page-cta paper">
        <div className="wrap page-cta__inner">
          <img className="dd page-cta__dd" src="/assets/doodles/me-after-eating.webp" alt="" width={561} height={750} loading="lazy" />
          <div>
            <h2 className="chunky chunky--ink chunky--sm">Lene kahan aana hai?</h2>
            <p className="hand">
              Delivery vi, takeaway vi. {fmt12(h.open)} ton raat {fmt12(h.close)} tak.
            </p>
            <Link className="btn btn--ink btn--lg page-cta__btn" href="/locations/">
              <Icon id="i-pin" /> Dekho Locations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
