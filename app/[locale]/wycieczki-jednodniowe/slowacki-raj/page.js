import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import Image from "next/image";
import Table from "@/app/UI/Table";
import Gallery from "@/app/UI/Slider";
import TripProgram from "@/app/UI/TripProgram";
import { useTranslations } from "next-intl";
import InfoToggle from "@/app/UI/Trips/InfoToggle";
import CtaLink from "@/app/UI/CtaLink";
import Slovakia from "@/app/UI/Slovakia";
import TripTime from "@/app/UI/TripTime";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.slowacki-raj",
  "/wycieczki-jednodniowe/slowacki-raj",
);

export default function SlowackiRaj() {
  const t = useTranslations("offer.tripslist.slowacki-raj");

  const tripItems = [
    "7:00 - " + t("tripprogram.1"),
    "9:00 - " + t("tripprogram.2"),
    "12:30 - " + t("tripprogram.3"),
    "14:00 - " + t("tripprogram.4"),
    "17:00 / 18:00 - " + t("tripprogram.5"),
  ];

  // Przykładowe dane dla tabeli
  const tableHeaders = [t("table.header1"), t("table.header2")];
  const tableRows = [
    [t("table.1"), "150 PLN*"],
    [t("table.2"), "130 PLN*"],
    ,
    ["", t("table.additional")],
    [t("table.3"), "4€"],
    [t("table.4"), "3€"],
  ];
  return (
    <>
      <Header text={t("header")} />
      <div className="flex md:w-3/4 mx-auto justify-center md:mt-16 h-[700px] ">
        <Image
          src="/wycieczki/slowacki-raj/slowacki-raj.webp"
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
          {t("text")}
        </p>
        <Slovakia />
        <div className="mt-16">
          <Table
            headers={tableHeaders}
            rows={tableRows}
            text={t("table.text")}
          />
        </div>
        <div className="mt-16">
          <TripProgram
            title={<> {t("tripprogram.header")}</>}
            items={tripItems}
          />
          <TripTime
            availableDays={["Czw"]} // Przykład: wybrane dni
          />
        </div>
        {/* buttons */}
        <InfoToggle label={t("buttons.header")}>
          <ul className="text-lg mt-10">
            <li>{t("buttons.1")}</li>
            <li>{t("buttons.2")}</li>
            <li>{t("buttons.3")}</li>
          </ul>
        </InfoToggle>
      </section>
      <div>
        <Gallery
          images={[
            {
              url: "/wycieczki/slowacki-raj/1.webp",
              alt: t("alt.2"),
            },
            {
              url: "/wycieczki/slowacki-raj/2.webp",
              alt: t("alt.3"),
            },
            {
              url: "/wycieczki/slowacki-raj/3.webp",
              alt: t("alt.4"),
            },
            {
              url: "/wycieczki/slowacki-raj/4.webp",
              alt: t("alt.5"),
            },
            {
              url: "/wycieczki/slowacki-raj/5.webp",
              alt: t("alt.6"),
            },
            {
              url: "/wycieczki/slowacki-raj/6.webp",
              alt: t("alt.7"),
            },
            {
              url: "/wycieczki/slowacki-raj/7.webp",
              alt: t("alt.8"),
            },
          ]}
        />
      </div>
      <CtaLink />
    </>
  );
}
