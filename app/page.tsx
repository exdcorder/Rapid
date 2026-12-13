import Icon from "@/components/Icon";
import JsonLd, { restaurantLd } from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
import { ExtrasSection, MainsSection } from "@/components/menu/MenuSections";
import { featuredMain, fmt, fmt12, hoursRange, mainPrices, menu, primaryBranch, site, telUrl, waUrl } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("home", "/");

export default function HomePage() {
  const b = primaryBranch;
  const h = b.hours;
  const featured = featuredMain;

  return (
    <>
      <JsonLd data={restaurantLd(b)} />

      {/* ============ HERO ============ */}
      <section className="hero paper">
        <div className="hero__inner wrap">
          <div className="hero__copy">
            <p className="hand hero__kicker">
              Crispy chicken · {b.services.join(" & ")} · {b.city}
            </p>

            <h1 className="wordmark">
              <img src="/assets/doodles/rapid-logo.webp" alt={site.name} width={722} height={437} />
            </h1>

            <p className="hero__tagline">
              Matlab Tu Rapid <br />
              Nahi Khaiga?
            </p>

            <div className="hero__ctas">
              <a href="#menu" className="btn btn--ink btn--lg">
                Order Kar Do
              </a>
              <a className="btn btn--wa btn--lg" href={waUrl()} target="_blank" rel="noopener">
                <Icon id="i-wa" /> WhatsApp
              </a>
            </div>

            <p className="hero__hours hand">
              <Icon id="d-star" className="doodle doodle--star" />
              Open {h.days} · {hoursRange(h)}
            </p>
          </div>

          <div className="hero__art">
            <figure className="polaroid">
              <img src={featured.image} alt={featured.imageAlt || featured.name} width={756} height={578} />
              <figcaption>The {featured.name}</figcaption>
            </figure>
            <span className="sticker">
              {fmt(Math.min(...mainPrices(featured)))} <small>se shuru</small>
            </span>
            <img className="dd dd--me" src="/assets/doodles/me-after-eating.webp" alt="" width={561} height={750} />
          </div>
        </div>
      </section>

      <div className="checker" aria-hidden="true" />

      <MainsSection />
      <ExtrasSection />

      <div className="checker" aria-hidden="true" />

      {/* ============ VIBE / PACKAGING ============ */}
      <section className="vibe paper">
        <div className="wrap vibe__inner">
          <figure className="vibe__photo">
            <img
              src="/assets/img/packaging.webp"
              alt="Stacks of Rapid's white cups printed with doodle characters and the line 'Sher vich nawa aya ee soneya??'"
              loading="lazy"
              width={1000}
              height={1334}
            />
          </figure>
          <div className="vibe__copy">
            <Icon id="d-splat" className="doodle doodle--splat" />
            <h2 className="vibe__title">
              Sher vich nawa <br />
              aaya ae, soneya??
            </h2>
            <p>
              Shehar vich navein o? Te pehla chakkar <b>RAPID</b> da lawo ji!
            </p>
            <p>Crispy chicken buns, inne soft ke dil vi pighal jaaye! Sauces vi tin level de:</p>
            <ul className="vibe__sauces">
              {menu.sauces.map((s) => (
                <li key={s.id}>
                  <i className="dot" style={{ "--c": s.color } as React.CSSProperties} />
                  <b>{s.name}</b>
                  {s.tagline && <> – {s.tagline}</>}
                </li>
              ))}
            </ul>
            <p className="hand vibe__sign">
              <b>Delivery vi, takeaway vi!</b>
              <br />
              Lunch ton raat <b>{fmt12(h.close)}</b> tak, phukh da koi bahana nahi chalda!
            </p>
            <img className="dd dd--lean" src="/assets/doodles/lean.webp" alt="" width={190} height={209} loading="lazy" />
          </div>
        </div>
      </section>

      {/* ============ TIMINGS + LOCATION ============ */}
      <section id="find" className="find">
        <div className="wrap find__inner">
          <div className="timings">
            <h2 className="timings__title">TIMINGS</h2>
            <p className="timings__sub hand">You asked for lunch, we heard you.</p>
            <p className="timings__hours">{hoursRange(h).replace(/ (AM|PM)/g, "$1")}</p>
            <p className="timings__days">OPEN {h.days === "every day" ? "EVERYDAY" : h.days.toUpperCase()}</p>
            <div className="timings__rider">
              <span className="bubble bubble--left hand">
                Morning se hi RAPID? <br />
                Jee haan.
              </span>
              <Rider />
            </div>
          </div>

          <div className="location">
            <h2 className="chunky chunky--ink chunky--sm">Kahan hai?</h2>
            <p className="location__addr">{b.address}</p>
            <MapEmbed branch={b} />
            <div className="location__ctas">
              <a className="btn btn--ink" href={b.mapsLink} target="_blank" rel="noopener">
                <Icon id="i-pin" /> Directions
              </a>
              <a className="btn btn--line" href={telUrl(b)}>
                <Icon id="i-phone" /> Call
              </a>
            </div>
          </div>
        </div>
        <div className="wrap find__party">
          <img className="dd dd--party" src="/assets/doodles/party-trio.webp" alt="" width={546} height={214} loading="lazy" />
        </div>
      </section>

      <div className="checker" aria-hidden="true" />

      {/* ============ INSTAGRAM ============ */}
      <section className="insta speckle">
        <div className="wrap insta__inner">
          {/* Stacked layout (text below): doodle points down. Side-by-side (820px+): points right at the text. */}
          <picture className="insta__doodle">
            <source media="(min-width: 820px)" srcSet="/assets/doodles/pointing.webp" width={420} height={282} />
            <img className="dd dd--insta dd--white" src="/assets/doodles/pointing-down.webp" alt="" width={640} height={406} loading="lazy" />
          </picture>
          <div>
            <h2 className="chunky">Follow ve Kar lo</h2>
            <p className="hand">New drops, deals aur doodles. Sab pehle Instagram pe.</p>
          </div>
          <a className="btn btn--paper btn--lg" href={site.social.instagram.url} target="_blank" rel="noopener">
            <Icon id="i-ig" /> <span>{site.social.instagram.handle}</span>
          </a>
        </div>
      </section>
    </>
  );
}

/** Delivery rider doodle. The body art has the bag removed; the head swaps between a side view and a nodding front view. */
function Rider() {
  return (
    <div className="dd--rider">
      <img className="dd" src="/assets/doodles/rider-body.webp" alt="" width={618} height={527} loading="lazy" />
      <svg
        className="rider__head"
        viewBox="0 0 618 527"
        aria-hidden="true"
        fill="none"
        stroke="#111"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Box edges and rider's back redrawn where the bag used to be, plus "RAPID" written on the box */}
        <g strokeWidth="5">
          <path d="M150,130 L173,262" />
          <path d="M187,126 L200,157 L218,262" />
          <path d="M316,99 C276,110 242,156 230,204 C223,232 217,254 215,274" />
          <path d="M301,258 C302,245 304,228 306,205 C309,170 314,132 321,110 C325,99 322,96 316,99" />
        </g>
        <text className="rider__brand" x="88" y="236" textAnchor="middle" transform="rotate(-6 88 223)">
          RAPID
        </text>
        <image className="rider__side" href="/assets/doodles/rider-head-side.webp" x="324" y="0" width="116" height="113" />
        <g className="rider__front">
          <g className="rider__nod">
            <path
              d="M330,80 C318,50 322,18 344,7 C364,-3 396,-3 414,7 C436,18 440,50 428,80 C424,96 414,105 400,107 L358,107 C344,105 334,96 330,80 Z"
              fill="#fff"
              strokeWidth="5.5"
            />
            <path d="M336,26 C360,16 398,16 422,26" strokeWidth="4.5" />
            <path d="M350,12 L346,18" strokeWidth="3.5" />
            <path
              d="M342,34 C364,28 394,28 416,34 C420,48 420,62 414,74 C394,80 364,80 346,74 C340,62 339,48 342,34 Z"
              fill="#fff"
              strokeWidth="4.5"
            />
            <path d="M368,92 L390,92" strokeWidth="4" />
            <g className="rider__face">
              <ellipse cx="367" cy="50" rx="3.2" ry="3.8" fill="#111" stroke="none" />
              <ellipse cx="392" cy="50" rx="3.2" ry="3.8" fill="#111" stroke="none" />
              <path d="M369,62 C375,68 385,68 391,62" strokeWidth="3.5" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
