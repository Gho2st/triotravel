import Header from "@/app/UI/Header";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Gallery from "@/app/UI/Slider";
import KasprowyComponent from "./Kasprowy";
import CtaLink from "@/app/UI/CtaLink";
import BackgroundList from "@/app/UI/BackgroundList";
import TripTime from "@/app/UI/TripTime";
import { tripImage } from "@/lib/trips";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.kasprowy",
  "/bilety-na-kasprowy-wierch",
);

export default function Kasprowy() {
  const t = useTranslations("offer.tripslist.kasprowy");

  const customItems = [
    t("list.1"),
    t("list.2"),
    t("list.3"),
    t("list.4"),
    t("list.5"),
  ];

  return (
    <>
      <Header text={t("header")} />
      <div className="relative h-136 w-full">
        <Image
          className="object-cover"
          src={tripImage("kasprowy")}
          fill
          alt="kolejka jadąca na Kasprowy Wierch"
        />
      </div>
      <div className="flex justify-center mt-16">
        <BackgroundList title={t("list.header")} items={customItems} />
      </div>
      {/* tabelka i przyciski  */}
      <TripTime isKasprowy={true} />
      <KasprowyComponent />
      <div>
        <Gallery
          images={[
            { url: "/wycieczki/kasprowy-wierch/1.webp", alt: t("alt.2") },
            { url: "/wycieczki/kasprowy-wierch/2.webp", alt: t("alt.3") },
            { url: "/wycieczki/kasprowy-wierch/3.webp", alt: t("alt.4") },
            { url: "/wycieczki/kasprowy-wierch/4.webp", alt: t("alt.5") },
            { url: "/wycieczki/kasprowy-wierch/5.webp", alt: t("alt.6") },
            { url: "/wycieczki/kasprowy-wierch/6.webp", alt: t("alt.7") },
          ]}
        />
      </div>
      <CtaLink />
    </>
  );
}
