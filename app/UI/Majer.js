import Image from "next/image";
import LineHeader from "./LineHeader";
import { useTranslations } from "next-intl";

export default function Majer() {
  const t = useTranslations("majer");
  return (
    <div className="mx-auto max-w-3xl">
      <LineHeader text={t("header")} />
      <div className="w-1/2 md:w-2/5 xl:w-1/5 mx-auto mt-8">
        <Image
          src={"/logo/majer.webp"}
          width={500}
          height={500}
          layout="responsive"
          alt="logo firmy Majer"
        />
      </div>
    </div>
  );
}
