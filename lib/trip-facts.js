import { hasText, lexicalToPlain } from "@/lib/richtext";

// Skrót najważniejszych informacji u góry podstrony wycieczki (cena, dni, godzina wyjazdu).
// Nic się tu nie wpisuje – wszystko pochodzi z sekcji „Cennik”, „Dni wyjazdów” i „Program”,
// więc po zmianie ceny w panelu zmienia się też u góry.

export const DAYS = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Nd"];

const TIME = String.raw`\d{1,2}[:.]\d{2}`;
const CLOCK = new RegExp(`^${TIME}`);
const LEADING_TIME = new RegExp(`^(${TIME}(?:\\s*[-–/]\\s*${TIME})?)\\s*[-–:]?\\s+(.+)$`, "s");

// wiersz cennika bez nazwy (albo bez ceny) = nagłówek części, np. „Dodatkowo płatne”
export const priceSection = (row) => {
  if (!row.label?.trim()) return row.price?.trim() || row.price2?.trim() || null;
  return row.price?.trim() || row.price2?.trim() ? null : row.label;
};

// punkt programu: godzina z osobnego pola albo z początku opisu („8:00 - Wyjazd”)
export function programItem({ time, text = "" }) {
  if (time?.trim()) return { time: time.trim().replace(/^\((.*)\)$/, "$1"), text };
  const m = text?.match(LEADING_TIME);
  return m ? { time: m[1], text: m[2] } : { time: null, text };
}

const amount = (price = "") => {
  const m = price.replace(/\s/g, "").match(/\d+(?:[.,]\d+)?/);
  return m ? Number(m[0].replace(",", ".")) : Infinity;
};

export function tripFacts(layout = []) {
  const find = (type) => layout.find((b) => b.blockType === type);

  // cena: pierwszy wiersz cennika (zwykle bilet normalny); przy dwóch terminach – niższa, z „od”
  const row = find("prices")?.rows?.find((r) => !priceSection(r) && /\d/.test(r.price ?? ""));
  const options = row ? [row.price, find("prices").col3 && row.price2].filter((p) => p?.trim()) : [];
  const lowest = [...options].sort((a, b) => amount(a) - amount(b))[0];
  const price = lowest && {
    label: row.label,
    value: lowest.replace(/\*+$/, "").trim(),
    from: new Set(options.map(amount)).size > 1,
  };

  const daysBlock = find("days");
  const days = daysBlock && (daysBlock.days?.length ? DAYS.filter((d) => daysBlock.days.includes(d)) : DAYS);

  const first = find("program")?.items?.[0];
  const start = first ? programItem(first).time : null;

  return {
    price: price && price.value.length <= 20 ? price : null,
    days: days ?? null,
    departure: start && CLOCK.test(start) ? start : null,
    // „Rezerwacja wyłącznie telefonicznie” w sekcji z dniami -> telefon zamiast rezerwacji online
    phoneOnly: Boolean(daysBlock?.showCallInfo),
  };
}

// długie opisy (np. zabytki Wiednia) wyglądają źle w kafelkach obok siebie
export const isLongList = (items = []) =>
  items.some((i) => hasText(i.text) && lexicalToPlain(i.text).length > 260);
