import { cache } from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

// Wszystko, co strona czyta z CMS, idzie przez ten cache – zwykłe wejścia NIE budzą bazy
// (Neon liczy czas pracy bazy). Każdy wpis w cache ma etykiety (tags), a zapis w panelu czyści
// tylko te, których dotyczy (cms/hooks/revalidate.js):
//   season, company, homepage   – ustawienia o tej nazwie
//   posts                       – blog
//   page:<klucz>                – stała strona
//   trips                       – listy, karty i adresy wycieczek;  trip:<id> – treść podstrony
//   cms                         – wszystko (np. podmiana zdjęcia)
// Dodajesz nowe zapytanie do CMS? Owiń je w cmsCache z właściwą etykietą – inaczej strona
// nie odświeży się po zapisie w panelu.
//
// Nowe wdrożenie zaczyna od pustego cache (CMS_CACHE_KEY z next.config.mjs), a w podglądzie
// wersji roboczej Next sam go pomija.
export const cmsCache = (name, tags, fn) =>
  cache((...args) =>
    unstable_cache(fn, [name, process.env.CMS_CACHE_KEY ?? ""], {
      tags: ["cms", ...(typeof tags === "function" ? tags(...args) : tags)],
      revalidate: false,
    })(...args),
  );

// Adresy botów (/wp-login.php, /.env, /index.php/blog) trafiają do app/[locale] z „językiem”
// wp-login.php – od razu 404, bez pytania bazy.
export function assertLocale(locale) {
  if (!routing.locales.includes(locale)) notFound();
}
