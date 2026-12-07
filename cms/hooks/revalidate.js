import { revalidateTag } from "next/cache";

// Po zapisie w panelu odświeża strony, których zapis dotyczy – czyści etykiety cache opisane
// w lib/cms-cache.js. Reszta serwisu zostaje w cache i nie budzi bazy.

const TAGS = {
  posts: () => ["posts"],
  trips: (doc) => ["trips", `trip:${doc.id}`],
  pages: (doc) => [`page:${doc.key}`],
  documents: () => ["page:offer"],
  media: () => ["cms"], // zdjęcie może być wszędzie
  // ustawienia globalne: etykieta = nazwa
  season: () => ["season"],
  company: () => ["company"],
  homepage: () => ["homepage"],
};

// zapis wersji roboczej – klienci jej nie widzą, więc nie ma czego odświeżać
const isDraftSave = (doc, req) => doc?._status === "draft" && String(req?.query?.draft) === "true";

export function revalidate({ doc, req, slug }) {
  if (req?.context?.skipRevalidate || isDraftSave(doc, req)) return;
  // Next czyści etykiety po obsłużeniu żądania, więc zapis jest już wtedy w bazie. Nie przenosić do
  // after() – czekałoby na koniec tłumaczenia w tle (autoTranslate.js), nawet minutę.
  try {
    for (const tag of TAGS[slug](doc)) revalidateTag(tag, { expire: 0 });
  } catch (err) {
    // poza Next.js (np. skrypt seed) nie ma czego odświeżać
    req?.payload?.logger?.warn(`Pominięto odświeżenie strony: ${err.message}`);
  }
}

// hooki kolekcji (afterChange / afterDelete) i ustawień globalnych (afterChange)
export const revalidateSite = ({ doc, req, collection, global }) =>
  revalidate({ doc, req, slug: collection?.slug ?? global?.slug });
