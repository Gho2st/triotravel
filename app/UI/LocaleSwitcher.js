"use client";

import { useState } from "react";
import { getPathname, routing, usePathname } from "@/i18n/routing";
import { useLocale } from "next-intl";
import ReactCountryFlag from "react-country-flag";

function goTo(path, locale) {
  // next-intl kieruje wg tego ciasteczka – bez zmiany wróciłby do poprzedniego języka
  document.cookie = `NEXT_LOCALE=${locale}; path=/; SameSite=Lax`;
  // zwykłe przejście: podmiana języka „w locie” zapętla pobieranie stron w Next 16
  window.location.assign(path);
}

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  function changeLocale(nextLocale) {
    setIsOpen(false);
    // strona podaje swój adres w innym języku (<link rel="alternate" hreflang>) – np. podstrony
    // wycieczek i wpisy z CMS, gdzie końcówka adresu jest inna w każdym języku
    const alternate = document.querySelector(
      `link[rel="alternate"][hreflang="${nextLocale}"]`,
    );
    const target = alternate?.href
      ? new URL(alternate.href).pathname
      : getPathname({
          href: pathname.startsWith("/blog/") ? "/blog" : pathname.includes("[") ? "/" : pathname,
          locale: nextLocale,
        });
    goTo(target, nextLocale);
  }

  const localeFlags = {
    pl: "PL",
    en: "GB",
    ar: "SA",
    hu: "HU",
    es: "ES",
    de: "DE",
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center border border-gray-300 p-1 xl:p-2 rounded-lg bg-white text-black hover:bg-gray-100 transition-colors"
      >
        <span className="flex items-center">
          <ReactCountryFlag
            countryCode={localeFlags[locale]}
            svg
            style={{ width: "1.5em", height: "1.5em", marginRight: "0.25em" }}
            title={locale.toUpperCase()}
            alt=""
          />
          <span className="ml-1">{locale.toUpperCase()}</span>
        </span>
        <svg
          className={`ml-2 h-4 w-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 w-24 rounded-lg bg-white shadow-lg border border-gray-200 z-10">
          {routing.locales.map((cur) => (
            <button
              key={cur}
              onClick={() => changeLocale(cur)}
              className={`flex items-center w-full px-3 py-2 text-black hover:bg-gray-100 ${
                locale === cur ? "bg-gray-100" : ""
              }`}
            >
              <span className="flex items-center">
                <ReactCountryFlag
                  countryCode={localeFlags[cur]}
                  svg
                  style={{
                    width: "1.5em",
                    height: "1.5em",
                    marginRight: "0.25em",
                  }}
                  title={cur.toUpperCase()}
                  alt=""
                />
                <span className="ml-2">{cur.toUpperCase()}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
