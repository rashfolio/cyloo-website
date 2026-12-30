import {
  ArrowDown,
  BriefcaseBusiness,
  Handshake,
  Headset,
  Mail,
  Wallet,
  MapPin,
  Navigation,
  ExternalLink,
  Phone,
} from "lucide-react";
import { WhatsAppGlyph } from "@/components/whatsapp";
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
const address = [office.mapBuilding, office.city, office.country].join(", ");
const query = encodeURIComponent(address);
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" + query;
const contacts = [
  [
    Mail,
    "General enquiries",
    "For questions, information and general assistance.",
    emails.general,
  ],
  [
    BriefcaseBusiness,
    "Sales and product enquiries",
    "Explore Cyloo products and enterprise solutions.",
    emails.sales,
  ],
  [
    Handshake,
    "Strategic partnerships",
    "Explore opportunities to build and grow together.",
    emails.sales,
  ],
  [
    Headset,
    "Technical support",
    "Get assistance with Cyloo products and services.",
    emails.support,
  ],
  [Wallet, "Finance", "For billing and financial enquiries.", emails.finance],
] as const;

function SignalLines() {
  return (
    <svg
      data-ambient
      className={s.signal}
      aria-hidden="true"
      viewBox="0 0 720 230"
      fill="none"
    >
      <defs>
        <linearGradient id="signal" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".32" stopColor="currentColor" />
          <stop offset=".77" stopColor="#3ece90" />
          <stop offset="1" stopColor="#3ece90" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 21 }, (_, i) => (
        <path
          key={i}
          stroke="url(#signal)"
          strokeWidth="1"
          d={`M0 ${90 + i * 6} H${165 + i * 7} q28 0 48 -20 l${44 + i * 3} -${44 + i * 3} q20 -20 48 -20 H720`}
        />
      ))}
    </svg>
  );
}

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
      <section className={s.hero}>
        <div className={"wrap " + s.grid}>
          <div className={s.copy + " introMotion"}>
            <div className={"eyebrow " + s.label}>CONTACT CYLOO</div>
            <h1>
              <span>Let&apos;s build</span> <span>what&apos;s next.</span>
            </h1>
            <p>
              From intelligent business systems to new possibilities, we&apos;re
              here to help you move forward.
            </p>
            <a href="#teams">
              Contact a team directly{" "}
              <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <SignalLines />
          </div>
          <ContactForm
            enabled={Boolean(
              process.env.RESEND_API_KEY && process.env.CYLOO_CONTACT_FROM,
            )}
          />
        </div>
      </section>
      <section id="teams" className={"wrap section " + s.grid}>
        <div data-reveal className={s.heading}>
          <h2>The right conversation starts here.</h2>
          <p>Connect directly with the team that can help.</p>
        </div>
        <ul className={s.directory}>
          {contacts.map(([Icon, label, detail, email]) => (
            <li key={label}>
              <a href={"mailto:" + email}>
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </span>
                <span className={s.email}>{email}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className={"soft section " + s.location}>
        <div className={"wrap " + s.grid}>
          <div data-reveal className={s.heading}>
            <h2>
              Based in Dubai. <span>Built for what&apos;s next.</span>
            </h2>
            <address>
              <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <strong>{office.label}</strong>
                {office.street}
                <br />
                P.O. Box: {office.box}, {office.area}
                <br />
                {office.city}, United Arab Emirates
              </div>
              <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
              <div className={s.calls}>
                <OfficePhones />
              </div>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph size={20} />
                <span>WhatsApp {phones[0].display}</span>
              </a>
            </address>
            <a
              className={s.action}
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={16} strokeWidth={1.75} aria-hidden="true" /> Get
              directions
            </a>
          </div>
          <figure className={s.place}>
            <iframe
              className={s.map}
              title="Google Maps search for Cyloo Dubai Office at Al-Zarooni Building, Al-Rigga"
              src={
                "https://www.google.com/maps?q=" + query + "&z=15&output=embed"
              }
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <figcaption className={s.caption}>
              <span>Al-Zarooni Building · Office 703</span>
              <a
                href={
                  "https://www.google.com/maps/search/?api=1&query=" + query
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps{" "}
                <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
