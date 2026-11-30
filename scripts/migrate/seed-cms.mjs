// MIGRACJA (jednorazowa): przenosi do CMS
//   - karty wycieczek z lib/trips.js (+ teksty z messages/*.json, 6 języków)
//   - podstrony wycieczek wyciągnięte przez extract-trip-pages.mjs (bloki, 6 języków)
//   - zdjęcia z /public (każde wgrywane raz, rozpoznawane po ścieżce)
//   - "Ustawienia sezonu"
//
// Uruchomienie (np. na nowej bazie w Neonie):
//   npm run payload -- run scripts/migrate/seed-cms.mjs
// Treść podstron jest w scripts/migrate/trip-pages.json (wyciągnięta ze starych stron
// przez extract-trip-pages.mjs, zanim zostały usunięte).
// Można puszczać wielokrotnie – istniejące wycieczki (po "key") są aktualizowane.
import fs from "node:fs";
import path from "node:path";
import { getPayload } from "payload";
import config from "../../payload.config.js";
import { TRIPS, TRIPS_PAGE, HOMEPAGE_CAROUSEL } from "../../lib/trips.js";
import { IS_WINTER } from "../../lib/season.js";
import { lexicalToPlain, markupToLexical } from "../../lib/richtext.js";

const LOCALES = ["pl", "en", "de", "ar", "hu", "es"];
const ROOT = process.cwd();
// nowy obiekt przy każdym wywołaniu – wtyczka Blob trzyma w nim wgrywany plik, wspólny obiekt blokował kolejne wysyłki
const ctx = () => ({ skipRevalidate: true, skipTranslate: true }); // skrypt działa poza Next.js; tłumaczenia są już w danych
const messages = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${l}.json`), "utf8"))]),
);
const pages = JSON.parse(
  fs.readFileSync(process.env.TRIP_PAGES || path.join(ROOT, "scripts/migrate/trip-pages.json"), "utf8"),
);

// podstrony, których nie ma w katalogu kart
const EXTRA_TRIPS = {
  tatryZakopane: { link: "/wycieczki-jednodniowe/tatry-i-zakopane" },
  // kuligi poza listą (sezonowe) – karty z kuligi.cards.3/4
  kuligSylwester: { card: 3, image: "/kuligi/sylwestrowy.webp", link: "/kuligi/wieczor-sylwestrowy" },
  kuligWalentynkowy: { card: 4, image: "/walentynki.webp", link: "/kuligi/walentynkowy" },
};

const payload = await getPayload({ config });

// ---------- zdjęcia ----------
const mediaCache = new Map();
async function media(src, altByLocale) {
  if (!src) return null;
  if (typeof src === "object" && src.tripImage) {
    const img = TRIPS[src.tripImage].image;
    src = typeof img === "string" ? img : IS_WINTER ? img.winter : img.summer;
  }
  let id = mediaCache.get(src);
  if (!id) {
    const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0 });
    id = found.docs[0]?.id;
    if (!id) {
      const doc = await payload.create({
        collection: "media",
        data: { alt: altByLocale?.pl || path.basename(src), sourcePath: src },
        filePath: path.join(ROOT, "public", src),
        locale: "pl",
        context: ctx(),
      });
      id = doc.id;
    }
    mediaCache.set(src, id);
  }
  // opisy zdjęcia w pozostałych językach
  for (const locale of LOCALES) {
    const alt = altByLocale?.[locale];
    if (alt) await payload.update({ collection: "media", id, data: { alt }, locale, context: ctx() });
  }
  return id;
}

// ---------- teksty kart ----------
function cardTexts(trip, locale) {
  const m = messages[locale];
  if (trip.card) {
    const c = m.kuligi.cards[String(trip.card)];
    return { title: c.header, excerpt: c.text };
  }
  const t = m.offer.trips;
  const n = trip.n;
  return {
    title: t[String(n)],
    excerpt: t[`${n}p`],
    ...(trip.popular && trip.popularText !== false && {
      popularTitle: t[`${n}h`],
      popularDescription: t[`${n}popular`],
    }),
  };
}

// ---------- podstrona -> pola CMS ----------
const byLocale = (dir, fn) => Object.fromEntries(LOCALES.map((l) => [l, fn(pages[dir].locales[l])]));

// pola z edytorem tekstu (richText) w poszczególnych sekcjach; reszta to zwykły tekst
const RICH = {
  textImage: ["text"],
  list: ["note", "items.text"],
  prices: ["note"],
  program: ["info"],
  toggle: ["items.text"],
  faq: ["intro", "items.answer"],
  text: ["text"],
};
const unescape = (s) => (typeof s === "string" ? s.replace(/\\\*/g, "*") : s);

function convertBlock(block) {
  const rich = new Set(RICH[block.blockType] ?? []);
  const conv = (value, path) => {
    if (typeof value === "string") return rich.has(path) ? markupToLexical(value) : unescape(value);
    if (Array.isArray(value)) return value.map((v) => conv(v, path));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, conv(v, path ? `${path}.${k}` : k)]));
    }
    return value;
  };
  return conv(block, "");
}

async function pageFields(dir, locale) {
  const p = pages[dir].locales[locale];
  const layout = [];
  for (const [i, raw] of p.layout.entries()) {
    const b = convertBlock(raw);
    if (b.blockType === "textImage") {
      const alts = byLocale(dir, (lp) => unescape(lp.layout[i].image?.alt));
      layout.push({ ...b, image: await media(raw.image?.src, locale === "pl" ? alts : null) });
    } else {
      layout.push(b);
    }
  }
  const gallery = [];
  for (const [i, g] of p.gallery.entries()) {
    gallery.push(await media(g.src, locale === "pl" ? byLocale(dir, (lp) => unescape(lp.gallery[i]?.alt)) : null));
  }
  return {
    pageType: "cms",
    slug: p.slug,
    heading: unescape(p.heading),
    hideHero: !p.hero && !p.heroVideo,
    intro: { heading: unescape(p.intro.heading ?? ""), text: markupToLexical(p.intro.text) },
    layout,
    gallery,
    showCta: p.showCta,
    heroVideo: p.heroVideo ? unescape(p.heroVideo) : null,
    metaTitle: unescape(p.metaTitle),
    metaDescription: unescape(p.metaDescription),
  };
}

// Payload: przy zapisie kolejnego języka bloki i wiersze muszą mieć te same id,
// inaczej zostałyby utworzone od nowa. Przepisujemy id z zapisanej wersji (po pozycji).
function withIds(data, saved) {
  if (Array.isArray(data)) {
    return data.map((x, i) => withIds(x, Array.isArray(saved) ? saved[i] : undefined));
  }
  if (data && typeof data === "object") {
    const out = {};
    for (const [k, v] of Object.entries(data)) out[k] = withIds(v, saved?.[k]);
    if (saved && typeof saved === "object" && saved.id !== undefined) out.id = saved.id;
    return out;
  }
  return data;
}

// ---------- zapis ----------
// klucze w trip-pages.json to polskie adresy podstron
const pageDirByLink = Object.fromEntries(Object.keys(pages).map((k) => [k, k]));
const allTrips = { ...TRIPS, ...EXTRA_TRIPS };
const idByKey = {};

for (const [key, trip] of Object.entries(allTrips)) {
  const dir = pageDirByLink[trip.link];
  const isCms = Boolean(dir);

  const texts = (locale) => {
    if (trip.n || trip.card) return cardTexts(trip, locale);
    const p = pages[dir].locales[locale]; // wpis spoza katalogu kart – tytuł z nagłówka strony
    return {
      title: unescape(p.heading),
      excerpt: lexicalToPlain(markupToLexical(p.intro.text ?? "")).slice(0, 160),
    };
  };

  const img = trip.image
    ? typeof trip.image === "string" ? { summer: trip.image } : trip.image
    : { summer: pages[dir].locales.pl.hero.src };
  // inne zdjęcie pod nagłówkiem niż na karcie (np. kulig sylwestrowy)
  const heroSrc = isCms ? pages[dir].locales.pl.hero?.src : null;
  const heroImage =
    heroSrc && typeof heroSrc === "string" && heroSrc !== img.summer && heroSrc !== img.winter
      ? await media(heroSrc, byLocale(dir, (lp) => unescape(lp.hero?.alt)))
      : null;
  const pl = texts("pl");

  const base = {
    ...pl,
    key,
    kind: trip.link?.startsWith("/kuligi") ? "sleigh" : "trip",
    heroImage,
    category: trip.category,
    popular: Boolean(trip.popular),
    imageSummer: await media(img.summer, { pl: pl.title }),
    imageWinter: img.winter ? await media(img.winter, { pl: pl.title }) : null,
    ...(isCms ? await pageFields(dir, "pl") : { pageType: "custom", link: trip.link }),
    _status: "published",
  };

  const existing = await payload.find({ collection: "trips", where: { key: { equals: key } }, limit: 1, depth: 0 });
  let doc = existing.docs[0]
    ? await payload.update({ collection: "trips", id: existing.docs[0].id, data: base, locale: "pl", context: ctx() })
    : await payload.create({ collection: "trips", data: base, locale: "pl", context: ctx() });

  for (const locale of LOCALES.slice(1)) {
    const saved = await payload.findByID({ collection: "trips", id: doc.id, locale, depth: 0 });
    const data = { ...texts(locale), ...(isCms ? await pageFields(dir, locale) : {}), _status: "published" };
    if (isCms) {
      data.layout = withIds(data.layout, saved.layout);
    }
    await payload.update({ collection: "trips", id: doc.id, data, locale, context: ctx() });
  }
  idByKey[key] = doc.id;
  console.log(`✓ ${key.padEnd(18)} ${isCms ? `podstrona: ${pages[dir].locales.pl.layout.length} sekcji, galeria ${pages[dir].locales.pl.gallery.length}` : `osobna strona: ${trip.link}`}`);
}

const ids = (keys) => keys.map((k) => idByKey[k]);
await payload.updateGlobal({
  slug: "season",
  data: {
    isWinter: IS_WINTER,
    tripsWinter: ids(TRIPS_PAGE.winter),
    tripsSummer: ids(TRIPS_PAGE.summer),
    carouselWinter: ids(HOMEPAGE_CAROUSEL.winter),
    carouselSummer: ids(HOMEPAGE_CAROUSEL.summer),
    sleighs: ids(["kuligKoscielisko", "kuligDolina"]),
  },
  context: ctx(),
});

const mediaCount = await payload.count({ collection: "media" });
console.log(`\nGotowe: ${Object.keys(idByKey).length} wycieczek, ${mediaCount.totalDocs} zdjęć, sezon: ${IS_WINTER ? "zima" : "lato"}`);
process.exit(0);
