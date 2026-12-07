import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { routing } from "@/i18n/routing";
import { lexicalToHtml } from "@/lib/richtext-html";
import { assertLocale, cmsCache } from "@/lib/cms-cache";

// Blog z CMS (/admin → Blog). Funkcje zwracają ten sam kształt danych co wcześniej (Prisma),
// więc strony bloga renderują się bez zmian. Wpis bez tłumaczenia = polski tekst i polski adres.

const payloadClient = () => getPayload({ config });
const published = { _status: { equals: "published" } };

const slugIn = (doc, locale) =>
  typeof doc.slug === "object" ? doc.slug?.[locale] || doc.slug?.[routing.defaultLocale] : doc.slug;

function toPost(doc, locale) {
  return {
    id: doc.id,
    slug: slugIn(doc, locale),
    title: doc.title,
    excerpt: doc.excerpt,
    content: lexicalToHtml(doc.content),
    coverImage: doc.coverImage?.url ?? null,
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt) : null,
    createdAt: new Date(doc.createdAt),
    updatedAt: new Date(doc.updatedAt),
    ctaTitle: doc.cta?.title,
    ctaDescription: doc.cta?.description,
    ctaPrimaryLabel: doc.cta?.primaryLabel,
    ctaSecondaryLabel: doc.cta?.secondaryLabel,
    ctaPrimaryUrl: doc.cta?.primaryUrl,
    ctaSecondaryUrl: doc.cta?.secondaryUrl,
  };
}

// adresy wpisu we wszystkich językach: { pl: "slug", en: "slug-en", ... }
export const getPostSlugs = cache(async (id) => {
  const payload = await payloadClient();
  const doc = await payload.findByID({ collection: "posts", id, locale: "all", depth: 0, select: { slug: true } });
  return Object.fromEntries(routing.locales.map((l) => [l, slugIn(doc, l)]));
});

// { post } albo { redirectSlug } (adres z innego języka) albo {}
export const resolvePost = cache(async (locale, slug, draft = false) => {
  assertLocale(locale);
  // zmyślony adres (bot, literówka) – 404 bez pytania bazy
  if (!draft && !(await getAllPosts()).some((p) => Object.values(p.slugs).includes(slug))) return {};

  const payload = await payloadClient();
  const find = (loc) =>
    payload.find({
      collection: "posts",
      locale: loc,
      depth: 1,
      limit: 1,
      draft,
      where: { and: [{ slug: { equals: slug } }, ...(draft ? [] : [published])] },
    });

  const own = (await find(locale)).docs[0];
  if (own) return { post: toPost(own, locale) };

  for (const other of routing.locales.filter((l) => l !== locale)) {
    const doc = (await find(other)).docs[0];
    if (!doc) continue;
    const target = (await getPostSlugs(doc.id))[locale];
    if (target === slug) {
      const full = await payload.findByID({ collection: "posts", id: doc.id, locale, depth: 1, draft });
      return { post: toPost(full, locale) };
    }
    return { redirectSlug: target };
  }
  return {};
});

export const getLatestPosts = cache(async (currentId, locale, limit = 3) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    locale,
    depth: 1,
    limit,
    sort: ["-publishedAt", "-createdAt"], // ta sama data -> najpierw dodany później
    where: { and: [published, { id: { not_equals: currentId } }] },
  });
  const slugs = await Promise.all(docs.map((d) => getPostSlugs(d.id)));
  return docs.map((d, i) => ({ ...toPost(d, locale), slug: slugs[i][locale] }));
});

// Karty wszystkich wpisów (bez treści) – z cache, bo lista bloga czyta ?page= z adresu, więc nie
// może być statyczna i bez tego każde wejście budziłoby bazę.
const getPostCards = cmsCache("post-cards", async (locale) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    locale,
    depth: 1,
    pagination: false,
    sort: ["-publishedAt", "-createdAt"], // ta sama data -> najpierw dodany później
    where: published,
    select: { title: true, excerpt: true, coverImage: true, publishedAt: true },
  });
  const slugs = await Promise.all(docs.map((d) => getPostSlugs(d.id)));
  return docs.map((d, i) => ({
    id: d.id,
    slug: slugs[i][locale],
    title: d.title,
    excerpt: d.excerpt,
    coverImage: d.coverImage?.url ?? null,
    publishedAt: d.publishedAt ?? null,
  }));
});

export async function getPostsPage(locale, page = 1, perPage = 6) {
  assertLocale(locale);
  const cards = await getPostCards(locale);
  return {
    posts: cards.slice((page - 1) * perPage, page * perPage),
    total: cards.length,
    totalPages: Math.max(1, Math.ceil(cards.length / perPage)),
  };
}

// wszystkie opublikowane wpisy z adresami we wszystkich językach (sitemap, generateStaticParams)
export const getAllPosts = cmsCache("all-posts", async () => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    locale: "all",
    depth: 0,
    pagination: false,
    where: published,
    select: { slug: true, updatedAt: true, publishedAt: true },
  });
  return docs.map((d) => ({
    id: d.id,
    updatedAt: d.updatedAt,
    publishedAt: d.publishedAt,
    slugs: Object.fromEntries(routing.locales.map((l) => [l, slugIn(d, l)])),
  }));
});
