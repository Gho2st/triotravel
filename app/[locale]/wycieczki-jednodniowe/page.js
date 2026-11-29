import Header from "@/app/UI/Header";
import LineHeader from "@/app/UI/LineHeader";
import Card from "@/app/UI/Card";
import { getTranslations } from "next-intl/server";
import WhyTrips from "@/app/UI/Trips/WhyTrips";
import HowItWorks from "@/app/UI/Trips/HowItWorks";
import FAQSection from "@/app/UI/Trips/Faq";
import { getTripsPageArticles } from "@/lib/cms";
import { createMetadata } from "@/lib/metadata";

export const generateMetadata = createMetadata(
  "metadata.trips",
  "/wycieczki-jednodniowe",
);

export default async function Atrakcje({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "offer" });
  const f = await getTranslations({ locale, namespace: "offer.faq" });

  const faqData = {
    header: f("header"),
    text: f.raw("text"),
    list: f.raw("list"),
  };

  // sezon i wycieczki edytujesz w panelu CMS (/admin → Ustawienia sezonu, Wycieczki)
  const { isWinter, articles } = await getTripsPageArticles(locale);

  // 🎯 NOWA LOGIKA - HERO + KATEGORIE BEZ POWTÓRZEŃ
  // Top 3 polecane do hero
  const heroArticles = articles.filter((a) => a.popular).slice(0, 3);
  const heroLinks = new Set(heroArticles.map((a) => a.link));

  // Reszta - bez tych co już są w hero
  const remainingArticles = articles.filter((a) => !heroLinks.has(a.link));

  return (
    <>
      <section>
        {isWinter ? (
          <div className="px-6 bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 text-white py-10 xl:py-20 text-center">
            <h1 className="text-3xl md:text-5xl 2xl:text-6xl font-bold">
              {t("trips.winterHeader")}
            </h1>
            <p className="text-lg md:text-2xl mt-4 opacity-90">
              {t("trips.winterText")}
            </p>
          </div>
        ) : (
          <Header text={t("trips.header")} />
        )}

        {/* seo text */}
        <p className="my-10 px-6 text-center max-w-4xl mx-auto 2xl:text-xl">
          {t.rich("text2", {
            strong: (chunks) => <strong>{chunks}</strong>,
          })}
        </p>

        <HowItWorks />
      </section>

      <section className="px-6 md:px-20 2xl:px-32 py-16  2xl:py-24">
        {isWinter ? (
          /* ZIMA = jedna sekcja */
          <div className="mb-24">
            <LineHeader text={t("trips.winterHeader2")} />
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 2xl:gap-12 mt-10">
              {articles.map((article, index) => (
                <Card
                  key={article.link}
                  article={article}
                  isPopular={article.popular}
                  index={index}
                />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* 🌟 HERO - Top 3 polecane (większe karty) */}
            {heroArticles.length > 0 && (
              <div className="mb-24">
                <LineHeader text={t("trips.heroHeader")} />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-10">
                  {heroArticles.map((article, index) => (
                    <Card
                      key={article.link}
                      article={{
                        ...article,
                        title: article.popularTitle || article.title,
                        p: article.popularDescription || article.p,
                      }}
                      isPopular={true}
                      variant="hero"
                      index={index}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* KATEGORIE - bez tych co są w hero */}
            {[
              { id: "poland", title: t("trips.polandHeader") },
              { id: "foreign", title: t("trips.foreignHeader") },
              { id: "active", title: t("trips.activeHeader") },
            ].map((cat) => {
              const catArticles = remainingArticles.filter(
                (a) => a.category === cat.id,
              );
              if (catArticles.length === 0) return null;

              return (
                <div key={cat.id} className="mb-24">
                  <LineHeader text={cat.title} />
                  <div className="grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 2xl:gap-12 mt-10">
                    {catArticles.map((article, index) => (
                      <Card
                        key={article.link}
                        article={article}
                        isPopular={article.popular}
                        index={index}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </section>

      <WhyTrips />
      <FAQSection faq={faqData} />
    </>
  );
}
