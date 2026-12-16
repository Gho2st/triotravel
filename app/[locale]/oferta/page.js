import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import FlipBook from "./FlipBook";
import { getPage } from "@/lib/cms";
import { SITE_URL, localizedPath } from "@/lib/metadata";

// Katalog oferty (kartkowany PDF). Pliki PDF i opis dla Google: /admin → Strony → „Oferta (PDF)”.
async function load(params) {
  const { locale } = await params;
  const { isEnabled: draft } = await draftMode();
  return { locale, page: await getPage(locale, "offer", draft) };
}

export async function generateMetadata({ params }) {
  const { locale, page } = await load(params);
  if (!page) return {};
  return {
    title: page.metaTitle || page.heading,
    description: page.metaDescription,
    alternates: { canonical: `${SITE_URL}${localizedPath("/oferta", locale)}` },
  };
}

export default async function Oferta({ params }) {
  const { locale, page } = await load(params);
  const pdf = locale === "pl" ? page?.pdfPl : page?.pdfOther || page?.pdfPl;
  if (!pdf?.url) notFound();
  return (
    <>
      <h1 className="sr-only">{page.heading}</h1>
      <FlipBook file={pdf.url} />
    </>
  );
}
