import { generateText } from "ai";
import { deepseekChat } from "./deepseek";
import { applySegments, lexicalSegments } from "./richtext.js";

// Automatyczne tłumaczenie dokumentów CMS z polskiego na pozostałe języki (DeepSeek).
// Przechodzi po definicji pól kolekcji, więc obsługuje każde pole i każdą sekcję,
// także dodane w przyszłości. Tłumaczy tylko pola zmienione po polsku albo puste.

export const TARGET_LOCALES = { en: "English", de: "German", ar: "Arabic", hu: "Hungarian", es: "Spanish" };

const TRANSLATABLE = new Set(["text", "textarea", "richText"]);

// Wszystkie tłumaczone wartości dokumentu: [{ path: ["layout", 2, "items", 0, "text"], kind, value }]
export function collectLocalized(fields, data, path = [], out = []) {
  for (const field of fields) {
    if (field.type === "tabs") {
      for (const tab of field.tabs) {
        if (tab.name) collectLocalized(tab.fields, data?.[tab.name], [...path, tab.name], out);
        else collectLocalized(tab.fields, data, path, out);
      }
    } else if (field.type === "row" || field.type === "collapsible") {
      collectLocalized(field.fields, data, path, out);
    } else if (field.type === "group") {
      collectLocalized(field.fields, data?.[field.name], [...path, field.name], out);
    } else if (field.type === "array") {
      (data?.[field.name] ?? []).forEach((row, i) =>
        collectLocalized(field.fields, row, [...path, field.name, i], out),
      );
    } else if (field.type === "blocks") {
      (data?.[field.name] ?? []).forEach((row, i) => {
        const block = field.blocks.find((b) => b.slug === row.blockType);
        if (block) collectLocalized(block.fields, row, [...path, field.name, i], out);
      });
    } else if (field.name && field.localized && TRANSLATABLE.has(field.type)) {
      const raw = data?.[field.name];
      if (field.type === "richText") {
        // tekst z edytora: tłumaczymy fragmentami (akapit, nagłówek, punkt listy…), struktura zostaje
        const segments = lexicalSegments(raw);
        out.push({
          path: [...path, field.name],
          name: field.name,
          kind: "rich",
          raw,
          segments,
          value: segments.map((s) => s.markup).join("\n\n"),
        });
      } else {
        out.push({ path: [...path, field.name], name: field.name, kind: "text", value: raw ?? "" });
      }
    }
  }
  return out;
}

const getAt = (obj, path) => path.reduce((o, k) => (o == null ? undefined : o[k]), obj);
function setAt(obj, path, value) {
  let o = obj;
  for (const k of path.slice(0, -1)) o = o[k];
  o[path.at(-1)] = value;
}

function parseJson(text) {
  const cleaned = String(text).replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/i, "").trim();
  const first = cleaned.indexOf("{");
  const last = cleaned.lastIndexOf("}");
  return JSON.parse(cleaned.slice(first, last + 1));
}

async function translateStrings(strings, language, slugSource) {
  const payload = { strings, ...(slugSource && { slug_source: slugSource }) };
  const call = (attempt) =>
    generateText({
      model: deepseekChat,
      temperature: attempt === 1 ? 0.2 : 0,
      maxTokens: 16000,
      system: `You are a professional translator for a travel agency website (day trips from Zakopane, Poland).
Translate every value of "strings" from Polish to ${language}. Natural, friendly marketing tone.

RULES:
- Return ONLY a valid JSON object: {"strings": {...same keys...}${slugSource ? ', "slug": "..."' : ""}}. No code fences.
- Keep the same keys. Never add or drop keys.
- Keep formatting markers exactly: **bold**, *italic*, [link text](url) – translate the text, never the url.
- Keep "\\*" escapes, line breaks, numbers, prices, currencies and times unchanged.
- Keep proper names of places (Zakopane, Hrebienok, Starý Smokovec, Bachledka...) as commonly written in ${language}.${
        slugSource
          ? `\n- "slug": SEO URL slug in ${language} for the title in "slug_source": 3-6 words, lowercase, hyphens, Latin letters only (transliterate), no stop-words.`
          : ""
      }`,
      prompt: JSON.stringify(payload),
    });
  try {
    return parseJson((await call(1)).text);
  } catch {
    return parseJson((await call(2)).text);
  }
}

/**
 * Tłumaczy dokument na wszystkie języki docelowe.
 * - fields: definicja pól kolekcji
 * - plDoc / previousPlDoc: dokument po polsku po i przed zapisem (depth 0)
 * - all: przetłumacz wszystko, nie tylko zmiany
 * Zwraca { translated: liczba pól, locales: [...] }.
 */
export async function translateDocument({ payload, collection, global, id, fields, plDoc, previousPlDoc, all = false, draft = false, slugField }) {
  // global – ustawienia globalne (np. strona główna) zamiast dokumentu z kolekcji
  const read = (locale) =>
    global
      ? payload.findGlobal({ slug: global, locale, fallbackLocale: false, depth: 0, overrideAccess: true })
      : payload.findByID({ collection, id, locale, fallbackLocale: false, depth: 0, draft, overrideAccess: true });
  const write = (locale, data) =>
    global
      ? payload.updateGlobal({ slug: global, locale, data, overrideAccess: true, context: { skipTranslate: true, skipRevalidate: true } })
      : payload.update({ collection, id, locale, data, draft, overrideAccess: true, context: { skipTranslate: true, skipRevalidate: true } });
  const source = collectLocalized(fields, plDoc);
  const before = new Map(
    collectLocalized(fields, previousPlDoc ?? {}).map((e) => [JSON.stringify(e.path), e.value]),
  );
  let total = 0;

  await Promise.all(
    Object.entries(TARGET_LOCALES).map(async ([locale, language]) => {
      const target = await read(locale);
      const targetValues = new Map(collectLocalized(fields, target).map((e) => [JSON.stringify(e.path), e.value]));

      const todo = source.filter((e) => {
        if (!String(e.value).trim()) return false; // pusty po polsku – nic do tłumaczenia
        if (slugField && e.name === slugField && e.path.length === 1) return false; // adresu nie tłumaczymy
        const key = JSON.stringify(e.path);
        const changed = before.get(key) !== e.value;
        const missing = !String(targetValues.get(key) ?? "").trim();
        return all || changed || missing;
      });

      const needSlug = slugField && plDoc[slugField] && !target[slugField];
      if (!todo.length && !needSlug) return;

      const strings = {};
      todo.forEach((e, i) => {
        if (e.kind === "rich") e.segments.forEach((seg, j) => (strings[`k${i}_${j}`] = seg.markup));
        else strings[`k${i}`] = e.value;
      });
      const slugSource = needSlug ? plDoc.heading || plDoc.title : null;
      const result = await translateStrings(strings, language, slugSource);

      // zapis: bierzemy dokument w tym języku (z id sekcji i wierszy) i podmieniamy przetłumaczone wartości
      const data = structuredClone(target);
      for (const [i, e] of todo.entries()) {
        if (e.kind === "rich") {
          const translated = e.segments.map((_, j) => result.strings?.[`k${i}_${j}`]);
          setAt(data, e.path, applySegments(e.raw, e.segments, translated));
        } else {
          const value = result.strings?.[`k${i}`];
          if (typeof value === "string") setAt(data, e.path, value);
        }
      }
      if (needSlug && result.slug) data[slugField] = result.slug;

      const topLevel = new Set(todo.map((e) => e.path[0]));
      if (needSlug) topLevel.add(slugField);
      const update = Object.fromEntries([...topLevel].map((k) => [k, data[k]]));

      await write(locale, update);
      total += todo.length;
    }),
  );
  return { translated: total };
}

export { getAt };
