import { ImageResponse } from "next/og";
import { hero, site } from "@/lib/data";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#fdfdfe",
        backgroundImage:
          "radial-gradient(circle at 20% 0%, rgba(75,79,196,0.10), transparent 55%), linear-gradient(to right, rgba(40,40,50,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(40,40,50,0.05) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        color: "#2b2b33",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 72,
          height: 72,
          borderRadius: 18,
          background: "#4b4fc4",
          color: "#fff",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {site.initials}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{hero.name}</div>
        <div style={{ fontSize: 40, color: "#4b4fc4", marginTop: 8 }}>{site.role}</div>
        <div style={{ fontSize: 26, color: "#6b6b76", marginTop: 24, maxWidth: 900 }}>
          {`${site.location} · ${site.locationNote}`}
        </div>
      </div>
    </div>,
    size,
  );
}
