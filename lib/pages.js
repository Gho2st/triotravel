// Stałe strony serwisu, których treść jest w CMS (/admin → Strony).
// Klucz = pole „key” dokumentu w CMS, wartość = klucz adresu z i18n/routing.js.
// Adresy (także przetłumaczone) są w kodzie, bo zmiana adresu szkodzi pozycji w Google.
// Bez importów – plik czyta też konfiguracja CMS.
export const STATIC_PAGES = {
  transport: "/transport",
  morskieOkoTransport: "/transport/nad-morskie-oko",
  stops: "/transport/mapa-przystankow",
  kasprowy: "/bilety-na-kasprowy-wierch",
  tripsList: "/wycieczki-jednodniowe",
  sleighsList: "/kuligi",
  attractions: "/atrakcje-zakopane",
  dunajecFacts: "/ciekawostki-o-splywie-dunajcem",
  partners: "/partnerzy",
  booking: "/rezerwacje",
  offer: "/oferta",
};

// sekcje stron, które zajmują całą szerokość (reszta idzie do środkowej kolumny z marginesami)
export const FULL_WIDTH_BLOCKS = [
  "cards",
  "features",
  "iconPoints",
  "photoBanner",
  "gallery",
  "steps",
  "whyCards",
  "tripList",
  "heroBanner",
  "faq",
];
