import "./globals.css";
import { Header, Footer } from "@/components/site";
export const metadata = {
  title: {
    default: "Cyloo — Intelligent Business Platform",
    template: "%s | Cyloo",
  },
  description:
    "Dubai-based intelligent business platform for CRM, ERP, E-Invoicing, Property Management and POS.",
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
