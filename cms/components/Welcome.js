// Ekran startowy panelu CMS – krótka instrukcja dla redaktora.
const box = {
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: 8,
  padding: "16px 20px",
  background: "var(--theme-elevation-50)",
};

const steps = [
  {
    title: "Nowa wycieczka",
    items: [
      "Wycieczki → „Utwórz nowy”.",
      "Zakładka „Karta wycieczki”: tytuł, krótki opis, zdjęcie.",
      "Zakładka „Podstrona”: nagłówek, wstęp i sekcje (cennik, program, FAQ…) – dodajesz je przyciskiem „Dodaj sekcję”, kolejność zmieniasz przeciągając.",
      "„Opublikuj zmiany”. Żeby pojawiła się na liście wycieczek lub w karuzeli – dodaj ją w „Ustawienia sezonu”.",
    ],
  },
  {
    title: "Zmiana ceny, tekstu, zdjęcia",
    items: [
      "Otwórz wycieczkę, zmień i kliknij „Opublikuj zmiany” – strona zmieni się po kilku sekundach.",
      "„Zapisz wersję roboczą” + „Podgląd” = zobaczysz zmiany, zanim zobaczą je klienci.",
      "Coś poszło nie tak? Zakładka „Wersje” u góry – przywrócisz poprzednią wersję.",
      "Usunięte przez pomyłkę? Na liście kliknij „Kosz” i przywróć. Uwaga: opcja „usuń na stałe” omija kosz.",
    ],
  },
  {
    title: "Języki",
    items: [
      "Piszesz tylko po polsku. Po zapisie pozostałe 5 języków tłumaczy się samo (ok. minuty) – status widać po prawej („Tłumaczenie”).",
      "Chcesz poprawić tłumaczenie? Przełącz język u góry (np. English), popraw i zapisz – poprawka zostanie, dopóki nie zmienisz tekstu po polsku.",
    ],
  },
  {
    title: "Lato / zima, kuligi",
    items: [
      "Ustawienia sezonu → „Oferta zimowa aktywna”. Tam też ustawiasz, które wycieczki i w jakiej kolejności są na liście, w karuzeli i na stronie kuligów.",
      "Kulig to też „Wycieczka” – po prawej wybierz „Rodzaj: Kulig”.",
    ],
  },
  {
    title: "Strony (transport, Kasprowy, partnerzy…)",
    items: [
      "Strony → wybierz stronę. Teksty, ceny i zdjęcia są w „Sekcjach strony” – tak samo jak w wycieczkach.",
      "„Lista wycieczek” i „Lista kuligów”: tu zmieniasz teksty i FAQ, a same karty w „Ustawienia sezonu”.",
      "Katalog oferty (PDF): Strony → „Oferta (PDF)” → podmień plik po polsku i plik dla pozostałych języków.",
    ],
  },
  {
    title: "Zdjęcia",
    items: [
      "Możesz wgrywać prosto z telefonu lub aparatu – zmniejszą się same.",
      "Podmiana zdjęcia w całym serwisie: Zdjęcia → otwórz → usuń plik krzyżykiem → wgraj nowy → „Zapisz”.",
    ],
  },
  {
    title: "Strona główna, blog, kontakt",
    items: [
      "Strona główna: slajdy na górze (zdjęcie, tekst, wycieczka, sezon), „O nas”, „Dlaczego my”, „Usługi”, opinie.",
      "Blog: „Utwórz nowy”, wpisz tytuł i treść, „Opublikuj zmiany”.",
      "Dane firmy: telefon, e-mail, adres, godziny otwarcia – zmieniają się na całej stronie.",
    ],
  },
];

export default function Welcome() {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ marginBottom: 8 }}>Witaj w panelu TrioTravel 👋</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>Najczęstsze czynności:</p>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {steps.map((s) => (
          <div key={s.title} style={box}>
            <h4 style={{ marginBottom: 8 }}>{s.title}</h4>
            <ol style={{ paddingLeft: 18, margin: 0, display: "grid", gap: 6 }}>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
