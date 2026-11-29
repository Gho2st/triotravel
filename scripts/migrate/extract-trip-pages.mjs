// MIGRACJA (jednorazowa): czyta kod podstron wycieczek (app/[locale]/wycieczki-jednodniowe/*/page.js)
// i tłumaczenia z messages/*.json, a następnie zapisuje treść każdej podstrony jako bloki CMS
// dla wszystkich 6 języków. Wynik: JSON (argv[2]) używany przez seed-trip-pages.mjs.
//
// Nieobsłużone konstrukcje są zgłaszane jako ostrzeżenia, nigdy pomijane po cichu.
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";

const ROOT = process.cwd();
// sekcje stron z podstronami: wycieczki jednodniowe i kuligi
const PAGE_DIRS = ["wycieczki-jednodniowe", "kuligi"];
const LOCALES = ["pl", "en", "de", "ar", "hu", "es"];
const OUT = process.argv[2];

const messages = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${l}.json`), "utf8"))]),
);
const routing = fs.readFileSync(path.join(ROOT, "i18n/routing.js"), "utf8");
const pathnames = (() => {
  const i = routing.indexOf("pathnames:") + "pathnames:".length;
  let d = 0, j = i;
  for (; j < routing.length; j++) {
    if (routing[j] === "{") d++;
    if (routing[j] === "}" && --d === 0) break;
  }
  return eval("(" + routing.slice(i, j + 1) + ")");
})();

const ICON = {
  Mountain: "mountain", Trees: "trees", Eye: "eye", Info: "info", Timer: "timer", Bed: "bed",
  Check: "check", MapPin: "mappin", Snowflake: "snowflake", Camera: "camera", Sparkles: "sparkles",
  Church: "church", Coffee: "coffee",
};
const WIDGET = { Slovakia: "slovakia", Majer: "majer", FunFact: "funfact", TatryZakopane: "tatryZakopane", InstaLink: "instagram" };
const SECTION_COMPONENTS = { SciezkaWBachledce: "SciezkaWBachledce.js", StarySmokovec: "StarySmokovec.js", Hrebieniok: "Hrebieniok.js", SzcybrskieJezioroSection: "Szczyrbskie.js" };

const parseFile = (file) => parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["jsx"] });

function lookup(locale, ns, key, warn) {
  const parts = `${ns}.${key}`.split(".");
  let v = messages[locale];
  for (const p of parts) v = v?.[p];
  if (v === undefined) {
    warn(`brak tłumaczenia ${locale}:${ns}.${key}`);
    if (locale !== "pl") return lookup("pl", ns, key, () => {});
    return "";
  }
  return v;
}

// <strong>x</strong> -> **x**, <br></br> -> \n, <a>x</a> -> [x](href)
// dosłowne gwiazdki (przypisy "90 PLN*") -> \* , żeby nie myliły się z **pogrubieniem**
const escStar = (s) => (typeof s === "string" ? s.replace(/\*/g, "\\*") : s);

function richToText(str, aHref) {
  return escStar(String(str))
    .replace(/<strong>([\s\S]*?)<\/strong>/g, "**$1**")
    .replace(/<br\s*\/?>(<\/br>)?/g, "\n")
    .replace(/<a>([\s\S]*?)<\/a>/g, (_, c) => (aHref ? `[${c}](${aHref})` : c))
    .trim();
}

// ---------- ewaluacja wyrażeń z kodu strony ----------
function makeEval({ locale, translators, decls, warn }) {
  const ev = (node, scope = {}) => {
    if (!node) return undefined;
    switch (node.type) {
      case "StringLiteral": return escStar(node.value);
      case "NumericLiteral": return node.value;
      case "BooleanLiteral": return node.value;
      case "TemplateLiteral":
        return node.quasis.map((q, i) => escStar(q.value.cooked) + (i < node.expressions.length ? ev(node.expressions[i], scope) : "")).join("");
      case "BinaryExpression":
        if (node.operator === "+") return ev(node.left, scope) + ev(node.right, scope);
        if (node.operator === "-") return ev(node.left, scope) - ev(node.right, scope);
        break;
      case "Identifier":
        if (node.name in scope) return scope[node.name];
        if (node.name in decls) return ev(decls[node.name], scope);
        if (node.name === "undefined") return undefined;
        break;
      case "ArrayExpression": return node.elements.map((e) => ev(e, scope));
      case "ObjectExpression":
        return Object.fromEntries(node.properties.map((p) => [p.key.name ?? p.key.value, ev(p.value, scope)]));
      case "JSXExpressionContainer": return ev(node.expression, scope);
      case "JSXFragment":
      case "JSXElement":
        return node.children.map((c) => (c.type === "JSXText" ? c.value : ev(c, scope))).filter((x) => x !== undefined).join("").trim();
      case "JSXText": return escStar(node.value);
      case "JSXEmptyExpression": return undefined;
      case "CallExpression": {
        const c = node.callee;
        // t("key")
        if (c.type === "Identifier" && translators[c.name]) {
          return escStar(lookup(locale, translators[c.name], ev(node.arguments[0], scope), warn));
        }
        // t.rich / t.raw
        if (c.type === "MemberExpression" && translators[c.object.name]) {
          const ns = translators[c.object.name];
          const key = ev(node.arguments[0], scope);
          const raw = lookup(locale, ns, key, warn);
          if (c.property.name === "raw") return raw;
          if (c.property.name === "rich") {
            let aHref;
            const handlers = node.arguments[1];
            const aProp = handlers?.properties?.find((p) => (p.key.name ?? p.key.value) === "a");
            if (aProp) {
              const src = JSON.stringify(aProp.value, (k, v) => (k === "loc" || k === "start" || k === "end" ? undefined : v));
              aHref = src.match(/"name":"href"},"value":\{"type":"StringLiteral"[^}]*"value":"([^"]+)"/)?.[1];
            }
            return richToText(raw, aHref);
          }
        }
        // Array.from({ length: N }, (_, i) => ...)
        if (c.type === "MemberExpression" && c.object.name === "Array" && c.property.name === "from") {
          const len = ev(node.arguments[0], scope).length;
          const fn = node.arguments[1];
          const iName = fn.params[1].name;
          return Array.from({ length: len }, (_, i) => ev(fn.body, { ...scope, [iName]: i }));
        }
        // tripImage("x") – zdjęcie główne z katalogu (bierzemy zimowe = bieżący sezon)
        if (c.type === "Identifier" && c.name === "tripImage") return { tripImage: ev(node.arguments[0], scope) };
        // .map(...) na tablicy
        if (c.type === "MemberExpression" && c.property.name === "map") {
          const arr = ev(c.object, scope);
          const fn = node.arguments[0];
          return arr.map((x, i) => ev(fn.body, { ...scope, [fn.params[0].name]: x, ...(fn.params[1] ? { [fn.params[1].name]: i } : {}) }));
        }
        break;
      }
      case "ConditionalExpression":
        // IS_WINTER ? zima : lato – bierzemy wersję zimową (bieżący sezon)
        if (node.test.type === "Identifier" && node.test.name === "IS_WINTER") return ev(node.consequent, scope);
        break;
    }
    warn(`nieobsłużone wyrażenie ${node.type} (linia ${node.loc?.start.line})`);
    return undefined;
  };
  return ev;
}

const attr = (el, name) => el.openingElement.attributes.find((a) => a.type === "JSXAttribute" && a.name.name === name)?.value;
const elName = (el) => el.openingElement?.name?.name;

function collectFnContext(fnBody) {
  const translators = {};
  const decls = {};
  for (const st of fnBody.body) {
    if (st.type !== "VariableDeclaration") continue;
    for (const d of st.declarations) {
      if (d.id.type !== "Identifier") continue;
      const init = d.init;
      if (init?.type === "CallExpression" && init.callee.name === "useTranslations") translators[d.id.name] = init.arguments[0].value;
      else decls[d.id.name] = init;
    }
  }
  return { translators, decls };
}

// ---------- sekcje z własnych komponentów (tekst + zdjęcie + lista z ikonami) ----------
function extractSection(file, ev) {
  const ast = parseFile(file);
  const fn = ast.program.body.find((n) => n.type === "ExportDefaultDeclaration").declaration;
  const block = { blockType: "textImage", items: [], buttons: [] };
  let sawImage = false, sawHeading = false;
  const walk = (node) => {
    if (!node || typeof node !== "object") return;
    if (node.type === "JSXElement") {
      const n = elName(node);
      const textOf = () => ev({ type: "JSXElement", children: node.children });
      if (n === "Image") {
        block.image = { src: ev(attr(node, "src")), alt: ev(attr(node, "alt")) };
        if (!sawHeading) block.imagePosition = "left";
        sawImage = true;
        return;
      }
      if (n === "h2") { block.heading = textOf(); sawHeading = true; return; }
      // podpis na zdjęciu: <span><MapPin /> Bachledova Dolina, Słowacja</span>
      if (n === "span" && node.children.some((c) => c.type === "JSXElement" && elName(c) === "MapPin")) {
        block.imageCaption = node.children.filter((c) => c.type === "JSXText").map((c) => c.value).join("").trim();
        return;
      }
      if (n === "h3") { block.listHeading = textOf(); return; }
      if (n === "p" && !block.text) { block.text = textOf(); return; }
      if (n === "li") {
        const icon = node.children.find((c) => c.type === "JSXElement" && ICON[elName(c)]);
        const txt = node.children
          .filter((c) => c !== icon)
          .map((c) => (c.type === "JSXText" ? c.value : c.type === "JSXElement" ? ev({ type: "JSXElement", children: c.children }) : ev(c)))
          .join("").trim();
        block.items.push({ icon: icon ? ICON[elName(icon)] : "check", text: txt });
        return;
      }
      if (n === "Link" || n === "a") {
        block.buttons.push({ label: textOf(), link: ev(attr(node, "href")) });
        return;
      }
    }
    for (const k of Object.keys(node)) if (k !== "loc") {
      const v = node[k];
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object" && v.type) walk(v);
    }
  };
  walk(fn.body);
  if (!sawImage) block.imagePosition = block.imagePosition ?? "right";
  block.imagePosition = block.imagePosition ?? "right";
  return block;
}

// ---------- podstrona ----------
function extractPage(section, dir, locale) {
  const PAGE_DIR = path.join(ROOT, "app/[locale]", section);
  const warnings = [];
  const warn = (m) => warnings.push(`${dir} [${locale}]: ${m}`);
  const file = path.join(PAGE_DIR, dir, "page.js");
  const ast = parseFile(file);

  // createMetadata("metadata.x", "/wycieczki-jednodniowe/x")
  const meta = ast.program.body.find((n) => n.type === "ExportNamedDeclaration" && n.declaration?.declarations?.[0]?.id.name === "generateMetadata");
  const [metaNs, pathKey] = meta.declaration.declarations[0].init.arguments.map((a) => a.value);

  const fn = ast.program.body.find((n) => n.type === "ExportDefaultDeclaration").declaration;
  const { translators, decls } = collectFnContext(fn.body);
  const ev = makeEval({ locale, translators, decls, warn });
  const mainT = Object.keys(translators)[0];

  const page = { heading: "", hero: null, intro: {}, layout: [], gallery: [], showCta: false };
  const ret = fn.body.body.find((s) => s.type === "ReturnStatement").argument;

  const push = (b) => {
    const last = page.layout.at(-1);
    if (b.blockType === "buttons" && last?.blockType === "buttons") last.items.push(...b.items);
    else page.layout.push(b);
  };

  const visit = (node) => {
    if (!node) return;
    if (node.type === "JSXFragment") return node.children.forEach(visit);
    if (node.type === "JSXExpressionContainer" || node.type === "JSXText") return;
    if (node.type !== "JSXElement") return;
    const n = elName(node);
    const p = (name) => ev(attr(node, name));

    switch (n) {
      case "Header": page.heading = p("text"); return;
      case "Image":
        if (!page.hero) page.hero = { src: p("src"), alt: p("alt") };
        else warn("dodatkowe <Image> poza sekcją");
        return;
      case "LineHeader":
        if (!page.intro.heading) page.intro.heading = p("text");
        else push({ blockType: "text", text: `**${p("text")}**` });
        return;
      case "p": {
        const txt = ev({ type: "JSXElement", children: node.children });
        if (page.intro.heading && !page.intro.text) page.intro.text = txt;
        else push({ blockType: "text", text: txt });
        return;
      }
      case "Table": {
        const headers = p("headers") ?? [];
        push({
          blockType: "prices",
          col1: headers[0] ?? "",
          col2: headers[1] ?? "",
          col3: headers[2] ?? "",
          rows: (p("rows") ?? []).flatMap((row, i) => {
            if (!Array.isArray(row)) {
              warn(`Table: wiersz ${i} nierozpoznany (linia ${attr(node, "rows").loc?.start.line})`);
              return [];
            }
            // [nazwa, , "130 PLN"] – puste komórki tabela pomijała przy wyświetlaniu
            const [label, price, price2] = row.filter((c) => c !== undefined && c !== null);
            return [{ label: label ?? "", price: price ?? "", price2: price2 ?? "" }];
          }),
          note: p("text") ?? "",
        });
        return;
      }
      case "TripProgram": {
        const itemsNode = attr(node, "items");
        const arrNode = itemsNode.expression.type === "Identifier" ? decls[itemsNode.expression.name] : itemsNode.expression;
        const items = arrNode.elements
          .map((el) => {
            // "6:00 - " + t("...")  ->  time "6:00", text
            if (el.type === "BinaryExpression" && el.operator === "+" && el.left.type === "StringLiteral") {
              return { time: el.left.value.trim().replace(/\s*-\s*$/, "").trim(), text: String(ev(el.right)).trim() };
            }
            return { time: "", text: String(ev(el)).trim() };
          });
        push({ blockType: "program", title: p("title") ?? "", items, info: p("info") ?? "" });
        return;
      }
      case "TripTime":
        push({
          blockType: "days",
          days: p("availableDays") ?? [],
          showCallInfo: Boolean(p("showCallInfo")),
          details: Boolean(p("details")),
        });
        if (p("isKasprowy")) warn("TripTime isKasprowy – nieobsługiwane");
        return;
      case "BackgroundList":
        push({ blockType: "list", title: p("title") ?? "", items: (p("items") ?? []).map((text) => ({ text })), note: p("text") ?? "" });
        return;
      case "InfoToggle": {
        const items = [];
        const walk = (c) => {
          if (c.type !== "JSXElement") return;
          if (["li", "p"].includes(elName(c))) items.push({ text: ev({ type: "JSXElement", children: c.children }) });
          else c.children.forEach(walk);
        };
        node.children.forEach(walk);
        push({ blockType: "toggle", label: p("label"), items });
        return;
      }
      case "FAQSection": {
        const faq = p("faq");
        push({
          blockType: "faq",
          heading: faq.header,
          intro: richToText(faq.text ?? ""),
          items: Object.keys(faq.list)
            .sort((a, b) => Number(a) - Number(b))
            .map((k) => ({ question: faq.list[k].header, answer: richToText(faq.list[k].text) })),
        });
        return;
      }
      case "Gallery": page.gallery = (p("images") ?? []).map(({ url, alt }) => ({ src: url, alt })); return;
      case "Button": push({ blockType: "buttons", items: [{ label: p("text"), link: p("link") }] }); return;
      case "CtaLink": page.showCta = true; return;
      // kuligi: film z YouTube zamiast zdjęcia
      case "iframe": page.heroVideo = p("src"); return;
      // kuligi: nagłówki nad cennikiem (h3 + h4)
      case "h3": push({ blockType: "heading", title: ev({ type: "JSXElement", children: node.children }).trim() }); return;
      case "h4": {
        const sub = ev({ type: "JSXElement", children: node.children }).trim();
        const last = page.layout.at(-1);
        if (last?.blockType === "heading" && !last.subtitle) last.subtitle = sub;
        else push({ blockType: "heading", subtitle: sub });
        return;
      }
      case "CheckList":
        push({ blockType: "checklist", title: p("title") ?? "", items: (p("items") ?? []).map((text) => ({ text })) });
        return;
      case "WhySpacer": {
        const t = (k) => lookup(locale, translators[mainT], k, warn);
        push({ blockType: "why", heading: t("why.header"), items: [1, 2, 3, 4].map((i) => ({ text: t(`why.${i}`) })) });
        return;
      }
      default:
        if (WIDGET[n]) return push({ blockType: "widget", type: WIDGET[n] });
        if (SECTION_COMPONENTS[n]) {
          // sekcje dostają t z przestrzeni strony
          const sEv = makeEval({ locale, translators: { t: translators[mainT] }, decls: {}, warn });
          return push(extractSection(path.join(PAGE_DIR, dir, SECTION_COMPONENTS[n]), sEv));
        }
        if (/^[a-z]/.test(n)) return node.children.forEach(visit); // div, section...
        warn(`nieznany komponent <${n}>`);
    }
  };
  visit(ret);

  // SEO + adres w tym języku
  const metaT = (k) => lookup(locale, metaNs, k, warn);
  const localizedPath = pathnames[pathKey]?.[locale];
  if (!localizedPath) warn(`brak ścieżki ${pathKey} w routing.js`);
  return {
    metaNs,
    pathKey,
    data: {
      ...page,
      slug: localizedPath?.split("/").pop(),
      metaTitle: metaT("title"),
      metaDescription: metaT("description"),
    },
    warnings,
  };
}

const result = {};
const allWarnings = [];
// klucz = polski adres podstrony, np. "/wycieczki-jednodniowe/wieden", "/kuligi/walentynkowy"
for (const section of PAGE_DIRS) {
  const base = path.join(ROOT, "app/[locale]", section);
  for (const dir of fs.readdirSync(base)) {
    if (!fs.existsSync(path.join(base, dir, "page.js")) || dir.startsWith("[")) continue;
    const key = `/${section}/${dir}`;
    result[key] = { kind: section === "kuligi" ? "sleigh" : "trip", locales: {} };
    for (const locale of LOCALES) {
      const r = extractPage(section, dir, locale);
      result[key].pathKey = r.pathKey;
      result[key].locales[locale] = r.data;
      allWarnings.push(...r.warnings);
    }
  }
}
fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
console.log(`Zapisano ${Object.keys(result).length} podstron do ${OUT}`);
console.log(allWarnings.length ? `Ostrzeżenia (${allWarnings.length}):\n  ` + [...new Set(allWarnings)].join("\n  ") : "Brak ostrzeżeń");
