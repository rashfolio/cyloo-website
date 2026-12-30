"use client";
import { emails, office, profiles } from "@/lib/contact";
import { OfficePhones } from "./office-phones";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Sun, Moon, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  Users,
  Layers,
  ReceiptText,
  Building2,
  ShoppingBag,
} from "lucide-react";
import { products } from "@/lib/products";
const productIcons: Record<string, typeof Users> = {
  crm: Users,
  erp: Layers,
  "e-invoicing": ReceiptText,
  property: Building2,
  pos: ShoppingBag,
};
function Logo() {
  return <span className="logo" role="img" aria-label="Cyloo" />;
}
const order = ["e-invoicing", "crm", "erp", "pos", "property"];
const menuProducts = [...products].sort(
  (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug),
);
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const header = document.querySelector("header")!;
    const scroll = () =>
      header.classList.toggle("scrolled", window.scrollY > 12);
    const wide = matchMedia("(min-width: 851px)");
    const closeMenu = () => {
      setOpen(false);
      header.querySelector("details")!.open = false;
    };
    wide.addEventListener("change", closeMenu);
    window.addEventListener("popstate", closeMenu);
    const closeOutside = (event: Event) => {
      if (!(event.target instanceof Node)) return;
      const menu = header.querySelector("details")!;
      if (!menu.contains(event.target)) menu.open = false;
      if (!header.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      try {
        if (localStorage.getItem("cyloo-theme")) return;
      } catch {
        /* System preference only */
      }
      document.documentElement.dataset.theme = scheme.matches
        ? "dark"
        : "light";
    };
    scheme.addEventListener("change", sync);
    // The OS preference may change between the first paint and hydration.
    sync();
    return () => {
      wide.removeEventListener("change", closeMenu);
      window.removeEventListener("popstate", closeMenu);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("scroll", scroll);
      scheme.removeEventListener("change", sync);
    };
  }, []);
  return (
    <header
      className="nav"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          const header = e.currentTarget;
          const products = header.querySelector("details")!;
          if (products.open) {
            products.open = false;
            products.querySelector("summary")?.focus();
          } else if (open) {
            setOpen(false);
            header.querySelector<HTMLElement>(".mobile")?.focus();
          }
        }
      }}
    >
      <div className="wrap navinner">
        <Link href="/" aria-label="Cyloo home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav
          id="main-links"
          aria-label="Main"
          className={open ? "links open" : "links"}
        >
          <Link
            href="/e-invoicing"
            aria-current={pathname === "/e-invoicing" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            E-Invoicing
          </Link>
          <details data-current={pathname.startsWith("/products/")}>
            <summary>
              Products <ChevronDown size={14} />
            </summary>
            <div>
              {menuProducts.map((p) => {
                const Icon = productIcons[p.slug];
                return (
                  <Link
                    key={p.slug}
                    href={"/products/" + p.slug}
                    aria-current={
                      pathname === "/products/" + p.slug ? "page" : undefined
                    }
                    onClick={(e) => {
                      e.currentTarget.closest("details")!.open = false;
                      setOpen(false);
                    }}
                  >
                    <Icon aria-hidden="true" />
                    <b>{p.name}</b>
                    <span>{p.summary}</span>
                  </Link>
                );
              })}
            </div>
          </details>
          {[
            ["Technology", "/#technology"],
            ["Industries", "/#industries"],
            ["About", "/#about"],
            ["Contact", "/contact"],
          ].map(([n, u]) => (
            <Link
              aria-current={pathname === u ? "page" : undefined}
              key={n}
              href={u}
              onClick={() => setOpen(false)}
            >
              {n}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            className="iconbtn"
            aria-label="Toggle colour theme"
            onClick={() => {
              const theme =
                document.documentElement.dataset.theme === "dark"
                  ? "light"
                  : "dark";
              document.documentElement.dataset.theme = theme;
              try {
                localStorage.setItem("cyloo-theme", theme);
              } catch {
                /* Session-only preference */
              }
            }}
          >
            <Sun className="sun" size={19} />
            <Moon className="moon" size={19} />
          </button>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/e-invoicing#demo" onClick={() => setOpen(false)}>
              Book a demo <ArrowUpRight size={16} />
            </Link>
          </Button>
          <button
            className="mobile iconbtn"
            aria-label="Toggle menu"
            aria-controls="main-links"
            aria-expanded={open}
            onClick={(e) => {
              e.currentTarget
                .closest("header")!
                .querySelector("details")!.open = false;
              setOpen(!open);
              if (!open) {
                const firstLink = e.currentTarget
                  .closest("header")!
                  .querySelector<HTMLAnchorElement>("nav a");
                requestAnimationFrame(() => firstLink?.focus());
              }
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
const groups = {
  Products: products.map((p) => [
    p.name,
    p.slug === "e-invoicing" ? "/e-invoicing" : "/products/" + p.slug,
  ]),
  Technology: [
    ["Artificial intelligence", "/#ai"],
    ["Business automation", "/#automation"],
    ["Business intelligence", "/#analytics"],
    ["System integration", "/#integration"],
  ],
  Company: [
    ["About Cyloo", "/#about"],
    ["Contact", "/contact"],
    ["Our philosophy", "/#philosophy"],
    ["Our ecosystem", "/#collaboration"],
  ],
  Connect: [
    ["General enquiries", emails.general],
    ["Sales and partnerships", emails.sales],
    ["Support", emails.support],
    ["Finance", emails.finance],
  ].map(([label, address]) => [label, "mailto:" + address]),
};
export function Footer({ecosystem}:{ecosystem:string|null}) {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div className="footerIdentity">
            <Link href="/" aria-label="Cyloo home">
              <Logo />
            </Link>
            <p>
              Connected intelligence.
              <br />
              Smarter business.
            </p>
            <h2 id="dubai-office">{office.label}</h2>
            <address>
              {office.street}
              <br />
              P.O. Box: {office.box}, {office.area}
              <br />
              {office.city}, {office.country}
            </address>
          </div>
          {Object.entries(groups).map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([name, url]) => (
                <Link key={name} href={url}>
                  {name}
                </Link>
              ))}
              {title === "Connect" && <OfficePhones />}
            </div>
          ))}
        </div>
        <div className="footbottom">
          {ecosystem&&<span>Together with {ecosystem}.</span>}
          <nav className="socialLinks" aria-label="Social profiles">
            {profiles.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Cyloo on " + name + " (opens in a new tab)"}
              >
                <svg
                  data-brand={name}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <use href={"/brand/social.svg#" + name.toLowerCase()} />
                </svg>
              </a>
            ))}
          </nav>
          <span>© {new Date().getFullYear()} Cyloo. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
