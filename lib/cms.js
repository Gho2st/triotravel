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

// Z powiązanych wycieczek bierzemy tylko pola karty i adresu – bez treści podstron (sekcje,
// cenniki, FAQ), których pobieranie to setki odczytów z bazy.
const TRIP_CARD = {
  trips: {
    title: true,
    excerpt: true,
    imageSummer: true,
    imageWinter: true,
    popular: true,
    popularTitle: true,
    popularDescription: true,
    category: true,
    kind: true,
    pageType: true,
    link: true,
    slug: true,
    _status: true,
    deletedAt: true,
  },
};

// wycieczka opublikowana i nie w koszu (inne nie mogą trafić na stronę)
const isLive = (trip) =>
  Boolean(trip && typeof trip === "object" && trip._status === "published" && !trip.deletedAt);

// ---------- sezon ----------

// Sam przełącznik lato/zima – layout każdej strony. Osobno od list wycieczek, żeby zmiana
// jednej wycieczki nie odświeżała całego serwisu.
export const getIsWinter = cmsCache("is-winter", ["season"], async () => {
  const payload = await payloadClient();
  const season = await payload.findGlobal({ slug: "season", depth: 0, select: { isWinter: true } });
  return Boolean(season.isWinter);
});

// "Ustawienia sezonu" razem z kartami wycieczek i zdjęciami
const SEASON_LISTS = ["tripsWinter", "tripsSummer", "carouselWinter", "carouselSummer", "sleighs"];
const loadSeason = cmsCache("season", ["season", "trips"], async (locale) => {
  const payload = await payloadClient();
  const season = await payload.findGlobal({ slug: "season", locale, depth: 2, populate: TRIP_CARD });
  for (const list of SEASON_LISTS) season[list] = (season[list] ?? []).filter(isLive);
  return season;
});
async function getSeason(locale) {
  assertLocale(locale);
  return loadSeason(locale);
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

// Wycieczka z CMS -> obiekt karty (ten sam kształt co wcześniej z lib/trips.js)
function tripToArticle(trip, isWinter, locale) {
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

export async function getTripsPageArticles(locale) {
  const season = await getSeason(locale);
  const list = season.isWinter ? season.tripsWinter : season.tripsSummer;
  return {
    isWinter: Boolean(season.isWinter),
    articles: list.map((trip) => tripToArticle(trip, season.isWinter, locale)),
  };
}

export async function getCarouselItems(locale) {
  const season = await getSeason(locale);
  const list = season.isWinter ? season.carouselWinter : season.carouselSummer;
  return list.map((trip) => {
    const { title, image, link } = tripToArticle(trip, season.isWinter, locale);
    return { url: image, title, link };
  });
}

// Karty kuligów na /kuligi (Ustawienia sezonu → Kuligi)
export async function getSleighCards(locale) {
  const season = await getSeason(locale);
  return season.sleighs.map((trip) => tripToArticle(trip, season.isWinter, locale));
}

// ---------- strona główna i dane firmy ----------

const loadHomepage = cmsCache("homepage", ["homepage", "trips"], async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "homepage", locale, depth: 2, populate: TRIP_CARD });
});
export async function getHomepage(locale) {
  assertLocale(locale);
  return loadHomepage(locale);
}

const loadCompany = cmsCache("company", ["company"], async (locale) => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "company", locale, depth: 0 });
});
export async function getCompany(locale) {
  assertLocale(locale);
  return loadCompany(locale);
}

// Slajdy na górze strony głównej dla bieżącego sezonu: [{ background, text, link }]
export async function getHeroSlides(locale) {
  const [home, isWinter] = await Promise.all([getHomepage(locale), getIsWinter()]);
  const current = isWinter ? "winter" : "summer";
  return (home.slides ?? [])
    .filter((s) => !s.season || s.season === "all" || s.season === current)
    .filter((s) => s.image?.url)
    .map((s) => ({
      background: s.image.url,
      text: s.text,
      link: s.linkType === "custom" || !isLive(s.trip) ? s.link || "/" : tripPath(s.trip, locale),
    }));
}

// Zdjęcie wycieczki (po identyfikatorze) dla bieżącego sezonu, np. Kasprowy na stronie głównej
const loadTripImages = cmsCache("trip-images", ["trips"], async (locale, field, value) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "trips",
    where: { [field]: { equals: value } },
    locale,
    depth: 1,
    limit: 1,
    select: { imageSummer: true, imageWinter: true },
  });
  return docs[0] ?? null;
});
const seasonImage = (trip, isWinter) => (isWinter && trip?.imageWinter) || trip?.imageSummer || null;

export async function getTripImage(locale, key) {
  assertLocale(locale);
  const [trip, isWinter] = await Promise.all([loadTripImages(locale, "key", key), getIsWinter()]);
  return seasonImage(trip, isWinter);
}

// ---------- stałe strony (Strony) ----------

async function findPage(locale, key, draft) {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "pages",
    where: { key: { equals: key } },
    locale,
    depth: 2,
    limit: 1,
    draft,
    populate: TRIP_CARD,
  });
  return docs[0] ?? null;
}
const loadPage = cmsCache(
  "page",
  (locale, key) => [`page:${key}`],
  (locale, key) => findPage(locale, key, false),
);

// Stała strona po kluczu z lib/pages.js; zdjęcie z wycieczki wg sezonu.
export async function getPage(locale, key, draft = false) {
  assertLocale(locale);
  const page = draft ? await findPage(locale, key, true) : await loadPage(locale, key);
  if (!page?.heroTrip) return page;
  const [trip, isWinter] = await Promise.all([
    loadTripImages(locale, "id", page.heroTrip.id ?? page.heroTrip),
    getIsWinter(),
  ]);
  return { ...page, heroImage: seasonImage(trip, isWinter) ?? page.heroImage };
}

// ---------- podstrony wycieczek i kuligów ----------
// kind: "trip" (/wycieczki-jednodniowe/...) albo "sleigh" (/kuligi/...)

// Wszystkie opublikowane podstrony i ich adresy we wszystkich językach.
// kind = null -> wycieczki i kuligi razem (sitemap)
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
export async function getAllTripPages(kind = null) {
  const pages = await loadTripPages();
  return kind ? pages.filter((p) => p.kind === kind) : pages;
}

const loadTrip = cmsCache(
  "trip",
  (locale, id) => [`trip:${id}`],
  async (locale, id) => {
    const payload = await payloadClient();
    return payload.findByID({ collection: "trips", id, locale, depth: 2, disableErrors: true });
  },
);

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
    if (docs[0]) return payload.findByID({ collection: "trips", id: docs[0].id, locale, depth: 2, draft: true });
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
  if (own) return { trip: await loadTrip(locale, own.id) };

  const other = pages.find((p) => Object.values(p.slugs).includes(slug));
  return other ? { redirectTo: other.paths[locale] } : {};
}
