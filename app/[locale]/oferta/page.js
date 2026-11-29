import FlipBook from "./FlipBook";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata("metadata.oferta", "/oferta");

export default function Oferta() {
  return <FlipBook />;
}
