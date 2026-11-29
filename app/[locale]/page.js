import About from "../UI/Homepage/About";
import Cta from "../UI/Homepage/Cta";
import Hero from "../UI/Homepage/Hero";
import Offer from "../UI/Homepage/Offer";
import Why from "../UI/Homepage/Why";
import Services from "../UI/Homepage/Services";
import Reviews from "../UI/Reviews";
import FacebookPosts from "../UI/Homepage/FacebookPosts";
import { createMetadata } from "@/lib/metadata";
import { getCarouselItems, getSeason, getTripLinkMap } from "@/lib/cms";

export const generateMetadata = createMetadata("metadata.homepage", "/");

export default async function Home({ params }) {
  const { locale } = await params;
  // sezon i karuzelę edytujesz w panelu CMS (/cms → Ustawienia sezonu)
  const [season, carousel, tripLinks] = await Promise.all([
    getSeason(locale),
    getCarouselItems(locale),
    getTripLinkMap(locale),
  ]);

  return (
    <>
      <Hero isWinter={Boolean(season.isWinter)} tripLinks={tripLinks} />
      <About />
      <Offer items={carousel} />
      <FacebookPosts />
      <Why />
      <Services />
      <Reviews />
      <Cta />
    </>
  );
}
