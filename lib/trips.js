// UWAGA: nieużywane przez stronę – wycieczki, zdjęcia i listy są w CMS (/admin → Wycieczki,
// Ustawienia sezonu). Zostaje tylko jako źródło danych dla skryptu migracji
// (scripts/migrate/seed-cms.mjs). Zmiany tutaj NIE zmieniają strony.
import { IS_WINTER } from "./season.js";

// Katalog wycieczek – jedno miejsce na zdjęcie, link i tłumaczenia każdej wycieczki.
// Używany przez listę /wycieczki-jednodniowe i karuzelę na stronie głównej.
//
// n        – numer w tłumaczeniach "offer.trips": tytuł "trips.n", opis "trips.np",
//            a dla polecanych także "trips.nh" i "trips.npopular" (duża karta)
// card     – zamiast n: numer karty kuligu w "kuligi.cards.<card>"
// image    – ścieżka albo { summer, winter }, gdy zdjęcie zależy od sezonu
// category – sekcja na liście letniej: "poland" | "foreign" | "active"
// popular  – odznaka ⭐; popularText: false, gdy brak tekstów "trips.nh"/"trips.npopular"
export const TRIPS = {
  termy: {
    n: 2,
    image: "/wycieczki/termy/termy.webp",
    link: "/wycieczki-jednodniowe/chocholowskie-termy",
    category: "poland",
    popular: true,
  },
  spacer: {
    n: 3,
    image: {
      summer: "/wycieczki/spacer-w-koronach-drzew/lato/korony.webp",
      winter: "/wycieczki/spacer-w-koronach-drzew/zima/korony.webp",
    },
    link: "/wycieczki-jednodniowe/spacer-w-koronach-drzew",
    category: "foreign",
    popular: true,
  },
  jaskinia: {
    n: 4,
    image: "/wycieczki/jaskinia-bielanska/jaskinia.webp",
    link: "/wycieczki-jednodniowe/jaskinia-bielanska",
    category: "foreign",
  },
  wieliczka: {
    n: 6,
    image: "/wycieczki/tajemnice-wieliczki/wieliczka.webp",
    link: "/wycieczki-jednodniowe/tajemnice-wieliczki",
    category: "poland",
  },
  kasprowy: {
    n: 7,
    image: {
      summer: "/wycieczki/kasprowy-wierch/4.webp",
      winter: "/others/kasprowy.webp",
    },
    link: "/bilety-na-kasprowy-wierch",
    category: "poland",
  },
  slowackiRaj: {
    n: 8,
    image: "/wycieczki/slowacki-raj/slowacki-raj.webp",
    link: "/wycieczki-jednodniowe/slowacki-raj",
    category: "foreign",
  },
  krajobrazy: {
    n: 11,
    image: "/wycieczki/krajobrazy-slowacji/krajobrazy-slowacji.webp",
    link: "/wycieczki-jednodniowe/krajobrazy-slowacji",
    category: "foreign",
  },
  hrebieniok: {
    n: 12,
    image: "/wycieczki/swiatynia-lodowa-hrebieniok/hrebieniok.webp",
    link: "/wycieczki-jednodniowe/swiatynia-lodowa-hrebieniok",
    category: "foreign",
    popular: true,
    popularText: false,
  },
  szlakPapieski: {
    n: 18,
    image: "/wycieczki/szlak-papieski/szlak-papieski.webp",
    link: "/wycieczki-jednodniowe/szlak-papieski",
    category: "poland",
  },
  morskieOko: {
    n: 19,
    image: "/morskie-oko/morskie-oko.webp",
    link: "/transport/nad-morskie-oko",
    category: "poland",
  },
  splywZakopane: {
    n: 1,
    image: "/wycieczki/splyw-dunajcem-zakopane/splyw.webp",
    link: "/wycieczki-jednodniowe/splyw-dunajcem-zakopane",
    category: "poland",
    popular: true,
  },
  splywSlowacja: {
    n: 5,
    image: "/wycieczki/splyw-dunajcem-slowacja/splyw.webp",
    link: "/wycieczki-jednodniowe/splyw-dunajcem-slowacja",
    category: "foreign",
    popular: true,
  },
  wieden: {
    n: 9,
    image: "/wycieczki/wieden/wieden.webp",
    link: "/wycieczki-jednodniowe/wieden",
    category: "foreign",
  },
  budapeszt: {
    n: 10,
    image: "/wycieczki/budapeszt/budapeszt.webp",
    link: "/wycieczki-jednodniowe/budapeszt",
    category: "foreign",
    popular: true,
  },
  dookolaTatr: {
    n: 14,
    image: "/wycieczki/dookola-tatr/tatry.webp",
    link: "/wycieczki-jednodniowe/dookola-tatr",
    category: "foreign",
  },
  rafting: {
    n: 15,
    image: "/wycieczki/rafting-po-dunajcu/rafting.webp",
    link: "/wycieczki-jednodniowe/rafting-po-dunajcu",
    category: "active",
  },
  biesiada: {
    n: 16,
    image: "/wycieczki/biesiada-goralska/5.webp",
    link: "/wycieczki-jednodniowe/zabawa-goralska",
    category: "poland",
    popular: true,
  },
  quady: {
    n: 20,
    image: "/wycieczki/quady/quady.webp",
    link: "/wycieczki-jednodniowe/quady",
    category: "active",
  },
  rowery: {
    n: 21,
    image: "/wycieczki/rowery-elektryczne/rowery-elektryczne.webp",
    link: "/wycieczki-jednodniowe/rowery-elektryczne",
    category: "active",
  },
  kuligKoscielisko: {
    card: 1,
    image: "/kuligi/koscielisko.webp",
    link: "/kuligi/goralski-koscielisko",
  },
  kuligDolina: {
    card: 2,
    image: "/kuligi/dolina.webp",
    link: "/kuligi/dolina-chocholowska",
  },
};

// Lista na /wycieczki-jednodniowe. Latem 3 pierwsze polecane trafiają
// do dużych kart na górze, reszta do sekcji wg category.
export const TRIPS_PAGE = {
  summer: [
    "termy",
    "spacer",
    "jaskinia",
    "wieliczka",
    "kasprowy",
    "slowackiRaj",
    "krajobrazy",
    "szlakPapieski",
    "morskieOko",
    "splywZakopane",
    "splywSlowacja",
    "wieden",
    "budapeszt",
    "dookolaTatr",
    "rafting",
    "biesiada",
    "quady",
    "rowery",
  ],
  winter: [
    "termy",
    "hrebieniok",
    "spacer",
    "kasprowy",
    "wieliczka",
    "morskieOko",
    "kuligKoscielisko",
    "kuligDolina",
  ],
};

// Karuzela "Nasza oferta" na stronie głównej.
export const HOMEPAGE_CAROUSEL = {
  summer: [
    "termy",
    "spacer",
    "jaskinia",
    "wieliczka",
    "kasprowy",
    "slowackiRaj",
    "krajobrazy",
    "morskieOko",
    "biesiada",
    "splywZakopane",
    "splywSlowacja",
    "wieden",
    "budapeszt",
  ],
  winter: [
    "termy",
    "hrebieniok",
    "spacer",
    "kasprowy",
    "wieliczka",
    "morskieOko",
    "kuligKoscielisko",
    "kuligDolina",
  ],
};

const season = IS_WINTER ? "winter" : "summer";

// Główne zdjęcie wycieczki dla bieżącego sezonu, np. tripImage("kasprowy")
export function tripImage(id) {
  const { image } = TRIPS[id];
  return typeof image === "string" ? image : image[season];
}

// t = useTranslations("offer"), k = useTranslations("kuligi")
function toArticle(id, t, k) {
  const trip = TRIPS[id];
  const image = tripImage(id);

  if (trip.card) {
    return {
      title: k(`cards.${trip.card}.header`),
      p: k(`cards.${trip.card}.text`),
      image,
      link: trip.link,
    };
  }

  const n = trip.n;
  const withPopularText = trip.popular && trip.popularText !== false;
  return {
    title: t(`trips.${n}`),
    p: t(`trips.${n}p`),
    image,
    link: trip.link,
    category: trip.category,
    popular: trip.popular,
    ...(withPopularText && {
      popularTitle: t(`trips.${n}h`),
      popularDescription: t(`trips.${n}popular`),
    }),
  };
}

export function getTripsPageArticles(t, k) {
  return TRIPS_PAGE[season].map((id) => toArticle(id, t, k));
}

export function getCarouselItems(t, k) {
  return HOMEPAGE_CAROUSEL[season].map((id) => {
    const { title, image, link } = toArticle(id, t, k);
    return { url: image, title, link };
  });
}
