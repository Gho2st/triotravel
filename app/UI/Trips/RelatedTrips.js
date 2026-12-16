import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import SectionTitle from "@/app/UI/SectionTitle";
import { getSleighCards, getTripsPageArticles, tripPath } from "@/lib/cms";

// „Zobacz też” – trzy kolejne pozycje z aktualnej listy wycieczek (lato/zima);
// przy kuligach najpierw pozostałe kuligi
export default async function RelatedTrips({ trip, kind, locale }) {
  const t = await getTranslations({ locale, namespace: "trip" });
  const [{ articles }, sleighs] = await Promise.all([
    getTripsPageArticles(locale),
    kind === "sleigh" ? getSleighCards(locale) : [],
  ]);
  const path = tripPath(trip, locale);
  const here = articles.findIndex((a) => a.link === path);
  const list = [...sleighs, ...articles.slice(here + 1), ...articles.slice(0, Math.max(here, 0))]
    // kulig bywa też na liście wycieczek – każda pozycja tylko raz
    .filter((a, i, all) => a.image && a.link !== path && all.findIndex((b) => b.link === a.link) === i)
    .slice(0, 3);
  if (list.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <SectionTitle className="mb-8">{t("related")}</SectionTitle>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <li key={a.link} className="sm:last:odd:hidden lg:last:odd:block">
            <Link
              href={a.link}
              className="group flex h-full items-center gap-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:shadow-lg sm:flex-col sm:items-stretch sm:gap-0"
            >
              <span className="relative block h-24 w-28 shrink-0 overflow-hidden bg-slate-200 sm:aspect-[16/10] sm:h-auto sm:w-full">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 112px, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="pe-4 font-semibold leading-snug text-slate-900 group-hover:text-customBlue sm:p-5">
                {a.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
