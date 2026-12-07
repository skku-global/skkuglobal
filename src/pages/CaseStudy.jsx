import { Link, useParams } from "react-router-dom";
import { projects } from "../lib/projects";
import Seo from "../components/Seo";
import ProjectScreenshot from "../components/ProjectScreenshot";
import NotFound from "./NotFound";

const SLIDES = [1, 2, 3, 4, 5];

export default function CaseStudy() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Seo route={`/work/${p.slug}`} />
      <section className="wrap hero">
        <p className="eyebrow">Case study</p>
        <h1 className="display-l">{p.title}</h1>
        {p.note ? <p className="muted cs-note">{p.note}</p> : null}
        {p.liveUrl && (
          <a className="btn case-live" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
            {p.demo ? "Visit live demo" : "Visit live site"} <span aria-hidden="true">↗</span>
          </a>
        )}
      </section>

      <section className="wrap section">
        {[
          ["Client", p.client],
          [p.client ? "The Challenge" : "Problem", p.problem],
          [p.client ? "What We Built" : "Solution", p.solution],
          [p.client ? "The Outcome" : "Result", p.outcome],
        ].filter(([, text]) => text).map(([label, text]) => (
          <div key={label} className="cs-block" data-reveal>
            <p className="eyebrow">{label}</p>
            <p className="cs-text">{text}</p>
          </div>
        ))}
      </section>

      <section className="wrap section case-gallery">
        <div className="shots">
          {(p.screenshotDescriptions ? p.screenshotDescriptions.map((_, index) => index + 1) : SLIDES).map((n) => (
            <figure key={`${p.slug}-${n}`} className={`shot${n === 1 ? " wide" : ""}`}>
              <ProjectScreenshot
                project={p}
                slide={n}
                alt={p.screenshotDescriptions?.[n - 1] ?? `${p.title} screen ${n}`}
                loading={n === 1 ? "eager" : "lazy"}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <Link to={`/work/${next.slug}`} className="next">
          <span className="eyebrow">Next project</span>
          <span className="display-l">
            {next.title} <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    </>
  );
}
