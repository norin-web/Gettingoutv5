import { Fragment } from "react";
import { Link } from "react-router";
import type { LegalDoc } from "../content/legal";
import { site } from "../content/site";

function renderParagraph(text: string, key: number) {
  if (!text.includes(site.email)) {
    return <p key={key}>{text}</p>;
  }
  const parts = text.split(site.email);
  return (
    <p key={key}>
      {parts.map((part, idx) => (
        <Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <a href={`mailto:${site.email}`} className="inline-link">
              {site.email}
            </a>
          )}
        </Fragment>
      ))}
    </p>
  );
}

function renderBody(body: string) {
  const blocks = body.trim().split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("### ")) {
      return <h3 key={i}>{trimmed.slice(4)}</h3>;
    }
    if (trimmed.startsWith("## ")) {
      return <h2 key={i}>{trimmed.slice(3)}</h2>;
    }
    const lines = trimmed.split("\n");
    if (lines.every((l) => l.trim().startsWith("- "))) {
      return (
        <ul key={i}>
          {lines.map((l, j) => (
            <li key={j}>{l.trim().slice(2)}</li>
          ))}
        </ul>
      );
    }
    return renderParagraph(trimmed, i);
  });
}

export default function LegalPage({
  doc,
  otherPath,
  otherLabel,
}: {
  doc: LegalDoc;
  otherPath: string;
  otherLabel: string;
}) {
  return (
    <section className="legal-wrap">
      <div className="legal-sheet">
        <div className="legal-top">
          <div>
            <h1 className="legal-title">{doc.title}</h1>
            <p className="legal-intro">{doc.intro}</p>
          </div>
          <Link to={otherPath} className="legal-switch">
            View {otherLabel}
          </Link>
        </div>

        <article className="legal-prose">{renderBody(doc.body)}</article>
      </div>
    </section>
  );
}
