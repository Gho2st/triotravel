import JsonLd from "@/app/UI/JsonLd";
import SectionTitle from "@/app/UI/SectionTitle";
import FormattedText from "./FormattedText";
import InfoToggle from "./InfoToggle";
import { hasText, lexicalToPlain } from "@/lib/richtext";

// Pytania i odpowiedzi + dane dla Google (FAQPage); items z CMS: { question, answer }
export default function FAQSection({ heading, intro, items = [] }) {
  const faqs = items.filter((i) => i.question);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: lexicalToPlain(i.answer) },
    })),
  };

  return (
    <section className="max-w-3xl mx-auto">
      <JsonLd data={jsonLd} />
      {heading && <SectionTitle>{heading}</SectionTitle>}
      {hasText(intro) && (
        <p className="mt-3 text-center text-slate-600 md:text-lg">
          <FormattedText text={intro} />
        </p>
      )}
      <div className="mt-8 space-y-3">
        {faqs.map((i) => (
          <InfoToggle key={i.id ?? i.question} label={i.question}>
            <FormattedText text={i.answer} />
          </InfoToggle>
        ))}
      </div>
    </section>
  );
}
