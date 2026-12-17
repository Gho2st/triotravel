import { notFound, permanentRedirect } from "next/navigation";
import { draftMode } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Gallery from "@/app/UI/Gallery";
import CtaLink from "@/app/UI/CtaLink";
import JsonLd from "@/app/UI/JsonLd";
import SectionTitle from "@/app/UI/SectionTitle";
import TripBlocks, { BLOCK_STACK } from "@/app/UI/Trips/TripBlocks";
import TripHero, { BookingBar } from "@/app/UI/Trips/TripHero";
import RelatedTrips from "@/app/UI/Trips/RelatedTrips";
import FormattedText from "@/app/UI/Trips/FormattedText";
import { localizedPath, pageMetadata, redirectPath, withLocale } from "@/lib/metadata";
import { hasText } from "@/lib/richtext";
import { breadcrumbs } from "@/lib/structured-data";
import { tripFacts } from "@/lib/trip-facts";
import { PAGE_PATHS, getAllTripPages, getCompany, getIsWinter, getTripPaths, resolveTrip } from "@/lib/cms";

// Wspólny szablon podstrony z CMS (/admin → Wycieczki → zakładka „Podstrona”) –
// dla wycieczek (/wycieczki-jednodniowe/[slug]) i kuligów (/kuligi/[slug]).

// zdjęcie na górze podstrony (i w podglądzie linku), wg sezonu
const heroImage = (trip, isWinter) => trip.heroImage || (isWinter && trip.imageWinter) || trip.imageSummer;

// link z YouTube (watch?v=, youtu.be/, /embed/) -> adres odtwarzacza
export function youtubeEmbed(url = "") {
  const id = url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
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
    const image = heroImage(trip, await getIsWinter());
    return pageMetadata({
      locale,
      pathFor: (l) => withLocale(l, paths[l]),
      title: trip.metaTitle || trip.heading || trip.title,
      description: trip.metaDescription || trip.excerpt,
      image: image?.url,
    });
  }

  async function Page({ params }) {
    const { locale, slug, draft, trip, redirectTo } = await loadTrip(params);
    setRequestLocale(locale);

    // adres z innego języka lub stary link -> właściwy adres w tym języku
    if (redirectTo) permanentRedirect(redirectPath(withLocale(locale, redirectTo)));
    if (!trip) notFound();

    const [isWinter, company, nav] = await Promise.all([
      getIsWinter(),
      getCompany(locale),
      getTranslations({ locale, namespace: "nav.links" }),
    ]);
    const image = heroImage(trip, isWinter);
    const video = trip.heroVideo ? youtubeEmbed(trip.heroVideo) : null;
    const facts = tripFacts(trip.layout);
    const gallery = (trip.gallery ?? []).filter((m) => m?.url);
    const here = withLocale(locale, routing.pathnames[PAGE_PATHS[kind]][locale].replace("[slug]", slug));

    const [listName, listPath] = kind === "sleigh" ? ["link2", "/kuligi"] : ["link1", "/wycieczki-jednodniowe"];

    return (
      <>
        <JsonLd
          data={breadcrumbs([
            { name: nav(listName), path: localizedPath(listPath, locale) },
            { name: trip.heading || trip.title, path: here },
          ])}
        />
        {draft && (
          <div className="sticky top-0 z-50 bg-amber-400 text-black text-center text-sm py-2 px-4">
            Podgląd z panelu CMS – widzisz wersję roboczą, której klienci jeszcze nie widzą.{" "}
            <a className="underline font-semibold" href={`/api/preview?exit=1&path=${encodeURIComponent(here)}`}>
              Zakończ podgląd
            </a>
          </div>
        )}
        <TripHero trip={trip} kind={kind} image={image} video={video} facts={facts} phone={company.phone} />

        {/* osobny kontener: pasek rezerwacji (na dole) pokazuje się dopiero za górną częścią strony */}
        <div>
          <div className={`mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 ${BLOCK_STACK}`}>
            {(trip.intro?.heading || hasText(trip.intro?.text)) && (
              <div className="mx-auto max-w-3xl">
                {trip.intro.heading && <SectionTitle>{trip.intro.heading}</SectionTitle>}
                {hasText(trip.intro.text) && (
                  <p className="mt-6 leading-relaxed text-slate-700 md:text-lg">
                    <FormattedText text={trip.intro.text} />
                  </p>
                )}
              </div>
            )}
            <TripBlocks blocks={trip.layout ?? []} />
          </div>

          {gallery.length > 0 && <Gallery images={gallery.map((m) => ({ url: m.url, alt: m.alt }))} />}
          <RelatedTrips trip={trip} kind={kind} locale={locale} />
          {trip.showCta && <CtaLink phone={facts.phoneOnly ? company.phone : null} />}
          <BookingBar facts={facts} phone={company.phone} />
        </div>
      </>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
