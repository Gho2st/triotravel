import { getPayload } from "payload";
import config from "@payload-config";
import { routing } from "@/i18n/routing";
import { assertLocale, cmsCache } from "@/lib/cms-cache";

// Wzorce adresów podstron z CMS (i18n/routing.js) – wg pola "Rodzaj"
export const PAGE_PATHS = {
  trip: "/wycieczki-jednodniowe/[slug]",
  sleigh: "/kuligi/[slug]",
};
const kindOf = (trip) => (trip?.kind === "sleigh" ? "sleigh" : "trip");

const payloadClient = () => getPayload({ config });

// Powiązana wycieczka = tylko jej id (treść bierzemy z loadTrips), żeby nie pobierać jej drugi raz
const TRIP_ID_ONLY = { trips: { slug: true } };
const idOf = (rel) => (rel && typeof rel === "object" ? rel.id : rel);

// ---------- paczki danych (po jednej na język) ----------
// Po zapisie w panelu każda strona odświeża się przy pierwszym wejściu. Gdyby każda dociągała swoją
// treść osobno, baza (Neon liczy czas pracy) nie zasypiałaby godzinami – roboty wchodzą na kolejne
// strony co kilkanaście sekund. Z paczkami wystarcza jedno krótkie zapytanie na język.

// wszystkie opublikowane wycieczki i kuligi, z treścią podstron i zdjęciami
const loadTrips = cmsCache("trips", ["trips"], async (locale) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "trips",
    locale,
    depth: 1,
    pagination: false,
    where: { _status: { equals: "published" } },
  });
  return docs;
});

// wszystkie stałe strony (Strony)
const loadPages = cmsCache("pages", ["pages"], async (locale) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "pages",
    locale,
    depth: 1,
    pagination: false,
    populate: TRIP_ID_ONLY,
  });
  return docs;
});

const loadHomepage = cmsCache("homepage", ["homepage"], async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "homepage", locale, depth: 1, populate: TRIP_ID_ONLY });
});

const loadCompany = cmsCache("company", ["company"], async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "company", locale, depth: 0 });
});

// "Ustawienia sezonu": przełącznik lato/zima i listy id wycieczek (wspólne dla języków)
const loadSeason = cmsCache("season", ["season"], async () => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "season", depth: 0 });
});

// adresy opublikowanych podstron we wszystkich językach
const loadTripPages = cmsCache("trip-pages", ["trips"], async () => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "trips",
    locale: "all",
    depth: 0,
    pagination: false,
    where: { and: [{ pageType: { not_equals: "custom" } }, { _status: { equals: "published" } }] },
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

// ---------- sezon ----------

export const getIsWinter = async () => Boolean((await loadSeason()).isWinter);

// wycieczki z listy w "Ustawieniach sezonu"; nieopublikowanych i tych w koszu nie ma w loadTrips
async function seasonTrips(locale, list) {
  assertLocale(locale);
  const [season, trips] = await Promise.all([loadSeason(), loadTrips(locale)]);
  return (season[list(season)] ?? []).map((rel) => trips.find((t) => t.id === idOf(rel))).filter(Boolean);
}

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

// zdjęcie wycieczki (z karty) dla bieżącego sezonu
const seasonImage = (trip, isWinter) => (isWinter && trip?.imageWinter) || trip?.imageSummer || null;

// Wycieczka z CMS -> obiekt karty
function tripToArticle(trip, isWinter, locale) {
  return {
    title: trip.title,
    p: trip.excerpt,
    image: (isWinter && trip.imageWinter?.url) || trip.imageSummer?.url || "",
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

export async function getTripsPageArticles(locale) {
  const isWinter = await getIsWinter();
  const trips = await seasonTrips(locale, (s) => (s.isWinter ? "tripsWinter" : "tripsSummer"));
  return { isWinter, articles: trips.map((trip) => tripToArticle(trip, isWinter, locale)) };
}

export async function getCarouselItems(locale) {
  const isWinter = await getIsWinter();
  const trips = await seasonTrips(locale, (s) => (s.isWinter ? "carouselWinter" : "carouselSummer"));
  return trips.map((trip) => {
    const { title, image, link } = tripToArticle(trip, isWinter, locale);
    return { url: image, title, link };
  });
}

// Karty kuligów na /kuligi (Ustawienia sezonu → Kuligi)
export async function getSleighCards(locale) {
  const isWinter = await getIsWinter();
  return (await seasonTrips(locale, () => "sleighs")).map((trip) => tripToArticle(trip, isWinter, locale));
}

// ---------- strona główna i dane firmy ----------

export async function getHomepage(locale) {
  assertLocale(locale);
  return loadHomepage(locale);
}

export async function getCompany(locale) {
  assertLocale(locale);
  return loadCompany(locale);
}

// Slajdy na górze strony głównej dla bieżącego sezonu: [{ background, text, link }]
export async function getHeroSlides(locale) {
  const [home, isWinter, trips] = await Promise.all([getHomepage(locale), getIsWinter(), loadTrips(locale)]);
  const current = isWinter ? "winter" : "summer";
  return (home.slides ?? [])
    .filter((s) => !s.season || s.season === "all" || s.season === current)
    .filter((s) => s.image?.url)
    .map((s) => {
      const trip = s.linkType !== "custom" && trips.find((t) => t.id === idOf(s.trip));
      return { background: s.image.url, text: s.text, link: trip ? tripPath(trip, locale) : s.link || "/" };
    });
}

// Zdjęcie wycieczki (po identyfikatorze) dla bieżącego sezonu, np. Kasprowy na stronie głównej
export async function getTripImage(locale, key) {
  assertLocale(locale);
  const [trips, isWinter] = await Promise.all([loadTrips(locale), getIsWinter()]);
  return seasonImage(trips.find((t) => t.key === key), isWinter);
}

// ---------- stałe strony (Strony) ----------

// Stała strona po kluczu z lib/pages.js; zdjęcie z wycieczki wg sezonu.
export async function getPage(locale, key, draft = false) {
  assertLocale(locale);
  let page;
  if (draft) {
    // podgląd z panelu – wersja robocza, zawsze prosto z bazy
    const payload = await payloadClient();
    const { docs } = await payload.find({
      collection: "pages",
      where: { key: { equals: key } },
      locale,
      depth: 1,
      limit: 1,
      draft: true,
      populate: TRIP_ID_ONLY,
    });
    page = docs[0];
  } else {
    page = (await loadPages(locale)).find((p) => p.key === key);
  }
  if (!page?.heroTrip) return page ?? null;
  const [trips, isWinter] = await Promise.all([loadTrips(locale), getIsWinter()]);
  const trip = trips.find((t) => t.id === idOf(page.heroTrip));
  return { ...page, heroImage: seasonImage(trip, isWinter) ?? page.heroImage };
}

// Daty ostatniej zmiany stałych stron: { transport: "2026-…", … } (sitemap)
export const getPageDates = async () =>
  Object.fromEntries((await loadPages(routing.defaultLocale)).map((p) => [p.key, p.updatedAt]));

// ---------- podstrony wycieczek i kuligów ----------
// kind: "trip" (/wycieczki-jednodniowe/...) albo "sleigh" (/kuligi/...)

// Opublikowane podstrony; kind = null -> wycieczki i kuligi razem (sitemap)
export async function getAllTripPages(kind = null) {
  const pages = await loadTripPages();
  return kind ? pages.filter((p) => p.kind === kind) : pages;
}

// Adresy jednej wycieczki we wszystkich językach: { pl: "/wycieczki-jednodniowe/...", en: "/day-trips/..." }
export async function getTripPaths(id) {
  const known = (await loadTripPages()).find((p) => p.id === id);
  if (known) return known.paths;
  // podgląd nieopublikowanej wycieczki
  const payload = await payloadClient();
  const trip = await payload.findByID({
    collection: "trips",
    id,
    locale: "all",
    depth: 0,
    draft: true,
    select: { slug: true, pageType: true, link: true, kind: true },
  });
  return Object.fromEntries(routing.locales.map((l) => [l, tripPath(trip, l)]));
}

// Podgląd z panelu: wersja robocza pod adresem w tym języku (albo polskim, gdy jeszcze nie ma)
async function findDraftTrip(locale, slug) {
  const payload = await payloadClient();
  for (const l of [locale, routing.defaultLocale]) {
    const { docs } = await payload.find({
      collection: "trips",
      locale: l,
      depth: 0,
      limit: 1,
      draft: true,
      where: { and: [{ slug: { equals: slug } }, { pageType: { not_equals: "custom" } }] },
      select: { slug: true },
    });
    if (docs[0]) return payload.findByID({ collection: "trips", id: docs[0].id, locale, depth: 1, draft: true });
  }
  return null;
}

// Podstrona dla adresu: { trip } albo { redirectTo } (adres z innego języka / stary link)
// albo {} (nie ma takiej wycieczki).
export async function resolveTrip(locale, slug, draft = false, kind = "trip") {
  assertLocale(locale);
  if (draft) {
    const trip = await findDraftTrip(locale, slug);
    if (trip) return { trip };
  }
  const pages = await getAllTripPages(kind);
  const own = pages.find((p) => p.slugs[locale] === slug);
  if (own) return { trip: (await loadTrips(locale)).find((t) => t.id === own.id) };

  const other = pages.find((p) => Object.values(p.slugs).includes(slug));
  return other ? { redirectTo: other.paths[locale] } : {};
}
