import { Check } from "lucide-react";

export default function CheckList({ title, items }) {
  return (
    <div className="max-w-3xl mx-auto rounded-2xl bg-slate-50 p-6 md:p-8">
      {title && <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-5">{title}</h3>}
      <ul className="flex flex-col gap-3 md:text-lg text-slate-700">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="mt-1 h-5 w-5 shrink-0 text-customRed" strokeWidth={3} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
