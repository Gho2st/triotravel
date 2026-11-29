import About from "../UI/Homepage/About";
import Cta from "../UI/Homepage/Cta";
import Hero from "../UI/Homepage/Hero";
import Offer from "../UI/Homepage/Offer";
import Why from "../UI/Homepage/Why";
import Services from "../UI/Homepage/Services";
import Reviews from "../UI/Reviews";
import FacebookPosts from "../UI/Homepage/FacebookPosts";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata("metadata.homepage", "/");

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Offer />
      <FacebookPosts />
      <Why />
      <Services />
      <Reviews />
      <Cta />
    </>
  );
}
