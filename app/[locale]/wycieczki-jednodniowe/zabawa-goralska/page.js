import BackgroundList from "@/app/UI/BackgroundList";
import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import Table from "@/app/UI/Table";
import Gallery from "@/app/UI/Slider";
import { useTranslations } from "next-intl";
import TripProgram from "@/app/UI/TripProgram";
import CtaLink from "@/app/UI/CtaLink";
import TripTime from "@/app/UI/TripTime";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.biesiada-goralska",
  "/wycieczki-jednodniowe/zabawa-goralska",
);

export default function Biesiada() {
  const t = useTranslations("offer.tripslist.biesiada");
  const customItems = [
    t("list.1"),
    t("list.2"),
    t("list.3"),
    t("list.4"),
    t("list.5"),
    t("list.6"),
    t("list.7"),
    t("list.8"),
  ];

  // Przykładowe dane dla tabeli
  const tableHeaders = [t("table.header1"), t("table.header2")];
  const tableRows = [
    [t("table.1"), , "170 PLN"],
    [t("table.2"), , "140 PLN"],
  ];

  const tripItems = [
    "17:30 - " + t("tripprogram.1"),
    "18:00 - " + t("tripprogram.2"),
    "19:00 - " + t("tripprogram.3"),
    "21:00/22:00 - " + t("tripprogram.4"),
  ];
  return (
    <>
      <Header text={t("header")} />
      <div className="flex md:w-3/4 mx-auto justify-center md:mt-16">
        <div className="relative w-full aspect-[16/9]">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/7rtQ4U82bTU"
            allowFullScreen
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          ></iframe>
        </div>
      </div>

      <section className="px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        <LineHeader text={t("header2")} />
        <p className="mt-10 md:mt-16 text-center md:w-3/4 mx-auto xl:text-xl">
          {t("text")}
        </p>
        <div className="flex justify-center mt-16">
          <BackgroundList title={t("header3")} items={customItems} />
        </div>
        <div className="mt-16">
          <Table headers={tableHeaders} rows={tableRows} />
        </div>
        <div className="mt-16">
          <TripProgram title={t("tripprogram.header")} items={tripItems} />
          <TripTime
            availableDays={["Czw"]} // Przykład: wybrane dni
          />
        </div>
      </section>
      <div>
        <Gallery
          images={[
            { url: "/wycieczki/biesiada-goralska/1.webp", alt: t("alt.1") },
            { url: "/wycieczki/biesiada-goralska/2.webp", alt: t("alt.2") },
            { url: "/wycieczki/biesiada-goralska/3.webp", alt: t("alt.3") },
            { url: "/wycieczki/biesiada-goralska/4.webp", alt: t("alt.4") },
            { url: "/wycieczki/biesiada-goralska/5.webp", alt: t("alt.5") },
            { url: "/wycieczki/biesiada-goralska/6.webp", alt: t("alt.6") },
          ]}
        />
      </div>
      <CtaLink />
    </>
  );
}
