import BackgroundList from "@/app/UI/BackgroundList";
import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import Image from "next/image";
import { tripImage } from "@/lib/trips";
import Table from "@/app/UI/Table";
import Gallery from "@/app/UI/Slider";
import TripProgram from "@/app/UI/TripProgram";
import { useTranslations } from "next-intl";
import InfoToggle from "@/app/UI/Trips/InfoToggle";
import CtaLink from "@/app/UI/CtaLink";
import Slovakia from "@/app/UI/Slovakia";
import TripTime from "@/app/UI/TripTime";
import WhySpacer from "@/app/[locale]/wycieczki-jednodniowe/spacer-w-koronach-drzew/Why";
import SzcybrskieJezioroSection from "@/app/[locale]/wycieczki-jednodniowe/spacer-w-koronach-drzew/Szczyrbskie";
import SciezkaWBachledce from "@/app/[locale]/wycieczki-jednodniowe/spacer-w-koronach-drzew/SciezkaWBachledce";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.spacer-w-koronach-drzew",
  "/wycieczki-jednodniowe/spacer-w-koronach-drzew",
);

export default function Spacer() {
  const t = useTranslations("offer.tripslist.spacer-w-koronach-drzew");

  const tripItems = [
    "8:00 - " + t("tripprogram.1"),
    "10:00 - " + t("tripprogram.2"),
    "10:30 - " + t("tripprogram.3"),
    "12:30 - " + t("tripprogram.4"),
    // "13:00 - " + t("tripprogram.5"),
    "15:30 - " + t("tripprogram.6"),
    "16:00 - " + t("tripprogram.7"),
    "16:30 - " + t("tripprogram.8"),
  ];

  // Przykładowe dane dla tabeli
  const tableHeaders = [t("table.header1"), t("table.header2")];
  const tableRows = [
    [t("table.1"), "100 PLN*"],
    [t("table.2"), "90 PLN*"],
    ["", t("table.additional")],
    [t("table.1"), "30€"],
    [t("table.2"), "24€"],
  ];
  return (
    <>
      <Header text={t("header")} />
      <div className="flex md:w-3/4 mx-auto justify-center md:mt-16 h-[700px] ">
        <Image
          // zdjęcie zależy od sezonu (lib/trips.js)
          src={tripImage("spacer")}
          width={500}
          height={500}
          layout="responsive"
          className="object-cover"
          alt={t("alt.1")}
        />
      </div>
      <section className="px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        <LineHeader text={t("header2")} />
        <p className="mt-10 md:mt-16 text-center md:w-3/4 mx-auto xl:text-xl">
          {t.rich("text", {
            strong: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>
        <SciezkaWBachledce t={t} />
        {/* <SzcybrskieJezioroSection t={t} /> */}
        <Slovakia />
        <WhySpacer t={t} />
        <div className="mt-16">
          <Table
            headers={tableHeaders}
            rows={tableRows}
            text={t("table.text")}
          />
        </div>
        <div id="szczegoly-wycieczki" className="mt-16">
          <BackgroundList
            title={t("header3")}
            // w lecie length 4 bo jezioro
            items={Array.from({ length: 2 }, (_, i) =>
              t.rich(`list.${i + 1}`, {
                strong: (chunks) => <strong>{chunks}</strong>,
              }),
            )}
          />
          <TripProgram
            title={t("tripprogram.header")}
            items={tripItems}
            // info={t("tripprogram.info")}
          />
          <TripTime availableDays={["Wt", "Czw", "Sob"]} />
          <InfoToggle label={t("tripprogram.button")}>
            <p className="xl:text-lg mt-10">{t("tripprogram.text2")}</p>
          </InfoToggle>
        </div>
      </section>

      <Gallery
        images={[
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/1.webp",
            alt: t("alt.2"),
          },
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/2.webp",
            alt: t("alt.3"),
          },
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/3.webp",
            alt: t("alt.4"),
          },
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/4.webp",
            alt: t("alt.5"),
          },
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/5.webp",
            alt: t("alt.6"),
          },
          {
            url: "/wycieczki/spacer-w-koronach-drzew/zima/6.webp",
            alt: t("alt.7"),
          },
        ]}
      />
      <CtaLink />
    </>
  );
}
