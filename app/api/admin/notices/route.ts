import { notices } from "@/lib/store";
export const dynamic = "force-dynamic";
// relies on middleware for protection (which does not cover /api/admin)
export async function GET() {
  return Response.json(notices);
}
