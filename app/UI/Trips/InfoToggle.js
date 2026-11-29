"use client";

import { useState } from "react";
import ClickButton from "@/app/UI/Buttons/ClickButton";

// Przycisk rozwijający dodatkowe informacje o wycieczce
// (np. "Warunki uczestnictwa", "Co zabrać"). Treść podajesz jako children:
//
//   <InfoToggle label={t("buttons.header")}>
//     <ul className="text-lg mt-10">...</ul>
//   </InfoToggle>
export default function InfoToggle({ label, children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex justify-center mt-16">
        <ClickButton
          onClick={() => setOpen((prev) => !prev)}
          text={label}
          bgColor={open ? "bg-blue-700" : "bg-customBlue"}
        />
      </div>
      {open && (
        <div className="text-center mt-10 md:w-3/4 mx-auto">{children}</div>
      )}
    </>
  );
}
