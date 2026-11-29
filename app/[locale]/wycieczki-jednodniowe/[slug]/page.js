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
import {
  TRIP_PATH,
  getAllTripPages,
  getSeason,
  getTripPaths,
  resolveTrip,
} from "@/lib/cms";

// Podstrona wycieczki – cała treść z CMS (/cms → Wycieczki → zakładka „Podstrona”).
// Nowe wycieczki dodane w CMS działają od razu (dynamicParams).

export const dynamicParams = true;

const withLocale = (locale, path) =>
  locale === routing.defaultLocale ? path : `/${locale}${path}`;

export async function generateStaticParams() {
  const pages = await getAllTripPages();
  return pages.flatMap((p) =>
    routing.locales.map((locale) => ({ locale, slug: p.slugs[locale] })),
  );
}

async function loadTrip(params) {
  const { locale, slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  // podgląd z panelu CMS (przycisk „Podgląd”) – pokazuje też niepublikowane zmiany
  const { isEnabled: draft } = await draftMode();
  return { locale, slug, draft, ...(await resolveTrip(locale, slug, draft)) };
}

export async function generateMetadata({ params }) {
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
    alternates: {
      canonical: languages[locale],
      languages,
    },
  };
}

export default async function TripPage({ params }) {
  const { locale, slug, draft, trip, redirectTo } = await loadTrip(params);
  setRequestLocale(locale);

  // adres z innego języka lub stary link -> właściwy adres w tym języku
  if (redirectTo) permanentRedirect(withLocale(locale, redirectTo));
  if (!trip) notFound();

  const season = await getSeason(locale);
  const hero = (season.isWinter && trip.imageWinter) || trip.imageSummer;
  const gallery = (trip.gallery ?? []).filter((m) => m?.url);
  const here = withLocale(locale, `${routing.pathnames[TRIP_PATH][locale].replace("[slug]", slug)}`);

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

      {!trip.hideHero && hero?.url && (
        <div className="flex md:w-3/4 mx-auto justify-center md:mt-16 h-[700px] ">
          <Image
            src={hero.url}
            width={500}
            height={500}
            layout="responsive"
            className="object-cover"
            alt={hero.alt ?? trip.title}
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

      {gallery.length > 0 && (
        <Gallery images={gallery.map((m) => ({ url: m.url, alt: m.alt }))} />
      )}
      {trip.showCta && <CtaLink />}
    </>
  );
}
