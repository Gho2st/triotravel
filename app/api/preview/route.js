import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { routing } from "@/i18n/routing";
import { localizedPath, redirectPath } from "@/lib/metadata";
import { STATIC_PAGES } from "@/lib/pages";

// Podgląd z panelu CMS (przycisk „Podgląd”): włącza tryb wersji roboczych i przenosi na stronę.
// Tylko dla zalogowanych do panelu /admin. Wyjście: /api/preview?exit=1&path=/...
// Stałe strony (Strony) podają ?page=<klucz>&locale=<język> – adres wynika z i18n/routing.js.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const pageKey = searchParams.get("page");
  const locale = routing.locales.includes(searchParams.get("locale")) ? searchParams.get("locale") : "pl";
  const path = STATIC_PAGES[pageKey]
    ? localizedPath(STATIC_PAGES[pageKey], locale) || "/"
    : searchParams.get("path") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) {
    return new Response("Nieprawidłowy adres", { status: 400 });
  }

  const draft = await draftMode();
  if (searchParams.get("exit")) {
    draft.disable();
    redirect(redirectPath(path));
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return new Response("Zaloguj się do panelu /admin, aby zobaczyć podgląd.", { status: 401 });
  }

  draft.enable();
  redirect(redirectPath(path));
}
