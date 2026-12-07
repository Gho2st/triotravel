import { revalidateSite } from "../hooks/revalidate";

// Pliki PDF (np. katalog oferty na stronie /oferta). Na Vercelu trafiają do Vercel Blob.
export const Documents = {
  slug: "documents",
  labels: { singular: "Plik PDF", plural: "Pliki PDF" },
  trash: true, // usunięte trafiają do kosza – można przywrócić
  admin: {
    group: "Treści",
    useAsTitle: "title",
    description: "Pliki PDF używane na stronie, np. katalog oferty (Strony → Oferta).",
  },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "documents",
    mimeTypes: ["application/pdf"],
  },
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    { name: "title", type: "text", label: "Nazwa", required: true },
    // ścieżka w /public, z której plik przeniesiono przy migracji (techniczne)
    { name: "sourcePath", type: "text", index: true, admin: { hidden: true } },
  ],
};
