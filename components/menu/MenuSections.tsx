/* Mains + sides/drinks/dips, rendered at build time from data/menu.json
   so every item and price is in the page's HTML. */
import Icon from "@/components/Icon";
import { fmt, menu, type Main, type SimpleItem } from "@/lib/data";
import { BuildButton, QuickAddButton } from "./AddButtons";

function Prices({ m }: { m: Main }) {
  if (!m.sizes) return <span className="price-pill">{fmt(m.price ?? 0)}</span>;
  return (
    <>
      {m.sizes.map((s) => (
        <span className="price-pill" key={s.id}>
          <small>{s.name}</small>
          {s.price}
        </span>
      ))}
    </>
  );
}

export function MainsSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="menu" className="menu speckle">
      <div className="wrap">
        <header className="section-head section-head--light">
          <H className="chunky menu__title">
            MENU
            <img className="dd dd--wave dd--white" src="/assets/doodles/wave.webp" alt="" width={235} height={205} />
          </H>
          <p className="hand">Har main ke saath sauce of your choice. Tap karo, customise karo.</p>
        </header>

        <ul className="sauces" aria-label="Sauces">
          {menu.sauces.map((s) => (
            <li className="sauce" key={s.id}>
              <span className="sauce__dip" style={{ "--c": s.color } as React.CSSProperties}>
                {s.hot && <Icon id="d-nuke" className="" />}
              </span>
              {s.name}
            </li>
          ))}
        </ul>

        <div className="cards">
          {menu.mains.map((m) => (
            <article className="card" key={m.id}>
              <div className="card__img">
                <img src={m.image} alt={m.name} loading="lazy" />
              </div>
              <div className="card__body">
                <h3 className="card__name">{m.name}</h3>
                <p className="card__desc">{m.description}</p>
                <div className="card__prices">
                  <Prices m={m} />
                </div>
                <div className="card__add">
                  <BuildButton id={m.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Board({ title, items, doodle }: { title: string; items: SimpleItem[]; doodle: React.ReactNode }) {
  return (
    <article className="board">
      <h3 className="board__head hand">{title}</h3>
      <ul className="board__list">
        {items.map((i) => (
          <li className="board__row" key={i.id}>
            <span className="board__name">
              {i.name}
              {i.note && <small>{i.note}</small>}
            </span>
            <span className="board__price">{fmt(i.price)}</span>
            <QuickAddButton id={i.id} label={i.name + (i.note ? " " + i.note : "")} />
          </li>
        ))}
      </ul>
      {doodle}
    </article>
  );
}

export function ExtrasSection() {
  return (
    <section id="extras" className="extras paper">
      <div className="wrap">
        <header className="section-head">
          <h2 className="chunky chunky--ink">SIDES &amp; XTRAS</h2>
          <p className="hand">Fries ke bina order? Haan bilkul nahi.</p>
        </header>

        <div className="boards">
          <Board
            title="Sides"
            items={menu.sides}
            doodle={<img className="dd board__dd" src="/assets/doodles/cha-ching.webp" alt="" width={259} height={206} loading="lazy" />}
          />
          <Board
            title="Drinks"
            items={menu.drinks}
            doodle={
              <img className="dd board__dd board__dd--wide" src="/assets/doodles/shades-trio.webp" alt="" width={497} height={112} loading="lazy" />
            }
          />
          <Board
            title="Xtra Dips"
            items={menu.dips}
            doodle={<img className="dd board__dd" src="/assets/doodles/cap-heybbg.webp" alt="" width={303} height={205} loading="lazy" />}
          />
        </div>

        {menu.meal.enabled && (
          <div className="meal-banner">
            <p>
              <span className="condensed">
                Make it a meal in just <b>{fmt(menu.meal.price)}</b>!!!
              </span>{" "}
              <span className="hand">Kisi bhi main ko customise karte waqt add karo.</span>
            </p>
            <img className="dd dd--haan" src="/assets/doodles/haan-bol-foran.webp" alt="" width={554} height={154} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}
