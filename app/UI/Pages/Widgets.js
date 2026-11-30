import Script from "next/script";
import { getLocale } from "next-intl/server";
import { FaPhoneAlt } from "react-icons/fa";
import { getCompany } from "@/lib/cms";

// „Gotowe sekcje” (CMS → sekcja „Gotowa sekcja”), które nie mają własnych pól.

// telefon z /admin → Dane firmy
export async function CompanyPhone() {
  const company = await getCompany(await getLocale());
  if (!company?.phone) return null;
  const tel = company.phone.replace(/[^\d+]/g, "");
  return (
    <div className="text-center text-xl">
      <a href={`tel:${tel}`} className="flex justify-center items-center gap-4 underline">
        <FaPhoneAlt /> {company.phone}
      </a>
    </div>
  );
}

// widżet sprzedaży Droplabs (rezerwacja online)
export function Droplabs() {
  return (
    <div className="mt-16 md:w-3/4 mx-auto">
      <iframe
        id="dl-widget"
        style={{
          border: "0",
          width: "100%",
          padding: "0",
          margin: "0 auto",
          minHeight: "200px",
          maxWidth: "1000px",
          display: "block",
        }}
        src="https://widget.droplabs.pl/index.html?facilityId=222&onlineGroupId=4681"
        title="DropLabs Rezerwacje"
      ></iframe>
      <Script src="https://widget.droplabs.pl/widget.js" strategy="afterInteractive" />
    </div>
  );
}
