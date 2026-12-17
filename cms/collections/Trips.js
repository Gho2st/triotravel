import { revalidateSite } from "../hooks/revalidate";
import { readPublished } from "../access";
import { TRIP_BLOCKS } from "../blocks";
import { richText } from "../editor";
import { afterTranslate, beforeTranslate, translationFields } from "../hooks/autoTranslate";

// Końcówka adresu: małe litery, myślniki zamiast spacji i znaków specjalnych.
// Litery z akcentami zostają (np. węgierskie "jégtemplom-hrebienok" – takie adresy są już w Google).
// transliterate: true – polskie znaki na łacińskie (adres tworzony automatycznie z polskiego tytułu),
// np. "Chochołowskie Termy" -> "chocholowskie-termy"
export function slugify(value = "", { transliterate = false } = {}) {
  const map = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
  let s = String(value).trim().toLowerCase();
  if (transliterate) s = s.replace(/[ąćęłńóśźż]/g, (c) => map[c]);
  return s.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}

// Początek adresu podstrony w każdym języku – musi się zgadzać z i18n/routing.js
// ("/wycieczki-jednodniowe/[slug]" i "/kuligi/[slug]")
const PAGE_PREFIX = {
  trip: {
    pl: "/wycieczki-jednodniowe",
    en: "/en/day-trips",
    de: "/de/tagesausfluege",
    ar: "/ar/rihlat-yawmiya",
    hu: "/hu/egynapos-kirandulasok",
    es: "/es/excursiones",
  },
  sleigh: {
    pl: "/kuligi",
    en: "/en/sleigh-rides",
    de: "/de/schlittenfahrten",
    ar: "/ar/zalajat",
    hu: "/hu/szánkózás",
    es: "/es/paseos-en-trineo",
  },
};

// Wycieczki: karta (lista, karuzela) + podstrona złożona z bloków.
export const Trips = {
  slug: "trips",
  labels: { singular: "Wycieczka", plural: "Wycieczki" },
  trash: true, // usunięte trafiają do kosza – można przywrócić
  admin: {
    // przycisk „Podgląd” – strona w aktualnie wybranym języku, z niepublikowanymi zmianami
    preview: (doc, { locale }) => {
      const code = typeof locale === "object" ? locale?.code : locale || "pl";
      const path =
        doc?.pageType === "custom"
          ? `${code === "pl" ? "" : `/${code}`}${doc.link ?? ""}`
          : doc?.slug && `${(PAGE_PREFIX[doc.kind] ?? PAGE_PREFIX.trip)[code]}/${doc.slug}`;
      return path ? `/api/preview?path=${encodeURIComponent(path)}` : null;
    },
    useAsTitle: "title",
    defaultColumns: ["title", "category", "popular", "updatedAt"],
    group: "Treści",
    description:
      "Teksty wpisujesz po polsku, pozostałe języki wybierasz przełącznikiem u góry. Aby wycieczka pojawiła się na liście lub w karuzeli, dodaj ją w „Ustawienia sezonu”.",
  },
  access: {
    read: readPublished,
  },
  versions: {
    drafts: true,
    maxPerDoc: 100,
  },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateSite, afterTranslate({ slugField: "slug" })],
    afterDelete: [revalidateSite],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Karta wycieczki",
          description: "To, co widać na liście wycieczek i w karuzeli na stronie głównej.",
          fields: [
            { name: "title", type: "text", label: "Tytuł", localized: true, required: true },
            { name: "excerpt", type: "textarea", label: "Krótki opis (na karcie)", localized: true },
            {
              type: "row",
              fields: [
                { name: "imageSummer", type: "upload", relationTo: "media", label: "Zdjęcie (lato)", required: true },
                {
                  name: "imageWinter",
                  type: "upload",
                  relationTo: "media",
                  label: "Zdjęcie (zima)",
                  admin: { description: "Jeśli puste – zimą też pokazujemy zdjęcie letnie." },
                },
              ],
            },
            {
              name: "popularTitle",
              type: "text",
              label: "Tytuł na dużej karcie (polecane, lato)",
              localized: true,
              admin: { condition: (data) => Boolean(data?.popular) },
            },
            {
              name: "popularDescription",
              type: "textarea",
              label: "Opis na dużej karcie (polecane, lato)",
              localized: true,
              admin: { condition: (data) => Boolean(data?.popular) },
            },
          ],
        },
        {
          label: "Podstrona",
          fields: [
            {
              name: "pageType",
              type: "radio",
              label: "Podstrona wycieczki",
              defaultValue: "cms",
              options: [
                { label: "Tworzona tutaj (z sekcji poniżej)", value: "cms" },
                { label: "Osobna strona (np. kuligi, Kasprowy) – podaj adres", value: "custom" },
              ],
            },
            {
              name: "link",
              type: "text",
              label: "Adres osobnej strony",
              admin: {
                condition: (data) => data?.pageType === "custom",
                description: "Np. /bilety-na-kasprowy-wierch",
              },
            },
            {
              name: "slug",
              type: "text",
              label: "Adres podstrony (w tym języku)",
              localized: true,
              index: true,
              admin: {
                condition: (data) => data?.pageType !== "custom",
                description:
                  "Końcówka adresu, np. chocholowskie-termy → triotravel.pl/wycieczki-jednodniowe/chocholowskie-termy. Puste = utworzy się z tytułu. Zmiana adresu istniejącej wycieczki szkodzi pozycji w Google.",
              },
              hooks: {
                beforeValidate: [
                  ({ value, data, originalDoc, req }) => {
                    if (value) return slugify(value);
                    if (originalDoc?.slug) return originalDoc.slug; // edycja bez zmiany adresu
                    return (
                      slugify(data?.heading || data?.title || "", {
                        transliterate: req?.locale === "pl",
                      }) || undefined
                    );
                  },
                ],
              },
              validate: async (value, { req, id, data }) => {
                if (data?.pageType === "custom" || !value) return true;
                const { totalDocs } = await req.payload.count({
                  collection: "trips",
                  locale: req.locale,
                  where: { and: [{ slug: { equals: value } }, ...(id ? [{ id: { not_equals: id } }] : [])] },
                });
                return totalDocs === 0 || "Inna wycieczka ma już taki adres.";
              },
            },
            {
              name: "heading",
              type: "text",
              label: "Nagłówek strony",
              localized: true,
              admin: { condition: (data) => data?.pageType !== "custom" },
            },
            {
              type: "collapsible",
              label: "Pod nagłówkiem: zdjęcie lub film",
              admin: { condition: (data) => data?.pageType !== "custom", initCollapsed: true },
              fields: [
                {
                  name: "heroVideo",
                  type: "text",
                  label: "Film z YouTube (link)",
                  admin: { description: "Np. https://www.youtube.com/watch?v=... – jeśli podany, zamiast zdjęcia pokaże się film." },
                },
                {
                  name: "heroImage",
                  type: "upload",
                  relationTo: "media",
                  label: "Inne zdjęcie niż na karcie (opcjonalnie)",
                  admin: { description: "Puste = zdjęcie z karty wycieczki (letnie/zimowe)." },
                },
                {
                  name: "hideHero",
                  type: "checkbox",
                  label: "Nie pokazuj ani zdjęcia, ani filmu",
                },
              ],
            },
            {
              name: "intro",
              type: "group",
              label: "Wstęp",
              admin: { condition: (data) => data?.pageType !== "custom" },
              fields: [
                { name: "heading", type: "text", label: "Nagłówek wstępu", localized: true },
                richText("text", "Tekst wstępu"),
              ],
            },
            {
              name: "layout",
              type: "blocks",
              label: "Sekcje strony",
              labels: { singular: "Sekcja", plural: "Sekcje" },
              blocks: TRIP_BLOCKS,
              admin: {
                condition: (data) => data?.pageType !== "custom",
                description: "Kolejność sekcji = kolejność na stronie. Przeciągnij, aby zmienić.",
              },
            },
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: "Galeria (na dole strony)",
              admin: { condition: (data) => data?.pageType !== "custom", isSortable: true },
            },
            {
              name: "showCta",
              type: "checkbox",
              label: "Pokaż na dole zachętę do kontaktu",
              defaultValue: true,
              admin: { condition: (data) => data?.pageType !== "custom" },
            },
          ],
        },
        {
          label: "SEO (Google)",
          fields: [
            {
              name: "metaTitle",
              type: "text",
              label: "Tytuł w Google",
              localized: true,
              admin: { description: "Do ok. 60 znaków – dłuższy Google utnie. Puste = nagłówek strony." },
            },
            {
              name: "metaDescription",
              type: "textarea",
              label: "Opis w Google",
              localized: true,
              admin: { description: "Do ok. 155 znaków – dłuższy Google utnie. Lepiej bez cen: łatwo o nich zapomnieć przy zmianie cennika." },
            },
          ],
        },
      ],
    },
    {
      name: "kind",
      type: "radio",
      label: "Rodzaj",
      defaultValue: "trip",
      options: [
        { label: "Wycieczka jednodniowa", value: "trip" },
        { label: "Kulig", value: "sleigh" },
      ],
      admin: {
        position: "sidebar",
        description: "Decyduje o adresie: /wycieczki-jednodniowe/… albo /kuligi/…",
      },
    },
    {
      name: "popular",
      type: "checkbox",
      label: "Polecana (odznaka ⭐)",
      admin: { position: "sidebar" },
    },
    {
      name: "category",
      type: "select",
      label: "Sekcja na liście (lato)",
      options: [
        { label: "Polska", value: "poland" },
        { label: "Zagranica", value: "foreign" },
        { label: "Aktywnie", value: "active" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "key",
      type: "text",
      label: "Identyfikator",
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Techniczny – nadawany automatycznie.",
      },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc }) =>
            value || originalDoc?.key || slugify(data?.title || "", { transliterate: true }) || undefined,
        ],
      },
    },
    ...translationFields,
  ],
};
