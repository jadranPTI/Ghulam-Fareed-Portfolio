import Link from "next/link";
import type { ReactNode } from "react";
import JourneyScroll from "@/components/JourneyScroll";
import Mockup from "@/components/Mockup";
import { projects } from "@/data/projects";
import { journey } from "@/data/site";

/* The panel beside each chapter. The reviews and test cases are sample data that illustrate the work. */

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <div className="path-box"><h4>{title}</h4>{children}</div>;
}

const reviews = [
  ["“Clean rooms and friendly staff.”", "Positive"],
  ["“The room was noisy all night.”", "Negative"],
  ["“Great breakfast, close to the station.”", "Positive"],
];

const learned = [
  "Reading requirements and writing test cases",
  "Functional and smoke testing",
  "Regression testing after a change",
  "Checking API status codes and responses",
  "Reporting bugs with clear steps",
];

const cases = [
  ["Login with a valid account", "Pass"],
  ["Login with a wrong password shows an error", "Pass"],
  ["Form rejects an empty email", "Fail"],
  ["Retest the form after the fix", "Pass"],
  ["Regression run on related pages", "Pass"],
];

const Rows = ({ rows }: { rows: string[][] }) => (
  <ul className="path-rows">
    {rows.map(([text, result]) => (
      <li key={text}>{text}<b className={result === "Pass" || result === "Positive" ? "good" : "bad"}>{result}</b></li>
    ))}
  </ul>
);

const Backend = () => (
  <ul className="path-rows">
    {projects.filter((p) => p.kind === "Backend").map((p) => (
      <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.title}</Link><small>{p.tagline}</small></li>
    ))}
  </ul>
);

const Apps = () => (
  <ul className="path-shots">
    {projects.filter((p) => p.kind === "AI app" || p.kind === "Full-stack app").map((p) => (
      <li key={p.slug}><Mockup slug={p.slug} alt={p.mockAlt} /><Link href={`/projects/${p.slug}`}>{p.title}</Link></li>
    ))}
  </ul>
);

const panels: Record<(typeof journey)[number]["panel"], ReactNode> = {
  fyp: <Panel title="Final-year project: hotel review sentiment"><Rows rows={reviews} /></Panel>,
  learning: <Panel title="What I learned"><ul className="path-ticks">{learned.map((l) => <li key={l}>{l}</li>)}</ul></Panel>,
  tests: <Panel title="Sample test cases"><Rows rows={cases} /></Panel>,
  backend: <Panel title="Backend projects"><Backend /></Panel>,
  ai: <Panel title="AI and full-stack projects"><Apps /></Panel>,
};

export default function Journey() {
  return (
    <JourneyScroll>
      <ol className="path">
        {journey.map((c, i) => (
          <li key={c.title}>
            <span className="path-dot" aria-hidden="true">{i + 1}</span>
            <div className="path-text">
              <p className="path-time">{c.time}</p>
              <h3>{c.title}</h3>
              <p className="path-place">{c.place}</p>
              <p>{c.text}</p>
              <ul className="points">{c.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            {panels[c.panel]}
          </li>
        ))}
      </ol>
    </JourneyScroll>
  );
}
