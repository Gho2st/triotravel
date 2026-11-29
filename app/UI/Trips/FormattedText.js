import { Fragment } from "react";
import { Link } from "@/i18n/routing";
import { isLexical, markupToLexical } from "@/lib/richtext";

// Tekst z edytora CMS (pogrubienie, kursywa, linki, nowe linie, akapity).
// Renderowany wewnątrz <p>, więc akapity rozdziela podwójne <br>.

const LINK_CLASS = "text-blue-600 underline";

function TextLink({ url = "", children }) {
  if (url.startsWith("/")) {
    return (
      <Link href={url} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(url);
  return (
    <a href={url} className={LINK_CLASS} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

function renderNodes(nodes = []) {
  return nodes.map((n, i) => {
    if (n.type === "linebreak") return <br key={i} />;
    if (n.type === "link" || n.type === "autolink") {
      return (
        <TextLink key={i} url={n.fields?.url}>
          {renderNodes(n.children)}
        </TextLink>
      );
    }
    if (n.type === "text") {
      let el = n.text;
      if (n.format & 2) el = <em>{el}</em>;
      if (n.format & 1) el = <strong>{el}</strong>;
      return <Fragment key={i}>{el}</Fragment>;
    }
    return <Fragment key={i}>{renderNodes(n.children)}</Fragment>;
  });
}

const toLexical = (text) => (isLexical(text) ? text : markupToLexical(text));

export default function FormattedText({ text }) {
  const doc = toLexical(text);
  if (!doc) return null;
  return doc.root.children.map((p, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          <br />
          <br />
        </>
      )}
      {renderNodes(p.children)}
    </Fragment>
  ));
}

// To samo jako HTML (dla komponentów, które przyjmują HTML, np. FAQ)
export function formattedToHtml(text) {
  const doc = toLexical(text);
  if (!doc) return "";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const html = (nodes = []) =>
    nodes
      .map((n) => {
        if (n.type === "linebreak") return "<br>";
        if (n.type === "link" || n.type === "autolink") {
          return `<a href="${esc(n.fields?.url ?? "")}" class="${LINK_CLASS}">${html(n.children)}</a>`;
        }
        if (n.type === "text") {
          let s = esc(n.text);
          if (n.format & 2) s = `<em>${s}</em>`;
          if (n.format & 1) s = `<strong>${s}</strong>`;
          return s;
        }
        return html(n.children);
      })
      .join("");
  return doc.root.children.map((p) => html(p.children)).join("<br><br>");
}
