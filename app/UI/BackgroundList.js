import { CheckCircle2 } from "lucide-react";
import SectionTitle from "./SectionTitle";

// Lista w kafelkach; long = długie opisy (jedna kolumna, spokojniejszy tekst)
export default function BackgroundList({ title, items = [], text, long = false }) {
  return (
    <section className="rounded-3xl bg-slate-50 px-5 py-8 sm:p-10 lg:p-12">
      <SectionTitle>{title}</SectionTitle>
      {text && (
        <p className="mt-3 max-w-2xl mx-auto text-center text-slate-600 md:text-lg">{text}</p>
      )}
      <ul className={`mt-8 grid gap-3 sm:gap-4 ${long ? "max-w-4xl mx-auto" : "sm:grid-cols-2"}`}>
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-2xl bg-white p-4 sm:p-5 shadow-sm ring-1 ring-slate-200/70"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-customBlue" aria-hidden="true" />
            <span className={`min-w-0 text-slate-700 ${long ? "leading-relaxed" : "font-medium leading-snug"}`}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
