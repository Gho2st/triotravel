import { useTranslations } from "next-intl";
import Button from "../Buttons/Button";
import { tripImage } from "@/lib/trips";

export default function Cta() {
  const t = useTranslations("cta");

  // Kasprowy Wierch – zdjęcie zależy od sezonu (lib/trips.js)
  const background = tripImage("kasprowy");

  return (
    <section
      className="bg-img flex justify-center items-center min-h-screen overflow-x-hidden "
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${background})`,
      }}
    >
      <div className=" z-10 text-white text-center px-4 py-8">
        <h2 className="text-4xl md:text-7xl font-bold mb-8">{t("header")}</h2>
        <Button text={t("text")} link="/bilety-na-kasprowy-wierch" />
      </div>
    </section>
  );
}
