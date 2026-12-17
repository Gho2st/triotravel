import { revalidateSite } from "../hooks/revalidate";
import { readPublished } from "../access";
import { PAGE_BLOCKS } from "../blocks";
import { afterTranslate, beforeTranslate, translationFields } from "../hooks/autoTranslate";
import { STATIC_PAGES } from "../../lib/pages.js";

// Stałe strony serwisu (transport, bilety na Kasprowy…). Adres każdej strony jest stały
// (lib/pages.js), więc w panelu nie da się ich dodawać ani usuwać – tylko edytować treść.
const isAdmin = ({ req }) => req.user?.role === "admin";

export const Pages = {
  slug: "pages",
  labels: { singular: "Strona", plural: "Strony" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "updatedAt"],
    group: "Treści",
    description:
      "Stałe strony serwisu (transport, bilety na Kasprowy…). Teksty wpisujesz po polsku – pozostałe języki tłumaczą się same.",
    preview: (doc, { locale }) => {
      const code = typeof locale === "object" ? locale?.code : locale || "pl";
      return doc?.key ? `/api/preview?page=${doc.key}&locale=${code}` : null;
    },
  },
  access: {
    read: readPublished,
    create: isAdmin,
    delete: isAdmin,
  },
  versions: {
    drafts: true,
    maxPerDoc: 50,
  },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateSite, afterTranslate()],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Treść",
          fields: [
            { name: "heading", type: "text", label: "Nagłówek strony", localized: true, required: true },
            {
              type: "collapsible",
              label: "Nagłówek zimą (opcjonalnie)",
              admin: {
                initCollapsed: true,
                description: "Gdy w „Ustawienia sezonu” jest zima – zamiast zwykłego nagłówka niebieski baner.",
              },
              fields: [
                { name: "winterHeading", type: "text", label: "Nagłówek zimą", localized: true },
                { name: "winterText", type: "text", label: "Tekst pod nagłówkiem zimą", localized: true },
              ],
            },
            {
              type: "collapsible",
              label: "Pod nagłówkiem: zdjęcie",
              admin: { initCollapsed: true },
              fields: [
                {
                  name: "heroStyle",
                  type: "radio",
                  label: "Wygląd",
                  defaultValue: "narrow",
                  options: [
                    { label: "Wąskie, na środku", value: "narrow" },
                    { label: "Duże, na środku (jak na podstronach wycieczek)", value: "tall" },
                    { label: "Na całą szerokość", value: "wide" },
                    { label: "Bez zdjęcia", value: "none" },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    {
                      name: "heroImage",
                      type: "upload",
                      relationTo: "media",
                      label: "Zdjęcie",
                      admin: { condition: (data) => data?.heroStyle !== "none" },
                    },
                    {
                      name: "heroTrip",
                      type: "relationship",
                      relationTo: "trips",
                      label: "…albo zdjęcie z wycieczki (letnie/zimowe wg sezonu)",
                      admin: {
                        condition: (data) => data?.heroStyle !== "none",
                        description: "Jeśli wybrana – pokazuje jej zdjęcie z karty zamiast zdjęcia obok.",
                      },
                    },
                  ],
                },
              ],
            },
            {
              type: "row",
              admin: { condition: (data) => data?.key === "offer" },
              fields: [
                {
                  name: "pdfPl",
                  type: "upload",
                  relationTo: "documents",
                  label: "Katalog PDF – po polsku",
                },
                {
                  name: "pdfOther",
                  type: "upload",
                  relationTo: "documents",
                  label: "Katalog PDF – pozostałe języki",
                },
              ],
            },
            {
              name: "layout",
              type: "blocks",
              label: "Sekcje strony",
              labels: { singular: "Sekcja", plural: "Sekcje" },
              blocks: PAGE_BLOCKS,
              admin: { description: "Kolejność sekcji = kolejność na stronie. Przeciągnij, aby zmienić." },
            },
            {
              name: "showCta",
              type: "checkbox",
              label: "Pokaż na dole zachętę do kontaktu",
              defaultValue: true,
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
              admin: { description: "Do ok. 155 znaków – dłuższy Google utnie." },
            },
          ],
        },
      ],
    },
    { name: "title", type: "text", label: "Nazwa w panelu", required: true, admin: { position: "sidebar" } },
    {
      name: "key",
      type: "select",
      label: "Strona w serwisie",
      required: true,
      unique: true,
      options: Object.keys(STATIC_PAGES).map((k) => ({ label: STATIC_PAGES[k], value: k })),
      access: { update: isAdmin },
      admin: { position: "sidebar", description: "Adres strony – ustawiony na stałe." },
    },
    ...translationFields,
  ],
};
