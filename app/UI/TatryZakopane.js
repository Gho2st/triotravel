import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
export default function TatryZakopane() {
  const t = useTranslations("offer.tripslist.tatry-i-zakopane.cta");
  return (
    <div className="grid gap-6 rounded-3xl bg-slate-50 p-6 text-slate-700 md:grid-cols-2 md:gap-12 md:p-10">
      <div>
        <h2 className="text-2xl font-bold text-customBlue">{t("header")}</h2>
        <p className="mt-4">{t("text1")}</p>
      </div>
      <div>
        <p className="mb-5">{t("text2")}</p>
        <Link
          className="font-bold underline text-customBlue"
          href={"/wycieczki-jednodniowe/tatry-i-zakopane"}
        >
          {t("cta")}
        </Link>
      </div>
    </div>
  );
}
