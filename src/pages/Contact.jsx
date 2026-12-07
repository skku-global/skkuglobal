import ContactForm from "../components/ContactForm";
import { site } from "../lib/site";
import Seo from "../components/Seo";
import { CONTACT_ADDRESS, PHONE_CALLABLE, PHONE_CALLABLE_DISPLAY } from "../seo/siteMeta.js";

export default function Contact() {
  return (
    <>
      <Seo route="/contact" />
      <section className="wrap hero">
        <p className="eyebrow">Contact</p>
        <h1 className="display-l">Discuss your project.</h1>
      </section>
      <section className="wrap section contact">
        <div className="direct">
          <p className="eyebrow">Contact our team</p>
          <p><a className="link" href={`tel:${PHONE_CALLABLE}`}>{PHONE_CALLABLE_DISPLAY}</a></p>
          <address className="contact-address">{CONTACT_ADDRESS}</address>
          <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a className="link" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
