import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="wrap section">
      <span className="eyebrow">404</span>
      <h1 className="!mx-0">Page not found</h1>
      <p>Check the address or explore the Cyloo product range.</p>
      <Link className="more" href="/#products">
        Explore products →
      </Link>
    </section>
  );
}
