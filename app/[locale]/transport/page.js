import Header from "@/app/UI/Header";
import Image from "next/image";
import Gallery from "@/app/UI/Slider";
import { useTranslations } from "next-intl";
import Button from "@/app/UI/Buttons/Button";
import BusinessGroupsSection from "@/app/UI/transport/BusinessGroupSection";
import WhyTransport from "@/app/UI/transport/WhyTransport";
import TransportOffer from "@/app/UI/transport/TransportOffer";
import TransportCta from "@/app/UI/transport/TransportCta";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.transport",
  "/transport",
);

export default function Transport() {
  const t = useTranslations("transport");
  return (
    <>
      <Header text={t("header")} />
      <div className="md:w-2/5 mx-auto">
        <Image
          src={"/transport/bus.webp"}
          width={500}
          height={500}
          layout="responsive"
          alt={t("alt.1")}
        />
      </div>
      <section>
        <p className="px-6 md:px-20 xl:px-32 2xl:px-44 pb-12  md:w-3/4 mx-auto  xl:text-xl text-center">
          {t("text")}
        </p>
        <div className="flex gap-3 md:gap-6 justify-center mb-10 md:mb-20">
          <Button link="/transport/mapa-przystankow" text={t("button")} />
          <Button link="/transport/nad-morskie-oko" text={t("button2")} />
        </div>
      </section>
      <WhyTransport t={t} />
      <TransportOffer t={t} />
      <BusinessGroupsSection t={t} />
      <Gallery
        images={[
          { url: "/transport/1.webp", alt: t("alt.2") },
          { url: "/transport/2.webp", alt: t("alt.3") },
          { url: "/transport/3.webp", alt: t("alt.4") },
          { url: "/transport/4.webp", alt: t("alt.5") },
        ]}
      />
      <TransportCta t={t} />
    </>
  );
}
