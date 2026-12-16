import Image from "next/image";
import Gallery from "@/app/UI/Gallery";
import Button from "@/app/UI/Buttons/Button";
import { BLOCK_STACK, Block, ICONS } from "@/app/UI/Trips/TripBlocks";
import FormattedText from "@/app/UI/Trips/FormattedText";
import TabsClient from "./TabsClient";
import {
  EmojiCards,
  Facts,
  HeroBanner,
  Intro,
  LinkCards,
  Partners,
  SleighList,
  Steps,
  TripList,
  WhyCards,
} from "./ContentBlocks";
import { hasText } from "@/lib/richtext";
import { FULL_WIDTH_BLOCKS } from "@/lib/pages";

// Sekcje stałych stron z CMS (/admin → Strony). Sekcje z podstron wycieczek renderuje
// TripBlocks (w środkowej kolumnie), tutaj są te na całą szerokość + zakładki.

// pełne nazwy klas (Tailwind musi je widzieć w kodzie)
const COLOR = {
  500: { blue: "text-blue-500", green: "text-green-500", purple: "text-purple-500", yellow: "text-yellow-500", red: "text-red-500" },
  600: { blue: "text-blue-600", green: "text-green-600", purple: "text-purple-600", yellow: "text-yellow-500", red: "text-red-600" },
};
const LG_COLS = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

function Icon({ item, shade, className }) {
  const [Cmp] = ICONS[item.icon] ?? ICONS.check;
  return <Cmp className={`${className} ${COLOR[shade][item.color] ?? COLOR[shade].blue}`} />;
}

const Rich = ({ text }) => (hasText(text) ? <FormattedText text={text} /> : null);

function Cards({ block }) {
  const items = block.items ?? [];
  return (
    <section className="px-[9%] py-10 xl:py-20 2xl:py-32 bg-gray-50">
      {block.heading && (
        <h2 className="text-3xl xl:text-4xl  2xl:text-5xl mx-auto max-w-5xl leading-snug text-center font-semibold mb-12 xl:mb-16 2xl:mb-32">
          {block.heading}
        </h2>
      )}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${LG_COLS[Math.min(items.length, 4)] ?? ""} gap-8`}>
        {items.map((item) => (
          <div key={item.id} className="shadow-xl p-6 rounded-2xl bg-white hover:shadow-2xl transition-all">
            <Icon item={item} shade={600} className="w-8 h-8 2xl:w-10 2xl:h-10 mb-4" />
            <h3 className="text-xl 2xl:text-2xl font-semibold mb-4">{item.title}</h3>
            <p className=" text-gray-700">
              <Rich text={item.text} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features({ block }) {
  return (
    <section className="py-10 xl:py-20 2xl:py-32 px-[9%]  mx-auto">
      {block.heading && (
        <h2 className="text-3xl xl:text-4xl 2xl:text-5xl mx-auto max-w-5xl leading-snug font-semibold text-center mb-16 2xl:mb-32">
          {block.heading}
        </h2>
      )}
      <div className="space-y-16">
        {(block.items ?? []).map((item, i) => (
          <div
            key={item.id}
            className={`flex flex-col ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-8`}
          >
            <div className="lg:w-1/2">
              <h3 className="text-xl 2xl:text-2xl font-semibold flex items-center gap-2 mb-4">
                <Icon item={item} shade={500} className="w-8 h-8 2xl:w-10 2xl:h-10" />
                {item.title}
              </h3>
              <p className="text-gray-700 2xl:text-lg">
                <Rich text={item.text} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function IconPoints({ block }) {
  const button = block.buttonLabel && block.buttonLink && (
    <Button link={block.buttonLink} text={block.buttonLabel} />
  );

  if (block.style === "plain") {
    return (
      <section className="px-[9%] py-10 xl:py-20 ">
        <div className="md:w-3/4 mx-auto xl:text-xl text-center">
          {hasText(block.heading) && (
            <h2 className="text-xl  xl:text-3xl 2xl:text-4xl leading-snug mt-8 md:mt-16">
              <Rich text={block.heading} />
            </h2>
          )}
          {hasText(block.text) && (
            <p className="mt-10">
              <Rich text={block.text} />
            </p>
          )}
        </div>
        <div className="mt-20 text-center">
          <div className="grid gap-6 md:grid-cols-3 text-left">
            {(block.items ?? []).map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-full">
                  <Icon item={item} shade={600} className="w-8 h-8 2xl:h-10 2xl:w-10" />
                </div>
                <p className="text-gray-700 text-lg 2xl:text-xl leading-snug">{item.text}</p>
              </div>
            ))}
          </div>
          {hasText(block.note) && (
            <p className=" text-lg text-gray-700 max-w-2xl mx-auto my-10">
              <Rich text={block.note} />
            </p>
          )}
          {button}
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 xl:py-20 2xl:py-32 px-[9%]  bg-gray-50  mx-auto">
      <div className="text-center mb-16">
        {hasText(block.heading) && (
          <h2 className="text-3xl  xl:text-4xl 2xl:text-5xl leading-snug font-semibold mb-10 text-gray-900">
            <Rich text={block.heading} />
          </h2>
        )}
        {hasText(block.text) && (
          <p className="text-gray-600 max-w-2xl xl:text-xl mt-6 mx-auto">
            <Rich text={block.text} />
          </p>
        )}
      </div>
      <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-2">
        {(block.items ?? []).map((item) => (
          <div
            key={item.id}
            className="flex gap-5 items-start shadow-xl p-6 rounded-2xl bg-white hover:shadow-2xl transition-all"
          >
            <div className="rounded-full">
              <Icon item={item} shade={500} className="w-8 h-8 2xl:h-10 2xl:w-10" />
            </div>
            <p className="text-gray-900 text-lg font-medium leading-snug max-w-xs">{item.text}</p>
          </div>
        ))}
      </div>
      {(hasText(block.note) || button) && (
        <div className="text-center mt-14">
          {hasText(block.note) && (
            <p className="text-lg font-semibold text-gray-700">
              <Rich text={block.note} />
            </p>
          )}
          {button && <div className="mt-10">{button}</div>}
        </div>
      )}
    </section>
  );
}

function PhotoBanner({ block }) {
  const bg = block.background?.url;
  return (
    <section
      className="min-h-[100vh] "
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.3))${bg ? `, url("${bg}")` : ""}`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="text-center text-white xl:text-xl lg:w-3/4 mx-auto px-6 md:px-20 xl:px-32 2xl:px-44 py-16 md:py-20 2xl:py-24">
        {block.heading && (
          <h2 className="text-3xl md:text-5xl mb-16  font-bold leading-snug">{block.heading}</h2>
        )}
        {hasText(block.text) && (
          <p>
            <Rich text={block.text} />
          </p>
        )}
      </div>
      <div className="flex flex-col lg:flex-row md:gap-20">
        {block.image?.url && (
          <div className="sm:w-1/3 md:w-1/2">
            <Image src={block.image.url} width={500} height={500} layout="responsive" alt={block.image.alt ?? ""} />
          </div>
        )}
        <div className="text-white mt-16 2xl:mt-24 px-6 pb-20">
          {block.listHeading && <h3 className="text-2xl xl:text-4xl font-bold">{block.listHeading}</h3>}
          {block.items?.length > 0 && (
            <ul className="mt-16 xl:text-xl flex flex-col gap-5">
              {block.items.map((item) => (
                <li key={item.id}>
                  <Rich text={item.text} />
                </li>
              ))}
            </ul>
          )}
          {hasText(block.note) && (
            <p className="text-xl mt-16 font-bold md:w-2/3">
              <Rich text={block.note} />
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Tabs({ block }) {
  const tabs = (block.items ?? []).map((item) => ({
    id: item.id,
    label: item.label,
    content: <Rich text={item.text} />,
  }));
  return <TabsClient tabs={tabs} open={Math.max(0, (block.open ?? 1) - 1)} />;
}

function PageBlock({ block, locale }) {
  switch (block.blockType) {
    case "intro":
      return <Intro block={block} />;
    case "steps":
      return <Steps block={block} />;
    case "whyCards":
      return <WhyCards block={block} />;
    case "tripList":
      return <TripList block={block} locale={locale} />;
    case "sleighList":
      return <SleighList block={block} locale={locale} />;
    case "heroBanner":
      return <HeroBanner block={block} />;
    case "emojiCards":
      return <EmojiCards block={block} />;
    case "linkCards":
      return <LinkCards block={block} />;
    case "facts":
      return <Facts block={block} />;
    case "partners":
      return <Partners block={block} />;
    case "cards":
      return <Cards block={block} />;
    case "features":
      return <Features block={block} />;
    case "iconPoints":
      return <IconPoints block={block} />;
    case "photoBanner":
      return <PhotoBanner block={block} />;
    case "gallery": {
      const images = (block.images ?? []).filter((m) => m?.url);
      return images.length > 0 ? <Gallery images={images.map((m) => ({ url: m.url, alt: m.alt }))} /> : null;
    }
    case "tabs":
      return <Tabs block={block} />;
    default:
      return <Block block={block} />;
  }
}

// Sekcje „zwykłe” (tekst, cennik, listy…) idą razem do środkowej kolumny z marginesami,
// sekcje na całą szerokość – osobno.
export default function PageBlocks({ blocks = [], locale }) {
  const groups = [];
  for (const block of blocks) {
    const full = FULL_WIDTH_BLOCKS.includes(block.blockType);
    const last = groups.at(-1);
    if (!full && last && !last.full) last.blocks.push(block);
    else groups.push({ full, blocks: [block] });
  }
  return groups.map((g, i) =>
    g.full ? (
      <PageBlock key={g.blocks[0].id ?? i} block={g.blocks[0]} locale={locale} />
    ) : (
      <section
        key={g.blocks[0].id ?? i}
        className={`mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16 ${BLOCK_STACK}`}
      >
        {g.blocks.map((b, j) => (
          <PageBlock key={b.id ?? j} block={b} locale={locale} />
        ))}
      </section>
    ),
  );
}
