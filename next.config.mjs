import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from "@payloadcms/next/withPayload";
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */

const nextConfig = {
  // cache danych z CMS (lib/cms-cache.js): każde wdrożenie zaczyna od świeżych danych
  env: { CMS_CACHE_KEY: process.env.VERCEL_DEPLOYMENT_ID || String(Date.now()) },
  images: {
    // gotowe mniejsze kopie zdjęć z CMS zamiast płatnej optymalizacji Vercela (lib/images.js);
    // największa szerokość = oryginał
    loader: "custom",
    loaderFile: "./lib/image-loader.js",
    deviceSizes: [640, 1200, 2000],
    imageSizes: [],
  },
  async redirects() {
    return [
      // panel CMS jest pod /admin (wcześniej /cms; stary panel bloga miał też /en/admin itd.)
      { source: "/cms", destination: "/admin", permanent: false },
      { source: "/cms/:path*", destination: "/admin/:path*", permanent: false },
      { source: "/:locale(en|de|ar|hu|es)/admin/:path*", destination: "/admin", permanent: false },
      // katalog oferty jest w CMS (Strony → Oferta) – stare bezpośrednie linki do PDF-ów
      { source: "/oferta_pol.pdf", destination: "/oferta", permanent: true },
      { source: "/oferta_eng.pdf", destination: "/en/offer", permanent: true },
      // kulig walentynkowy (hu) miał inny początek adresu niż pozostałe kuligi – ujednolicone przy CMS
      {
        source: "/hu/szankozas/valentin-napi",
        destination: "/hu/sz%C3%A1nk%C3%B3z%C3%A1s/valentin-napi",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/92-spacer-w-koronach-drzew",
        destination: "/wycieczki-jednodniowe/spacer-w-koronach-drzew",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/32-tajemnice-wieliczki",
        destination: "/wycieczki-jednodniowe/tajemnice-wieliczki",
        permanent: true,
      },
      {
        source: "/baseny-termalne/47-termy-chocholowskie",
        destination: "/wycieczki-jednodniowe/chocholowskie-termy",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/36-wycieczka-do-jaskini-bielanskiej",
        destination: "/wycieczki-jednodniowe/jaskinia-bielanska",
        permanent: true,
      },
      {
        source: "/splyw-dunajcem/splyw-dunajcem-zakopane",
        destination: "/wycieczki-jednodniowe/splyw-dunajcem-zakopane",
        permanent: true,
      },

      {
        source: "/splyw-dunajcem",
        destination: "/wycieczki-jednodniowe/splyw-dunajcem-slowacja",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/93-slowacki-raj",
        destination: "/wycieczki-jednodniowe/slowacki-raj",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/109-wieden",
        destination: "/wycieczki-jednodniowe/wieden",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/108-budapeszt",
        destination: "/wycieczki-jednodniowe/budapeszt",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/113zamek-orawski",
        destination: "/wycieczki-jednodniowe/zamek-orawski",
        permanent: true,
      },
      {
        source: "/kuligi/106",
        destination: "/wycieczki-jednodniowe/swiatynia-lodowa-hrebieniok",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/110-dookola-tatr",
        destination: "/wycieczki-jednodniowe/dookola-tatr",
        permanent: true,
      },
      {
        source:
          "/wycieczki-jednodniowe/34-rafting-czyli-splyw-pontonami-po-dunajcu",
        destination: "/wycieczki-jednodniowe/rafting-po-dunajcu",
        permanent: true,
      },
      {
        source: "/kuligi/41-kuligi-w-sezonie-letnim",
        destination: "/wycieczki-jednodniowe/biesiada-goralska",
        permanent: true,
      },
      {
        source: "/rezerwacje/27-pl/99-punkty-odbioru",
        destination: "/mapa-przystankow",
        permanent: true,
      },
      {
        source: "/kuligi/102-kulig-goralski-koscielsko",
        destination: "/kuligi/goralski-koscielisko",
        permanent: true,
      },
      {
        source: "/kuligi/44-vip-kulig-w-dolinie-chocholowskiej",
        destination: "/kuligi/dolina-chocholowska",
        permanent: true,
      },
      {
        source: "/kuligi/48-kulig-sylwestrowy-2024-25",
        destination: "/kuligi/wieczor-sylwestrowy",
        permanent: true,
      },
      {
        source: "/wycieczki/zamek-orawski",
        destination: "/wycieczki-jednodniowe/krajobrazy-slowacji",
        permanent: true,
      },
      {
        source: "/wycieczki",
        destination: "/wycieczki-jednodniowe",
        permanent: true,
      },
      {
        source: "/wycieczki/splyw-dunajcem-krotszy",
        destination: "/wycieczki-jednodniowe/splyw-dunajcem-slowacja",
        permanent: true,
      },
      {
        source: "/wycieczki/splyw-dunajcem-dluzszy",
        destination: "/wycieczki-jednodniowe/splyw-dunajcem-zakopane",
        permanent: true,
      },
      {
        source: "/transport-nad-morskie-oko",
        destination: "/transport/nad-morskie-oko",
        permanent: true,
      },
      {
        source:
          "/wycieczki/:slug((?!.*\\.(?:png|jpg|jpeg|webp|gif|svg|css|js|ico|json|map|woff2?)$).*)",
        destination: "/wycieczki-jednodniowe/:slug",
        permanent: true,
      },
      {
        source: "/wycieczki-jednodniowe/biesiada-goralska",
        destination: "/wycieczki-jednodniowe/zabawa-goralska",
        permanent: true,
      },
    ];
  },
  reactStrictMode: false,
};

export default withPayload(withNextIntl(nextConfig), {
  devBundleServerPackages: false,
});
