import { revalidateSite } from "../hooks/revalidate";
import { afterTranslateGlobal, beforeTranslate, translationFields } from "../hooks/autoTranslate";

const text = (name, label, extra = {}) => ({ name, type: "text", label, localized: true, ...extra });
const textarea = (name, label, extra = {}) => ({ name, type: "textarea", label, localized: true, ...extra });
const image = (name, label) => ({ name, type: "upload", relationTo: "media", label });

// Treści strony głównej: slajdy, „O nas”, „Dlaczego my”, „Usługi”, opinie, sekcja Kasprowego.
export const Homepage = {
  slug: "homepage",
  label: "Strona główna",
  admin: { group: "Treści" },
  access: { read: () => true },
  versions: { drafts: false, max: 50 },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateSite, afterTranslateGlobal()],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Slajdy (na górze)",
          fields: [
            {
              name: "slides",
              type: "array",
              label: "Slajdy",
              labels: { singular: "Slajd", plural: "Slajdy" },
              admin: { description: "Kolejność = kolejność wyświetlania. Przeciągnij, aby zmienić." },
              fields: [
                image("image", "Zdjęcie w tle"),
                text("text", "Tekst na slajdzie"),
                {
                  type: "row",
                  fields: [
                    {
                      name: "linkType",
                      type: "radio",
                      label: "Przycisk prowadzi do",
                      defaultValue: "trip",
                      options: [
                        { label: "wycieczki / kuligu", value: "trip" },
                        { label: "innej strony", value: "custom" },
                      ],
                    },
                    {
                      name: "season",
                      type: "select",
                      label: "Kiedy pokazywać",
                      defaultValue: "all",
                      options: [
                        { label: "Cały rok", value: "all" },
                        { label: "Tylko zimą", value: "winter" },
                        { label: "Tylko latem", value: "summer" },
                      ],
                    },
                  ],
                },
                {
                  name: "trip",
                  type: "relationship",
                  relationTo: "trips",
                  label: "Wycieczka",
                  admin: { condition: (_, s) => s?.linkType !== "custom" },
                },
                {
                  name: "link",
                  type: "text",
                  label: "Adres strony",
                  admin: { condition: (_, s) => s?.linkType === "custom", description: "Np. /kuligi, /transport" },
                },
              ],
            },
          ],
        },
        {
          label: "O nas",
          name: "about",
          fields: [
            text("heading", "Nagłówek"),
            textarea("text", "Tekst 1"),
            textarea("text2", "Tekst 2"),
            { type: "row", fields: [image("image1", "Zdjęcie 1"), image("image2", "Zdjęcie 2")] },
          ],
        },
        {
          label: "Dlaczego my",
          name: "why",
          fields: [
            text("heading", "Nagłówek (przed „Trio Travel?”)"),
            {
              name: "cards",
              type: "array",
              label: "Karty",
              labels: { singular: "Karta", plural: "Karty" },
              fields: [text("title", "Tytuł"), textarea("text", "Tekst")],
            },
          ],
        },
        {
          label: "Usługi",
          name: "services",
          fields: [
            {
              name: "cards",
              type: "array",
              label: "Karty",
              labels: { singular: "Karta", plural: "Karty" },
              fields: [
                {
                  name: "icon",
                  type: "select",
                  label: "Ikona",
                  defaultValue: "bus",
                  options: [
                    { label: "Autobus", value: "bus" },
                    { label: "Lupa", value: "search" },
                    { label: "Ludzie", value: "people" },
                  ],
                },
                text("title", "Tytuł"),
                textarea("text", "Tekst"),
              ],
            },
          ],
        },
        {
          label: "Opinie",
          name: "reviews",
          fields: [
            {
              type: "row",
              fields: [
                text("before", "Tekst przed liczbą", { admin: { description: "np. „Ponad”" } }),
                { name: "count", type: "text", label: "Liczba opinii", admin: { description: "np. 564" } },
                text("after", "Tekst po liczbie", { admin: { description: "np. „zadowolonych klientów! Ocena”" } }),
                { name: "rating", type: "text", label: "Ocena", admin: { description: "np. 4.6/5!" } },
              ],
            },
            textarea("text", "Tekst pod nagłówkiem"),
            {
              name: "items",
              type: "array",
              label: "Opinie klientów",
              labels: { singular: "Opinia", plural: "Opinie" },
              fields: [text("name", "Imię i nazwisko"), textarea("text", "Opinia")],
            },
          ],
        },
        {
          label: "Sekcja Kasprowy",
          name: "cta",
          fields: [
            text("heading", "Nagłówek"),
            text("button", "Tekst przycisku"),
            {
              name: "link",
              type: "text",
              label: "Adres przycisku",
              defaultValue: "/bilety-na-kasprowy-wierch",
              admin: { description: "Zdjęcie w tle = zdjęcie wycieczki „Kasprowy” (letnie/zimowe)." },
            },
          ],
        },
      ],
    },
    ...translationFields,
  ],
};
