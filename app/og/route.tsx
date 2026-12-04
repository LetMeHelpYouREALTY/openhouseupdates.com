import { ImageResponse } from "next/og";
import { agentInfo, siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 32, color: "#93c5fd", marginBottom: 24 }}>Henderson, NV</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {siteConfig.homeH1}
        </div>
        <div style={{ fontSize: 34, marginTop: 36, color: "#e2e8f0" }}>
          Green Valley · Anthem · Inspirada · Cadence · MacDonald Ranch
        </div>
        <div style={{ fontSize: 30, marginTop: 56, color: "#bfdbfe" }}>
          {`${agentInfo.name}, ${agentInfo.title} · ${siteConfig.domain}`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
