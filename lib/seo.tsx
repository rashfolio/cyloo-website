import type { Metadata } from "next";
export const preview = process.env.VERCEL_ENV === "preview";
export const origin = new URL("https://cyloo-website-kcg4.vercel.app");
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: preview ? undefined : { canonical: path },
    openGraph: {
      title,
      description,
      siteName: "Cyloo",
      type: "website",
      locale: "en_GB",
      url: preview ? undefined : path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Cyloo — Connected intelligence. Smarter business.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export function StructuredData({ value }: { value: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
