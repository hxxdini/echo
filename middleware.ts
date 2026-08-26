import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set("X-Hint", "git");
  res.headers.set("X-Echo-Repo", "hxxdini/echo");

  const path = req.nextUrl.pathname;
  if (path === "/shadow") {
    res.headers.set("X-Echo-Next", "/.well-known/nothing-to-see");
  }
  if (path === "/echo") {
    res.headers.set("X-Echo-Ref", "v0.0.1-echo");
    res.headers.set("X-Echo-Mode", "listen");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
