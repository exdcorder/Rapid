/* Google structured data (schema.org), built from the JSON files. */
import { absUrl, branches, fmt, menu, priceRange, site, type Branch } from "@/lib/data";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function restaurantLd(b: Branch) {
  return {
    "@type": "Restaurant",
    "@id": absUrl(`/locations/#${b.id}`),
    name: `${site.name} · ${b.area}, ${b.city}`,
    slogan: site.tagline,
    url: absUrl("/"),
    image: absUrl(site.seo.ogImage),
    servesCuisine: site.cuisine,
    priceRange: priceRange(),
    telephone: "+" + (b.whatsapp || site.contact.whatsapp),
    address: {
      "@type": "PostalAddress",
      streetAddress: b.streetAddress,
      addressLocality: b.city,
      addressRegion: b.region,
      addressCountry: b.country,
    },
    hasMap: b.mapsLink,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS, opens: b.hours.open, closes: b.hours.close },
    ],
    hasMenu: absUrl("/menu/"),
    acceptsReservations: false,
    sameAs: [site.social.instagram.url],
  };
}

const offer = (price: number) => ({ "@type": "Offer", price, priceCurrency: "PKR" });

export function menuLd() {
  const simple = (title: string, items: typeof menu.sides) => ({
    "@type": "MenuSection",
    name: title,
    hasMenuItem: items.map((i) => ({
      "@type": "MenuItem",
      name: i.name + (i.note ? ` (${i.note})` : ""),
      offers: offer(i.price),
    })),
  });
  return {
    "@type": "Menu",
    "@id": absUrl("/menu/#menu"),
    name: `${site.name} Menu`,
    inLanguage: "en",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Mains",
        description: `Every main comes with a sauce of your choice: ${menu.sauces.map((s) => s.name).join(", ")}.`,
        hasMenuItem: menu.mains.map((m) => ({
          "@type": "MenuItem",
          name: m.name,
          description: m.description,
          image: absUrl(m.image),
          offers: m.sizes
            ? m.sizes.map((s) => ({ ...offer(s.price), name: s.name }))
            : offer(m.price ?? 0),
        })),
      },
      simple("Sides", menu.sides),
      simple("Drinks", menu.drinks),
      simple("Xtra Dips", menu.dips),
    ],
    ...(menu.meal.enabled && { description: `${menu.meal.label} for ${fmt(menu.meal.price)}.` }),
  };
}

export const allRestaurantsLd = () => branches.map(restaurantLd);

export default function JsonLd({ data }: { data: object | object[] }) {
  const json = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the <script> tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}
