import Image from "next/image";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import Header from "@/app/UI/Header";
import CtaLink from "@/app/UI/CtaLink";
import PageBlocks from "./PageBlocks";
import { getPage, getSeason } from "@/lib/cms";
import { SITE_URL, localizedPath } from "@/lib/metadata";
import { STATIC_PAGES } from "@/lib/pages";

// Wspólny szablon stałych stron z CMS (/admin → Strony). Użycie w app/[locale]/.../page.js:
//   const { generateMetadata, Page } = createCmsPage("transport");
//   export { generateMetadata }; export default Page;
export function createCmsPage(key) {
  const pathKey = STATIC_PAGES[key];

  async function load(params) {
    const { locale } = await params;
    const { isEnabled: draft } = await draftMode();
    return { locale, draft, page: await getPage(locale, key, draft) };
  }

  async function generateMetadata({ params }) {
    const { locale, page } = await load(params);
    if (!page) return {};
    return {
      title: page.metaTitle || page.heading,
      description: page.metaDescription,
      alternates: { canonical: `${SITE_URL}${localizedPath(pathKey, locale)}` },
    };
  }

  async function Page({ params }) {
    const { locale, draft, page } = await load(params);
    setRequestLocale(locale);
    if (!page) notFound();

    const hero = page.heroStyle !== "none" && page.heroImage?.url ? page.heroImage : null;
    const season = await getSeason(locale);
    const winter = Boolean(season.isWinter && page.winterHeading);

    return (
      <>
        {draft && (
          <div className="sticky top-0 z-50 bg-amber-400 text-black text-center text-sm py-2 px-4">
            Podgląd z panelu CMS – widzisz wersję roboczą, której klienci jeszcze nie widzą.{" "}
            <a
              className="underline font-semibold"
              href={`/api/preview?exit=1&path=${encodeURIComponent(localizedPath(pathKey, locale) || "/")}`}
            >
              Zakończ podgląd
            </a>
          </div>
        )}
        {winter ? (
          <section>
            <div className="px-6 bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 text-white py-10 xl:py-20 text-center">
              <h1 className="text-3xl md:text-5xl 2xl:text-6xl font-bold">{page.winterHeading}</h1>
              {page.winterText && <p className="text-lg md:text-2xl mt-4 opacity-90">{page.winterText}</p>}
            </div>
          </section>
        ) : (
          <Header text={page.heading} />
        )}

        {hero && page.heroStyle === "tall" && (
          <div className="flex md:w-3/4 mx-auto justify-center md:mt-16 h-[700px]">
            <Image
              src={hero.url}
              width={500}
              height={500}
              layout="responsive"
              className="object-cover"
              alt={hero.alt ?? ""}
            />
          </div>
        )}
        {hero && page.heroStyle === "wide" && (
          <div className="relative h-136 w-full">
            <Image className="object-cover" src={hero.url} fill alt={hero.alt ?? ""} />
          </div>
        )}
        {hero && (page.heroStyle ?? "narrow") === "narrow" && (
          <div className="md:w-2/5 mx-auto">
            <Image src={hero.url} width={500} height={500} layout="responsive" alt={hero.alt ?? ""} />
          </div>
        )}

        <PageBlocks blocks={page.layout ?? []} locale={locale} />
        {page.showCta && <CtaLink />}
      </>
    );
  }

  return { generateMetadata, Page };
}
