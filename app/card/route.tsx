import { ImageResponse } from "next/og";
import { computeScore, parseFound, roast, verdict } from "@/lib/rate";

export const runtime = "edge";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const found = parseFound(searchParams.get("found"));
  const score = computeScore(found);
  const line = roast(score, found);
  const label = verdict(score);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070807",
          color: "#7cff6b",
          padding: "56px 64px",
          fontFamily: "ui-monospace, Menlo, Consolas, monospace",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, opacity: 0.7 }}>
          <span>ECHO / INVESTIGATOR</span>
          <span>LISTEN MODE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, letterSpacing: 4, marginBottom: 12 }}>{label}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontSize: 140, lineHeight: 1, fontWeight: 600 }}>{score}</span>
            <span style={{ fontSize: 42, opacity: 0.7 }}>/ 10</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 26, lineHeight: 1.35, maxWidth: 980 }}>{line}</div>
          <div style={{ fontSize: 18, opacity: 0.55 }}>the .env rated you</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
