import { origin, preview, StructuredData } from "@/lib/seo";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("cyloo-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}`,
          }}
        />
      </head>
      <body className={GeistSans.className}>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <StructuredData
          value={{
            "@type": "Organization",
            name: "Cyloo",
            url: origin.href,
            logo: new URL("/brand/cyloo-primary.svg", origin).href,
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
