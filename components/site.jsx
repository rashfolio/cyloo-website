"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Sun, Moon, X } from "lucide-react";
import { Button } from "./ui/button";
import { products } from "@/lib/products";
function Logo() {
  return <span className="logo" role="img" aria-label="Cyloo" />;
}
export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme =
      localStorage.getItem("cyloo-theme") || "light";
  }, []);
  return (
    <header className="nav">
      <div className="wrap navinner">
        <Link href="/" aria-label="Cyloo home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              e.currentTarget.querySelector("details").open = false;
            }
          }}
          className={open ? "links open" : "links"}
        >
          <details
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
          >
            <summary>
              Products <ChevronDown size={14} />
            </summary>
            <div>
              {products.map((p) => (
                <Link
                  key={p.slug}
                  href={"/products/" + p.slug}
                  onClick={(e) => {
                    e.currentTarget.closest("details").open = false;
                    setOpen(false);
                  }}
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </details>
          {[
            ["Technology", "/#technology"],
            ["Industries", "/#industries"],
            ["About", "/#about"],
          ].map(([n, u]) => (
            <Link key={n} href={u} onClick={() => setOpen(false)}>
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
              localStorage.setItem("cyloo-theme", theme);
            }}
          >
            <Sun className="sun" size={19} />
            <Moon className="moon" size={19} />
          </button>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/#contact" onClick={() => setOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={16} />
            </Link>
          </Button>
          <button
            className="mobile iconbtn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Reveal({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Logo />
            <p>Connected intelligence. Smarter business.</p>
            <p>In strategic collaboration with Starline Group.</p>
          </div>
          <div>
            <h4>Products</h4>
            {products.map((p) => (
              <Link key={p.slug} href={"/products/" + p.slug}>
                {p.name}
              </Link>
            ))}
          </div>
          <div>
            <h4>Connect</h4>
            <a href="mailto:hello@cyloo.ai">General enquiries</a>
            <a href="mailto:sales@cyloo.ai">Sales & partnerships</a>
            <a href="mailto:support@cyloo.ai">Support</a>
            <a href="mailto:finance@cyloo.ai">Finance</a>
          </div>
        </div>
        <div className="footbottom">
          © 2026 Cyloo. All rights reserved.{" "}
          <span>Dubai, United Arab Emirates</span>
        </div>
      </div>
    </footer>
  );
}
