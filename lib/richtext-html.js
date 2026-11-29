// Konwersja HTML <-> edytor CMS (Lexical) dla treści wpisów bloga.
// Obsługuje to, czego używał poprzedni edytor (tiptap): h2/h3, akapity (z wyrównaniem),
// pogrubienie/kursywa/podkreślenie/przekreślenie, linki, listy, cytaty, linie poziome, zdjęcia.
// lexicalToHtml odtwarza strukturę tiptapa (<li><p>, <blockquote><p>), więc style bloga działają bez zmian.

const FMT = { bold: 1, italic: 2, strikethrough: 4, underline: 8, code: 16 };
const INLINE_TAGS = { strong: FMT.bold, b: FMT.bold, em: FMT.italic, i: FMT.italic, s: FMT.strikethrough, u: FMT.underline, code: FMT.code };
const VOID = new Set(["br", "hr", "img"]);
const LINK_CLASS =
  "underline underline-offset-2 decoration-1 decoration-current/40 hover:decoration-current";

// ---------- HTML -> drzewo ----------
const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, "&");

function parseAttrs(src = "") {
  const attrs = {};
  for (const m of src.matchAll(/([a-zA-Z-:]+)(?:\s*=\s*"([^"]*)"|\s*=\s*'([^']*)')?/g)) attrs[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? "");
  return attrs;
}

function parseHtml(html) {
  const root = { tag: "#root", children: [] };
  const stack = [root];
  for (const m of String(html).matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g)) {
    const top = stack.at(-1);
    if (m[3] !== undefined) { top.children.push({ text: decode(m[3]) }); continue; }
    const tag = m[1].toLowerCase();
    if (m[0].startsWith("</")) {
      const i = stack.map((n) => n.tag).lastIndexOf(tag);
      if (i > 0) stack.length = i;
      continue;
    }
    const node = { tag, attrs: parseAttrs(m[2]), children: [] };
    top.children.push(node);
    if (!VOID.has(tag) && !m[2].trim().endsWith("/")) stack.push(node);
  }
  return root;
}

// ---------- drzewo -> Lexical ----------
const textNode = (text, format) => ({ type: "text", text, format, detail: 0, mode: "normal", style: "", version: 1 });
const el = (type, children, extra = {}) => ({ type, children, direction: "ltr", format: "", indent: 0, version: 1, ...extra });
const align = (n) => n.attrs?.style?.match(/text-align:\s*(left|center|right|justify)/)?.[1] ?? "";

function inline(nodes, fmt = 0) {
  const out = [];
  for (const n of nodes) {
    if (n.text !== undefined) {
      const t = n.text.replace(/\s+/g, " ");
      if (t) out.push(textNode(t, fmt));
    } else if (n.tag === "br") out.push({ type: "linebreak", version: 1 });
    else if (n.tag === "a") {
      out.push(el("link", inline(n.children, fmt), {
        version: 3,
        fields: { url: n.attrs.href ?? "", newTab: n.attrs.target === "_blank", linkType: "custom" },
      }));
    } else if (n.tag === "p") {
      // akapit wewnątrz punktu listy / cytatu – kolejne akapity oddzielamy nową linią
      if (out.length) out.push({ type: "linebreak", version: 1 });
      out.push(...inline(n.children, fmt));
    } else out.push(...inline(n.children, fmt | (INLINE_TAGS[n.tag] ?? 0)));
  }
  return out;
}

function blocks(nodes) {
  const out = [];
  let loose = [];
  const flush = () => {
    const children = inline(loose);
    if (children.some((c) => c.type !== "text" || c.text.trim())) out.push(el("paragraph", children, { textFormat: 0, textStyle: "" }));
    loose = [];
  };
  for (const n of nodes) {
    const tag = n.tag;
    if (/^h[1-6]$/.test(tag ?? "")) { flush(); out.push(el("heading", inline(n.children), { tag, format: align(n) })); }
    else if (tag === "p") { flush(); out.push(el("paragraph", inline(n.children), { format: align(n), textFormat: 0, textStyle: "" })); }
    else if (tag === "ul" || tag === "ol") {
      flush();
      const items = n.children.filter((c) => c.tag === "li");
      out.push(el("list", items.map((li, i) => el("listitem", inline(li.children), { value: i + 1 })), {
        listType: tag === "ol" ? "number" : "bullet", tag, start: 1,
      }));
    } else if (tag === "blockquote") { flush(); out.push(el("quote", inline(n.children))); }
    else if (tag === "hr") { flush(); out.push({ type: "horizontalrule", version: 1 }); }
    else if (tag === "img") { flush(); } // zdjęcia w treści dodaje się w CMS przyciskiem (nie było ich w starych wpisach)
    else if (tag === "div" || tag === "section") { flush(); out.push(...blocks(n.children)); }
    else loose.push(n);
  }
  flush();
  return out;
}

export function htmlToLexical(html) {
  if (!html) return null;
  return { root: el("root", blocks(parseHtml(html).children)) };
}

// ---------- Lexical -> HTML ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const style = (n) => (n.format && n.format !== "start" ? ` style="text-align: ${n.format};"` : "");

function inlineHtml(nodes = []) {
  return nodes
    .map((n) => {
      if (n.type === "linebreak") return "<br>";
      if (n.type === "link" || n.type === "autolink") {
        const url = n.fields?.url ?? "";
        const target = n.fields?.newTab ? ' target="_blank" rel="noopener noreferrer nofollow"' : "";
        return `<a${target} class="${LINK_CLASS}" href="${esc(url)}">${inlineHtml(n.children)}</a>`;
      }
      if (n.type === "text") {
        let s = esc(n.text);
        if (n.format & FMT.code) s = `<code>${s}</code>`;
        if (n.format & FMT.strikethrough) s = `<s>${s}</s>`;
        if (n.format & FMT.underline) s = `<u>${s}</u>`;
        if (n.format & FMT.italic) s = `<em>${s}</em>`;
        if (n.format & FMT.bold) s = `<strong>${s}</strong>`;
        return s;
      }
      return inlineHtml(n.children);
    })
    .join("");
}

function blockHtml(n) {
  switch (n.type) {
    case "heading": return `<${n.tag}${style(n)}>${inlineHtml(n.children)}</${n.tag}>`;
    case "paragraph": return `<p${style(n)}>${inlineHtml(n.children)}</p>`;
    case "list": {
      const tag = n.listType === "number" ? "ol" : "ul";
      return `<${tag}>${n.children.map((li) => `<li><p>${inlineHtml(li.children.filter((c) => c.type !== "list"))}</p>${li.children.filter((c) => c.type === "list").map(blockHtml).join("")}</li>`).join("")}</${tag}>`;
    }
    case "quote": return `<blockquote><p>${inlineHtml(n.children)}</p></blockquote>`;
    case "horizontalrule": return "<hr>";
    case "upload": {
      const v = n.value;
      return v?.url ? `<img src="${esc(v.url)}" alt="${esc(v.alt ?? "")}">` : "";
    }
    default: return n.children ? n.children.map(blockHtml).join("") : "";
  }
}

export function lexicalToHtml(value) {
  if (!value?.root) return "";
  return value.root.children.map(blockHtml).join("");
}
