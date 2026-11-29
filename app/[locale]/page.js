import About from "../UI/Homepage/About";
import Cta from "../UI/Homepage/Cta";
import Hero from "../UI/Homepage/Hero";
import Offer from "../UI/Homepage/Offer";
import Why from "../UI/Homepage/Why";
import Services from "../UI/Homepage/Services";
import Reviews from "../UI/Reviews";
import FacebookPosts from "../UI/Homepage/FacebookPosts";
import { createMetadata } from "@/lib/metadata";
import {
  getCarouselItems,
  getCompany,
  getHeroSlides,
  getHomepage,
  getTripImage,
} from "@/lib/cms";

export const generateMetadata = createMetadata("metadata.homepage", "/");

// Treści strony głównej edytujesz w panelu: /admin → Strona główna (slajdy, O nas, Dlaczego my,
// Usługi, Opinie, Sekcja Kasprowy), karuzelę w „Ustawienia sezonu”, kontakt w „Dane firmy”.
export default async function Home({ params }) {
  const { locale } = await params;
  const [home, slides, carousel, kasprowy, company] = await Promise.all([
    getHomepage(locale),
    getHeroSlides(locale),
    getCarouselItems(locale),
    getTripImage(locale, "kasprowy"),
    getCompany(locale),
  ]);

  return (
    <>
      <Hero slides={slides} company={company} />
      <About data={home.about ?? {}} />
      <Offer items={carousel} />
      <FacebookPosts />
      <Why data={home.why ?? {}} />
      <Services cards={home.services?.cards ?? []} />
      <Reviews data={home.reviews ?? {}} />
      <Cta data={home.cta ?? {}} background={kasprowy?.url} />
    </>
  );
}
