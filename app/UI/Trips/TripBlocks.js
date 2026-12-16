import Image from "next/image";
import {
  Bed,
  BedDouble,
  Bus,
  Camera,
  Check,
  Church,
  CheckCircle,
  ClipboardCheck,
  Clock,
  Coffee,
  Eye,
  FileText,
  Globe,
  Info,
  MapPin,
  Mountain,
  Phone,
  Plane,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Tag,
  Timer,
  Trees,
  Users,
  Wrench,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import Table from "@/app/UI/Table";
import TripProgram from "@/app/UI/TripProgram";
import TripTime from "@/app/UI/TripTime";
import BackgroundList from "@/app/UI/BackgroundList";
import CheckList from "@/app/UI/CheckList";
import Button from "@/app/UI/Buttons/Button";
import FAQSection from "@/app/UI/Trips/Faq";
import InfoToggle from "@/app/UI/Trips/InfoToggle";
import InstaLink from "@/app/UI/Trips/InstaLink";
import Slovakia from "@/app/UI/Slovakia";
import Majer from "@/app/UI/Majer";
import FunFact from "@/app/UI/FunFact";
import TatryZakopane from "@/app/UI/TatryZakopane";
import SectionTitle from "@/app/UI/SectionTitle";
import FormattedText from "./FormattedText";
import { CompanyPhone, Droplabs } from "@/app/UI/Pages/Widgets";
import { hasText } from "@/lib/richtext";
import { isLongList } from "@/lib/trip-facts";

// Sekcje podstrony wycieczki z CMS (Wycieczki → Podstrona → Sekcje strony).
// Definicje pól: cms/blocks/index.js

export const ICONS = {
  mountain: [Mountain, "text-blue-500"],
  trees: [Trees, "text-green-600"],
  eye: [Eye, "text-yellow-500"],
  info: [Info, "text-blue-500"],
  timer: [Timer, "text-green-600"],
  bed: [Bed, "text-yellow-500"],
  check: [Check, "text-blue-500"],
  mappin: [MapPin, "text-red-500"],
  snowflake: [Snowflake, "text-cyan-500"],
  camera: [Camera, "text-purple-500"],
  sparkles: [Sparkles, "text-yellow-500"],
  church: [Church, "text-blue-500"],
  coffee: [Coffee, "text-amber-700"],
  bus: [Bus, "text-blue-500"],
  shield: [ShieldCheck, "text-blue-500"],
  clock: [Clock, "text-blue-500"],
  tag: [Tag, "text-blue-500"],
  plane: [Plane, "text-blue-500"],
  globe: [Globe, "text-purple-500"],
  clipboard: [ClipboardCheck, "text-green-500"],
  bedDouble: [BedDouble, "text-purple-500"],
  file: [FileText, "text-blue-600"],
  users: [Users, "text-green-600"],
  wrench: [Wrench, "text-yellow-500"],
  phone: [Phone, "text-blue-500"],
};

const WIDGETS = {
  slovakia: Slovakia,
  majer: Majer,
  funfact: FunFact,
  tatryZakopane: TatryZakopane,
  instagram: InstaLink,
  phone: CompanyPhone,
  droplabs: Droplabs,
};

function SectionLink({ href, className, children }) {
  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function TextImage({ block }) {
  const imageLeft = block.imagePosition === "left";
  const hasImage = Boolean(block.image?.url);
  return (
    <div className={`grid items-center gap-8 lg:gap-12 ${hasImage ? "lg:grid-cols-2" : ""}`}>
      <div className={`order-2 ${imageLeft ? "" : "lg:order-1"}`}>
        {block.heading && (
          <h2 className="text-2xl md:text-3xl font-bold text-balance text-slate-900">{block.heading}</h2>
        )}
        {hasText(block.text) && (
          <p className="mt-4 leading-relaxed text-slate-700">
            <FormattedText text={block.text} />
          </p>
        )}
        {block.listHeading && (
          <h3 className="mt-6 text-lg font-semibold text-slate-900">{block.listHeading}</h3>
        )}
        {block.items?.length > 0 && (
          <ul className="mt-4 grid gap-x-6 gap-y-3 text-slate-700 sm:grid-cols-2">
            {block.items.map((item) => {
              const [Icon, color] = ICONS[item.icon] ?? ICONS.check;
              return (
                <li key={item.id} className="flex items-start gap-3">
                  <Icon className={`${color} mt-0.5 h-5 w-5 shrink-0`} aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        )}
        {block.buttons?.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {block.buttons.map((b, i) => (
              <SectionLink
                key={b.id}
                href={b.link}
                className={
                  i === 0
                    ? "rounded-xl bg-customBlue px-5 py-3 font-semibold text-white transition hover:bg-[#00446d]"
                    : "rounded-xl bg-white px-5 py-3 font-semibold text-customBlue ring-1 ring-slate-300 transition hover:ring-[#005588]"
                }
              >
                {b.label}
              </SectionLink>
            ))}
          </div>
        )}
      </div>
      {hasImage && (
        <div
          className={`relative order-1 aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 ${imageLeft ? "" : "lg:order-2"}`}
        >
          <Image
            src={block.image.url}
            alt={block.image.alt ?? ""}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {block.imageCaption && (
            <span className="absolute bottom-4 start-4 flex items-center gap-2 rounded-lg bg-black/60 px-3 py-1 text-sm text-white">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {block.imageCaption}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

const WHY_COLS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

function Why({ block }) {
  const items = block.items ?? [];
  return (
    <section>
      {block.heading && <SectionTitle className="mb-8">{block.heading}</SectionTitle>}
      <ul className={`grid gap-4 ${WHY_COLS[items.length] ?? "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {items.map((item) => (
          <li key={item.id} className="rounded-2xl bg-slate-50 p-5 md:p-6">
            <CheckCircle className="mb-3 h-7 w-7 text-customRed" aria-hidden="true" />
            <p className="font-medium text-slate-800">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// odstępy między sekcjami (wspólne dla podstron wycieczek i stałych stron)
export const BLOCK_STACK =
  "space-y-14 md:space-y-20 [&>.block-heading+*]:!mt-8 [&>.block-text+.block-text]:!mt-6 [&>.block-text+.block-buttons]:!mt-8";

export function Block({ block, anchor }) {
  switch (block.blockType) {
    case "textImage":
      return <TextImage block={block} />;

    case "list":
      return (
        <BackgroundList
          title={block.title}
          items={(block.items ?? []).map((item) => <FormattedText key={item.id} text={item.text} />)}
          text={hasText(block.note) ? <FormattedText text={block.note} /> : undefined}
          long={isLongList(block.items)}
        />
      );

    case "prices":
      return (
        <div className="scroll-mt-28" id={anchor ? "szczegoly-wycieczki" : undefined}>
          <Table
            headers={[block.col1, block.col2, ...(block.col3 ? [block.col3] : [])]}
            rows={block.rows ?? []}
            text={hasText(block.note) ? <FormattedText text={block.note} /> : undefined}
          />
        </div>
      );

    case "program":
      return (
        <div className="scroll-mt-28" id={anchor ? "szczegoly-wycieczki" : undefined}>
          <TripProgram
            title={block.title}
            items={block.items ?? []}
            info={hasText(block.info) ? <FormattedText text={block.info} /> : undefined}
          />
        </div>
      );

    case "days":
      return (
        <TripTime
          {...(block.days?.length > 0 && { availableDays: block.days })}
          showCallInfo={Boolean(block.showCallInfo)}
          description={block.note || undefined}
        />
      );

    case "toggle":
      return (
        <InfoToggle label={block.label} className="max-w-3xl mx-auto">
          {block.items?.length > 1 ? (
            <ul className="list-disc space-y-2 ps-5">
              {block.items.map((item) => (
                <li key={item.id}>
                  <FormattedText text={item.text} />
                </li>
              ))}
            </ul>
          ) : (
            <FormattedText text={block.items?.[0]?.text} />
          )}
        </InfoToggle>
      );

    case "faq":
      return <FAQSection heading={block.heading} intro={block.intro} items={block.items ?? []} />;

    case "why":
      return <Why block={block} />;

    case "heading":
      return (
        <div className="block-heading mx-auto max-w-3xl text-center">
          {block.title && <h2 className="text-xl md:text-2xl font-semibold text-slate-900">{block.title}</h2>}
          {block.subtitle && <p className="mt-3 text-slate-600 md:text-lg">{block.subtitle}</p>}
        </div>
      );

    case "checklist":
      return <CheckList title={block.title} items={(block.items ?? []).map((i) => i.text)} />;

    case "text":
      return (
        <p className="block-text mx-auto max-w-3xl leading-relaxed text-slate-700 md:text-lg">
          <FormattedText text={block.text} />
        </p>
      );

    case "buttons":
      return (
        <div className="block-buttons flex flex-wrap justify-center gap-4">
          {block.items?.map((b) => (
            <Button key={b.id} text={b.label} link={b.link} />
          ))}
        </div>
      );

    case "widget": {
      const Widget = WIDGETS[block.type];
      return Widget ? <Widget /> : null;
    }

    default:
      return null;
  }
}

export default function TripBlocks({ blocks = [] }) {
  // kotwica #szczegoly-wycieczki na pierwszym cenniku albo programie
  const anchorIndex = blocks.findIndex((b) => b.blockType === "prices" || b.blockType === "program");
  return blocks.map((block, i) => <Block key={block.id ?? i} block={block} anchor={i === anchorIndex} />);
}
