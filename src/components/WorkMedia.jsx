import { adVideos, flyers } from "../data/media";

export default function WorkMedia() {
  return (
    <section className="wrap section" aria-labelledby="campaign-creative">
      <h2 className="display-m" id="campaign-creative">Campaign Creative</h2>
      <div className="campaign-grid">
        {adVideos.map((video) => (
          <figure key={video.src} className="campaign-sample">
            <video className="campaign-media" controls playsInline preload="none"
              src={video.src} poster={video.poster} style={{ aspectRatio: video.ratio }} aria-label={video.title} />
            <figcaption><strong>{video.title}</strong><span className="muted">{video.note}</span></figcaption>
          </figure>
        ))}
        {flyers.map((flyer) => (
          <figure key={flyer.src} className="campaign-sample">
            <a href={flyer.src} aria-label="Open full-size TEMS Foodstuff retail flyer">
              <img className="campaign-media" src={flyer.src} alt={flyer.title} loading="lazy" />
            </a>
            <figcaption><strong>{flyer.title}</strong><span className="muted">{flyer.note}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
