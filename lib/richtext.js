// Konwersja: edytor tekstu w CMS (Lexical, JSON) <-> prosty zapis tekstowy.
// Prosty zapis służy do migracji i tłumaczenia (tłumacz dostaje całe zdania):
//   **pogrubienie**, *kursywa*, [tekst](/adres), \n = nowa linia, pusta linia = nowy akapit,
//   \* = dosłowna gwiazdka (np. przypis "90 PLN*").

const FORMAT = { bold: 1, italic: 2 };

const textNode = (text, format = 0) => ({
  type: "text", text, format, detail: 0, mode: "normal", style: "", version: 1,
});
const elem = (type, children, extra = {}) => ({
  type, children, direction: "ltr", format: "", indent: 0, version: 1, ...extra,
});

export const isLexical = (v) => Boolean(v && typeof v === "object" && v.root);

// ---------- prosty zapis -> Lexical ----------
function parseInline(str) {
  const nodes = [];
  let buf = "";
  let fmt = 0;
  const flush = () => {
    if (buf) nodes.push(textNode(buf, fmt));
    buf = "";
  };
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === "\\" && str[i + 1] === "*") { buf += "*"; i++; continue; }
    if (c === "\n") { flush(); nodes.push({ type: "linebreak", version: 1 }); continue; }
    if (c === "*" && str[i + 1] === "*") { flush(); fmt ^= FORMAT.bold; i++; continue; }
    if (c === "*") { flush(); fmt ^= FORMAT.italic; continue; }
    if (c === "[") {
      const m = str.slice(i).match(/^\[([^\]]+)\]\(([^)\s]+)\)/);
      if (m) {
        flush();
        nodes.push(
          elem("link", parseInline(m[1]).map((n) => (n.type === "text" ? { ...n, format: n.format | fmt } : n)), {
            version: 3,
            fields: { url: m[2], newTab: /^https?:/.test(m[2]), linkType: "custom" },
          }),
        );
        i += m[0].length - 1;
        continue;
      }
    }
    buf += c;
  }
  flush();
  return nodes;
}

export function markupToLexical(markup) {
  if (markup == null || markup === "") return null;
  const paragraphs = String(markup).split(/\n{2,}/);
  return {
    root: elem(
      "root",
      paragraphs.map((p) => elem("paragraph", parseInline(p), { textFormat: 0, textStyle: "" })),
    ),
  };
}

// ---------- Lexical -> prosty zapis ----------
const esc = (s) => s.replace(/\*/g, "\\*");

function inlineToMarkup(children = []) {
  return children
    .map((n) => {
      if (n.type === "linebreak") return "\n";
      if (n.type === "link" || n.type === "autolink") return `[${inlineToMarkup(n.children)}](${n.fields?.url ?? ""})`;
      if (n.type === "text") {
        let t = esc(n.text);
        if (n.format & FORMAT.italic) t = `*${t}*`;
        if (n.format & FORMAT.bold) t = `**${t}**`;
        return t;
      }
      return inlineToMarkup(n.children);
    })
    .join("");
}

export function lexicalToMarkup(value) {
  if (!isLexical(value)) return value ?? "";
  return value.root.children.map((p) => inlineToMarkup(p.children)).join("\n\n");
}

// ---------- tłumaczenie: fragmenty tekstu (akapit, nagłówek, punkt listy, cytat) ----------
// Tłumaczymy każdy fragment osobno (z formatowaniem w prostym zapisie), a strukturę
// dokumentu (nagłówki, listy, linie, zdjęcia) zostawiamy bez zmian.
const INLINE_TYPES = new Set(["text", "linebreak", "link", "autolink"]);
const isInlineBlock = (n) => Array.isArray(n.children) && n.children.length > 0 && n.children.every((c) => INLINE_TYPES.has(c.type));

export function lexicalSegments(value) {
  const out = [];
  const walk = (node, path) => {
    if (isInlineBlock(node)) {
      const markup = inlineToMarkup(node.children);
      if (markup.trim()) out.push({ path, markup });
      return;
    }
    (node.children ?? []).forEach((c, i) => walk(c, [...path, i]));
  };
  if (isLexical(value)) value.root.children.forEach((c, i) => walk(c, [i]));
  return out;
}

// translated: [markup przetłumaczonego fragmentu, ...] w kolejności z lexicalSegments
export function applySegments(value, segments, translated) {
  const doc = structuredClone(value);
  segments.forEach((seg, i) => {
    if (typeof translated[i] !== "string") return;
    let node = doc.root;
    for (const k of seg.path) node = node.children[k];
    node.children = parseInline(translated[i]);
  });
  return doc;
}

// czy pole ma jakąkolwiek treść (wyczyszczony edytor zostawia pusty akapit)
export const hasText = (value) => lexicalToPlain(value).trim() !== "";

// zwykły tekst (np. do opisów SEO, wyszukiwania)
export function lexicalToPlain(value) {
  if (!isLexical(value)) return value ?? "";
  const walk = (nodes = []) =>
    nodes.map((n) => (n.type === "text" ? n.text : n.type === "linebreak" ? "\n" : walk(n.children))).join("");
  return value.root.children.map((p) => walk(p.children)).join("\n\n");
}
