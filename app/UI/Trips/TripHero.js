import Image from "next/image";
import { useTranslations } from "next-intl";
import { CalendarDays, ChevronRight, Clock, Phone, Ticket } from "lucide-react";
import { Link } from "@/i18n/routing";
import { phoneDigits } from "@/cms/globals/Company";
import { DAYS } from "@/lib/trip-facts";
import TripVideo from "./TripVideo";

const PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-customRed px-6 py-3.5 text-center font-semibold text-white transition hover:bg-[#a80a1c]";
const SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-customBlue ring-1 ring-slate-300 transition hover:ring-[#005588]";

// Przyciski rezerwacji. Wycieczki „tylko telefonicznie” (sekcja „Dni wyjazdów”) mają sam telefon.
function BookingButtons({ phone, phoneOnly, compact = false }) {
  const t = useTranslations("trip");
  const cta = useTranslations("cta.trips");
  const tel = phone && `tel:${phoneDigits(phone)}`;
  const size = compact ? " !px-4 !py-3 text-sm" : "";

  if (phoneOnly && tel) {
    return (
      <a href={tel} className={PRIMARY + size}>
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        {compact ? t("call") : <span>{t("call")}: <bdi dir="ltr" className="inline-block whitespace-nowrap">{phone}</bdi></span>}
      </a>
    );
  }
  return (
    <>
      <Link href="/rezerwacje" className={PRIMARY + size}>
        {cta("button")}
      </Link>
      {!compact && tel && (
        <a href={tel} className={SECONDARY}>
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <bdi dir="ltr" className="whitespace-nowrap">{phone}</bdi>
        </a>
      )}
    </>
  );
}

const usePrice = (price) => {
  const t = useTranslations("trip");
  return price && (price.from ? t("from", { price: price.value }) : price.value);
};

function Facts({ facts }) {
  const t = useTranslations("trip");
  const shortDays = useTranslations("triptime").raw("days");
  const price = usePrice(facts.price);
  const rows = [
    price && [Ticket, facts.price.label, price],
    facts.days && [
      CalendarDays,
      t("days"),
      facts.days.length === DAYS.length ? t("daily") : facts.days.map((d) => shortDays[DAYS.indexOf(d)]).join(", "),
    ],
    facts.departure && [Clock, t("departure"), <bdi key="d" dir="ltr">{facts.departure}</bdi>],
  ].filter(Boolean);
  if (rows.length === 0) return null;
  return (
    <dl className="mt-7 flex flex-col gap-x-8 gap-y-4 sm:flex-row sm:flex-wrap">
      {rows.map(([Icon, label, value]) => (
        <div key={label} className="flex items-start gap-3">
          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-customRed" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="text-lg font-semibold leading-snug text-slate-900">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

// Góra podstrony wycieczki / kuligu: tytuł, cena, dni, przyciski + zdjęcie albo film
export default function TripHero({ trip, kind, image, video, facts, phone }) {
  const nav = useTranslations("nav.links");
  const title = trip.heading || trip.title;
  const media = !trip.hideHero && (video || image?.url);
  return (
    <header className="bg-gradient-to-b from-slate-100 to-white">
      <div
        className={`mx-auto max-w-7xl lg:px-10 lg:py-14 ${media ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : ""}`}
      >
        {media && (
          <div
            className={`relative w-full overflow-hidden bg-slate-200 lg:order-2 lg:col-span-7 lg:rounded-3xl lg:shadow-xl ${
              video ? "aspect-video" : "aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3]"
            }`}
          >
            {video ? (
              <TripVideo src={video} poster={image} title={title} />
            ) : (
              <Image
                src={image.url}
                alt={image.alt ?? title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            )}
          </div>
        )}
        <div className={`px-6 py-8 md:px-10 lg:order-1 lg:px-0 lg:py-0 ${media ? "lg:col-span-5" : "max-w-3xl"}`}>
          <Link
            href={kind === "sleigh" ? "/kuligi" : "/wycieczki-jednodniowe"}
            className="inline-flex items-center gap-1 text-sm font-medium text-customBlue hover:underline"
          >
            <ChevronRight className="h-4 w-4 rotate-180 rtl:rotate-0" aria-hidden="true" />
            {nav(kind === "sleigh" ? "link2" : "link1")}
          </Link>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-balance text-slate-900 md:text-4xl 2xl:text-5xl 2xl:leading-tight">
            {title}
          </h1>
          {trip.excerpt && <p className="mt-4 text-slate-600 md:text-lg">{trip.excerpt}</p>}
          <Facts facts={facts} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookingButtons phone={phone} phoneOnly={facts.phoneOnly} />
          </div>
        </div>
      </div>
    </header>
  );
}

// Pasek z ceną i rezerwacją przyklejony do dołu ekranu na telefonie
export function BookingBar({ facts, phone }) {
  const price = usePrice(facts.price);
  return (
    <div data-booking-bar className="sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="min-w-0 leading-tight">
        {price && (
          <>
            <p className="truncate text-xs text-slate-600">{facts.price.label}</p>
            <p className="text-lg font-bold text-slate-900">{price}</p>
          </>
        )}
      </div>
      <BookingButtons phone={phone} phoneOnly={facts.phoneOnly} compact />
    </div>
  );
}
