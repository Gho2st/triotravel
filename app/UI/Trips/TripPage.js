import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { draftMode } from "next/headers";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import Gallery from "@/app/UI/Slider";
import CtaLink from "@/app/UI/CtaLink";
import TripBlocks from "@/app/UI/Trips/TripBlocks";
import FormattedText from "@/app/UI/Trips/FormattedText";
import { SITE_URL } from "@/lib/metadata";
import { hasText } from "@/lib/richtext";
import { PAGE_PATHS, getAllTripPages, getSeason, getTripPaths, resolveTrip } from "@/lib/cms";

// Wspólny szablon podstrony z CMS (/admin → Wycieczki → zakładka „Podstrona”) –
// dla wycieczek (/wycieczki-jednodniowe/[slug]) i kuligów (/kuligi/[slug]).

const withLocale = (locale, path) =>
  locale === routing.defaultLocale ? path : `/${locale}${path}`;

// link z YouTube (watch?v=, youtu.be/, /embed/) -> adres odtwarzacza
export function youtubeEmbed(url = "") {
  if (url.includes("/embed/")) return url;
  const id = url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
}

export function createTripRoute(kind) {
  async function loadTrip(params) {
    const { locale, slug: rawSlug } = await params;
    const slug = decodeURIComponent(rawSlug);
    // podgląd z panelu CMS (przycisk „Podgląd”) – pokazuje też niepublikowane zmiany
    const { isEnabled: draft } = await draftMode();
    return { locale, slug, draft, ...(await resolveTrip(locale, slug, draft, kind)) };
  }

  async function generateStaticParams() {
    const pages = await getAllTripPages(kind);
    return pages.flatMap((p) => routing.locales.map((locale) => ({ locale, slug: p.slugs[locale] })));
  }

  async function generateMetadata({ params }) {
    const { locale, trip } = await loadTrip(params);
    if (!trip) return {};

    const paths = await getTripPaths(trip.id);
    const languages = Object.fromEntries(
      routing.locales.map((l) => [l, `${SITE_URL}${withLocale(l, paths[l])}`]),
    );
    languages["x-default"] = languages[routing.defaultLocale];

    return {
      title: trip.metaTitle || trip.heading || trip.title,
      description: trip.metaDescription || trip.excerpt,
      alternates: { canonical: languages[locale], languages },
    };
  }

  async function Page({ params }) {
    const { locale, slug, draft, trip, redirectTo } = await loadTrip(params);
    setRequestLocale(locale);

    // adres z innego języka lub stary link -> właściwy adres w tym języku
    if (redirectTo) permanentRedirect(withLocale(locale, redirectTo));
    if (!trip) notFound();

    const season = await getSeason(locale);
    const image = trip.heroImage || (season.isWinter && trip.imageWinter) || trip.imageSummer;
    const video = trip.heroVideo ? youtubeEmbed(trip.heroVideo) : null;
    const gallery = (trip.gallery ?? []).filter((m) => m?.url);
    const here = withLocale(locale, routing.pathnames[PAGE_PATHS[kind]][locale].replace("[slug]", slug));

    return (
      <>
        {draft && (
          <div className="sticky top-0 z-50 bg-amber-400 text-black text-center text-sm py-2 px-4">
            Podgląd z panelu CMS – widzisz wersję roboczą, której klienci jeszcze nie widzą.{" "}
            <a className="underline font-semibold" href={`/api/preview?exit=1&path=${encodeURIComponent(here)}`}>
              Zakończ podgląd
            </a>
          </div>
        )}
        <Header text={trip.heading || trip.title} />

        {!trip.hideHero && video && (
          <div className="flex md:w-3/4 mx-auto justify-center md:mt-16">
            <div className="relative w-full aspect-[16/9]">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={video}
                allowFullScreen
                title={trip.heading || trip.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              ></iframe>
            </div>
          </div>
        )}
        {!trip.hideHero && !video && image?.url && (
          <div className="flex md:w-3/4 mx-auto justify-center md:mt-16 h-[700px] ">
            <Image
              src={image.url}
              width={500}
              height={500}
              layout="responsive"
              className="object-cover"
              alt={image.alt ?? trip.title}
            />
          </div>
        )}

        <section className="px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
          {trip.intro?.heading && <LineHeader text={trip.intro.heading} />}
          {hasText(trip.intro?.text) && (
            <p className="mt-10 md:mt-16 text-center md:w-3/4 mx-auto xl:text-xl">
              <FormattedText text={trip.intro.text} />
            </p>
          )}
          <TripBlocks blocks={trip.layout ?? []} />
        </section>

        {gallery.length > 0 && <Gallery images={gallery.map((m) => ({ url: m.url, alt: m.alt }))} />}
        {trip.showCta && <CtaLink />}
      </>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
