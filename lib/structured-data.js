import { SITE_URL, absoluteUrl } from "@/lib/metadata";
import { phoneDigits } from "@/cms/globals/Company";

// Dane dla Google (schema.org), wstawiane przez app/UI/JsonLd.js

const DAYS = {
  poniedziałek: "Monday",
  wtorek: "Tuesday",
  środa: "Wednesday",
  czwartek: "Thursday",
  piątek: "Friday",
  sobota: "Saturday",
  niedziela: "Sunday",
};
const WEEK = Object.values(DAYS);

// „Poniedziałek - Piątek” + „9:00 - 17:00”; wiersz zapisany inaczej (np. „Święta”) jest pomijany
function openingHours({ days = "", time = "" }) {
  const [from, to = from] = days.toLowerCase().split(/\s*[-–—]\s*/).map((d) => WEEK.indexOf(DAYS[d.trim()]));
  const hours = time.match(/^\s*(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})\s*$/);
  if (!(from >= 0 && to >= from) || !hours) return null;
  const [opens, closes] = hours.slice(1).map((h) => h.padStart(5, "0"));
  return { "@type": "OpeningHoursSpecification", dayOfWeek: WEEK.slice(from, to + 1), opens, closes };
}

// Firma; company – „Dane firmy” po polsku (z polskich nazw dni powstają godziny otwarcia)
export function travelAgency(company) {
  const [, street, postalCode, city] = company.address?.match(/^(.*?),?\s*(\d{2}-\d{3})\s+(.+)$/) ?? [];
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#firma`,
    name: "Trio Travel",
    url: SITE_URL,
    logo: `${SITE_URL}/logo/logo2.webp`,
    image: `${SITE_URL}/opengraph-image.png`,
    telephone: company.phone ? phoneDigits(company.phone) : undefined,
    email: company.email || undefined,
    address: company.address && {
      "@type": "PostalAddress",
      streetAddress: street ?? company.address,
      postalCode,
      addressLocality: city,
      addressCountry: "PL",
    },
    openingHoursSpecification: (company.hours ?? []).map(openingHours).filter(Boolean),
    sameAs: [company.facebook, company.instagram].filter(Boolean),
  };
}

// Ścieżka strony w wynikach Google, np. „Kuligi › Góralski Kulig”; items: [{ name, path }]
export const breadcrumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
});
