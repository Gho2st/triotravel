// Bloki, z których składa się podstrona wycieczki ("Sekcje strony").
// Każdy blok odpowiada istniejącemu komponentowi na stronie – patrz app/UI/Trips/TripBlocks.js.
import { richText } from "../editor";

const text = (name, label, extra = {}) => ({
  name,
  type: "text",
  label,
  localized: true,
  ...extra,
});

// dłuższy tekst – edytor z pogrubieniem, kursywą i linkami
const textarea = (name, label, extra = {}) => richText(name, label, extra);

export const ICONS = [
  { label: "Góry", value: "mountain" },
  { label: "Drzewa", value: "trees" },
  { label: "Oko / widok", value: "eye" },
  { label: "Informacja", value: "info" },
  { label: "Zegar", value: "timer" },
  { label: "Nocleg", value: "bed" },
  { label: "Ptaszek", value: "check" },
  { label: "Pinezka", value: "mappin" },
  { label: "Śnieżynka", value: "snowflake" },
  { label: "Kamera", value: "camera" },
  { label: "Gwiazdka", value: "sparkles" },
  { label: "Kościół", value: "church" },
  { label: "Kawa", value: "coffee" },
];

export const DAYS = [
  { label: "Poniedziałek", value: "Pon" },
  { label: "Wtorek", value: "Wt" },
  { label: "Środa", value: "Śr" },
  { label: "Czwartek", value: "Czw" },
  { label: "Piątek", value: "Pt" },
  { label: "Sobota", value: "Sob" },
  { label: "Niedziela", value: "Nd" },
];

export const WIDGETS = [
  { label: "Informacje o wyjeździe na Słowację", value: "slovakia" },
  { label: "Majer – przewoźnik (Wiedeń/Budapeszt/Tatry)", value: "majer" },
  { label: "Ciekawostka o spływie Dunajcem", value: "funfact" },
  { label: "Zobacz też: Tatry i Zakopane", value: "tatryZakopane" },
  { label: "Instagram (rowery elektryczne)", value: "instagram" },
];

const TextImage = {
  slug: "textImage",
  labels: { singular: "Tekst ze zdjęciem", plural: "Teksty ze zdjęciem" },
  fields: [
    text("heading", "Nagłówek"),
    textarea("text", "Tekst"),
    text("listHeading", "Nagłówek listy"),
    {
      name: "items",
      type: "array",
      label: "Punkty listy",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [
        {
          type: "row",
          fields: [
            { name: "icon", type: "select", label: "Ikona", options: ICONS, defaultValue: "check", admin: { width: "30%" } },
            text("text", "Tekst", { admin: { width: "70%" } }),
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "image", type: "upload", relationTo: "media", label: "Zdjęcie" },
        text("imageCaption", "Podpis na zdjęciu (np. miejsce)"),
        {
          name: "imagePosition",
          type: "radio",
          label: "Zdjęcie po",
          defaultValue: "right",
          options: [
            { label: "prawej", value: "right" },
            { label: "lewej", value: "left" },
          ],
        },
      ],
    },
    {
      name: "buttons",
      type: "array",
      label: "Przyciski",
      labels: { singular: "Przycisk", plural: "Przyciski" },
      admin: {
        description:
          "Pierwszy przycisk jest wyróżniony. Adresy: /rezerwacje, /kontakt, #galeria (galeria na dole), #szczegoly-wycieczki (cennik i program).",
      },
      fields: [
        {
          type: "row",
          fields: [
            text("label", "Tekst"),
            { name: "link", type: "text", label: "Adres", required: true },
          ],
        },
      ],
    },
  ],
};

const List = {
  slug: "list",
  labels: { singular: "Lista wyróżniona", plural: "Listy wyróżnione" },
  fields: [
    text("title", "Nagłówek"),
    {
      name: "items",
      type: "array",
      label: "Punkty",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [textarea("text", "Tekst")],
    },
    textarea("note", "Tekst pod listą"),
  ],
};

const Prices = {
  slug: "prices",
  labels: { singular: "Cennik", plural: "Cenniki" },
  fields: [
    {
      type: "row",
      fields: [
        text("col1", "Nagłówek kolumny 1", { defaultValue: "Bilet" }),
        text("col2", "Nagłówek kolumny 2", { defaultValue: "Cena" }),
        text("col3", "Nagłówek kolumny 3 (opcjonalnie)", {
          admin: { description: "Np. druga cena (inny termin). Puste = 2 kolumny." },
        }),
      ],
    },
    {
      name: "rows",
      type: "array",
      label: "Wiersze",
      labels: { singular: "Wiersz", plural: "Wiersze" },
      admin: {
        description:
          "Np. „Bilet normalny” – „100 PLN”. Wiersz z pustą nazwą = nagłówek sekcji (np. „Dodatkowo płatne”).",
      },
      fields: [
        {
          type: "row",
          fields: [
            text("label", "Nazwa", { admin: { width: "50%" } }),
            text("price", "Cena", { admin: { width: "25%" } }),
            text("price2", "Cena (kolumna 3)", {
              admin: { width: "25%", condition: (_, __, { blockData }) => Boolean(blockData?.col3) },
            }),
          ],
        },
      ],
    },
    textarea("note", "Tekst pod cennikiem (co obejmuje cena itp.)"),
  ],
};

const Program = {
  slug: "program",
  labels: { singular: "Program wycieczki", plural: "Programy wycieczki" },
  fields: [
    text("title", "Nagłówek", { defaultValue: "Program wycieczki" }),
    {
      name: "items",
      type: "array",
      label: "Punkty programu",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [
        {
          type: "row",
          fields: [
            { name: "time", type: "text", label: "Godzina (opcjonalnie)", admin: { width: "25%" } },
            text("text", "Opis", { admin: { width: "75%" } }),
          ],
        },
      ],
    },
    textarea("info", "Uwagi pod programem"),
  ],
};

const Days = {
  slug: "days",
  labels: { singular: "Dni wyjazdów", plural: "Dni wyjazdów" },
  fields: [
    {
      name: "days",
      type: "select",
      label: "Dni, w które odbywa się wycieczka",
      hasMany: true,
      options: DAYS,
      admin: { description: "Puste = codziennie." },
    },
    { name: "showCallInfo", type: "checkbox", label: "Pokaż informację „zadzwoń, aby ustalić termin”" },
    { name: "details", type: "checkbox", label: "Pokaż dodatkowe szczegóły" },
  ],
};

const Toggle = {
  slug: "toggle",
  labels: { singular: "Rozwijane informacje", plural: "Rozwijane informacje" },
  fields: [
    text("label", "Tekst przycisku", { defaultValue: "Warunki uczestnictwa" }),
    {
      name: "items",
      type: "array",
      label: "Treść",
      labels: { singular: "Akapit / punkt", plural: "Akapity / punkty" },
      admin: { description: "Jeden element = akapit, kilka = lista." },
      fields: [textarea("text", "Tekst")],
    },
  ],
};

const Faq = {
  slug: "faq",
  labels: { singular: "Pytania i odpowiedzi (FAQ)", plural: "FAQ" },
  fields: [
    text("heading", "Nagłówek", { defaultValue: "Najczęściej zadawane pytania (FAQ)" }),
    textarea("intro", "Tekst pod nagłówkiem"),
    {
      name: "items",
      type: "array",
      label: "Pytania",
      labels: { singular: "Pytanie", plural: "Pytania" },
      fields: [text("question", "Pytanie"), textarea("answer", "Odpowiedź")],
    },
  ],
};

const Why = {
  slug: "why",
  labels: { singular: "Dlaczego warto", plural: "Dlaczego warto" },
  fields: [
    text("heading", "Nagłówek"),
    {
      name: "items",
      type: "array",
      label: "Powody",
      labels: { singular: "Powód", plural: "Powody" },
      fields: [text("text", "Tekst")],
    },
  ],
};

const Heading = {
  slug: "heading",
  labels: { singular: "Nagłówek", plural: "Nagłówki" },
  fields: [
    text("title", "Nagłówek"),
    text("subtitle", "Podtytuł (mniejszy, opcjonalnie)"),
  ],
};

const Checklist = {
  slug: "checklist",
  labels: { singular: "Lista z ptaszkami", plural: "Listy z ptaszkami" },
  fields: [
    text("title", "Nagłówek (np. „W cenie”)"),
    {
      name: "items",
      type: "array",
      label: "Punkty",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [text("text", "Tekst")],
    },
  ],
};

const Paragraph = {
  slug: "text",
  labels: { singular: "Akapit", plural: "Akapity" },
  fields: [textarea("text", "Tekst")],
};

const Buttons = {
  slug: "buttons",
  labels: { singular: "Przyciski", plural: "Przyciski" },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Przyciski",
      labels: { singular: "Przycisk", plural: "Przyciski" },
      fields: [
        {
          type: "row",
          fields: [
            text("label", "Tekst"),
            { name: "link", type: "text", label: "Adres (np. /kontakt)", required: true },
          ],
        },
      ],
    },
  ],
};

const Widget = {
  slug: "widget",
  labels: { singular: "Gotowa sekcja", plural: "Gotowe sekcje" },
  fields: [
    {
      name: "type",
      type: "select",
      label: "Sekcja",
      required: true,
      options: WIDGETS,
    },
  ],
};

export const TRIP_BLOCKS = [
  TextImage,
  Heading,
  List,
  Checklist,
  Prices,
  Program,
  Days,
  Toggle,
  Faq,
  Why,
  Paragraph,
  Buttons,
  Widget,
];
