import Icon from "@/components/Icon";
import JsonLd, { allRestaurantsLd } from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
import StatusBadge from "@/components/StatusBadge";
import { branches, hoursRange, site, telUrl, waUrl } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("locations", "/locations/");

export default function LocationsPage() {
  const cities = [...new Set(branches.map((b) => b.city))];
  return (
    <>
      <JsonLd data={allRestaurantsLd()} />

      {/* ============ PAGE HEADER ============ */}
      <section className="page-hero speckle">
        <div className="wrap">
          <h1 className="chunky">Locations</h1>
          <p className="hand">
            Filhal sirf {cities.join(", ")} ch. Baqi shehran waleyo, thora sabar rakho!
          </p>
        </div>
      </section>

      <div className="checker" aria-hidden="true" />

      {/* ============ BRANCHES ============ */}
      <section className="branches paper" id="branches">
        <div className="wrap">
          {branches.map((b) => (
            <article className="branch" id={b.id} key={b.id}>
              <div className="branch__info">
                <p className="branch__tag hand">{b.label}</p>
                <h2 className="branch__city">{b.city}</h2>
                <p className="branch__area">{b.area}</p>
                <p className="branch__addr">{b.address}</p>
                <dl className="branch__facts">
                  <div>
                    <dt>Timings</dt>
                    <dd>
                      {hoursRange(b.hours)}, {b.hours.days}
                    </dd>
                  </div>
                  <div>
                    <dt>Service</dt>
                    <dd>{b.services.join(" & ")}</dd>
                  </div>
                  <div>
                    <dt>Abhi</dt>
                    <dd>
                      <StatusBadge hours={b.hours} />
                    </dd>
                  </div>
                </dl>
                <div className="branch__ctas">
                  <a className="btn btn--ink" href={b.mapsLink} target="_blank" rel="noopener">
                    <Icon id="i-pin" /> Directions
                  </a>
                  <a className="btn btn--line" href={telUrl(b)}>
                    <Icon id="i-phone" /> Call
                  </a>
                  <a className="btn btn--wa" href={waUrl(undefined, b)} target="_blank" rel="noopener">
                    <Icon id="i-wa" /> Order
                  </a>
                </div>
              </div>
              <MapEmbed branch={b} className="location__map branch__map" />
            </article>
          ))}
        </div>
      </section>

      <div className="checker" aria-hidden="true" />

      {/* ============ YOUR CITY NEXT ============ */}
      <section className="page-cta speckle">
        <div className="wrap page-cta__inner">
          <img className="dd page-cta__dd dd--white" src="/assets/doodles/wave.webp" alt="" width={235} height={205} loading="lazy" />
          <div>
            <h2 className="chunky chunky--sm">Apne shehar ch {site.name.toUpperCase()} chahida?</h2>
            <p className="hand">Sanu dasso kithe aayiye. Jinniyan zyada requests, onna jaldi visa!</p>
            <a className="btn btn--paper btn--lg page-cta__btn" href={waUrl(site.contact.cityRequestText)} target="_blank" rel="noopener">
              <Icon id="i-wa" /> Request karo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
