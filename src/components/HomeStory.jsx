import { CalendarCheck, CalendarX, ChevronLeft, ChevronRight, MapPin, MessageCircle, Monitor, SearchX } from "lucide-react";
import { useState } from "react";

const scenes = [
  {
    label: "Before",
    image: "business-before",
    alt: "A business owner reviews messages and a missed call beside a paper order ledger.",
    points: [
      [MessageCircle, "Orders lost in DMs"],
      [SearchX, "Hard to find on Google"],
      [CalendarX, "No online bookings"],
    ],
  },
  {
    label: "After",
    image: "business-after",
    alt: "The owner smiles beside a laptop showing a storefront, a booking calendar, an accepted payment, and a local search listing.",
    points: [
      [Monitor, "Professional website"],
      [MapPin, "Found on Google"],
      [CalendarCheck, "Bookings and payments online"],
    ],
  },
];

export default function HomeStory() {
  const [active, setActive] = useState(0);
  const last = scenes.length - 1;

  return (
    <figure className="home-story" aria-label="Before and after improving a business online">
      <div className="home-story-window">
        <div
          className="home-story-track"
          id="home-story-slides"
          style={{ transform: "translateX(-" + active * 100 + "%)" }}
        >
          {scenes.map(({ image, alt }, index) => (
            <img
              key={image}
              src={"/hero/" + image + ".webp"}
              srcSet={"/hero/" + image + "-640.webp 640w, /hero/" + image + ".webp 1440w"}
              sizes="100vw"
              width="1440"
              height="720"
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
          onClick={() => setActive(active - 1)}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="home-story-arrow home-story-next"
          aria-label="Next scene"
          aria-controls="home-story-slides"
          disabled={active === last}
          onClick={() => setActive(active + 1)}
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
              onClick={() => setActive(index)}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
