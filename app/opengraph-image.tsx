import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
export const alt = "Cyloo — Connected intelligence. Smarter business.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Social() {
  const logo = await readFile(
    path.join(process.cwd(), "public/brand/cyloo-primary.svg"),
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        background: "linear-gradient(145deg,#fff 20%,#d2ebff 70%,#9baaff)",
        padding: 84,
        fontSize: 86,
        letterSpacing: -4,
        color: "#10131d",
      }}
    >
      <img
        src={"data:image/svg+xml;base64," + logo}
        width={240}
        height={70}
        alt="Cyloo"
      />
      <div style={{ marginTop: 112 }}>Connected intelligence.</div>
      <div style={{ color: "#2f40cf" }}>Smarter business.</div>
    </div>,
    size,
  );
}
