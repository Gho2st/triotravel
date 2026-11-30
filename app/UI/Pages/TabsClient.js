"use client";
import { useState } from "react";
import ClickButton from "@/app/UI/Buttons/ClickButton";

// Zakładki (sekcja „Zakładki” w CMS) – np. Uwagi / Informacje / Ulgi na stronie Kasprowego.
const COLS = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" };

export default function TabsClient({ tabs = [], open = 0 }) {
  const [active, setActive] = useState(Math.min(open, tabs.length - 1));
  const tab = tabs[active];
  return (
    <div>
      <div className={`grid ${COLS[Math.min(tabs.length, 4)] ?? "grid-cols-4"} gap-2 md:gap-16 justify-center mt-16`}>
        {tabs.map((t, i) => (
          <ClickButton
            key={t.id ?? i}
            onClick={() => setActive(i)}
            text={t.label}
            bgColor={active === i ? "bg-blue-700" : "bg-customBlue"}
          />
        ))}
      </div>
      {tab && (
        <div className="text-center mt-20 md:w-3/4 mx-auto">
          <h3 className="text-2xl xl:text-3xl font-medium">{tab.label}</h3>
          <p className="xl:text-lg mt-10">{tab.content}</p>
        </div>
      )}
    </div>
  );
}
