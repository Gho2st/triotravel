import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";
import Button from "./Buttons/Button";
import { phoneDigits } from "@/cms/globals/Company";

// Zachęta do rezerwacji na dole strony; phone = wycieczka „tylko telefonicznie”
export default function CtaLink({ phone }) {
  const t = useTranslations("cta.trips");
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <div className="rounded-3xl bg-customRed px-6 py-10 text-center text-white md:p-14">
        <h2 className="text-2xl font-bold md:text-3xl xl:text-4xl">{t("header")}</h2>
        <p className="mx-auto mt-4 mb-8 max-w-2xl md:text-lg">{t("text")}</p>
        {phone ? (
          <a
            href={`tel:${phoneDigits(phone)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-lg font-semibold text-customBlue"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <bdi dir="ltr">{phone}</bdi>
          </a>
        ) : (
          <Button text={t("button")} link="/rezerwacje" />
        )}
      </div>
    </div>
  );
}
