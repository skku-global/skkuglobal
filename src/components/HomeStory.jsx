import { useEffect, useRef, useState } from "react";

const scenes = [
  { image: "online-challenge", label: "Before", alt: "A fictional business owner looks concerned as he works through online orders at his laptop." },
  { image: "online-solution", label: "After", alt: "The same business owner smiles with relief as he uses his improved online setup." },
];

export default function HomeStory() {
  const viewport = useRef(null);
  const secondImage = useRef(null);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (manual || active !== 0 || reduced.matches) return;

    let timer;
    let visible = false;
    let disposed = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      clearTimeout(timer);
      if (!visible) return;
      timer = window.setTimeout(async () => {
        const image = secondImage.current;
        if (!image) return;
        try {
          await image.decode();
        } catch {
          return;
        }
        if (!disposed && visible && !reduced.matches) setActive(1);
      }, 5000);
    }, { threshold: 0.35 });
    observer.observe(viewport.current);
    return () => {
      disposed = true;
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [active, manual]);

  function choose(index) {
    setManual(true);
    setActive(index);
  }

  return (
    <figure className="home-story" aria-label="Illustrative story about improving a business online">
      <div id="home-story-images" className="home-story-window" ref={viewport}>
        <div className="home-story-track" data-scene={active}>
          {scenes.map(({ image, alt }, index) => (
            <img
              key={image}
              ref={index === 1 ? secondImage : undefined}
              src={"/hero/" + image + ".webp"}
              srcSet={"/hero/" + image + "-900.webp 900w, /hero/" + image + ".webp 1920w"}
              sizes="(max-width: 760px) 760px, 100vw"
              width="1920"
              height="685"
              alt={alt}
              aria-hidden={active !== index || undefined}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "low"}
            />
          ))}
        </div>
      </div>
      <figcaption className="wrap home-story-caption">
        <span className="muted">Illustrative scenario</span>
        <div className="home-story-controls" role="group" aria-label="Choose a scene">
          {scenes.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-controls="home-story-images"
              aria-pressed={active === index}
              onClick={() => choose(index)}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
