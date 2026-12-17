import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { imageVariant } from "@/lib/images";

export const SITE_URL = "https://triotravel.pl";
const SITE_NAME = "TrioTravel";
const DEFAULT_IMAGE = `${SITE_URL}/opengraph-image.png`;
const OG_LOCALES = { pl: "pl_PL", en: "en_GB", de: "de_DE", ar: "ar_AR", hu: "hu_HU", es: "es_ES" };

// Ścieżka z prefiksem języka (poza domyślnym "pl")
export const withLocale = (locale, path) => (locale === routing.defaultLocale ? path : `/${locale}${path}`);

// Ścieżka strony w danym języku, z prefiksem języka.
// "/" daje "" (strona główna bez końcowego ukośnika), np.:
//   localizedPath("/kuligi", "en") -> "/en/sleigh-rides"
//   localizedPath("/", "pl")       -> ""
export function localizedPath(pathKey, locale) {
  const path = routing.pathnames[pathKey][locale];
  return withLocale(locale, path === "/" ? "" : path);
}

// Pełny adres; litery spoza ASCII (np. węgierskie) są zakodowane, jak wymaga Google
export const absoluteUrl = (path) => new URL(path || "/", SITE_URL).href.replace(/\/$/, "");

// Adres do przekierowania. Nagłówek HTTP nie przyjmuje liter spoza łaciny (np. węgierskie „ő”) –
// bez zakodowania przekierowanie kończy się błędem 500.
export function redirectPath(path) {
  const url = new URL(path, SITE_URL);
  return url.pathname + url.search + url.hash;
}

// Adresy tej samej strony we wszystkich językach (hreflang); pathFor(locale) -> ścieżka z prefiksem
export function languageUrls(pathFor) {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(pathFor(l))]));
  return { ...languages, "x-default": languages[routing.defaultLocale] };
}

// Metadane strony: tytuł i opis dla Google, adresy w innych językach oraz podgląd linku
// na Facebooku/WhatsAppie (image – zdjęcie z CMS; brak = ogólna grafika firmy).
export function pageMetadata({ locale, pathFor, title, description, image, type = "website" }) {
  const languages = languageUrls(pathFor);
  const images = [image ? imageVariant(image, 1200) : DEFAULT_IMAGE];
  return {
    title,
    description,
    alternates: { canonical: languages[locale], languages },
    openGraph: { type, url: languages[locale], siteName: SITE_NAME, locale: OG_LOCALES[locale], title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// Standardowe metadane strony z tłumaczeń (messages). Użycie w page.js:
//   export const generateMetadata = createMetadata("metadata.kontakt", "/kontakt");
export function createMetadata(namespace, pathKey) {
  return async function generateMetadata({ params }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace });
    return pageMetadata({
      locale,
      pathFor: (l) => localizedPath(pathKey, l),
      title: t("title"),
      description: t("description"),
    });
  };
}
