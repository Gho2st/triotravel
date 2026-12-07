import { getPayload } from "payload";
import config from "@payload-config";
import { routing } from "@/i18n/routing";
import { lexicalToHtml } from "@/lib/richtext-html";
import { assertLocale, cmsCache } from "@/lib/cms-cache";

// Blog z CMS (/admin → Blog). Wpis bez tłumaczenia = polski tekst i polski adres.
// Zapytania idą przez cache (lib/cms-cache.js), daty są tekstem ISO.

const payloadClient = () => getPayload({ config });
const published = { _status: { equals: "published" } };
const newestFirst = ["-publishedAt", "-createdAt"]; // ta sama data -> najpierw dodany później

const slugsOf = (doc) =>
  Object.fromEntries(routing.locales.map((l) => [l, doc.slug?.[l] || doc.slug?.[routing.defaultLocale]]));

function toPost(doc) {
  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: lexicalToHtml(doc.content),
    coverImage: doc.coverImage?.url ?? null,
    publishedAt: doc.publishedAt ?? null,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    ctaTitle: doc.cta?.title,
    ctaDescription: doc.cta?.description,
    ctaPrimaryLabel: doc.cta?.primaryLabel,
    ctaSecondaryLabel: doc.cta?.secondaryLabel,
    ctaPrimaryUrl: doc.cta?.primaryUrl,
    ctaSecondaryUrl: doc.cta?.secondaryUrl,
  };
}

// wszystkie opublikowane wpisy z adresami we wszystkich językach (sitemap, generateStaticParams)
export const getAllPosts = cmsCache("all-posts", ["posts"], async () => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    locale: "all",
    depth: 0,
    pagination: false,
    where: published,
    select: { slug: true, updatedAt: true, publishedAt: true },
  });
  return docs.map((d) => ({ id: d.id, updatedAt: d.updatedAt, publishedAt: d.publishedAt, slugs: slugsOf(d) }));
});

// karty wpisów (bez treści) – lista bloga i "Najnowsze wpisy"
const getPostCards = cmsCache("post-cards", ["posts"], async (locale) => {
  const payload = await payloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    locale,
    depth: 1,
    pagination: false,
    sort: newestFirst,
    where: published,
    select: { title: true, excerpt: true, coverImage: true, publishedAt: true, createdAt: true, slug: true },
  });
  return docs.map((d) => ({
    id: d.id,
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt,
    coverImage: d.coverImage?.url ?? null,
    publishedAt: d.publishedAt ?? null,
    createdAt: d.createdAt,
  }));
});

const loadPost = cmsCache("post", ["posts"], async (locale, id) => {
  const payload = await payloadClient();
  const doc = await payload.findByID({ collection: "posts", id, locale, depth: 1, disableErrors: true });
  return doc && toPost(doc);
});

// Podgląd z panelu: wersja robocza pod adresem w tym języku (albo polskim, gdy jeszcze nie ma)
async function findDraftPost(locale, slug) {
  const payload = await payloadClient();
  for (const l of [locale, routing.defaultLocale]) {
    const { docs } = await payload.find({
      collection: "posts",
      locale: l,
      depth: 0,
      limit: 1,
      draft: true,
      where: { slug: { equals: slug } },
      select: { slug: true },
    });
    if (docs[0]) return toPost(await payload.findByID({ collection: "posts", id: docs[0].id, locale, depth: 1, draft: true }));
  }
  return null;
}

// { post } albo { redirectSlug } (adres z innego języka) albo {}
export async function resolvePost(locale, slug, draft = false) {
  assertLocale(locale);
  if (draft) {
    const post = await findDraftPost(locale, slug);
    if (post) return { post };
  }
  const all = await getAllPosts();
  const own = all.find((p) => p.slugs[locale] === slug);
  if (own) return { post: await loadPost(locale, own.id) };

  const other = all.find((p) => Object.values(p.slugs).includes(slug));
  return other ? { redirectSlug: other.slugs[locale] } : {};
}

// adresy wpisu we wszystkich językach: { pl: "slug", en: "slug-en", ... }
export async function getPostSlugs(id) {
  const known = (await getAllPosts()).find((p) => p.id === id);
  if (known) return known.slugs;
  // podgląd nieopublikowanego wpisu
  const payload = await payloadClient();
  return slugsOf(
    await payload.findByID({ collection: "posts", id, locale: "all", depth: 0, draft: true, select: { slug: true } }),
  );
}

export async function getLatestPosts(currentId, locale, limit = 3) {
  return (await getPostCards(locale)).filter((p) => p.id !== currentId).slice(0, limit);
}

export async function getPostsPage(locale, page = 1, perPage = 6) {
  assertLocale(locale);
  const cards = await getPostCards(locale);
  return {
    posts: cards.slice((page - 1) * perPage, page * perPage),
    total: cards.length,
    totalPages: Math.max(1, Math.ceil(cards.length / perPage)),
  };
}
