import { revalidateSite } from "../hooks/revalidate";
import { afterTranslateGlobal, beforeTranslate, translationFields } from "../hooks/autoTranslate";

// Dane kontaktowe firmy – stopka, ikony na stronie głównej, strona Kontakt.
export const Company = {
  slug: "company",
  label: "Dane firmy (kontakt)",
  admin: { group: "Ustawienia" },
  access: { read: () => true },
  hooks: {
    beforeChange: [beforeTranslate],
    afterChange: [revalidateSite, afterTranslateGlobal()],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "phone", type: "text", label: "Telefon", admin: { description: "Np. +48 881 201 205" } },
        { name: "email", type: "email", label: "E-mail" },
      ],
    },
    { name: "address", type: "text", label: "Adres biura", admin: { description: "Np. ul. Kościuszki 23A, 34-500 Zakopane" } },
    {
      type: "row",
      fields: [
        { name: "whatsapp", type: "text", label: "WhatsApp (numer)", admin: { description: "Puste = ten sam co telefon" } },
        { name: "facebook", type: "text", label: "Facebook (link)" },
        { name: "instagram", type: "text", label: "Instagram (link)" },
      ],
    },
    {
      name: "hours",
      type: "array",
      label: "Godziny otwarcia",
      labels: { singular: "Wiersz", plural: "Wiersze" },
      fields: [
        {
          type: "row",
          fields: [
            { name: "days", type: "text", label: "Dni", localized: true, admin: { description: "Np. Poniedziałek - Piątek" } },
            { name: "time", type: "text", label: "Godziny", admin: { description: "Np. 9:00 - 17:00" } },
          ],
        },
      ],
    },
    ...translationFields,
  ],
};

// "+48 881 201 205" -> "+48881201205" (dla linków tel: i wa.me)
export const phoneDigits = (phone = "") => phone.replace(/[^\d+]/g, "");
