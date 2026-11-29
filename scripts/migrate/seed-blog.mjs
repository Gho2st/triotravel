// MIGRACJA (jednorazowa): wpisy bloga ze starego systemu (Prisma: "Post" + post_translations)
// do CMS (kolekcja "Wpisy"). Stara baza jest tylko odczytywana (transakcja read-only).
//
// Uruchomienie:  npm run payload -- run scripts/migrate/seed-blog.mjs
// Źródło: BLOG_SOURCE_DATABASE_URL albo DATABASE_URL_UNPOOLED z .env (stara baza bloga).
// Można puszczać wielokrotnie – wpisy rozpoznawane po starym id (legacyId).
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { getPayload } from "payload";
import config from "../../payload.config.js";
import { htmlToLexical } from "../../lib/richtext-html.js";

const ROOT = process.cwd();
// nowy obiekt przy każdym wywołaniu – wtyczka Blob trzyma w nim wgrywany plik, wspólny obiekt blokował kolejne wysyłki
const ctx = () => ({ skipRevalidate: true, skipTranslate: true });

const env = Object.fromEntries(
  fs.readFileSync(path.join(ROOT, ".env"), "utf8").split("\n").filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, "")]; }),
);
const source = new pg.Client({
  connectionString: process.env.BLOG_SOURCE_DATABASE_URL || env.DATABASE_URL_UNPOOLED,
});
await source.connect();
await source.query("SET default_transaction_read_only = on");
const posts = (await source.query(`select * from "Post" order by id`)).rows;
const translations = (await source.query(`select * from post_translations order by "postId", locale`)).rows;
await source.end();

const payload = await getPayload({ config });

// okładka: "https://triotravel.pl/morskie-oko/morskie-oko.webp" -> plik z /public, wgrany raz
async function cover(url, alt) {
  if (!url) return null;
  const src = url.replace(/^https?:\/\/[^/]+/, "");
  const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0 });
  if (found.docs[0]) return found.docs[0].id;
  const filePath = path.join(ROOT, "public", src);
  if (!fs.existsSync(filePath)) {
    console.warn(`  ! brak pliku okładki ${src} – pomijam`);
    return null;
  }
  const doc = await payload.create({ collection: "media", data: { alt, sourcePath: src }, filePath, locale: "pl", context: ctx() });
  return doc.id;
}

const fields = (t) => ({
  title: t.title,
  slug: t.slug,
  excerpt: t.excerpt ?? "",
  content: htmlToLexical(t.content),
  cta: {
    title: t.ctaTitle ?? "",
    description: t.ctaDescription ?? "",
    primaryLabel: t.ctaPrimaryLabel ?? "",
    secondaryLabel: t.ctaSecondaryLabel ?? "",
  },
});

for (const post of posts) {
  const tr = translations.filter((t) => t.postId === post.id);
  const pl = tr.find((t) => t.locale === "pl") ?? tr[0];
  const base = {
    ...fields(pl),
    cta: { ...fields(pl).cta, primaryUrl: post.ctaPrimaryUrl ?? "", secondaryUrl: post.ctaSecondaryUrl ?? "" },
    coverImage: await cover(post.coverImage, pl.title),
    publishedAt: (post.publishedAt ?? post.createdAt)?.toISOString?.() ?? null,
    legacyId: post.id,
    _status: post.status === "published" ? "published" : "draft",
  };

  const existing = await payload.find({ collection: "posts", where: { legacyId: { equals: post.id } }, limit: 1, depth: 0, draft: true });
  const doc = existing.docs[0]
    ? await payload.update({ collection: "posts", id: existing.docs[0].id, data: base, locale: "pl", context: ctx() })
    : await payload.create({ collection: "posts", data: base, locale: "pl", context: ctx() });

  for (const t of tr.filter((t) => t !== pl)) {
    const f = fields(t);
    await payload.update({
      collection: "posts",
      id: doc.id,
      locale: t.locale,
      data: { ...f, cta: { ...f.cta, primaryUrl: base.cta.primaryUrl, secondaryUrl: base.cta.secondaryUrl }, _status: base._status },
      context: ctx(),
    });
  }
  console.log(`✓ ${pl.title} (${tr.map((t) => t.locale).join(", ")})`);
}
console.log(`\nGotowe: ${posts.length} wpisów`);
process.exit(0);
