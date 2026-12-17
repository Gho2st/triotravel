import { after } from "next/server";
import { del, list } from "@vercel/blob";

// Przeglądarka wgrywa oryginał (np. 8 MB .jpg) prosto do Vercel Blob, a Payload zapisuje obok
// zmniejszony .webp (i jego mniejsze kopie), a o oryginale zapomina. Każde wgranie ma własny folder (_objectKey), więc
// wszystko w nim poza zapisanymi plikami można usunąć.
export function removeOriginal({ doc, previousDoc, req }) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const folder = doc._objectKey;
  if (!token || !doc.filename || doc.filename === previousDoc?.filename) return;
  if (!/^[0-9a-f-]{36}$/i.test(folder ?? "")) return; // tylko folder pojedynczego wgrania

  const keep = new Set(
    [doc, ...Object.values(doc.sizes ?? {})].filter((f) => f?.filename).map((f) => `${folder}/${f.filename}`),
  );
  const job = async () => {
    try {
      const { blobs } = await list({ token, prefix: `${folder}/` });
      const extra = blobs.filter((b) => !keep.has(b.pathname));
      // brak któregoś zapisanego pliku = coś poszło nie tak – wtedy niczego nie ruszamy
      if (extra.length > 0 && blobs.length - extra.length === keep.size) await del(extra.map((b) => b.url), { token });
    } catch (err) {
      req.payload.logger.warn(`Nie usunięto oryginału zdjęcia ${doc.filename}: ${err.message}`);
    }
  };
  // po odpowiedzi – wtyczka Blob wysyła zmniejszony plik dopiero po tym hooku
  try {
    after(job);
  } catch {
    // skrypt poza Next.js – wgrywa z dysku, oryginału w Blob nie ma
  }
}
