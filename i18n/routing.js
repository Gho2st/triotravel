import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pl", "en", "de", "ar", "hu", "es"],
  defaultLocale: "pl",
  localePrefix: "as-needed",
  // adresy w innych językach podaje kod strony (lib/metadata.js) i sitemapa; next-intl nie zna
  // przetłumaczonych końcówek adresów wycieczek i wpisów, więc podawałby Google błędne
  alternateLinks: false,

  pathnames: {
    "/": { pl: "/", en: "/", de: "/", ar: "/", hu: "/", es: "/" },
    "/wycieczki-jednodniowe": {
      pl: "/wycieczki-jednodniowe",
      en: "/day-trips",
      de: "/tagesausfluege",
      ar: "/rihlat-yawmiya",
      hu: "/egynapos-kirandulasok",
      es: "/excursiones",
    },
    // podstrony wycieczek z CMS – końcówka adresu (slug) w każdym języku ustawiana w /cms
    "/wycieczki-jednodniowe/[slug]": {
      pl: "/wycieczki-jednodniowe/[slug]",
      en: "/day-trips/[slug]",
      de: "/tagesausfluege/[slug]",
      ar: "/rihlat-yawmiya/[slug]",
      hu: "/egynapos-kirandulasok/[slug]",
      es: "/excursiones/[slug]",
    },
    "/kuligi": {
      pl: "/kuligi",
      en: "/sleigh-rides",
      de: "/schlittenfahrten",
      ar: "/zalajat",
      hu: "/szánkózás",
      es: "/paseos-en-trineo",
    },
    // podstrony kuligów z CMS – końcówka adresu (slug) w każdym języku ustawiana w /cms
    "/kuligi/[slug]": {
      pl: "/kuligi/[slug]",
      en: "/sleigh-rides/[slug]",
      de: "/schlittenfahrten/[slug]",
      ar: "/zalajat/[slug]",
      hu: "/szánkózás/[slug]",
      es: "/paseos-en-trineo/[slug]",
    },
    "/bilety-na-kasprowy-wierch": {
      pl: "/bilety-na-kasprowy-wierch",
      en: "/kasprowy-wierch-tickets",
      de: "/kasprowy-wierch-tickets",
      ar: "/tazakir-kasprowy",
      hu: "/kasprowy-wierch-jegyek",
      es: "/entradas-kasprowy-wierch",
    },
    "/transport": {
      pl: "/transport",
      en: "/transport",
      de: "/transport",
      ar: "/naql",
      hu: "/közlekedés",
      es: "/transporte",
    },
    "/transport/mapa-przystankow": {
      pl: "/transport/mapa-przystankow",
      en: "/transport/map-of-stops",
      de: "/transport/haltestellenkarte",
      ar: "/naql/kharitat-al-mawaqif",
      hu: "/közlekedés/megállók-térképe",
      es: "/transporte/mapa-de-paradas",
    },
    "/partnerzy": {
      pl: "/partnerzy",
      en: "/partners",
      de: "/partner",
      ar: "/shuraka",
      hu: "/partnerek",
      es: "/socios",
    },
    "/kontakt": {
      pl: "/kontakt",
      en: "/contact",
      de: "/kontakt",
      ar: "/ittasil",
      hu: "/kapcsolat",
      es: "/contacto",
    },
    "/rezerwacje": {
      pl: "/rezerwacje",
      en: "/reservations",
      de: "/reservierungen",
      ar: "/hajuzat",
      hu: "/foglalások",
      es: "/reservas",
    },
    "/transport/nad-morskie-oko": {
      pl: "/transport/nad-morskie-oko",
      en: "/transport/to-morskie-oko",
      de: "/transport/zum-morskie-oko",
      ar: "/naql/ila-morskie-oko",
      hu: "/közlekedés/morskie-okohoz",
      es: "/transporte/hacia-morskie-oko",
    },
    "/ciekawostki-o-splywie-dunajcem": {
      pl: "/ciekawostki-o-splywie-dunajcem",
      en: "/fun-facts-about-dunajec-rafting",
      de: "/wissenswertes-ueber-dunajec-flossfahrt",
      ar: "/haqaeq-mumti3a-3an-rihlat-dunajec",
      hu: "/erdekessegek-a-dunajeci-turarol",
      es: "/curiosidades-descenso-dunajec",
    },
    "/oferta": {
      pl: "/oferta",
      en: "/offer",
      de: "/angebot",
      ar: "/alttaref",
      hu: "/ajanlat",
      es: "/oferta",
    },
    "/polityka-cookies": {
      pl: "/polityka-cookies",
      en: "/cookie-policy",
      de: "/cookie-richtlinie",
      ar: "/siyasat-cookies",
      hu: "/suti-szabalyzat",
      es: "/politica-de-cookies",
    },
    "/atrakcje-zakopane": {
      pl: "/atrakcje-zakopane",
      en: "/zakopane-attractions",
      de: "/attraktionen-zakopane",
      ar: "/amaken-siyahiya-zakopane",
      hu: "/zakopane-latnivalok",
      es: "/atracciones-zakopane",
    },

    // Blog: TYLKO strona główna listy.
    // Slugi wpisów są w bazie (PostTranslation.slug) — next-intl NIE MOŻE ich mapować.
    "/blog": {
      pl: "/blog",
      en: "/blog",
      de: "/blog",
      ar: "/blog",
      hu: "/blog",
      es: "/blog",
    },
  },
});

const navigation = createNavigation(routing);
export const { usePathname, getPathname } = navigation;

// Link bez pobierania stron na zapas. Next 16 zapętla takie pobieranie, gdy adres przekierowuje
// (np. polski link na stronie angielskiej) – setki żądań na sekundę z przeglądarki klienta.
// Strony są statyczne, więc po kliknięciu i tak wczytują się od razu.
export function Link(props) {
  return <navigation.Link prefetch={false} {...props} />;
}
