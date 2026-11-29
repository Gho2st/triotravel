import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { pl } from "@payloadcms/translations/languages/pl";
import { en } from "@payloadcms/translations/languages/en";

import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Trips } from "./cms/collections/Trips";
import { Posts } from "./cms/collections/Posts";
import { Season } from "./cms/globals/Season";
import { Homepage } from "./cms/globals/Homepage";
import { Company } from "./cms/globals/Company";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  // Panel CMS pod /admin (stary adres /cms przekierowuje – next.config.mjs)
  routes: { admin: "/admin" },

  admin: {
    user: Users.slug,
    meta: { titleSuffix: " – TrioTravel CMS" },
    importMap: { baseDir: dirname },
    components: {
      // instrukcja dla redaktora na ekranie startowym
      beforeDashboard: ["/cms/components/Welcome"],
    },
  },

  // Język interfejsu panelu
  i18n: {
    supportedLanguages: { pl, en },
    fallbackLanguage: "pl",
  },

  // Języki treści – te same co na stronie (i18n/routing.js)
  localization: {
    locales: [
      { code: "pl", label: "Polski" },
      { code: "en", label: "English" },
      { code: "de", label: "Deutsch" },
      { code: "ar", label: "العربية", rtl: true },
      { code: "hu", label: "Magyar" },
      { code: "es", label: "Español" },
    ],
    defaultLocale: "pl",
    fallback: true,
  },

  collections: [Trips, Posts, Media, Users],
  globals: [Homepage, Season, Company],

  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",

  // projekt jest w JS – bez generowania payload-types.ts
  typescript: { autoGenerate: false },

  // Osobny schemat "payload" – tabele CMS nie mieszają się z tabelami Prismy (blog)
  db: postgresAdapter({
    pool: { connectionString: process.env.PAYLOAD_DATABASE_URI },
    schemaName: "payload",
  }),

  sharp,

  plugins: [
    // Na Vercelu zdjęcia trafiają do Vercel Blob; lokalnie (bez tokena) – do katalogu /media
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
