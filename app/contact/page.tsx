import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { OfficePhones } from "@/components/office-phones";
import { emails, office, phones, whatsapp } from "@/lib/contact";
import { origin, pageMetadata, StructuredData } from "@/lib/seo";
import { ContactForm } from "./form";
import s from "./contact.module.css";

const title = "Contact Cyloo | Intelligent Business Technology";
const description =
  "Connect with Cyloo in Dubai to explore intelligent business software, CRM, ERP, artificial intelligence, automation and strategic partnerships.";
export const metadata = {
  ...pageMetadata(title, description, "/contact"),
  title: { absolute: title },
};
const address = [office.street, office.area, office.city, office.country].join(
  ", ",
);
const query = encodeURIComponent(address);
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" + query;
const contacts = [
  ["General enquiries", emails.general],
  ["Sales and product enquiries", emails.sales],
  ["Strategic partnerships", emails.sales],
  ["Technical support", emails.support],
  ["Finance", emails.finance],
];

export default function Contact() {
  return (
    <>
      <StructuredData
        value={{
          "@type": "ContactPage",
          name: "Contact Cyloo",
          description,
          url: new URL("/contact", origin).href,
        }}
      />
      <div className={s.intro}>
        <div className="wrap">
          <div className="eyebrow">Contact Cyloo</div>
          <h1>
            Let&apos;s build <span>what&apos;s next.</span>
          </h1>
          <p>
            Whether you&apos;re exploring our products, transforming your
            operations or building something new, we&apos;d love to hear from
            you.
          </p>
        </div>
      </div>
      <div className={"wrap section " + s.grid}>
        <section>
          <h2>Start a conversation.</h2>
          <p>
            Tell us what you&apos;re working on. Let&apos;s explore how Cyloo
            can help.
          </p>
          <dl>
            {contacts.map(([label, email]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <a href={"mailto:" + email}>{email}</a>
                </dd>
              </div>
            ))}
          </dl>
          <h3>{office.label}</h3>
          <address>
            {office.street}
            <br />
            P.O. Box: {office.box}, {office.area}
            <br />
            {office.city}, United Arab Emirates
          </address>
          <div className={s.line}>
            <Phone size={17} />
            <OfficePhones />
          </div>
          <div className={s.line}>
            <MessageCircle size={17} />
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp {phones[0].display}
            </a>
          </div>
          <div className={s.line}>
            <MapPin size={17} />
            <a href={directions} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </div>
        </section>
        <ContactForm
          enabled={Boolean(
            process.env.RESEND_API_KEY && process.env.CYLOO_CONTACT_FROM,
          )}
        />
      </div>
      <section className={"soft section " + s.location}>
        <div className="wrap">
          <div className={s.mapHeader}>
            <div>
              <h2>Find us in Dubai.</h2>
              <p>{address}</p>
            </div>
            <div className={s.mapActions}>
              <a href={directions} target="_blank" rel="noopener noreferrer">
                Get directions <ArrowUpRight size={17} />
              </a>
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" + query
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <iframe
            className={s.map}
            title="Google Maps search for Cyloo Dubai Office at Al-Zarooni Building, Al-Rigga"
            src={"https://www.google.com/maps?q=" + query + "&output=embed"}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <p className={s.mapNote}>
            Address-based map search. Confirm the exact office entrance with the
            building before travelling.
          </p>
        </div>
      </section>
    </>
  );
}
