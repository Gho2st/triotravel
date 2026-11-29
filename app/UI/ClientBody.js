"use client";
import { usePathname } from "next/navigation";
import Nav from "../UI/Navigation/Nav";
import Footer from "../UI/Navigation/Footer";

// company – „Dane firmy” z CMS (dla stopki), przekazywane z app/[locale]/layout.js
export default function ClientBody({ children, fontClassName, company }) {
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname.match(/^\/[a-z]{2}$/); // e.g., /en, /pl

  return (
    <div className={`${fontClassName} ${!isHomePage ? "pt-24" : ""}`}>
      <Nav />
      <main>{children}</main>
      <Footer company={company} />
    </div>
  );
}
