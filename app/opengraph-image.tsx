import { ImageResponse } from "next/og";

export const alt = "THE NELSON EXPERIMENT — Nelson González Rodríguez";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#080808", color: "#F5F5F5", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 6, color: "#A1A1A1" }}>
          <span>THE NELSON EXPERIMENT</span>
          <span style={{ color: "#C1FF38" }}>● NG.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 0.95, letterSpacing: -3, fontWeight: 600 }}>
          <span>Los conocimientos se adquieren.</span>
          <span style={{ color: "#A1A1A1" }}>Las herramientas evolucionan.</span>
          <span style={{ color: "#C1FF38" }}>La creatividad hace la diferencia.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <span>Nelson González Rodríguez</span>
          <span style={{ color: "#A1A1A1" }}>Marketing · Growth · Data · AI</span>
        </div>
      </div>
    ),
    size,
  );
}
