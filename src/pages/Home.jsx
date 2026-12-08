import {
  CalendarClock, CodeXml, Globe2, Handshake, Laptop, MapPin, Monitor,
  PanelsTopLeft, Search, ShieldCheck, ShoppingCart, Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { CAC_RC_NUMBER, CONTACT_ADDRESS, CONTACT_EMAIL, PHONE_CALLABLE, PHONE_CALLABLE_DISPLAY } from "../seo/siteMeta.js";
import HomeWorkStrip from "../components/HomeWorkStrip";
import HomeStory from "../components/HomeStory";

const trust = [
  [ShieldCheck, "CAC registered · RC " + CAC_RC_NUMBER],
  [MapPin, "Based in Ibadan"],
  [Laptop, "Web, mobile and e-commerce"],
  [Handshake, "Support after launch"],
];

const fixes = [
  [Monitor, "No website, or an outdated one", "We build a fast, modern site that brings enquiries."],
  [Search, "Customers can't find you on Google", "We set up Google Business Profile and SEO."],
  [CalendarClock, "Orders and bookings stuck in DMs", "We build booking, ordering and payment systems."],
];

const services = [
  [Monitor, "Corporate websites", "Fast, professional sites that build trust and bring enquiries"],
  [CodeXml, "Web applications", "Custom dashboards, portals and internal tools"],
  [Smartphone, "Mobile apps", "Android and iOS apps for your customers or your team"],
  [ShoppingCart, "E-commerce", "Online stores with payments, delivery and inventory"],
  [CalendarClock, "Booking and management systems", "For hotels, schools, hospitals and clinics"],
  [PanelsTopLeft, "UI/UX design", "Interfaces people find easy to use"],
  [Globe2, "SEO and Google visibility", "Google Business Profile, search ranking, site speed"],
  [ShieldCheck, "Maintenance and security", "Hosting, updates, backups and security audits"],
];

const steps = [
  ["01", "Discovery", "Tell us what your organisation needs and what success looks like."],
  ["02", "Design and development", "We agree on scope, then share progress at each milestone."],
  ["03", "Launch and handover", "We test, deploy and hand over the project."],
];

const faq = [
  ["How long does a project take?", "Most business websites take 2–4 weeks. E-commerce stores and booking systems take 4–8 weeks. Custom web and mobile apps are planned after a short discovery call, and we agree the timeline in writing before we start."],
  ["How much does it cost?", "Every project is different, so we give you a fixed quote after a short discovery call. Payment is split into milestones, so you only pay as work is delivered. No hidden costs."],
  ["Can we update the site ourselves?", "Yes, if you need to edit the site, we can include an editor and show your team how to use it at handover."],
  ["What happens after launch?", "We hand over the project and agree on any ongoing support, updates or maintenance you need."],
  ["Do you work outside Ibadan?", "Yes. We can plan, review and deliver projects remotely for clients outside Ibadan."],
];

export default function Home() {
  return (
    <>
      <Seo route="/" />
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="wrap home-hero-inner">
          <div className="home-hero-copy">
            <div className="home-intro">
              <p className="eyebrow">SKKU Global · Ibadan, Nigeria</p>
              <h1 id="home-hero-title" className="display-xl">Corporate websites and <span>custom software.</span></h1>
            </div>
            <div className="home-hero-detail">
              <p className="hero-summary">We design and build websites, web applications, mobile apps and e-commerce platforms for growing businesses, from first idea to launch and support.</p>
              <div className="hero-actions">
                <Link to="/contact" className="btn">Discuss your project <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
          <ul className="home-trust" aria-label="About SKKU Global">
            {trust.map(([Icon, text]) => (
              <li key={text}><Icon className="home-icon" size={16} aria-hidden="true" /><span>{text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <HomeStory />

      <HomeWorkStrip />

      <section className="wrap section home-section" data-home-reveal>
        <h2 className="display-m">What we fix</h2>
        <ul className="fix-rows">
          {fixes.map(([Icon, title, solution]) => (
            <li key={title} className="fix-row">
              <Icon className="home-icon" size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p className="muted">{solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section home-section home-services" data-home-reveal>
        <h2 className="display-m">Services</h2>
        <ul className="steps service-grid">
          {services.map(([Icon, title, description]) => (
            <li key={title} className="step">
              <Icon className="home-icon" size={22} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p className="muted">{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/contact" className="link see-all">Discuss your project <span aria-hidden="true">→</span></Link>
      </section>

      <section className="wrap section home-section" data-home-reveal>
        <h2 className="display-m">How we work</h2>
        <ol className="steps">
          {steps.map(([n, title, text]) => (
            <li key={n} className="step">
              <span className="eyebrow">{n}</span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section home-section" data-home-reveal>
        <h2 className="display-m">Who we work with</h2>
        <p className="muted industry-line">Hotels · Schools · Hospitals and clinics · Retail and e-commerce · Construction and real estate</p>
      </section>

      <section className="wrap section home-section" data-home-reveal>
        <h2 className="display-m">Frequently asked questions</h2>
        <div className="home-faq">
          {faq.map(([question, answer]) => (
            <details key={question} name="home-faq">
              <summary>{question}</summary>
              <p className="muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap section home-section" data-home-reveal>
        <div className="home-contact-panel">
          <div>
            <h2 className="display-l">Planning a project?</h2>
            <Link to="/contact" className="btn">Discuss your project <span aria-hidden="true">→</span></Link>
          </div>
          <address className="home-contact-details">
            <span>{CONTACT_ADDRESS}</span>
            <a href={"tel:" + PHONE_CALLABLE}>{PHONE_CALLABLE_DISPLAY}</a>
            <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
          </address>
        </div>
      </section>
    </>
  );
}
