import { NextResponse, type NextRequest } from "next/server";
// Protects the admin PAGE only
export function middleware(req: NextRequest) {
  if (!req.cookies.get("session")) return NextResponse.redirect(new URL("/", req.url));
}
export const config = { matcher: ["/admin/:path*"] };
