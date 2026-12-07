import { after } from "next/server";
import { translateDocument } from "../../lib/translate.js";
import { revalidate } from "./revalidate";

// Pola w panelu bocznym: włącznik, "przetłumacz wszystko" i status tłumaczenia.
export const translationFields = [
  {
    name: "autoTranslate",
    type: "checkbox",
    label: "Tłumacz automatycznie na pozostałe języki",
    defaultValue: true,
    admin: {
      position: "sidebar",
      description:
        "Piszesz po polsku – po zapisie pozostałe języki uzupełnią się same (ok. minuty). Ręczne poprawki w innych językach zostają, dopóki nie zmienisz tekstu po polsku.",
    },
  },
  {
    name: "retranslateAll",
    type: "checkbox",
    label: "Przy zapisie przetłumacz wszystko od nowa",
    admin: { position: "sidebar", condition: (data) => data?.autoTranslate !== false },
  },
  {
    name: "translationStatus",
    type: "text",
    label: "Tłumaczenie",
    admin: { position: "sidebar", readOnly: true },
  },
];

const now = () => new Date().toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "short", timeStyle: "short" });
const skip = (req, context) => context?.skipTranslate || req?.context?.skipTranslate || (req?.locale ?? "pl") !== "pl";

// beforeChange: zapamiętaj "przetłumacz wszystko" (pole się nie zapisuje) i ustaw status
export const beforeTranslate = async ({ data, req, context }) => {
  if (skip(req, context)) return data;
  req.context.retranslateAll = Boolean(data.retranslateAll);
  const willTranslate = data.autoTranslate !== false;
  return {
    ...data,
    retranslateAll: false,
    ...(willTranslate && { translationStatus: "⏳ Tłumaczenie w toku…" }),
  };
};

// afterChange: tłumaczenie w tle (zapis w panelu nie czeka)
export const afterTranslate = ({ slugField } = {}) =>
  async ({ doc, previousDoc, req, collection, context }) => {
    if (skip(req, context) || doc.autoTranslate === false) return doc;
    const { payload } = req;
    const all = Boolean(req.context.retranslateAll);
    const draft = doc._status === "draft";

    const job = async () => {
      let status;
      try {
        const { translated } = await translateDocument({
          payload,
          collection: collection.slug,
          id: doc.id,
          fields: collection.fields,
          plDoc: doc,
          previousPlDoc: all ? null : previousDoc,
          all,
          draft,
          slugField,
        });
        status = translated ? `✓ Przetłumaczono (${translated} pól) – ${now()}` : `✓ Tłumaczenia aktualne – ${now()}`;
      } catch (err) {
        payload.logger.error(`Tłumaczenie ${collection.slug}/${doc.id} nieudane: ${err.message}`);
        status = `⚠ Błąd tłumaczenia (${now()}) – zapisz ponownie lub zaznacz „przetłumacz wszystko”`;
      }
      await payload.update({
        collection: collection.slug,
        id: doc.id,
        locale: "pl",
        draft,
        data: { translationStatus: status },
        overrideAccess: true,
        context: { skipTranslate: true, skipRevalidate: true },
      });
      // sam opis zdjęcia nie jest wart odświeżania całego serwisu (patrz cms/collections/Media.js)
      if (!draft && collection.slug !== "media") revalidate({ doc, req, slug: collection.slug });
    };

    try {
      after(job); // po wysłaniu odpowiedzi (na Vercelu: waitUntil)
    } catch {
      // poza żądaniem HTTP (np. skrypt) – tłumaczymy od razu
      await job();
    }
    return doc;
  };

// afterChange dla ustawień globalnych (Strona główna, Dane firmy)
export const afterTranslateGlobal = () =>
  async ({ doc, previousDoc, req, global, context }) => {
    if (skip(req, context) || doc.autoTranslate === false) return doc;
    const { payload } = req;
    const all = Boolean(req.context.retranslateAll);

    const job = async () => {
      let status;
      try {
        const { translated } = await translateDocument({
          payload,
          global: global.slug,
          fields: global.fields,
          plDoc: doc,
          previousPlDoc: all ? null : previousDoc,
          all,
        });
        status = translated ? `✓ Przetłumaczono (${translated} pól) – ${now()}` : `✓ Tłumaczenia aktualne – ${now()}`;
      } catch (err) {
        payload.logger.error(`Tłumaczenie ${global.slug} nieudane: ${err.message}`);
        status = `⚠ Błąd tłumaczenia (${now()}) – zapisz ponownie lub zaznacz „przetłumacz wszystko”`;
      }
      await payload.updateGlobal({
        slug: global.slug,
        locale: "pl",
        data: { translationStatus: status },
        overrideAccess: true,
        context: { skipTranslate: true, skipRevalidate: true },
      });
      revalidate({ doc, req, slug: global.slug });
    };

    try {
      after(job);
    } catch {
      await job();
    }
    return doc;
  };
