import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://triotravel.pl";

// Ścieżka strony w danym języku, z prefiksem języka (poza domyślnym "pl").
// "/" daje "" (strona główna bez końcowego ukośnika), np.:
//   localizedPath("/kuligi", "en") -> "/en/sleigh-rides"
//   localizedPath("/", "pl")       -> ""
export function localizedPath(pathKey, locale) {
  const path = routing.pathnames[pathKey][locale];
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean : `/${locale}${clean}`;
}

// Adres do przekierowania. Nagłówek HTTP nie przyjmuje liter spoza łaciny (np. węgierskie „ő”) –
// bez zakodowania przekierowanie kończy się błędem 500.
export function redirectPath(path) {
  const url = new URL(path, SITE_URL);
  return url.pathname + url.search + url.hash;
}

// Standardowe metadane strony: title + description z tłumaczeń i canonical.
// Użycie w page.js:
//   export const generateMetadata = createMetadata("metadata.kuligi", "/kuligi");
export function createMetadata(namespace, pathKey) {
  return async function generateMetadata({ params }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace });

    return {
      title: t("title"),
      description: t("description"),
      alternates: {
        canonical: `${SITE_URL}${localizedPath(pathKey, locale)}`,
      },
    };
  };
}
