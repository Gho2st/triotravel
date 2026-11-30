import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Języki i przetłumaczone adresy stron (next-intl).
// Panel CMS (/admin) i API mają własne logowanie (Payload) – są poza proxy (dawniej "middleware").
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|admin|trpc|_next|_vercel|.*\\..*).*)"],
};
