import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { CAC_REGISTRATION } from "../seo/siteMeta.js";

export default function About() {
  return (
    <>
      <Seo route="/about" />
      <section className="wrap hero">
        <p className="eyebrow">About</p>
        <h1 className="display-l">A technology company based in Ibadan.</h1>
        <p className="muted cs-note">{CAC_REGISTRATION}</p>
      </section>

      <section className="wrap section">
        <div className="cs-block" data-reveal>
          <p className="eyebrow">Founder</p>
          <p className="cs-text">
            Founded by Abdulkabir Ajiboye, SKKU Global builds corporate websites and custom web applications and provides security audits for businesses in Nigeria and abroad.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow">Values</p>
        <ul className="problems">
          {["Simple.", "Secure.", "Fast."].map((v) => (
            <li key={v} data-reveal>
              <span className="display-m">{v}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section closing">
        <h2 className="display-l">Planning a project?</h2>
        <Link to="/contact" className="btn">Discuss your project <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
