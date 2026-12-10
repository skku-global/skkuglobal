import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { selectedWork } from "../lib/portfolio";
import PortfolioLabels from "./PortfolioLabels";

const allWork = { slug: "all-work", title: "See all work" };
const slides = [...selectedWork, allWork];

const last = slides.length - 1;

function scrollToProject(viewport, index, behavior) {
  const slide = viewport.querySelectorAll(".home-work-card")[index];
  viewport.scrollTo({ left: slide.offsetLeft, behavior });
}

export default function HomeWorkStrip() {
  const viewportRef = useRef(null);
  const touchTimer = useRef(0);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const accessibilityPreference = (event) => setReducedMotion(event.matches);
    media.addEventListener("change", accessibilityPreference);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(viewportRef.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", accessibilityPreference);
      clearTimeout(touchTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!visible || hovered || touching || focused || paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) scrollToProject(viewportRef.current, active === last ? 0 : active + 1, active === last ? "instant" : "smooth");
    }, 5500);
    return () => clearInterval(timer);
  }, [active, visible, hovered, touching, focused, paused, reducedMotion]);

  function updateActive(event) {
    const viewport = event.currentTarget;
    const slides = Array.from(viewport.querySelectorAll(".home-work-card"));
    const closest = slides.reduce((nearest, slide, index) =>
      Math.abs(slide.offsetLeft - viewport.scrollLeft) < Math.abs(slides[nearest].offsetLeft - viewport.scrollLeft) ? index : nearest
    , 0);
    setActive(closest);
  }

  function select(index) {
    scrollToProject(viewportRef.current, index, reducedMotion ? "instant" : "smooth");
  }

  function touchStart(event) {
    if (event.pointerType !== "touch") return;
    clearTimeout(touchTimer.current);
    setTouching(true);
  }

  function touchEnd(event) {
    if (event.pointerType !== "touch") return;
    clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(() => setTouching(false), 1800);
  }

  const project = slides[active];

  return (
    <section className="wrap section home-section home-work-section" aria-labelledby="home-work-title" data-home-reveal>
      <div
        className="home-work-layout"
        onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      >
        <header className="home-work-intro">
          <h2 id="home-work-title" className="display-m">Selected work</h2>
          <h3>{project.title}</h3>
          {project.demo && <span className="pill">Concept</span>}
          {project.result && <p className="muted">{project.result}</p>}
          <PortfolioLabels labels={project.labels} />
          {project.external ? (
            <a href={project.liveUrl} className="link home-work-case-link" target="_blank" rel="noopener noreferrer">
              View live <span aria-hidden="true">↗</span>
            </a>
          ) : project !== allWork && (
            <Link to={"/work/" + project.slug} className="link home-work-case-link">
              View case study <span aria-hidden="true">→</span>
            </Link>
          )}
          {project.secondDirection && (
            <a href={project.secondDirection} className="link home-work-case-link home-work-secondary" target="_blank" rel="noopener noreferrer">
              Second direction <span aria-hidden="true">↗</span>
            </a>
          )}
        </header>
        <div className="home-work-showcase">
          <div
            id="home-work-gallery"
            ref={viewportRef}
            className="home-work-viewport"
            onPointerDown={touchStart}
            onPointerUp={touchEnd}
            onPointerCancel={touchEnd}
            onScroll={updateActive}
          >
            <ul className="home-work-group">
              {selectedWork.map((item) => (
                <li key={item.slug} className="home-work-card">
                  {item.external ? (
                    <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ProjectImage item={item} />
                      <span className="sr-only">View live</span>
                    </a>
                  ) : (
                    <Link to={"/work/" + item.slug}>
                      <ProjectImage item={item} />
                      <span className="sr-only">View case study</span>
                    </Link>
                  )}
                </li>
              ))}
              <li className="home-work-card home-work-all">
                <Link to="/work">See all work <span aria-hidden="true">→</span></Link>
              </li>
            </ul>
          </div>
          <div className="home-work-toolbar" role="group" aria-label="Selected work navigation">
            <div className="home-work-thumbnails">
              {slides.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  className="home-work-thumbnail"
                  aria-label={"Show " + item.title}
                  aria-current={active === index ? "true" : undefined}
                  aria-controls="home-work-gallery"
                  onClick={() => select(index)}
                >
                  {item.showcase ? (
                    <span
                      className="home-work-thumbnail-preview"
                      style={{ backgroundImage: "url(" + item.showcase.screenshot + ")" }}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="home-work-thumbnail-preview home-work-thumbnail-all" aria-hidden="true">→</span>
                  )}
                </button>
              ))}
            </div>
            <div className="home-work-controls">
              <button type="button" aria-label="Previous project" aria-controls="home-work-gallery" onClick={() => select(active === 0 ? last : active - 1)}>
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next project" aria-controls="home-work-gallery" onClick={() => select(active === last ? 0 : active + 1)}>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <button type="button" className="home-work-play" aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                aria-controls="home-work-gallery" onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}

function ProjectImage({ item }) {
  return <img src={item.showcase.screenshot} width="720" height="450" alt={item.showcase.alt} loading="lazy" decoding="async" draggable={false} />;
}
