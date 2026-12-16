import { useTranslations } from "next-intl";
import SectionTitle from "./SectionTitle";
import { DAYS } from "@/lib/trip-facts";

// Dni wyjazdów: availableDays = dni z CMS („Pon”, „Wt”…); puste = codziennie
export default function TripTime({
  availableDays = DAYS,
  showCallInfo = false,
  description, // własny opis z CMS (sekcja „Dni wyjazdów” → „Własny opis”)
}) {
  const t = useTranslations("triptime");
  const shortDays = t.raw("days");
  const fullDays = t.raw("fullDays");
  const active = DAYS.map((d) => availableDays.includes(d));

  // skróty mieszczą się w jednym rzędzie na telefonie; pełne nazwy (arabski) się zawijają
  const oneRow = shortDays.every((d) => d.length <= 3);

  const text =
    description ||
    (active.every(Boolean)
      ? t("daily")
      : t("specificDays", { days: fullDays.filter((_, i) => active[i]).join(", ") }));

  return (
    <section className="rounded-3xl bg-slate-50 px-4 py-8 md:p-12 text-center">
      <SectionTitle className="mb-8">{t("title")}</SectionTitle>
      <ul className={`justify-center gap-1.5 md:flex md:gap-3 ${oneRow ? "grid grid-cols-7" : "flex flex-wrap"}`} aria-hidden="true">
        {shortDays.map((day, i) => (
          <li
            key={day}
            className={`flex h-10 md:h-12 md:min-w-14 items-center justify-center rounded-xl text-xs md:text-base font-semibold ${oneRow ? "" : "px-3"} ${
              active[i] ? "bg-customBlue text-white" : "bg-white text-slate-400 ring-1 ring-slate-200"
            }`}
          >
            {day}
          </li>
        ))}
      </ul>
      <p className="mt-6 md:text-lg font-medium text-slate-700">{text}</p>
      {showCallInfo && <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-slate-600">{t("call")}</p>}
    </section>
  );
}
