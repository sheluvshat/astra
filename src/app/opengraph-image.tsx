import { ImageResponse } from "next/og";

export const alt = "Astra Agency — digital growth partner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Branded social preview (dark, editorial). Latin text keeps the default font happy.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#060608",
          backgroundImage:
            "radial-gradient(1000px 500px at 15% -10%, rgba(215,219,226,0.10), transparent), radial-gradient(900px 500px at 100% 120%, rgba(215,219,226,0.06), transparent)",
          color: "#f5f6f8",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: 4, color: "#8d93a0" }}>
          ✦ ASTRA AGENCY
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>
            Digital growth partner
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#aab0ba" }}>
            Strategy · Brand · Digital · Content · Growth
          </div>
        </div>

        <div style={{ display: "flex", height: 4, width: 160, background: "#d7dbe2" }} />
      </div>
    ),
    { ...size }
  );
}
