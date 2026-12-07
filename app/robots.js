import { SITE_URL } from "@/lib/metadata";

// Bez tego pliku /robots.txt trafiał do app/[locale] (język „robots.txt”) i zwracał błąd.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
