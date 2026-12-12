import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "THE NELSON EXPERIMENT — Nelson González Rodríguez";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const portrait = await readFile(join(process.cwd(), "public/nelson/portrait-bw-600.png"));
  const src = `data:image/png;base64,${portrait.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#080808", color: "#F5F5F5", display: "flex", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 6, color: "#A1A1A1" }}>THE NELSON EXPERIMENT</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1, letterSpacing: -2, fontWeight: 600 }}>
            <span>Los conocimientos se adquieren.</span>
            <span style={{ color: "#A1A1A1" }}>Las herramientas evolucionan.</span>
            <span style={{ color: "#C1FF38" }}>La creatividad hace la diferencia.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 24 }}>
            <span>Nelson González Rodríguez</span>
            <span style={{ color: "#A1A1A1", fontSize: 18, marginTop: 6 }}>Marketing Executive · Growth · Data · AI Innovation</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", marginLeft: 32 }}>
          <div style={{ display: "flex", width: 340, height: 340, borderRadius: 340, border: "2px solid #C1FF38", padding: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={316} height={316} style={{ borderRadius: 316 }} alt="" />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
