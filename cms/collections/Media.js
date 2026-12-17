import { afterTranslate, beforeTranslate, translationFields } from "../hooks/autoTranslate";
import { removeOriginal } from "../hooks/removeOriginal";
import { revalidateSite } from "../hooks/revalidate";
import { IMAGE_WIDTHS, variantName } from "../../lib/images.js";

// Podmiana pliku kasuje stary z Blob, a kosz/usunięcie – zdjęcie w ogóle, więc strony muszą od razu
// dostać nowy adres. Nowe zdjęcie nie jest jeszcze nigdzie użyte – nie ma czego odświeżać.
const revalidateChanged = (args) => {
  const { doc, previousDoc, operation } = args;
  if (operation !== "update") return;
  if (["filename", "alt", "deletedAt"].some((k) => (doc[k] ?? null) !== (previousDoc?.[k] ?? null))) revalidateSite(args);
};

// Biblioteka zdjęć. Na Vercelu pliki trafiają do Vercel Blob (patrz payload.config.js).
// Opis zdjęcia wpisujesz po polsku – pozostałe języki tłumaczą się same.
export const Media = {
  slug: "media",
  labels: { singular: "Zdjęcie", plural: "Zdjęcia" },
  trash: true, // usunięte trafiają do kosza – można przywrócić
  admin: { group: "Treści", useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"], listSearchableFields: ["alt", "filename"] },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
    // zdjęcie prosto z aparatu (np. 8 MB) zmniejsza się samo przy wgrywaniu
    resizeOptions: { width: 2000, height: 2000, fit: "inside", withoutEnlargement: true },
    formatOptions: { format: "webp", options: { quality: 80 } },
    // mniejsze kopie na telefony i karty (lib/images.js). Muszą istnieć dla każdego zdjęcia, dlatego
    // withoutEnlargement: true – małe zdjęcie dostaje kopie we własnym rozmiarze
    imageSizes: IMAGE_WIDTHS.map((width) => ({
      name: `w${width}`,
      width,
      fit: "inside",
      withoutEnlargement: true,
      formatOptions: { format: "webp", options: { quality: 75 } },
      generateImageName: ({ originalName }) => variantName(originalName, width),
      admin: { disableListColumn: true, disableListFilter: true },
    })),
  },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateChanged, removeOriginal, afterTranslate()],
    afterDelete: [revalidateSite],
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
