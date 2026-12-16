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
  { label: "Autobus", value: "bus" },
  { label: "Tarcza / bezpieczeństwo", value: "shield" },
  { label: "Zegar (okrągły)", value: "clock" },
  { label: "Cena / metka", value: "tag" },
  { label: "Samolot", value: "plane" },
  { label: "Globus", value: "globe" },
  { label: "Lista kontrolna", value: "clipboard" },
  { label: "Łóżko", value: "bedDouble" },
  { label: "Dokument", value: "file" },
  { label: "Ludzie", value: "users" },
  { label: "Klucz / serwis", value: "wrench" },
  { label: "Telefon", value: "phone" },
];

export const COLORS = [
  { label: "Niebieski", value: "blue" },
  { label: "Zielony", value: "green" },
  { label: "Fioletowy", value: "purple" },
  { label: "Żółty", value: "yellow" },
  { label: "Czerwony", value: "red" },
];

// ikona + kolor w jednym wierszu (sekcje stron: kafelki, usługi, punkty)
const iconRow = (extra = []) => ({
  type: "row",
  fields: [
    { name: "icon", type: "select", label: "Ikona", options: ICONS, defaultValue: "check", admin: { width: "50%" } },
    { name: "color", type: "select", label: "Kolor ikony", options: COLORS, defaultValue: "blue", admin: { width: "50%" } },
    ...extra,
  ],
});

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
  { label: "Telefon firmy (z „Dane firmy”)", value: "phone" },
  { label: "Rezerwacja online (widżet Droplabs)", value: "droplabs" },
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
          "Np. „Bilet normalny” – „100 PLN”. Wiersz z pustą nazwą = nagłówek sekcji (np. „Dodatkowo płatne”). Cena z pierwszego wiersza pokazuje się też u góry strony, obok przycisku rezerwacji.",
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
      admin: { description: "Puste = codziennie. Dni pokazują się też u góry strony." },
    },
    { name: "showCallInfo", type: "checkbox", label: "Rezerwacja tylko telefoniczna (na stronie przycisk „Zadzwoń” zamiast „Zarezerwuj”)" },
    { name: "details", type: "checkbox", admin: { hidden: true } }, // nieużywane – zostaje, żeby nie zmieniać bazy
    text("note", "Własny opis pod dniami (opcjonalnie)", {
      admin: { description: "Puste = opis automatyczny, np. „Wycieczka odbywa się codziennie”." },
    }),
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

// ---------- sekcje dostępne tylko na stronach (Strony: transport, Kasprowy itd.) ----------

const Cards = {
  slug: "cards",
  labels: { singular: "Kafelki (ikona, tytuł, tekst)", plural: "Kafelki" },
  fields: [
    text("heading", "Nagłówek"),
    {
      name: "items",
      type: "array",
      label: "Kafelki",
      labels: { singular: "Kafelek", plural: "Kafelki" },
      fields: [iconRow(), text("title", "Tytuł"), textarea("text", "Tekst")],
    },
  ],
};

const Features = {
  slug: "features",
  labels: { singular: "Usługi z ikonami (jedna pod drugą)", plural: "Usługi z ikonami" },
  fields: [
    text("heading", "Nagłówek"),
    {
      name: "items",
      type: "array",
      label: "Usługi",
      labels: { singular: "Usługa", plural: "Usługi" },
      fields: [iconRow(), text("title", "Tytuł"), textarea("text", "Opis")],
    },
  ],
};

const IconPoints = {
  slug: "iconPoints",
  labels: { singular: "Punkty z ikonami", plural: "Punkty z ikonami" },
  fields: [
    {
      name: "style",
      type: "radio",
      label: "Wygląd",
      defaultValue: "cards",
      options: [
        { label: "Białe kafelki na szarym tle", value: "cards" },
        { label: "Ikony w kółkach na białym tle", value: "plain" },
      ],
    },
    textarea("heading", "Nagłówek"),
    textarea("text", "Tekst pod nagłówkiem"),
    {
      name: "items",
      type: "array",
      label: "Punkty",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [iconRow(), text("text", "Tekst")],
    },
    textarea("note", "Tekst pod punktami"),
    {
      type: "row",
      fields: [
        text("buttonLabel", "Przycisk – tekst (opcjonalnie)"),
        { name: "buttonLink", type: "text", label: "Przycisk – adres (np. /kontakt)" },
      ],
    },
  ],
};

const Tabs = {
  slug: "tabs",
  labels: { singular: "Zakładki (np. Uwagi / Informacje / Ulgi)", plural: "Zakładki" },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Zakładki",
      labels: { singular: "Zakładka", plural: "Zakładki" },
      minRows: 1,
      fields: [text("label", "Nazwa zakładki"), textarea("text", "Treść")],
    },
    {
      name: "open",
      type: "number",
      label: "Która zakładka otwarta na start",
      defaultValue: 1,
      min: 1,
      admin: { description: "1 = pierwsza z lewej." },
    },
  ],
};

const PhotoBanner = {
  slug: "photoBanner",
  labels: { singular: "Sekcja na zdjęciu w tle", plural: "Sekcje na zdjęciu w tle" },
  fields: [
    { name: "background", type: "upload", relationTo: "media", label: "Zdjęcie w tle", required: true },
    text("heading", "Nagłówek"),
    textarea("text", "Tekst"),
    { name: "image", type: "upload", relationTo: "media", label: "Zdjęcie obok listy (opcjonalnie)" },
    text("listHeading", "Nagłówek listy"),
    {
      name: "items",
      type: "array",
      label: "Lista",
      labels: { singular: "Punkt", plural: "Punkty" },
      fields: [textarea("text", "Tekst")],
    },
    textarea("note", "Tekst pod listą"),
  ],
};

const GalleryBlock = {
  slug: "gallery",
  labels: { singular: "Galeria zdjęć", plural: "Galerie zdjęć" },
  fields: [
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: "Zdjęcia",
      required: true,
      admin: { isSortable: true },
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

const Intro = {
  slug: "intro",
  labels: { singular: "Nagłówek z kreską i wstęp", plural: "Nagłówki z kreską i wstęp" },
  fields: [text("heading", "Nagłówek (wielkie litery, z kreskami po bokach)"), textarea("text", "Tekst pod nagłówkiem")],
};

const Steps = {
  slug: "steps",
  labels: { singular: "Kroki (np. „Jak to działa?”)", plural: "Kroki" },
  fields: [
    text("heading", "Nagłówek"),
    textarea("text", "Tekst pod nagłówkiem"),
    {
      name: "items",
      type: "array",
      label: "Kroki (numerowane po kolei)",
      labels: { singular: "Krok", plural: "Kroki" },
      fields: [text("title", "Tytuł"), textarea("text", "Opis")],
    },
  ],
};

const WhyCards = {
  slug: "whyCards",
  labels: { singular: "Kafelki „Dlaczego warto” + zachęta", plural: "Kafelki „Dlaczego warto”" },
  fields: [
    text("heading", "Nagłówek"),
    textarea("text", "Tekst pod nagłówkiem"),
    {
      name: "items",
      type: "array",
      label: "Kafelki",
      labels: { singular: "Kafelek", plural: "Kafelki" },
      fields: [
        text("title", "Tytuł"),
        textarea("text", "Tekst"),
        {
          type: "row",
          fields: [
            text("linkLabel", "Link – tekst (opcjonalnie)"),
            { name: "link", type: "text", label: "Link – adres" },
          ],
        },
      ],
    },
    text("ctaHeading", "Zachęta na dole – nagłówek"),
    textarea("ctaText", "Zachęta na dole – tekst"),
    {
      type: "row",
      fields: [
        text("buttonLabel", "Przycisk – tekst"),
        { name: "buttonLink", type: "text", label: "Przycisk – adres", defaultValue: "/rezerwacje" },
      ],
    },
  ],
};

const TripList = {
  slug: "tripList",
  labels: { singular: "Lista wycieczek (z „Ustawień sezonu”)", plural: "Listy wycieczek" },
  fields: [
    {
      type: "collapsible",
      label: "Nagłówki grup",
      admin: {
        description:
          "Same wycieczki i ich kolejność ustawiasz w „Ustawienia sezonu”. Latem: polecane na górze, potem grupy wg kategorii. Zimą: jedna lista.",
      },
      fields: [
        text("popularHeading", "Lato – polecane"),
        text("polandHeading", "Lato – Polska"),
        text("foreignHeading", "Lato – za granicą"),
        text("activeHeading", "Lato – aktywnie"),
        text("winterHeading", "Zima – nagłówek listy"),
      ],
    },
  ],
};

const SleighList = {
  slug: "sleighList",
  labels: { singular: "Lista kuligów (z „Ustawień sezonu”)", plural: "Listy kuligów" },
  fields: [
    text("heading", "Nagłówek nad listą (opcjonalnie)", {
      admin: { description: "Kuligi i ich kolejność ustawiasz w „Ustawienia sezonu” → Kuligi." },
    }),
  ],
};

const HeroBanner = {
  slug: "heroBanner",
  labels: { singular: "Duże zdjęcie z tekstem", plural: "Duże zdjęcia z tekstem" },
  fields: [
    { name: "image", type: "upload", relationTo: "media", label: "Zdjęcie", required: true },
    text("heading", "Nagłówek"),
    textarea("text", "Tekst (większy)"),
    textarea("text2", "Tekst (mniejszy, pod spodem)"),
  ],
};

const emoji = { name: "emoji", type: "text", label: "Emoji (np. 🏔️)", admin: { width: "25%" } };

const EmojiCards = {
  slug: "emojiCards",
  labels: { singular: "Kafelki z emoji", plural: "Kafelki z emoji" },
  fields: [
    text("heading", "Nagłówek"),
    textarea("text", "Tekst pod nagłówkiem"),
    {
      name: "items",
      type: "array",
      label: "Kafelki",
      labels: { singular: "Kafelek", plural: "Kafelki" },
      fields: [
        { type: "row", fields: [emoji, text("title", "Tytuł", { admin: { width: "75%" } })] },
        textarea("text", "Tekst"),
      ],
    },
  ],
};

const LinkCards = {
  slug: "linkCards",
  labels: { singular: "Kafelki-odnośniki + kontakt", plural: "Kafelki-odnośniki" },
  fields: [
    text("heading", "Nagłówek"),
    {
      name: "items",
      type: "array",
      label: "Kafelki",
      labels: { singular: "Kafelek", plural: "Kafelki" },
      fields: [
        { type: "row", fields: [emoji, text("title", "Tytuł", { admin: { width: "75%" } })] },
        textarea("text", "Tekst"),
        {
          type: "row",
          fields: [
            text("linkLabel", "Tekst linku (np. Zobacz wycieczki)"),
            { name: "link", type: "text", label: "Adres (np. /kuligi)", required: true },
          ],
        },
      ],
    },
    text("ctaHeading", "Na dole – nagłówek"),
    textarea("ctaText", "Na dole – tekst"),
    {
      name: "buttons",
      type: "array",
      label: "Na dole – przyciski",
      labels: { singular: "Przycisk", plural: "Przyciski" },
      admin: { description: "Pierwszy niebieski, kolejne białe. Telefon: adres tel:+48881201205." },
      fields: [
        {
          type: "row",
          fields: [
            emoji,
            text("label", "Tekst", { admin: { width: "40%" } }),
            { name: "link", type: "text", label: "Adres", required: true, admin: { width: "35%" } },
          ],
        },
      ],
    },
  ],
};

const Facts = {
  slug: "facts",
  labels: { singular: "Karty ciekawostek", plural: "Karty ciekawostek" },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Ciekawostki",
      labels: { singular: "Ciekawostka", plural: "Ciekawostki" },
      fields: [text("title", "Tytuł"), textarea("text", "Tekst")],
    },
  ],
};

const Partners = {
  slug: "partners",
  labels: { singular: "Partnerzy", plural: "Partnerzy" },
  fields: [
    {
      name: "items",
      type: "array",
      label: "Partnerzy",
      labels: { singular: "Partner", plural: "Partnerzy" },
      fields: [
        {
          type: "row",
          fields: [
            text("name", "Nazwa"),
            { name: "link", type: "text", label: "Strona www (https://…)" },
          ],
        },
        textarea("text", "Opis"),
        { name: "logo", type: "upload", relationTo: "media", label: "Zdjęcie / logo" },
      ],
    },
  ],
};

// Strony (transport, Kasprowy itd.): wszystkie sekcje wycieczek + sekcje stron
export const PAGE_BLOCKS = [
  ...TRIP_BLOCKS,
  Intro,
  Cards,
  Features,
  IconPoints,
  Tabs,
  PhotoBanner,
  GalleryBlock,
  Steps,
  WhyCards,
  TripList,
  SleighList,
  HeroBanner,
  EmojiCards,
  LinkCards,
  Facts,
  Partners,
];
