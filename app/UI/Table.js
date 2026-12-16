import { useTranslations } from "next-intl";
import SectionTitle from "./SectionTitle";
import { priceSection } from "@/lib/trip-facts";

// „studenci/emeryci/renciści” – pozwala złamać wiersz po ukośniku, żeby tabela mieściła się na telefonie
const breakable = (text) => text?.replace(/\/(?=\S)/g, "/\u200b");

const priceClass = (price) => {
  const length = price?.length ?? 0;
  if (length > 24) return "text-sm sm:text-base";
  return `font-semibold text-base md:text-lg ${length <= 10 ? "whitespace-nowrap" : "sm:whitespace-nowrap"}`;
};

// Cennik: headers = nagłówki kolumn (2 albo 3), rows = wiersze z CMS { label, price, price2 }
export default function Table({ headers, rows, text }) {
  const t = useTranslations("pricing");
  const twoPrices = headers.length > 2;
  return (
    <div className="max-w-3xl mx-auto">
      <SectionTitle className="mb-6 md:mb-8">{t("header")}</SectionTitle>
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="bg-slate-100 text-slate-600 text-xs sm:text-sm">
              {headers.map((header, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`px-3 sm:px-6 py-3 font-semibold align-bottom hyphens-auto [hyphenate-limit-chars:10] sm:hyphens-manual ${i === 0 ? "text-start" : "text-end"}`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, i) => {
              const section = priceSection(row);
              if (section) {
                return (
                  <tr key={row.id ?? i} className="bg-blue-50/70">
                    <th
                      scope="colgroup"
                      colSpan={headers.length}
                      className="px-3 sm:px-6 py-3 text-start text-sm sm:text-base font-semibold text-customBlue"
                    >
                      {section}
                    </th>
                  </tr>
                );
              }
              return (
                <tr key={row.id ?? i}>
                  <th
                    scope="row"
                    className="px-3 sm:px-6 py-4 text-start font-normal hyphens-auto [hyphenate-limit-chars:10] sm:hyphens-manual text-sm sm:text-base md:text-lg text-slate-700"
                  >
                    {breakable(row.label)}
                  </th>
                  {[row.price, ...(twoPrices ? [row.price2] : [])].map((price, j) => (
                    <td
                      key={j}
                      className={`px-3 sm:px-6 py-4 text-end text-slate-900 ${priceClass(price)}`}
                    >
                      {breakable(price)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {text && <p className="mt-5 text-center text-sm text-slate-600">{text}</p>}
    </div>
  );
}
