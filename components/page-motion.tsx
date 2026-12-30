"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Progressive enhancement only. All content is visible in the server HTML.
export function PageMotion({ children }: { children: React.ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    const root = main.current!;
    if (!("IntersectionObserver" in window)) return;
    if (previous.current !== pathname) {
      root.classList.add("route-arrival");
      previous.current = pathname;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (target.matches("[data-ambient],.horizonLines,[data-flow]")) {
            target.classList.toggle("in-view", isIntersecting);
          } else if (isIntersecting) {
            target.classList.add("revealed");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.06 },
    );
    root
      .querySelectorAll(
        "[data-reveal],.heading,.horizonLines,[data-ambient],[data-flow],.feature",
      )
      .forEach((el) => {
        if (!el.closest("#technology,.partner .heading")) observer.observe(el);
      });
    const visibility = () =>
      root.classList.toggle("suspended", document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      root.classList.remove("route-arrival");
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [pathname]);
  return (
    <main id="main" ref={main}>
      {children}
    </main>
  );
}
