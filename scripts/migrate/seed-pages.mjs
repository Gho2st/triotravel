// MIGRACJA (jednorazowa): przenosi stałe strony do CMS (Strony) – teksty z messages/*.json
// (6 języków), zdjęcia z /public. Strony: transport, transport nad Morskie Oko, mapa przystanków,
// bilety na Kasprowy.
//
// Uruchomienie:  npm run payload -- run scripts/migrate/seed-pages.mjs
// Można puszczać wielokrotnie – istniejące strony (po „key”) są nadpisywane treścią z plików.
import fs from "node:fs";
import path from "node:path";
import { getPayload } from "payload";
import config from "../../payload.config.js";
import { markupToLexical } from "../../lib/richtext.js";

const LOCALES = ["pl", "en", "de", "ar", "hu", "es"];
const ROOT = process.cwd();
// nowy obiekt przy każdym wywołaniu – wtyczka Blob trzyma w nim wgrywany plik
const ctx = () => ({ skipRevalidate: true, skipTranslate: true });
const messages = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${l}.json`), "utf8"))]),
);

const payload = await getPayload({ config });

// tekst z tłumaczeń (może mieć <strong>) -> edytor CMS
const rich = (s) =>
  s == null
    ? null
    : markupToLexical(
        String(s)
          .trim()
          .replace(/\*/g, "\\*")
          .replace(/<\/?(strong|b)>/g, "**")
          .replace(/<\/?(em|i)>/g, "*")
          .replace(/<br\s*\/?>/g, "\n"),
      );

// ---------- zdjęcia (każde wgrywane raz, rozpoznawane po ścieżce w /public) ----------
const mediaIds = new Map();
async function media(src, altByLocale) {
  let id = mediaIds.get(src);
  if (!id) {
    const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0 });
    id = found.docs[0]?.id;
    if (!id) {
      const doc = await payload.create({
        collection: "media",
        data: { alt: altByLocale.pl || path.basename(src), sourcePath: src },
        filePath: path.join(ROOT, "public", src),
        locale: "pl",
        context: ctx(),
      });
      id = doc.id;
      for (const locale of LOCALES.slice(1)) {
        if (altByLocale[locale]) {
          await payload.update({ collection: "media", id, data: { alt: altByLocale[locale] }, locale, context: ctx() });
        }
      }
    }
    mediaIds.set(src, id);
  }
  return id;
}
const alts = (fn) => Object.fromEntries(LOCALES.map((l) => [l, fn(messages[l])]));

// ---------- strony: (m = tłumaczenia jednego języka) -> pola dokumentu ----------
const range = (n) => Array.from({ length: n }, (_, i) => String(i + 1));

const PAGES = {
  transport: {
    title: "Transport",
    async build(m) {
      const T = m.transport;
      return {
        heading: T.header,
        heroStyle: "narrow",
        heroImage: await media("/transport/bus.webp", alts((x) => x.transport.alt["1"])),
        layout: [
          { blockType: "text", text: rich(T.text) },
          {
            blockType: "buttons",
            items: [
              { label: T.button, link: "/transport/mapa-przystankow" },
              { label: T.button2, link: "/transport/nad-morskie-oko" },
            ],
          },
          {
            blockType: "cards",
            heading: T.why.header,
            items: ["bus", "shield", "clock", "tag"].map((icon, i) => ({
              icon,
              color: "blue",
              title: T.why[String(i + 1)].title,
              text: rich(T.why[String(i + 1)].text),
            })),
          },
          {
            blockType: "features",
            heading: T.offer.header,
            items: [
              ["plane", "blue"],
              ["mappin", "green"],
              ["globe", "purple"],
            ].map(([icon, color], i) => ({
              icon,
              color,
              title: T.offer[String(i + 1)].title,
              text: rich(T.offer[String(i + 1)].text),
            })),
          },
          {
            blockType: "iconPoints",
            style: "cards",
            heading: rich(T.business.header),
            text: rich(T.business.text),
            items: [
              ["bus", "blue"],
              ["clipboard", "green"],
              ["bedDouble", "purple"],
            ].map(([icon, color], i) => ({ icon, color, text: T.business[String(i + 1)].title })),
            note: rich(T.business.text2),
          },
          {
            blockType: "gallery",
            images: await Promise.all(
              range(4).map((n) =>
                media(`/transport/${n}.webp`, alts((x) => x.transport.alt[String(Number(n) + 1)])),
              ),
            ),
          },
          {
            blockType: "iconPoints",
            style: "plain",
            heading: rich(T.cta.header),
            text: rich(T.cta.text),
            items: [
              ["file", "blue"],
              ["users", "green"],
              ["wrench", "yellow"],
            ].map(([icon, color], i) => ({ icon, color, text: T.cta[String(i + 1)].title })),
            note: rich(T.cta.text2),
            buttonLabel: T.cta.button,
            buttonLink: "/kontakt",
          },
        ],
        showCta: false,
        metaTitle: m.metadata.transport.title,
        metaDescription: m.metadata.transport.description,
      };
    },
  },

  morskieOkoTransport: {
    title: "Transport nad Morskie Oko",
    async build(m) {
      const M = m["transport-nad-morskie-oko"];
      return {
        heading: M.header,
        heroStyle: "narrow",
        heroImage: await media("/transport/bus.webp", alts((x) => x.transport.alt["1"])),
        layout: [
          { blockType: "text", text: rich(M.text) },
          {
            blockType: "prices",
            col1: M.table.header1,
            col2: M.table.header2,
            col3: null,
            rows: [
              { label: M.table["1"], price: "20 PLN" },
              { label: M.table["2"], price: "25 PLN" },
            ],
            note: rich(M.table.text),
          },
          { blockType: "heading", title: M.header2 },
          { blockType: "text", text: rich(M.text2) },
          { blockType: "days", days: [], showCallInfo: true, details: false },
          {
            blockType: "gallery",
            images: await Promise.all(
              ["morskie-oko", "1", "2", "3"].map((n, i) =>
                media(`/morskie-oko/${n}.webp`, alts((x) => x["transport-nad-morskie-oko"].alt[String(i + 1)])),
              ),
            ),
          },
        ],
        showCta: true,
        metaTitle: m.metadata["transport-nad-morskie-oko"].title,
        metaDescription: m.metadata["transport-nad-morskie-oko"].description,
      };
    },
  },

  stops: {
    title: "Mapa przystanków",
    async build(m) {
      const P = m.pickup;
      return {
        heading: P.header,
        heroStyle: "none",
        layout: [
          {
            blockType: "photoBanner",
            background: await media("/mapa-przystankow/1.webp", alts((x) => x.pickup.header)),
            heading: P.header2,
            text: rich(`${P.text}\n\n${P.text2}`),
            image: await media("/mapa-przystankow/2.webp", alts((x) => x.pickup.alt["1"])),
            listHeading: P.header3,
            items: range(3).map((n) => ({ text: rich(P.list[n]) })),
            note: rich(P.text3),
          },
        ],
        showCta: false,
        metaTitle: m.metadata["mapa-przystankow"].title,
        metaDescription: m.metadata["mapa-przystankow"].description,
      };
    },
  },

  kasprowy: {
    title: "Bilety na Kasprowy Wierch",
    async build(m) {
      const K = m.offer.tripslist.kasprowy;
      const trip = await payload.find({ collection: "trips", where: { key: { equals: "kasprowy" } }, limit: 1, depth: 0 });
      return {
        heading: K.header,
        heroStyle: "wide",
        heroTrip: trip.docs[0]?.id ?? null,
        layout: [
          { blockType: "list", title: K.list.header, items: range(5).map((n) => ({ text: rich(K.list[n]) })) },
          { blockType: "days", days: [], showCallInfo: false, details: false, note: m.triptime.kasprowyDaily },
          {
            blockType: "prices",
            col1: K.table.header1,
            col2: K.table.header2,
            col3: K.table.header3,
            rows: [
              [K.table["1"], "140 PLN", "150 PLN"],
              [K.table["2"], "130 PLN", "130 PLN"],
              [K.table["3"], "160 PLN", "170 PLN"],
              [K.table["4"], "140 PLN", "150 PLN"],
            ].map(([label, price, price2]) => ({ label, price, price2 })),
            note: rich(K.table.text),
          },
          {
            blockType: "tabs",
            items: range(3).map((n) => ({ label: K.buttons[n], text: rich(K.buttons[`text${n}`]) })),
            open: 3,
          },
          {
            blockType: "gallery",
            images: await Promise.all(
              range(6).map((n) =>
                media(
                  `/wycieczki/kasprowy-wierch/${n}.webp`,
                  alts((x) => x.offer.tripslist.kasprowy.alt[String(Number(n) + 1)]),
                ),
              ),
            ),
          },
        ],
        showCta: true,
        metaTitle: m.metadata.kasprowy.title,
        metaDescription: m.metadata.kasprowy.description,
      };
    },
  },

  tripsList: {
    title: "Lista wycieczek",
    async build(m) {
      const O = m.offer;
      const faq = O.faq;
      return {
        heading: O.trips.header,
        winterHeading: O.trips.winterHeader,
        winterText: O.trips.winterText,
        heroStyle: "none",
        layout: [
          { blockType: "text", text: rich(O.text2) },
          {
            blockType: "steps",
            heading: O.howitworks.header,
            text: rich(O.howitworks.text),
            items: range(4).map((n) => ({ title: O.howitworks.cards[n].header, text: rich(O.howitworks.cards[n].text) })),
          },
          {
            blockType: "tripList",
            popularHeading: O.trips.heroHeader,
            polandHeading: O.trips.polandHeader,
            foreignHeading: O.trips.foreignHeader,
            activeHeading: O.trips.activeHeader,
            winterHeading: O.trips.winterHeader2,
          },
          whyCards(O.whytrips, 6, O.cta),
          {
            blockType: "faq",
            heading: faq.header,
            intro: rich(faq.text),
            items: Object.values(faq.list).map((q) => ({ question: q.header, answer: rich(q.text) })),
          },
        ],
        showCta: false,
        metaTitle: m.metadata.trips.title,
        metaDescription: m.metadata.trips.description,
      };
    },
  },

  sleighsList: {
    title: "Lista kuligów",
    async build(m) {
      const K = m.kuligi;
      return {
        heading: K.header,
        heroStyle: "none",
        layout: [
          { blockType: "intro", heading: K.header2, text: rich(`<strong>TrioTravel</strong> ${K.text}`) },
          { blockType: "sleighList" },
          whyCards(K.whysleighrides, 3, K.ctasleigh),
        ],
        showCta: false,
        metaTitle: m.metadata.kuligi.title,
        metaDescription: m.metadata.kuligi.description,
      };
    },
  },

  attractions: {
    title: "Atrakcje Zakopanego",
    async build(m) {
      const A = m["atrakcje-zakopane"];
      const what = ["🏔️", "🎻", "🔥", "♨️", "🛷", "👨‍👩‍👧‍👦"];
      const offer = [
        ["🏔️", "/wycieczki-jednodniowe"],
        ["🛷", "/kuligi"],
        ["🚐", "/transport"],
      ];
      return {
        heading: A.header,
        heroStyle: "none",
        layout: [
          {
            blockType: "heroBanner",
            image: await media("/atrakcje.png", alts(() => "Tatry i Zakopane – najpiękniejsze widoki")),
            heading: A.hero.header,
            text: rich(A.hero.text),
            text2: rich(A.hero.text2),
          },
          {
            blockType: "emojiCards",
            heading: A.what.header,
            text: rich(A.what.text),
            items: what.map((emoji, i) => ({
              emoji,
              title: A.what.cards[String(i + 1)].header,
              text: rich(A.what.cards[String(i + 1)].text),
            })),
          },
          {
            blockType: "linkCards",
            heading: A.offer.header,
            items: offer.map(([emoji, link], i) => ({
              emoji,
              link,
              title: A.offer.cards[String(i + 1)].header,
              text: rich(A.offer.cards[String(i + 1)].text),
              linkLabel: A.offer.cards[String(i + 1)].link,
            })),
            ctaHeading: A.cta.header,
            ctaText: rich(A.cta.text),
            buttons: [
              { emoji: "☎", label: A.cta.buttons["1"], link: "tel:+48881201205" },
              { emoji: "✉", label: A.cta.buttons["2"], link: "/kontakt" },
            ],
          },
        ],
        showCta: false,
        metaTitle: m.metadata["atrakcje-zakopane"].title,
        metaDescription: m.metadata["atrakcje-zakopane"].description,
      };
    },
  },

  dunajecFacts: {
    title: "Ciekawostki o spływie Dunajcem",
    async build(m) {
      const F = m.offer.tripslist["splyw-dunajcem-zakopane"].funfact.more;
      const fAlt = (x) => x.offer.tripslist["splyw-dunajcem-zakopane"].funfact.more.alt["1"];
      return {
        heading: F.header,
        heroStyle: "tall",
        heroImage: await media("/wycieczki/splyw-dunajcem-zakopane/1.webp", alts(fAlt)),
        layout: [
          { blockType: "intro", heading: F.header2, text: rich(F.text) },
          { blockType: "facts", items: Object.values(F.cards).map((c) => ({ title: c.header, text: rich(c.text) })) },
        ],
        showCta: true,
        metaTitle: m.metadata["ciekawostki-o-splywie-dunajcem"].title,
        metaDescription: m.metadata["ciekawostki-o-splywie-dunajcem"].description,
      };
    },
  },

  partners: {
    title: "Partnerzy",
    async build(m) {
      const P = m.partners;
      const links = {
        skocznia: "http://www.domkipodskocznia.pl/",
        wierszyki: "https://wierszykishelters.pl/",
        oldstreet: "https://apartamentoldstreet.pl/",
        gorski: "http://bsn-zakopane.pl/apartament/",
        elzbiecina: "https://www.willa-elzbiecina.pl/",
        rentplanet: "https://www.rentplanet.pl/",
        nosal: "https://www.hotelnosal.pl/",
        klimatyczne: "http://www.domkiklimatyczne.pl/pl/",
        patryk: "http://patryk-zakopane.pl/",
      };
      const items = [];
      for (const [k, link] of Object.entries(links)) {
        items.push({
          name: P[k].header,
          text: rich(P[k].text),
          link,
          logo: await media(`/partnerzy/${k}.webp`, alts((x) => x.partners[k].header)),
        });
      }
      return {
        heading: P.title,
        heroStyle: "none",
        layout: [{ blockType: "partners", items }],
        showCta: false,
        metaTitle: m.metadata.partners.title,
        metaDescription: m.metadata.partners.description,
      };
    },
  },
};

PAGES.booking = {
  title: "Rezerwacje",
  async build(m) {
    const R = m.reservations;
    return {
      heading: R.header,
      heroStyle: "none",
      layout: [
        { blockType: "text", text: rich(R.text) },
        { blockType: "widget", type: "phone" },
        { blockType: "buttons", items: [{ label: R.button, link: "/transport/mapa-przystankow" }] },
        { blockType: "widget", type: "droplabs" },
      ],
      showCta: false,
      metaTitle: m.metadata.rezerwacje.title,
      metaDescription: m.metadata.rezerwacje.description,
    };
  },
};

// pliki PDF (kolekcja „Pliki PDF”), rozpoznawane po ścieżce w /public
async function documentId(src, title) {
  const found = await payload.find({ collection: "documents", where: { sourcePath: { equals: src } }, limit: 1, depth: 0 });
  if (found.docs[0]) return found.docs[0].id;
  const doc = await payload.create({
    collection: "documents",
    data: { title, sourcePath: src },
    filePath: path.join(ROOT, "public", src),
    context: ctx(),
  });
  return doc.id;
}

PAGES.offer = {
  title: "Oferta (PDF)",
  async build(m) {
    return {
      heading: m.metadata.oferta.title,
      heroStyle: "none",
      pdfPl: await documentId("/oferta_pol.pdf", "Katalog oferty – PL"),
      pdfOther: await documentId("/oferta_eng.pdf", "Katalog oferty – EN"),
      layout: [],
      showCta: false,
      metaTitle: m.metadata.oferta.title,
      metaDescription: m.metadata.oferta.description,
    };
  },
};

// kafelki „Dlaczego warto” + zachęta (lista wycieczek / kuligów)
function whyCards(w, count, cta) {
  return {
    blockType: "whyCards",
    heading: w.header,
    text: rich(w.text),
    items: range(count).map((n) => ({
      title: w.cards[n].header,
      text: rich(w.cards[n].text),
      linkLabel: w.cards[n].linktext ?? null,
      link: w.cards[n].link ?? null,
    })),
    ctaHeading: cta.header,
    ctaText: rich(cta.text),
    buttonLabel: cta.button,
    buttonLink: "/rezerwacje",
  };
}

// identyfikatory sekcji/wierszy z wersji polskiej – inne języki zapisują tylko teksty
function withIds(data, saved) {
  if (Array.isArray(data)) return data.map((x, i) => withIds(x, Array.isArray(saved) ? saved[i] : undefined));
  if (data && typeof data === "object" && !data.root) {
    const out = {};
    for (const [k, v] of Object.entries(data)) out[k] = withIds(v, saved?.[k]);
    if (saved && typeof saved === "object" && saved.id !== undefined) out.id = saved.id;
    return out;
  }
  return data;
}

const only = process.env.ONLY?.split(",");
for (const [key, def] of Object.entries(PAGES)) {
  if (only && !only.includes(key)) continue;
  const base = { ...(await def.build(messages.pl)), key, title: def.title, _status: "published" };
  const existing = await payload.find({ collection: "pages", where: { key: { equals: key } }, limit: 1, depth: 0 });
  const doc = existing.docs[0]
    ? await payload.update({ collection: "pages", id: existing.docs[0].id, data: base, locale: "pl", context: ctx() })
    : await payload.create({ collection: "pages", data: base, locale: "pl", context: ctx() });

  for (const locale of LOCALES.slice(1)) {
    const saved = await payload.findByID({ collection: "pages", id: doc.id, locale, depth: 0 });
    const data = await def.build(messages[locale]);
    data.layout = withIds(data.layout, saved.layout);
    await payload.update({
      collection: "pages",
      id: doc.id,
      data: { ...data, _status: "published" },
      locale,
      context: ctx(),
    });
  }
  console.log(`✓ ${key.padEnd(20)} ${base.layout.length} sekcji`);
}
console.log("Gotowe.");
process.exit(0);
