import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

// Podgląd z panelu CMS (przycisk „Podgląd”): włącza tryb wersji roboczych i przenosi na stronę.
// Tylko dla zalogowanych do panelu /admin. Wyjście: /api/preview?exit=1&path=/...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) {
    return new Response("Nieprawidłowy adres", { status: 400 });
  }

  const draft = await draftMode();
  if (searchParams.get("exit")) {
    draft.disable();
    redirect(path);
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return new Response("Zaloguj się do panelu /admin, aby zobaczyć podgląd.", { status: 401 });
  }

  draft.enable();
  redirect(path);
}
