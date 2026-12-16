import SectionTitle from "./SectionTitle";
import { programItem } from "@/lib/trip-facts";

// Program jako oś czasu; items z CMS: { time, text }
export default function TripProgram({ items, title, info }) {
  return (
    <div className="max-w-3xl mx-auto">
      {title && <SectionTitle className="mb-8 md:mb-10">{title}</SectionTitle>}
      <ol>
        {items.map((raw, i) => {
          const { time, text } = programItem(raw);
          return (
            <li key={raw.id ?? i} className="group relative flex gap-4 md:gap-5 pb-6 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute start-[7px] top-4 bottom-[-0.5rem] w-0.5 bg-slate-200 group-last:hidden"
              />
              <span
                aria-hidden="true"
                className="relative mt-1.5 h-4 w-4 shrink-0 rounded-full border-4 border-[#CE0C22] bg-white"
              />
              <div className="min-w-0 sm:flex sm:gap-4">
                {time && (
                  <span className="block shrink-0 font-semibold text-customBlue md:text-lg sm:min-w-28">
                    {time}
                  </span>
                )}
                <span className="block text-slate-700 md:text-lg">{text}</span>
              </div>
            </li>
          );
        })}
      </ol>
      {info && <p className="mt-6 ps-8 md:ps-9 text-sm text-slate-600">{info}</p>}
    </div>
  );
}
