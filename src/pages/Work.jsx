import WorkMedia from "../components/WorkMedia";
import PortfolioLabels from "../components/PortfolioLabels";
import { Link } from "react-router-dom";
import { conceptProjects, portfolioLabels } from "../lib/portfolio";
import { useProjects } from "../lib/useProjects";
import Seo from "../components/Seo";

export default function Work() {
  const { projects } = useProjects();
  const entries = [...projects.filter((project) => !conceptProjects.some(({ slug }) => slug === project.slug)), ...conceptProjects];
  return (
    <>
      <Seo route="/work" />
      <section className="wrap hero">
        <p className="eyebrow">Work</p>
        <h1 className="display-l">Case studies and selected work.</h1>
        <p className="muted work-hint">Explore the case studies and live concepts.</p>
      </section>
      <section className="wrap section">
        <ul className="worklist">
          {entries.map((project) => {
            const labels = portfolioLabels.get(project.slug);
            const content = (
              <>
                <span className="display-m">{project.title}</span>
                <span className="muted">
                  {(project.slug === "junicash" || project.demo) && <strong className="work-demo">Demo project</strong>}
                  {project.result}
                </span>
                {project.external ? (
                  <span className="work-portfolio-live">View live <span aria-hidden="true">↗</span></span>
                ) : (
                  <span className="row-cta">
                    <span className="sr-only">View case study</span>
                    <svg className="chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                      <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </>
            );
            return (
              <li className={labels?.length ? "work-portfolio-labeled" : undefined} key={project.slug} data-reveal>
                {project.external ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{content}</a>
                ) : (
                  <Link to={`/work/${project.slug}`}>{content}</Link>
                )}
                {labels?.length > 0 && (
                  <div className="work-portfolio-notes">
                    <PortfolioLabels labels={labels} />
                    {project.secondDirection && (
                      <a className="work-secondary-link link" href={project.secondDirection} target="_blank" rel="noopener noreferrer">
                        Second direction <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <WorkMedia />
    </>
  );
}
