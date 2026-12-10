import { CalendarCheck, CalendarX, ChevronLeft, ChevronRight, MapPin, MessageCircle, Monitor, SearchX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const scenes = [
  {
    label: "Before",
    image: "online-challenge",
    alt: "A fictional business owner looks concerned as he works through online orders at his laptop.",
    points: [
      [MessageCircle, "Orders lost in DMs"],
      [SearchX, "Hard to find on Google"],
      [CalendarX, "No online bookings"],
    ],
  },
  {
    label: "After",
    image: "online-solution",
    alt: "The same business owner smiles with relief as he uses his improved online setup.",
    points: [
      [Monitor, "Professional website"],
      [MapPin, "Found on Google"],
      [CalendarCheck, "Bookings and payments online"],
    ],
  },
];

export default function HomeStory() {
  const viewport = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [restart, setRestart] = useState(0);
  const last = scenes.length - 1;

  useEffect(() => {
    if (hovered || touching) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let visible = false;
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || reduced.matches || document.hidden) return;
      timer = window.setTimeout(() => setActive((current) => (current + 1) % scenes.length), 5000);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      schedule();
    }, { threshold: 0.35 });
    observer.observe(viewport.current);
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      window.clearTimeout(timer);
    };
  }, [active, hovered, touching, restart]);

  function choose(index) {
    setActive(index);
    setRestart((count) => count + 1);
  }

  return (
    <figure
      className="home-story"
      aria-label="Before and after improving a business online"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={(event) => setTouching(event.touches.length > 0)}
      onTouchCancel={() => setTouching(false)}
    >
      <div className="home-story-window" ref={viewport}>
        <div
          className="home-story-track"
          id="home-story-slides"
          style={{ transform: "translateX(-" + active * 100 + "%)" }}
        >
          {scenes.map(({ image, alt }, index) => (
            <img
              key={image}
              src={"/hero/" + image + ".webp"}
              srcSet={"/hero/" + image + "-900.webp 900w, /hero/" + image + ".webp 1920w"}
              sizes="(max-width: 760px) 760px, 100vw"
              width="1920"
              height="685"
              alt={alt}
              aria-hidden={active !== index || undefined}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <button
          type="button"
          className="home-story-arrow home-story-previous"
          aria-label="Previous scene"
          aria-controls="home-story-slides"
          disabled={active === 0}
          onClick={() => choose(active - 1)}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="home-story-arrow home-story-next"
          aria-label="Next scene"
          aria-controls="home-story-slides"
          disabled={active === last}
          onClick={() => choose(active + 1)}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <figcaption className="wrap home-story-caption">
        <span className="muted">Illustrative scenario</span>
        <ul className="home-story-points">
          {scenes[active].points.map(([Icon, point]) => (
            <li key={point}><Icon size={15} aria-hidden="true" />{point}</li>
          ))}
        </ul>
        <div className="home-story-controls" role="group" aria-label="Choose a scene">
          {scenes.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-controls="home-story-slides"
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
