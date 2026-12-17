import { routing } from "@/i18n/routing";
import { languageUrls, localizedPath, withLocale } from "@/lib/metadata";
import { STATIC_PAGES } from "@/lib/pages";
import { getAllTripPages, getPageDates } from "@/lib/cms";
import { getAllPosts } from "@/lib/blog";

export const revalidate = 86400; // 24h — bez tego sitemapa zamarza na buildzie

// Każda wersja językowa strony to osobny wpis; lastModified tylko wtedy, gdy znamy datę zmiany
// (zmyślona data uczy Google, żeby ją ignorował).
function entries(pathFor, updatedAt) {
  const languages = languageUrls(pathFor);
  return routing.locales.map((locale) => ({
    url: languages[locale],
    ...(updatedAt && { lastModified: new Date(updatedAt) }),
    alternates: { languages },
  }));
}

export default async function sitemap() {
  const [trips, posts, pageDates] = await Promise.all([getAllTripPages(), getAllPosts(), getPageDates()]);
  const keys = Object.fromEntries(Object.entries(STATIC_PAGES).map(([key, path]) => [path, key]));

  return [
    // stałe strony z i18n/routing.js; wzorce z [slug] (podstrony wycieczek) są niżej, z CMS
    ...Object.keys(routing.pathnames)
      .filter((pathKey) => !pathKey.includes("["))
      .flatMap((pathKey) => entries((l) => localizedPath(pathKey, l), pageDates[keys[pathKey]])),
    ...trips.flatMap((trip) => entries((l) => withLocale(l, trip.paths[l]), trip.updatedAt)),
    ...posts.flatMap((post) =>
      entries((l) => withLocale(l, `/blog/${post.slugs[l]}`), post.updatedAt ?? post.publishedAt),
    ),
  ];
}
