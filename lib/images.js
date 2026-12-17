// Mniejsze kopie zdjęć z CMS. Payload robi je przy wgrywaniu (cms/collections/Media.js), a next/image
// (przez lib/image-loader.js) wybiera odpowiednią do ekranu – bez płatnej optymalizacji Vercela.
//   foto.webp (do 2000 px) -> foto-w640.webp, foto-w1200.webp
// Zmiana szerokości wymaga zrobienia kopii od nowa dla wszystkich zdjęć w bibliotece.
export const IMAGE_WIDTHS = [640, 1200];

export const variantName = (name, width) => `${name}-w${width}.webp`;

const BLOB_IMAGE = /^(https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\/.+)\.(?:webp|png|jpe?g)$/i;

// Adres kopii co najmniej o podanej szerokości; większe ekrany i pliki spoza CMS – oryginał
export function imageVariant(url, width) {
  const size = IMAGE_WIDTHS.find((w) => w >= width);
  const base = size && url?.match(BLOB_IMAGE)?.[1];
  return base ? variantName(base, size) : url;
}

// Zdjęcie w tle (klasa photo-bg w globals.css): na telefonie mniejsza kopia. shade = ściemnienie na dole.
export const photoBackground = (url, shade = 0.5) => ({
  "--photo-shade": shade,
  ...(url && { "--photo": `url("${url}")`, "--photo-sm": `url("${imageVariant(url, 1200)}")` }),
});
