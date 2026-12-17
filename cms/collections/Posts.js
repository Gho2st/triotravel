import { revalidateSite } from "../hooks/revalidate";
import { readPublished } from "../access";
import { blogEditor } from "../editor";
import { afterTranslate, beforeTranslate, translationFields } from "../hooks/autoTranslate";
import { slugify } from "./Trips";

// Wpisy bloga (/blog). Piszesz po polsku – pozostałe języki tłumaczą się same.
export const Posts = {
  slug: "posts",
  labels: { singular: "Wpis na blogu", plural: "Blog" },
  trash: true, // usunięte trafiają do kosza – można przywrócić
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedAt", "_status", "updatedAt"],
    group: "Treści",
    description: "Wpisy na blogu. Kolejność na stronie – od najnowszej daty publikacji.",
    preview: (doc, { locale }) => {
      const code = typeof locale === "object" ? locale?.code : locale || "pl";
      if (!doc?.slug) return null;
      const path = `${code === "pl" ? "" : `/${code}`}/blog/${doc.slug}`;
      return `/api/preview?path=${encodeURIComponent(path)}`;
    },
  },
  access: {
    read: readPublished,
  },
  versions: { drafts: true, maxPerDoc: 100 },
  defaultSort: "-publishedAt",
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateSite, afterTranslate({ slugField: "slug" })],
    afterDelete: [revalidateSite],
  },
  fields: [
    { name: "title", type: "text", label: "Tytuł", localized: true, required: true },
    {
      name: "excerpt",
      type: "textarea",
      label: "Zajawka (na liście wpisów i w Google)",
      localized: true,
    },
    {
      type: "collapsible",
      label: "SEO (Google) – opcjonalnie",
      admin: { initCollapsed: true },
      fields: [
        {
          name: "metaTitle",
          type: "text",
          label: "Tytuł w Google",
          localized: true,
          admin: { description: "Krótki, do ok. 60 znaków – dłuższy Google utnie. Puste = tytuł wpisu." },
        },
        {
          name: "metaDescription",
          type: "textarea",
          label: "Opis w Google",
          localized: true,
          admin: { description: "Do ok. 155 znaków. Puste = zajawka." },
        },
      ],
    },
    { name: "coverImage", type: "upload", relationTo: "media", label: "Zdjęcie główne" },
    {
      name: "content",
      type: "richText",
      label: "Treść",
      localized: true,
      editor: blogEditor,
    },
    {
      name: "cta",
      type: "group",
      label: "Zachęta na końcu wpisu (opcjonalnie)",
      admin: { description: "Ramka z tytułem, opisem i maks. 2 przyciskami, np. „Zarezerwuj wycieczkę”." },
      fields: [
        { name: "title", type: "text", label: "Tytuł", localized: true },
        { name: "description", type: "textarea", label: "Opis", localized: true },
        {
          type: "row",
          fields: [
            { name: "primaryLabel", type: "text", label: "Przycisk 1 – tekst", localized: true },
            { name: "primaryUrl", type: "text", label: "Przycisk 1 – adres", admin: { description: "Np. /rezerwacje" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "secondaryLabel", type: "text", label: "Przycisk 2 – tekst", localized: true },
            { name: "secondaryUrl", type: "text", label: "Przycisk 2 – adres" },
          ],
        },
      ],
    },
    {
      name: "slug",
      type: "text",
      label: "Adres wpisu (w tym języku)",
      localized: true,
      index: true,
      admin: {
        position: "sidebar",
        description: "Np. morskie-oko-przewodnik → triotravel.pl/blog/morskie-oko-przewodnik. Puste = utworzy się z tytułu.",
      },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc, req }) => {
            if (value) return slugify(value);
            if (originalDoc?.slug) return originalDoc.slug;
            return slugify(data?.title || "", { transliterate: req?.locale === "pl" }) || undefined;
          },
        ],
      },
      validate: async (value, { req, id }) => {
        if (!value) return true;
        const { totalDocs } = await req.payload.count({
          collection: "posts",
          locale: req.locale,
          where: { and: [{ slug: { equals: value } }, ...(id ? [{ id: { not_equals: id } }] : [])] },
        });
        return totalDocs === 0 || "Inny wpis ma już taki adres.";
      },
    },
    {
      name: "publishedAt",
      type: "date",
      label: "Data publikacji",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    {
      // id wpisu w starym blogu (migracja) – techniczne
      name: "legacyId",
      type: "number",
      index: true,
      admin: { hidden: true },
    },
    ...translationFields,
  ],
};
