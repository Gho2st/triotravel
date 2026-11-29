// MIGRACJA (jednorazowa): strona główna i dane firmy do CMS
// (teksty z messages/*.json, zdjęcia z /public, slajdy i kontakt z dotychczasowego kodu).
// Uruchomienie:  npm run payload -- run scripts/migrate/seed-home.mjs   (po seed-cms.mjs)
import fs from "node:fs";
import path from "node:path";
import { getPayload } from "payload";
import config from "../../payload.config.js";

const LOCALES = ["pl", "en", "de", "ar", "hu", "es"];
const ROOT = process.cwd();
// nowy obiekt przy każdym wywołaniu – wtyczka Blob trzyma w nim wgrywany plik, wspólny obiekt blokował kolejne wysyłki
const ctx = () => ({ skipRevalidate: true, skipTranslate: true });
const msg = Object.fromEntries(LOCALES.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${l}.json`), "utf8"))]));
const t = (l, key) => key.split(".").reduce((o, k) => o?.[k], msg[l]) ?? key.split(".").reduce((o, k) => o?.[k], msg.pl);

const payload = await getPayload({ config });

async function media(src, altKey) {
  const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0 });
  const id = found.docs[0]?.id ?? (await payload.create({
    collection: "media", data: { alt: altKey ? t("pl", altKey) : path.basename(src), sourcePath: src },
    filePath: path.join(ROOT, "public", src), locale: "pl", context: ctx(),
  })).id;
  if (altKey) for (const l of LOCALES) await payload.update({ collection: "media", id, locale: l, data: { alt: t(l, altKey) }, context: ctx() });
  return id;
}

// slajdy z dotychczasowego Hero.js (kolejność, sezon, zdjęcie, tekst, link)
const SLIDES = [
  ["winter", "/kuligi/sylwestrowy2.webp", "header13", "/kuligi"],
  ["winter", "/wycieczki/swiatynia-lodowa-hrebieniok/hrebieniok.webp", "header14", "/wycieczki-jednodniowe/swiatynia-lodowa-hrebieniok"],
  ["winter", "/wycieczki/spacer-w-koronach-drzew/zima/korony.webp", "header7", "/wycieczki-jednodniowe/spacer-w-koronach-drzew"],
  ["summer", "/wycieczki/spacer-w-koronach-drzew/lato/korony.webp", "header7", "/wycieczki-jednodniowe/spacer-w-koronach-drzew"],
  ["summer", "/wycieczki/splyw-dunajcem-zakopane/5.webp", "header1", "/wycieczki-jednodniowe/splyw-dunajcem-zakopane"],
  ["all", "/baner/baner4.webp", "header2", "/wycieczki-jednodniowe/chocholowskie-termy"],
  ["all", "/wycieczki/tajemnice-wieliczki/6.webp", "header8", "/wycieczki-jednodniowe/tajemnice-wieliczki"],
  ["summer", "/wycieczki/jaskinia-bielanska/jaskinia.webp", "header9", "/wycieczki-jednodniowe/jaskinia-bielanska"],
  ["summer", "/wycieczki/slowacki-raj/slowacki-raj.webp", "header10", "/wycieczki-jednodniowe/slowacki-raj"],
  ["summer", "/wycieczki/biesiada-goralska/5.webp", "header5", "/wycieczki-jednodniowe/zabawa-goralska"],
  ["summer", "/wycieczki/krajobrazy-slowacji/krajobrazy-slowacji.webp", "header12", "/wycieczki-jednodniowe/krajobrazy-slowacji"],
  ["all", "/baner/baner6.webp", "header4", "/transport"],
  ["all", "/morskie-oko/morskie-oko.webp", "header11", "/transport/nad-morskie-oko"],
];

// link -> wycieczka w CMS (po polskim adresie podstrony albo adresie osobnej strony)
const trips = (await payload.find({ collection: "trips", locale: "pl", depth: 0, pagination: false })).docs;
const tripByLink = (link) =>
  trips.find((tr) => tr.pageType === "custom" ? tr.link === link : `/${tr.kind === "sleigh" ? "kuligi" : "wycieczki-jednodniowe"}/${tr.slug}` === link);

const slideImages = [];
for (const [, bg] of SLIDES) slideImages.push(await media(bg));

const homepage = (l) => ({
  slides: SLIDES.map(([season, , key, link], i) => {
    const trip = tripByLink(link);
    return {
      image: slideImages[i],
      text: t(l, `hero.headers.${key}`),
      season,
      ...(trip ? { linkType: "trip", trip: trip.id } : { linkType: "custom", link }),
    };
  }),
  about: { heading: t(l, "about.header1"), text: t(l, "about.text"), text2: t(l, "about.text2") },
  why: { heading: t(l, "why.header"), cards: [1, 2, 3].map((n) => ({ title: t(l, `why.cards.${n}.header`), text: t(l, `why.cards.${n}.text`) })) },
  services: {
    cards: [["bus", 1], ["search", 2], ["people", 3]].map(([icon, n]) => ({ icon, title: t(l, `services.cards.${n}.header`), text: t(l, `services.cards.${n}.text`) })),
  },
  reviews: {
    before: t(l, "reviews.header2"),
    count: "564",
    after: t(l, "reviews.header"),
    rating: "4.6/5!",
    text: t(l, "reviews.text"),
    items: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ name: t(l, `reviews.cards.${n}.name`), text: t(l, `reviews.cards.${n}.text`) })),
  },
  cta: { heading: t(l, "cta.header"), button: t(l, "cta.text"), link: "/bilety-na-kasprowy-wierch" },
});

// tablice: przy kolejnych językach te same wiersze (id), tylko inne teksty
function withIds(data, saved) {
  if (Array.isArray(data)) return data.map((x, i) => withIds(x, Array.isArray(saved) ? saved[i] : undefined));
  if (data && typeof data === "object") {
    const out = {};
    for (const [k, v] of Object.entries(data)) out[k] = withIds(v, saved?.[k]);
    if (saved && typeof saved === "object" && saved.id !== undefined) out.id = saved.id;
    return out;
  }
  return data;
}

const aboutImg1 = await media("/wycieczki/splyw-dunajcem-slowacja/5.webp", "about.alt.1");
const aboutImg2 = await media("/wycieczki/spacer-w-koronach-drzew/lato/3.webp", "about.alt.2");

async function seedGlobal(slug, build) {
  const pl = build("pl");
  await payload.updateGlobal({ slug, locale: "pl", data: pl, context: ctx() });
  for (const l of LOCALES.slice(1)) {
    const saved = await payload.findGlobal({ slug, locale: l, depth: 0 });
    await payload.updateGlobal({ slug, locale: l, data: withIds(build(l), saved), context: ctx() });
  }
}

await seedGlobal("homepage", (l) => {
  const h = homepage(l);
  return { ...h, about: { ...h.about, image1: aboutImg1, image2: aboutImg2 } };
});
await seedGlobal("company", (l) => ({
  phone: "+48 881 201 205",
  email: "biuro@triotravel.eu",
  address: "ul. Kościuszki 23A, 34-500 Zakopane",
  whatsapp: "+48881201205",
  facebook: "https://www.facebook.com/TrioTravel",
  instagram: "https://www.instagram.com/triotravell/",
  hours: [
    { days: t(l, "footer.hours.1"), time: "9:00 - 17:00" },
    { days: t(l, "footer.hours.2"), time: "10:00 - 16:00" },
  ],
}));

const home = await payload.findGlobal({ slug: "homepage", locale: "en", depth: 0 });
console.log(`Gotowe: ${home.slides.length} slajdów (${home.slides.filter((s) => s.linkType === "trip").length} do wycieczek), opinie: ${home.reviews.items.length}, dane firmy zapisane`);
process.exit(0);
