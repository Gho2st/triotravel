import Image from "next/image";
import { Link } from "@/i18n/routing";
import Button from "@/app/UI/Buttons/Button";
import Card from "@/app/UI/Card";
import LineHeader from "@/app/UI/LineHeader";
import HowItWorks from "@/app/UI/Trips/HowItWorks";
import FormattedText from "@/app/UI/Trips/FormattedText";
import { hasText } from "@/lib/richtext";
import { getSleighCards, getTripsPageArticles } from "@/lib/cms";

// Sekcje stałych stron z CMS (cz. 2): listy wycieczek/kuligów, „Jak to działa”, „Dlaczego warto”,
// atrakcje, ciekawostki, partnerzy. Definicje pól: cms/blocks/index.js

const Rich = ({ text }) => (hasText(text) ? <FormattedText text={text} /> : null);

// link wewnętrzny (/kuligi) – w języku strony; zewnętrzny/tel: – zwykły <a>
function AnyLink({ href = "", className, children }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

export function Intro({ block }) {
  return (
    <div className="mb-10">
      {block.heading && <LineHeader text={block.heading} />}
      {hasText(block.text) && (
        <p className="mt-10 md:mt-16 text-center md:w-3/4 mx-auto xl:text-xl">
          <Rich text={block.text} />
        </p>
      )}
    </div>
  );
}

export function Steps({ block }) {
  return (
    <HowItWorks
      heading={block.heading}
      text={hasText(block.text) ? <Rich text={block.text} /> : null}
      items={(block.items ?? []).map((i) => ({ title: i.title, text: <Rich text={i.text} /> }))}
    />
  );
}

export function WhyCards({ block }) {
  return (
    <section className="px-6 xl:px-24 pb-16 pt-6 2xl:py-10 2xl:pb-16 bg-gradient-to-b from-white to-gray-50">
      <header className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl 2xl:text-4xl 2xl:leading-snug font-extrabold text-gray-900">{block.heading}</h2>
        {hasText(block.text) && (
          <p className="mt-10 text-lg text-gray-700">
            <Rich text={block.text} />
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {(block.items ?? []).map((card) => (
          <article
            key={card.id}
            className="bg-gradient-to-br from-blue-50 to-red-50 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300"
          >
            <h3 className="text-xl 2xl:text-2xl font-semibold mb-4 text-gray-900">{card.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              <Rich text={card.text} />
            </p>
            {card.link && card.linkLabel && (
              <div className="mt-4">
                <AnyLink href={card.link} className="text-blue-600 hover:underline font-medium">
                  → {card.linkLabel}
                </AnyLink>
              </div>
            )}
          </article>
        ))}
      </div>

      {(block.ctaHeading || hasText(block.ctaText) || block.buttonLabel) && (
        <div className="mt-20 2xl:mt-24 text-center max-w-3xl mx-auto">
          {block.ctaHeading && (
            <h3 className="text-2xl 2xl:text-4xl font-bold mb-4 2xl:mb-8 text-gray-800">{block.ctaHeading}</h3>
          )}
          {hasText(block.ctaText) && (
            <p className="text-gray-700 text-lg mb-6 2xl:mb-8">
              <Rich text={block.ctaText} />
            </p>
          )}
          {block.buttonLabel && <Button text={block.buttonLabel} link={block.buttonLink || "/rezerwacje"} />}
        </div>
      )}
    </section>
  );
}

const CARD_GRID = "grid lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 2xl:gap-12 mt-10";

export async function TripList({ block, locale }) {
  const { isWinter, articles } = await getTripsPageArticles(locale);

  if (isWinter) {
    return (
      <section className="px-6 md:px-20 2xl:px-32 py-16  2xl:py-24">
        <div className="mb-24">
          {block.winterHeading && <LineHeader text={block.winterHeading} />}
          <div className={CARD_GRID}>
            {articles.map((article, index) => (
              <Card key={article.link} article={article} isPopular={article.popular} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // lato: 3 polecane na górze (duże karty), potem kategorie bez powtórzeń
  const heroArticles = articles.filter((a) => a.popular).slice(0, 3);
  const heroLinks = new Set(heroArticles.map((a) => a.link));
  const rest = articles.filter((a) => !heroLinks.has(a.link));
  const categories = [
    { id: "poland", title: block.polandHeading },
    { id: "foreign", title: block.foreignHeading },
    { id: "active", title: block.activeHeading },
  ];

  return (
    <section className="px-6 md:px-20 2xl:px-32 py-16  2xl:py-24">
      {heroArticles.length > 0 && (
        <div className="mb-24">
          {block.popularHeading && <LineHeader text={block.popularHeading} />}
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
      {categories.map((cat) => {
        const list = rest.filter((a) => a.category === cat.id);
        if (list.length === 0) return null;
        return (
          <div key={cat.id} className="mb-24">
            {cat.title && <LineHeader text={cat.title} />}
            <div className={CARD_GRID}>
              {list.map((article, index) => (
                <Card key={article.link} article={article} isPopular={article.popular} index={index} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export async function SleighList({ block, locale }) {
  const articles = await getSleighCards(locale);
  return (
    <>
      {block.heading && (
        <div className="mt-10">
          <LineHeader text={block.heading} />
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-10 xl:mt-20 max-w-7xl mx-auto">
        {articles.map((article, index) => (
          <Card key={index} article={article} className="h-full" />
        ))}
      </div>
    </>
  );
}

export function HeroBanner({ block }) {
  return (
    <div className="relative min-h-screen md:min-h-[80vh] lg:min-h-[90vh] overflow-hidden">
      {block.image?.url && (
        <Image
          src={block.image.url}
          alt={block.image.alt ?? ""}
          fill
          priority
          className="object-cover object-center scale-110 md:group-hover:scale-105 transition-transform duration-[8000ms] ease-out"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        <div className="max-w-5xl mx-auto text-center text-white">
          {block.heading && (
            <h2 className="text-3xl md:text-4xl xl:text-5xl 2xl:text-6xl font-bold leading-tight drop-shadow-2xl animate-fade-up">
              {block.heading}
            </h2>
          )}
          {hasText(block.text) && (
            <p className="mt-8 text-base md:text-xl lg:text-2xl text-gray-100 max-w-4xl mx-auto leading-relaxed animate-fade-up animation-delay-200">
              <Rich text={block.text} />
            </p>
          )}
          {hasText(block.text2) && (
            <p className="mt-10 md:mt-12 text-base md:text-lg 2xl:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed animate-fade-up animation-delay-400">
              <Rich text={block.text2} />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// kolory kółek pod emoji – po kolei
const EMOJI_BG = [
  "from-blue-500 to-cyan-500",
  "from-blue-500 to-blue-600",
  "from-red-500 to-pink-600",
  "from-teal-500 to-emerald-600",
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-600",
];

export function EmojiCards({ block }) {
  return (
    <div className="mt-16 lg:mt-24 px-4">
      {block.heading && (
        <h3 className="text-center text-3xl md:text-4xl 2xl:text-5xl font-bold text-gray-900 mb-6">{block.heading}</h3>
      )}
      {hasText(block.text) && (
        <p className="text-lg text-center mb-24">
          <Rich text={block.text} />
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {(block.items ?? []).map((item, i) => (
          <div
            key={item.id}
            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
          >
            <div
              className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br ${EMOJI_BG[i % EMOJI_BG.length]} rounded-full flex items-center justify-center text-2xl`}
            >
              {item.emoji}
            </div>
            <p className="mt-6 text-lg font-medium text-gray-800 text-center">{item.title}</p>
            <p className="text-sm text-gray-600 mt-2 text-center">
              <Rich text={item.text} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LinkCards({ block }) {
  const buttons = block.buttons ?? [];
  return (
    <div className="mt-20 lg:mt-28 bg-gray-50 rounded-3xl px-6 py-16 lg:px-12 lg:py-20 mx-auto">
      {block.heading && (
        <h3 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-12">{block.heading}</h3>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
        {(block.items ?? []).map((item) => (
          <AnyLink
            key={item.id}
            href={item.link}
            className="group bg-white rounded-2xl p-10 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
          >
            <div className="w-16 h-16 mx-auto mb-5 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition">
              {item.emoji}
            </div>
            <p className="text-xl font-semibold text-gray-800">{item.title}</p>
            <p className="text-gray-600 text-sm mt-2">
              <Rich text={item.text} />
            </p>
            {item.linkLabel && (
              <span className="inline-block mt-5 text-blue-600 font-medium group-hover:text-blue-700">
                {item.linkLabel} →
              </span>
            )}
          </AnyLink>
        ))}
      </div>
      {(block.ctaHeading || hasText(block.ctaText) || buttons.length > 0) && (
        <div className="text-center max-w-2xl mx-auto">
          {block.ctaHeading && (
            <h4 className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">{block.ctaHeading}</h4>
          )}
          {hasText(block.ctaText) && (
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
              <Rich text={block.ctaText} />
            </p>
          )}
          {buttons.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {buttons.map((b, i) => (
                <AnyLink
                  key={b.id}
                  href={b.link}
                  className={
                    i === 0
                      ? "inline-flex items-center justify-center gap-2 bg-blue-500 text-white font-medium px-8 py-4 rounded-full hover:bg-blue-600 transition text-lg shadow-md hover:shadow-lg"
                      : "inline-flex items-center justify-center gap-2 bg-white text-gray-800 font-medium px-8 py-4 rounded-full border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition text-lg"
                  }
                >
                  {b.emoji ? `${b.emoji} ` : ""}
                  {b.label}
                </AnyLink>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Facts({ block }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-16 gap-8 md:gap-12 xl:gap-16">
      {(block.items ?? []).map((card) => (
        <div
          key={card.id}
          className="relative p-6 xl:p-10 bg-gradient-to-br from-blue-50 to-red-50 shadow-2xl rounded-2xl"
        >
          <h3 className="font-bold font-serif text-lg md:text-xl 2xl:text-2xl mb-6">{card.title}</h3>
          <p className="md:text-lg leading-relaxed">
            <Rich text={card.text} />
          </p>
          <div className="absolute top-0 left-0 w-2 h-full bg-red-600 rounded-l-3xl"></div>
        </div>
      ))}
    </div>
  );
}

export function Partners({ block }) {
  return (
    <div className="flex flex-col gap-16 xl:gap-32">
      {(block.items ?? []).map((p, index) => {
        const title = (
          <h2 className="text-2xl xl:text-3xl font-medium  inline-block hover:text-yellow-600 duration-300 transition-all md:text-2xl mb-10 underline md:underline-offset-[1rem]">
            {p.name}
          </h2>
        );
        return (
          <article
            key={p.id}
            className={`flex flex-col md:flex-row justify-between items-center gap-16 xl:gap-24 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="md:w-3/5">
              {p.link ? <AnyLink href={p.link}>{title}</AnyLink> : title}
              <p className="font-light xl:text-xl">
                <Rich text={p.text} />
              </p>
            </div>
            {p.logo?.url && (
              <div className="sm:w-2/5 md:w-2/5">
                <Image src={p.logo.url} width={100} height={100} layout="responsive" alt={p.logo.alt ?? p.name ?? ""} />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
