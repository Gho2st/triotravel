import { prisma } from "@/lib/prisma";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/lib/metadata";
import { getAllTripPages } from "@/lib/cms";

const baseUrl = `https://${process.env.SITE_DOMAIN}`;

export const revalidate = 86400; // 24h — bez tego sitemapa zamarza na buildzie

export default async function sitemap() {
  const posts = await prisma.post.findMany({
    where: {
      status: "published",
    },
    include: { translations: true },
    orderBy: { publishedAt: "desc" },
  });

  const postUrl = (locale, slug) =>
    locale === routing.defaultLocale
      ? `${baseUrl}/blog/${slug}`
      : `${baseUrl}/${locale}/blog/${slug}`;

  const blogPostEntries = posts.flatMap((post) => {
    // tylko locale, które faktycznie obsługujemy w routingu
    const valid = post.translations.filter((t) =>
      routing.locales.includes(t.locale),
    );
    if (valid.length === 0) return [];

    const fallback =
      valid.find((t) => t.locale === routing.defaultLocale) ?? valid[0];

    const languages = {};
    valid.forEach((t) => {
      languages[t.locale] = postUrl(t.locale, t.slug);
    });
    languages["x-default"] = postUrl(fallback.locale, fallback.slug);

    // każde tłumaczenie = osobny URL w sitemapie
    return valid.map((t) => ({
      url: postUrl(t.locale, t.slug),
      lastModified:
        t.updatedAt ?? post.updatedAt ?? post.publishedAt ?? new Date(),
      alternates: { languages },
    }));
  });

  // Strony statyczne – generowane z i18n/routing.js (każda ścieżka we wszystkich językach);
  // wzorce z [slug] (np. podstrony wycieczek) są dodawane niżej z CMS
  const pageEntries = Object.keys(routing.pathnames)
    .filter((pathKey) => !pathKey.includes("["))
    .map((pathKey) => {
      const languages = {
        "x-default": `${baseUrl}${localizedPath(pathKey, routing.defaultLocale)}`,
      };
      routing.locales.forEach((locale) => {
        languages[locale] = `${baseUrl}${localizedPath(pathKey, locale)}`;
      });

      return {
        url: languages[routing.defaultLocale],
        lastModified: new Date(),
        alternates: { languages },
      };
    });

  // Podstrony wycieczek z CMS
  const withLocale = (locale, path) =>
    locale === routing.defaultLocale ? path : `/${locale}${path}`;
  const tripEntries = (await getAllTripPages()).map((trip) => {
    const languages = { "x-default": `${baseUrl}${trip.paths[routing.defaultLocale]}` };
    routing.locales.forEach((locale) => {
      languages[locale] = `${baseUrl}${withLocale(locale, trip.paths[locale])}`;
    });
    return {
      url: languages[routing.defaultLocale],
      lastModified: trip.updatedAt ? new Date(trip.updatedAt) : new Date(),
      alternates: { languages },
    };
  });

  return [...pageEntries, ...tripEntries, ...blogPostEntries];
}
