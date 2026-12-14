import type { ReactNode } from "react";
import type { Content } from "@/content";
import CodeEmojis from "./CodeEmojis";

export type Mode = "scroll" | "present";

// Each slide's content is a flat list of children, so present mode can
// stagger them in one by one.
export type Slide = { id: string; kind: "hero" | "chapter" | "idiom" | "message"; content: ReactNode };

const Kicker = ({ n, label }: { n: number; label: string }) => (
  <p className="kicker">
    <span className="num">{String(n).padStart(2, "0")}</span> // {label}
  </p>
);

const paras = (items: string[]) => items.map((t) => <p key={t}>{t}</p>);

function Table({ columns, rows }: { columns: [string, string]; rows: Content["compare"]["rows"] }) {
  return (
    <div className="compare">
      <div className="compare-head">
        <span />
        <span>{columns[0]}</span>
        <span>{columns[1]}</span>
      </div>
      {rows.map((r) => (
        <div className="compare-row" key={r.topic}>
          <span className="topic">{r.topic}</span>
          <span data-col={columns[0]}>{r.startup}</span>
          <span data-col={columns[1]}>{r.bank}</span>
        </div>
      ))}
    </div>
  );
}

export function buildSlides(c: Content, mode: Mode): Slide[] {
  const chapter = (n: number, id: string, label: string, title: string, body: ReactNode): Slide => ({
    id,
    kind: "chapter",
    content: (
      <>
        <Kicker n={n} label={label} />
        <h2>{title}</h2>
        {body}
      </>
    ),
  });

  return [
    {
      id: "hero",
      kind: "hero",
      content: (
        <>
          <p className="kicker">
            {c.profile.name} · {c.profile.occupation}
          </p>
          <h1>
            {c.profile.oneWord}
            <span className="cursor" aria-hidden>
              _
            </span>
          </h1>
          <p className="lead">{c.profile.oneWordLabel}</p>
          {mode === "scroll" ? (
            <a className="cta" href="#origin">
              {c.ui.readStory}
            </a>
          ) : (
            <p className="hint">{c.ui.navHint}</p>
          )}
          <CodeEmojis />
        </>
      ),
    },
    chapter(1, "origin", c.origin.label, c.origin.title, paras(c.origin.paragraphs)),
    chapter(
      2,
      "education",
      c.education.label,
      c.education.title,
      <>
        <div className="card edu">
          <span className="badge">{c.education.degree}</span>
          <strong>{c.education.school}</strong>
          <span>{c.education.faculty}</span>
        </div>
        <p>{c.education.note}</p>
      </>
    ),
    chapter(
      3,
      "advantage",
      c.advantage.label,
      c.advantage.title,
      <>
        <blockquote>{c.advantage.quote}</blockquote>
        {paras(c.advantage.paragraphs)}
      </>
    ),
    chapter(4, "first-years", c.firstYears.label, c.firstYears.title, paras(c.firstYears.paragraphs)),
    chapter(5, "happiness", c.happiness.label, c.happiness.title, paras(c.happiness.paragraphs)),
    chapter(
      6,
      "compare",
      c.compare.label,
      c.compare.title,
      <>
        <Table columns={c.compare.columns} rows={c.compare.rows} />
        <p className="note">{c.compare.note}</p>
      </>
    ),
    chapter(
      7,
      "salary",
      c.salary.label,
      c.salary.title,
      <>
        <div className="salary">
          <Table columns={c.salary.columns} rows={c.salary.rows} />
        </div>
        {paras(c.salary.advice)}
      </>
    ),
    chapter(
      8,
      "criteria",
      c.criteria.label,
      c.criteria.title,
      <ol className="criteria">
        {c.criteria.items.map((it) => (
          <li key={it.name}>
            <strong>{it.name}</strong>
            <span>{it.hint}</span>
          </li>
        ))}
      </ol>
    ),
    {
      id: "idiom",
      kind: "idiom",
      content: (
        <>
          <Kicker n={9} label={c.idiom.label} />
          <p className="big">«{c.idiom.text}»</p>
          {c.idiom.original && <p className="original">{c.idiom.original}</p>}
        </>
      ),
    },
    {
      id: "message",
      kind: "message",
      content: (
        <>
          <Kicker n={10} label={c.message.label} />
          {c.message.lines.map((l, i) => (
            <p key={l} className={i === c.message.lines.length - 1 ? "line last" : "line"}>
              {l}
            </p>
          ))}
          <p className="sign">— {c.profile.name}</p>
        </>
      ),
    },
  ];
}
