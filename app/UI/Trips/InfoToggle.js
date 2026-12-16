import { ChevronDown } from "lucide-react";

// Rozwijane informacje o wycieczce (np. „Warunki uczestnictwa”, „Co zabrać”).
// Zwykłe <details> – działa bez JavaScriptu, a treść widzą też wyszukiwarki.
export default function InfoToggle({ label, children, className = "" }) {
  return (
    <details className={`toggle group rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 ${className}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 md:px-6 md:py-5 font-semibold text-slate-900 md:text-lg hover:text-customBlue [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          className="h-5 w-5 shrink-0 text-customBlue transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="px-5 pb-5 md:px-6 md:pb-6 leading-relaxed text-slate-700">{children}</div>
    </details>
  );
}
