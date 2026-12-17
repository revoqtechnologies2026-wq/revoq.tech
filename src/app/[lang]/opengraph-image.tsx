import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Revoq Technologies — Technology That Works. Digital Growth That Matters.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #6816bf 0%, #3c0d7f 55%, #0d043c 100%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, letterSpacing: 4 }}>
          {site.name.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
            {site.tagline}
          </div>
          <div style={{ display: "flex", fontSize: 34, opacity: 0.8 }}>{site.offer}</div>
        </div>
      </div>
    ),
    size,
  );
}
