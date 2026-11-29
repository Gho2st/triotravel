import { afterTranslate, beforeTranslate, translationFields } from "../hooks/autoTranslate";

// Biblioteka zdjęć. Na Vercelu pliki trafiają do Vercel Blob (patrz payload.config.js).
// Opis zdjęcia wpisujesz po polsku – pozostałe języki tłumaczą się same.
export const Media = {
  slug: "media",
  labels: { singular: "Zdjęcie", plural: "Zdjęcia" },
  admin: { group: "Treści", useAsTitle: "alt" },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
  },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [afterTranslate()],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Opis zdjęcia (dla Google i niewidomych)",
      localized: true,
      required: true,
    },
    {
      // ścieżka w /public, z której zdjęcie przeniesiono przy migracji (techniczne)
      name: "sourcePath",
      type: "text",
      index: true,
      admin: { hidden: true },
    },
    ...translationFields,
  ],
};
