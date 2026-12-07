import { cache } from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

// Dane z CMS trzymane w cache Next.js/Vercel, żeby zwykłe wejścia NIE budziły bazy (Neon liczy
// czas pracy bazy). Potrzebne tam, gdzie strona nie jest statyczna: lista bloga, 404, layout.
// Zapis w panelu czyści cache (cms/hooks/revalidate.js), nowe wdrożenie zaczyna od pustego
// (CMS_CACHE_KEY z next.config.mjs). W podglądzie wersji roboczej Next sam pomija ten cache.
export const CMS_TAG = "cms";

export const cmsCache = (name, fn) =>
  cache(unstable_cache(fn, [name, process.env.CMS_CACHE_KEY ?? ""], { tags: [CMS_TAG], revalidate: false }));

// Adresy botów (/wp-login.php, /.env, /index.php/blog) trafiają do app/[locale] z „językiem”
// wp-login.php – od razu 404, bez pytania bazy.
export function assertLocale(locale) {
  if (!routing.locales.includes(locale)) notFound();
}
