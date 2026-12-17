import { imageVariant } from "./images";

// next.config.mjs → images.loaderFile
export default function imageLoader({ src, width }) {
  return imageVariant(src, width);
}
