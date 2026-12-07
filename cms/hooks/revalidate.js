import { revalidatePath, revalidateTag } from "next/cache";

// Po zapisie w panelu odświeża wszystkie strony (strona jest mała, więc to tanie)
// i dane z CMS trzymane w cache (tag "cms" – lib/cms-cache.js).
// Poza Next.js (np. skrypt seed) revalidatePath rzuca błąd – wtedy pomijamy.
export function revalidateSite({ req }) {
  if (req?.context?.skipRevalidate) return;
  try {
    revalidateTag("cms", { expire: 0 });
    revalidatePath("/", "layout");
  } catch (err) {
    req?.payload?.logger?.warn(`Pominięto odświeżenie strony: ${err.message}`);
  }
}
