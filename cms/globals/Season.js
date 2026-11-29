import { revalidateSite } from "../hooks/revalidate";

const tripList = (name, label, description) => ({
  name,
  type: "relationship",
  relationTo: "trips",
  hasMany: true,
  label,
  admin: { isSortable: true, description },
});

// Przełącznik lato/zima i to, które wycieczki (w jakiej kolejności)
// pokazujemy na liście i w karuzeli na stronie głównej.
export const Season = {
  slug: "season",
  label: "Ustawienia sezonu",
  admin: { group: "Ustawienia" },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      name: "isWinter",
      type: "checkbox",
      label: "Oferta zimowa aktywna",
      admin: {
        description:
          "Zaznaczone = zimowa lista wycieczek, zimowe zdjęcia i zimowa karuzela na stronie głównej.",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Zima",
          fields: [
            tripList(
              "tripsWinter",
              "Lista wycieczek (zima)",
              "Kolejność = kolejność na stronie /wycieczki-jednodniowe. Przeciągnij, aby zmienić.",
            ),
            tripList("carouselWinter", "Karuzela na stronie głównej (zima)"),
          ],
        },
        {
          label: "Lato",
          fields: [
            tripList(
              "tripsSummer",
              "Lista wycieczek (lato)",
              "3 pierwsze polecane trafiają do dużych kart na górze, reszta do sekcji Polska / Zagranica / Aktywnie.",
            ),
            tripList("carouselSummer", "Karuzela na stronie głównej (lato)"),
          ],
        },
        {
          label: "Kuligi",
          fields: [
            tripList(
              "sleighs",
              "Kuligi na stronie /kuligi",
              "Kolejność = kolejność na stronie. Kulig, którego tu nie ma (np. sylwestrowy poza sezonem), nie pojawi się na liście, ale jego podstrona dalej działa.",
            ),
          ],
        },
      ],
    },
  ],
};
