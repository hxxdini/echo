import { NextResponse } from "next/server";
import { ECHO_KEY, computeScore, parseFound, roast, verdict } from "@/lib/rate";

export function GET(req: Request) {
  const url = new URL(req.url);
  const key = url.searchParams.get("key") ?? "";
  const found = parseFound(url.searchParams.get("found"));

  if (key !== ECHO_KEY) {
    return NextResponse.json(
      { ok: false, score: 0, verdict: "REJECTED", roast: "wrong key. you copied a comment." },
      { status: 401 }
    );
  }

  const score = computeScore(found);
  return NextResponse.json({
    ok: true,
    score,
    found,
    verdict: verdict(score),
    roast: roast(score, found),
    card: `/card?found=${encodeURIComponent(found.join(","))}`,
  });
}
