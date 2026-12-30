import { starline, publishable } from "@/lib/trust";
import { WhatsApp } from "@/components/whatsapp";
import { office, phones, profiles } from "@/lib/contact";
import { origin, preview, StructuredData } from "@/lib/seo";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import "./motion.css";
import { PageMotion } from "@/components/page-motion";
import { Header, Footer } from "@/components/site";
export const metadata = {
  metadataBase: origin,
  robots: preview ? { index: false, follow: false } : undefined,
  title: {
    default: "Cyloo — Intelligent Business Platform",
    template: "%s | Cyloo",
  },
  description:
    "Dubai-based intelligent business platform for CRM, ERP, E-Invoicing, Property Management and POS.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      className={GeistSans.variable}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("cyloo-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}`,
          }}
        />
      </head>
      <body>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <StructuredData
          value={{
            "@type": "Organization",
            name: "Cyloo",
            url: "https://cyloo.ai",
            address: {
              "@type": "PostalAddress",
              streetAddress: office.street + ", " + office.area,
              addressLocality: office.city,
              addressRegion: office.city,
              addressCountry: office.countryCode,
              postOfficeBoxNumber: office.box,
            },
            contactPoint: phones.map(({ number }) => ({
              "@type": "ContactPoint",
              telephone: number,
            })),
            sameAs: profiles.map(({ url }) => url),
            logo: new URL("/brand/cyloo-primary.svg", origin).href,
          }}
        />
        <Header />
        <PageMotion>{children}</PageMotion>
        <Footer
          ecosystem={publishable(starline) ? starline.displayLabel : null}
        />
        <WhatsApp />
      </body>
    </html>
  );
}
