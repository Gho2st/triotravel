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
import FormattedText, { formattedToHtml } from "./FormattedText";
import { CompanyPhone, Droplabs } from "@/app/UI/Pages/Widgets";
import { hasText } from "@/lib/richtext";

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
  return (
    <div className="py-4 md:py-10 my-16 bg-gray-50">
      <div className="mx-auto px-4 md:px-10 grid lg:grid-cols-2 gap-10 items-center">
        <div className={imageLeft ? "order-2" : "order-2 lg:order-1"}>
          {block.heading && (
            <h2 className="text-2xl xl:text-3xl font-semibold mb-4">{block.heading}</h2>
          )}
          {hasText(block.text) && (
            <p className="text-sm xl:text-base mb-4">
              <FormattedText text={block.text} />
            </p>
          )}
          {block.listHeading && (
            <h3 className="text-xl font-medium mt-6 mb-3">{block.listHeading}</h3>
          )}
          {block.items?.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm sm:text-base text-gray-700">
              {block.items.map((item) => {
                const [Icon, color] = ICONS[item.icon] ?? ICONS.check;
                return (
                  <li key={item.id} className="flex items-start gap-3">
                    <Icon className={`${color} w-5 h-5 flex-shrink-0 mt-0.5`} />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          )}
          {block.buttons?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4">
              {block.buttons.map((b, i) => (
                <SectionLink
                  key={b.id}
                  href={b.link}
                  className={
                    i === 0
                      ? "px-5 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                      : "px-5 py-3 border rounded-xl hover:bg-gray-50 transition flex items-center gap-2"
                  }
                >
                  {b.label}
                </SectionLink>
              ))}
            </div>
          )}
        </div>
        {block.image?.url && (
          <div className={`relative rounded-2xl overflow-hidden shadow-lg ${imageLeft ? "order-1" : "order-1 lg:order-2"}`}>
            <Image
              src={block.image.url}
              alt={block.image.alt ?? ""}
              className="w-full h-full object-cover"
              width={block.image.width ?? 1200}
              height={block.image.height ?? 800}
            />
            {block.imageCaption && (
              <span className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {block.imageCaption}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Why({ block }) {
  return (
    <div className="flex py-16 flex-col justify-center items-center text-center">
      <h3 className="text-3xl font-semibold text-gray-900">{block.heading}</h3>
      <div className="mt-16">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {block.items?.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center bg-blue-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <CheckCircle className="w-8 h-8 text-blue-500 mb-4" />
              <p className="text-lg text-gray-800">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Block({ block, anchor }) {
  switch (block.blockType) {
    case "textImage":
      return <TextImage block={block} />;

    case "list":
      return (
        <div className="mt-16">
          <BackgroundList
            title={block.title}
            items={(block.items ?? []).map((item) => <FormattedText key={item.id} text={item.text} />)}
            text={hasText(block.note) ? <FormattedText text={block.note} /> : undefined}
          />
        </div>
      );

    case "prices":
      return (
        <div className="mt-16" id={anchor ? "szczegoly-wycieczki" : undefined}>
          <Table
            headers={block.col3 ? [block.col1, block.col2, block.col3] : [block.col1, block.col2]}
            rows={(block.rows ?? []).map((r) => (block.col3 ? [r.label, r.price, r.price2] : [r.label, r.price]))}
            text={hasText(block.note) ? <FormattedText text={block.note} /> : undefined}
          />
        </div>
      );

    case "program":
      return (
        <div id={anchor ? "szczegoly-wycieczki" : undefined}>
          <TripProgram
            title={block.title}
            items={(block.items ?? []).map((i) => (i.time ? `${i.time} - ${i.text}` : i.text))}
            info={hasText(block.info) ? <FormattedText text={block.info} /> : undefined}
          />
        </div>
      );

    case "days":
      return (
        <TripTime
          {...(block.days?.length > 0 && { availableDays: block.days })}
          showCallInfo={Boolean(block.showCallInfo)}
          details={Boolean(block.details)}
          description={block.note || undefined}
        />
      );

    case "toggle":
      return (
        <InfoToggle label={block.label}>
          {block.items?.length > 1 ? (
            <ul className="text-lg mt-10">
              {block.items.map((item) => (
                <li key={item.id}>
                  <FormattedText text={item.text} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lg mt-10">
              <FormattedText text={block.items?.[0]?.text} />
            </p>
          )}
        </InfoToggle>
      );

    case "faq":
      return (
        <FAQSection
          faq={{
            header: block.heading,
            text: hasText(block.intro) ? formattedToHtml(block.intro) : "",
            list: Object.fromEntries(
              (block.items ?? []).map((item, i) => [
                String(i + 1),
                { header: item.question, text: formattedToHtml(item.answer ?? "") },
              ]),
            ),
          }}
        />
      );

    case "why":
      return <Why block={block} />;

    case "heading":
      return (
        <div className="mt-20 text-center">
          {block.title && (
            <h3 className="text-xl xl:text-2xl md:w-3/4 mx-auto mb-10 font-semibold">{block.title}</h3>
          )}
          {block.subtitle && <h4 className="mb-10 text-lg font-medium">{block.subtitle}</h4>}
        </div>
      );

    case "checklist":
      return (
        <div className="text-center">
          <CheckList title={block.title} items={(block.items ?? []).map((i) => i.text)} />
        </div>
      );

    case "text":
      return (
        <p className="mt-8 text-center md:w-3/4 mx-auto xl:text-xl">
          <FormattedText text={block.text} />
        </p>
      );

    case "buttons":
      return (
        <div className="flex flex-wrap gap-4 justify-center mt-10">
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
