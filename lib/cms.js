import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { routing } from "@/i18n/routing";

// Wzorce adresów podstron z CMS (i18n/routing.js) – wg pola "Rodzaj"
export const PAGE_PATHS = {
  trip: "/wycieczki-jednodniowe/[slug]",
  sleigh: "/kuligi/[slug]",
};
export const TRIP_PATH = PAGE_PATHS.trip;
const kindOf = (trip) => (trip?.kind === "sleigh" ? "sleigh" : "trip");

const payloadClient = () => getPayload({ config });

// "Ustawienia sezonu" z CMS razem z wycieczkami i zdjęciami (depth 2).
// cache() – jedno zapytanie na render, nawet gdy layout i strona pytają oba.
export const getSeason = cache(async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "season", locale, depth: 2 });
});

// Adres podstrony wycieczki w danym języku, bez prefiksu języka
// (Link z next-intl sam go dokłada), np. "/day-trips/ice-temple-hrebienok".
// Brak adresu w danym języku (wycieczka jeszcze nieprzetłumaczona) = adres polski.
export function tripPath(trip, locale) {
  if (trip.pageType === "custom") return trip.link;
  const slug =
    typeof trip.slug === "object"
      ? trip.slug?.[locale] || trip.slug?.[routing.defaultLocale]
      : trip.slug;
  return routing.pathnames[PAGE_PATHS[kindOf(trip)]][locale].replace("[slug]", slug);
}

// Wycieczka z CMS -> obiekt karty (ten sam kształt co wcześniej z lib/trips.js)
export function tripToArticle(trip, isWinter, locale) {
  const image =
    (isWinter && trip.imageWinter?.url) || trip.imageSummer?.url || "";
  return {
    title: trip.title,
    p: trip.excerpt,
    image,
    link: tripPath(trip, locale),
    category: trip.category,
    popular: trip.popular,
    ...(trip.popular &&
      trip.popularTitle && {
        popularTitle: trip.popularTitle,
        popularDescription: trip.popularDescription,
      }),
  };
}

// ---------- strona główna i dane firmy ----------

export const getHomepage = cache(async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "homepage", locale, depth: 2 });
});

export const getCompany = cache(async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "company", locale, depth: 0 });
});

// Slajdy na górze strony głównej dla bieżącego sezonu: [{ background, text, link }]
export async function getHeroSlides(locale) {
  const [home, season] = await Promise.all([getHomepage(locale), getSeason(locale)]);
  const current = season.isWinter ? "winter" : "summer";
  return (home.slides ?? [])
    .filter((s) => !s.season || s.season === "all" || s.season === current)
    .filter((s) => s.image?.url)
    .map((s) => ({
      background: s.image.url,
      text: s.text,
      link: s.linkType === "custom" || !s.trip ? s.link || "/" : tripPath(s.trip, locale),
    }));
}

// Zdjęcie wycieczki (po identyfikatorze) dla bieżącego sezonu, np. Kasprowy na stronie głównej
// Stała strona z CMS (Strony) po kluczu z lib/pages.js; zdjęcie z wycieczki wg sezonu.
export const getPage = cache(async (locale, key, draft = false) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "pages",
    where: { key: { equals: key } },
    locale,
    depth: 2,
    limit: 1,
    draft,
  });
  const page = docs[0];
  if (!page) return null;
  if (page.heroTrip && typeof page.heroTrip === "object") {
    const season = await getSeason(locale);
    page.heroImage = (season.isWinter && page.heroTrip.imageWinter) || page.heroTrip.imageSummer || page.heroImage;
  }
  return page;
});

export const getTripImage = cache(async (locale, key) => {
  const payload = await payloadClient();
  const [season, { docs }] = await Promise.all([
    getSeason(locale),
    payload.find({ collection: "trips", where: { key: { equals: key } }, locale, depth: 1, limit: 1 }),
  ]);
  const trip = docs[0];
  if (!trip) return null;
  return (season.isWinter && trip.imageWinter) || trip.imageSummer || null;
});

export async function getTripsPageArticles(locale) {
  const season = await getSeason(locale);
  const list = season.isWinter ? season.tripsWinter : season.tripsSummer;
  return {
    isWinter: Boolean(season.isWinter),
    articles: (list ?? []).map((trip) => tripToArticle(trip, season.isWinter, locale)),
  };
}

export async function getCarouselItems(locale) {
  const season = await getSeason(locale);
  const list = season.isWinter ? season.carouselWinter : season.carouselSummer;
  return (list ?? []).map((trip) => {
    const { title, image, link } = tripToArticle(trip, season.isWinter, locale);
    return { url: image, title, link };
  });
}

// ---------- podstrony wycieczek i kuligów ----------
// kind: "trip" (/wycieczki-jednodniowe/...) albo "sleigh" (/kuligi/...)

// puste pole "Rodzaj" (starsze wpisy) = wycieczka
const kindWhere = (kind) =>
  kind === "sleigh"
    ? { kind: { equals: "sleigh" } }
    : { or: [{ kind: { not_equals: "sleigh" } }, { kind: { exists: false } }] };

export const getTripBySlug = cache(async (locale, slug, draft = false, kind = "trip") => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "trips",
    locale,
    depth: 2,
    limit: 1,
    draft,
    where: {
      and: [{ slug: { equals: slug } }, { pageType: { not_equals: "custom" } }, kindWhere(kind)],
    },
  });
  return docs[0] ?? null;
});

// Adresy jednej wycieczki we wszystkich językach: { pl: "/wycieczki-jednodniowe/...", en: "/day-trips/..." }
export const getTripPaths = cache(async (id) => {
  const payload = await payloadClient();
  const trip = await payload.findByID({
    collection: "trips",
    id,
    locale: "all",
    depth: 0,
    select: { slug: true, pageType: true, link: true, kind: true },
  });
  return Object.fromEntries(routing.locales.map((l) => [l, tripPath(trip, l)]));
});

// Wycieczka o podanym adresie w dowolnym języku (dla starych/obcych linków)
export async function findTripInAnyLocale(slug, kind = "trip") {
  for (const locale of routing.locales) {
    const trip = await getTripBySlug(locale, slug, false, kind);
    if (trip) return trip;
  }
  return null;
}

// Podstrona dla adresu: { trip } albo { redirectTo } (adres z innego języka / stary link)
// albo {} (nie ma takiej wycieczki).
export const resolveTrip = cache(async (locale, slug, draft = false, kind = "trip") => {
  const trip = await getTripBySlug(locale, slug, draft, kind);
  if (trip) return { trip };

  const other = await findTripInAnyLocale(slug, kind);
  if (!other) return {};

  const path = (await getTripPaths(other.id))[locale];
  if (path.split("/").pop() === slug) {
    // ten język nie ma jeszcze własnego adresu – pokazujemy wycieczkę pod polskim
    const payload = await payloadClient();
    return { trip: await payload.findByID({ collection: "trips", id: other.id, locale, depth: 2, draft }) };
  }
  return { redirectTo: path };
});

// Wszystkie podstrony z CMS (generateStaticParams, sitemap); kind = null -> wszystkie
export const getAllTripPages = cache(async (kind = null) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "trips",
    locale: "all",
    depth: 0,
    limit: 1000,
    pagination: false,
    where: {
      and: [{ pageType: { not_equals: "custom" } }, ...(kind ? [kindWhere(kind)] : [])],
    },
    select: { slug: true, pageType: true, link: true, kind: true, updatedAt: true },
  });
  return docs
    .filter((d) => d.slug?.[routing.defaultLocale])
    .map((d) => {
      const paths = Object.fromEntries(routing.locales.map((l) => [l, tripPath(d, l)]));
      return {
        id: d.id,
        kind: kindOf(d),
        updatedAt: d.updatedAt,
        paths,
        slugs: Object.fromEntries(routing.locales.map((l) => [l, paths[l].split("/").pop()])),
      };
    });
});

// Karty kuligów na /kuligi (Ustawienia sezonu → Kuligi)
export async function getSleighCards(locale) {
  const season = await getSeason(locale);
  return (season.sleighs ?? []).map((trip) => tripToArticle(trip, season.isWinter, locale));
}
