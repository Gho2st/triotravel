import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import JsonLd from "@/app/UI/JsonLd";
import Form from "./form";
import { getTranslations } from "next-intl/server";
import { createMetadata } from "@/lib/metadata";
import { travelAgency } from "@/lib/structured-data";
import { getCompany } from "@/lib/cms";

export const generateMetadata = createMetadata("metadata.kontakt", "/kontakt");

export default async function Contact({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  // telefon, e-mail, adres, godziny: /admin → Dane firmy
  const [company, companyPl] = await Promise.all([getCompany(locale), getCompany("pl")]);
  return (
    <>
      <JsonLd data={travelAgency(companyPl)} />
      <Header text={t("title")} />
      <section className="px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        <LineHeader text={t("header")} />
        <p className="text-xl text-center md:w-3/4 mx-auto mt-10 md:mt-16">
          {t("text")}
        </p>
        <Form company={company} />
      </section>
    </>
  );
}
