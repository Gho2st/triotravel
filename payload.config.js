import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { pl } from "@payloadcms/translations/languages/pl";
import { en } from "@payloadcms/translations/languages/en";

import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Trips } from "./cms/collections/Trips";
import { Posts } from "./cms/collections/Posts";
import { Pages } from "./cms/collections/Pages";
import { Documents } from "./cms/collections/Documents";
import { Season } from "./cms/globals/Season";
import { Homepage } from "./cms/globals/Homepage";
import { Company } from "./cms/globals/Company";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  // Panel CMS pod /admin (stary adres /cms przekierowuje – next.config.mjs)
  routes: { admin: "/admin" },

  admin: {
    user: Users.slug,
    // bez obrazków do udostępniania: link do panelu wysłany na Messengerze kazał Facebookowi co chwilę
    // pobierać /api/og, a to budziło bazę
    meta: { titleSuffix: " – TrioTravel CMS", defaultOGImageType: "off" },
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
    translations: { pl: { general: { trash: "Kosz" } } }, // Payload: „Śmieci”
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

  collections: [Trips, Pages, Posts, Media, Documents, Users],
  globals: [Homepage, Season, Company],

  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",

  // projekt jest w JS – bez generowania payload-types.ts
  typescript: { autoGenerate: false },

  // Adres strony (linki w mailach, np. reset hasła). Ustawiany tylko na Vercelu –
  // lokalnie pusty, żeby logowanie do panelu na localhost działało.
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || "",

  // Osobny schemat "payload" (stare tabele bloga w tej samej bazie zostają nietknięte).
  // Lokalnie tabele tworzą się same; na produkcji – migracjami z katalogu /migrations
  // (npm run payload -- migrate, uruchamiane w vercel-build).
  db: postgresAdapter({
    pool: { connectionString: process.env.PAYLOAD_DATABASE_URI },
    schemaName: "payload",
    migrationDir: path.resolve(dirname, "migrations"),
    // BEZPIECZNIK: automatyczne zmiany tabel (tryb dev) tylko na bazie lokalnej.
    // Baza produkcyjna (Neon) zmienia się wyłącznie przez migracje – nawet gdy ktoś
    // uruchomi `npm run dev` z jej adresem.
    push:
      process.env.NODE_ENV !== "production" &&
      /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.PAYLOAD_DATABASE_URI ?? ""),
  }),

  // Maile z panelu (reset hasła) – ta sama skrzynka co formularz kontaktowy
  ...(process.env.NODEMAILER_EMAIL &&
    process.env.NODEMAILER_PW && {
      email: nodemailerAdapter({
        defaultFromAddress: process.env.NODEMAILER_EMAIL,
        defaultFromName: "TrioTravel – panel",
        transportOptions: {
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: { user: process.env.NODEMAILER_EMAIL, pass: process.env.NODEMAILER_PW },
        },
      }),
    }),

  sharp,

  plugins: [
    // Na Vercelu zdjęcia trafiają do Vercel Blob; lokalnie (bez tokena) – do katalogu /media
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        // zdjęcia publiczne – serwowane prosto z CDN Vercel Blob, bez pośrednictwa serwera
        media: { disablePayloadAccessControl: true },
        documents: { disablePayloadAccessControl: true },
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // wgrywanie prosto z przeglądarki do Blob – omija limit 4,5 MB na żądanie na Vercelu
      clientUploads: true,
    }),
  ],
});
