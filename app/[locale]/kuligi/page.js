import Card from "@/app/UI/Card";
import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import { getTranslations } from "next-intl/server";
import { getSleighCards } from "@/lib/cms";
import SleighRides from "@/app/UI/Sleighs/WhySleighRides";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata("metadata.kuligi", "/kuligi");
export default async function Kuligi({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "kuligi" });
  // karty kuligów i ich kolejność: /admin → Ustawienia sezonu → Kuligi
  const articles = await getSleighCards(locale);
  return (
    <>
      <Header text={t("header")} />
      <section className="px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        <LineHeader text={t("header2")} />
        <div className="md:w-3/4 mx-auto text-center mt-16">
          <p className="xl:text-xl">
            <span className="font-bold">TrioTravel</span> {t("text")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-10 xl:mt-20 max-w-7xl mx-auto">
          {articles.map((article, index) => (
            <Card key={index} article={article} className="h-full" />
          ))}
        </div>
      </section>
      <SleighRides />
    </>
  );
}
