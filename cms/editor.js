import {
  BoldFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  ParagraphFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";

// Prosty edytor dla redaktorów: akapity, pogrubienie, kursywa, link.
// Celowo bez nagłówków, tabel itp. – układ strony ustalają sekcje, nie tekst.
export const simpleEditor = lexicalEditor({
  features: () => [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    LinkFeature({ enabledCollections: [] }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
});

// Pole z edytorem tekstu (tłumaczone)
export const richText = (name, label, extra = {}) => ({
  name,
  type: "richText",
  label,
  localized: true,
  editor: simpleEditor,
  ...extra,
});
