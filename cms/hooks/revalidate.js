import { revalidatePath } from "next/cache";

// Po zapisie w panelu odświeża wszystkie strony (strona jest mała, więc to tanie).
// Poza Next.js (np. skrypt seed) revalidatePath rzuca błąd – wtedy pomijamy.
export function revalidateSite({ req }) {
  if (req?.context?.skipRevalidate) return;
  try {
    revalidatePath("/", "layout");
  } catch (err) {
    req?.payload?.logger?.warn(`Pominięto odświeżenie strony: ${err.message}`);
  }
}
