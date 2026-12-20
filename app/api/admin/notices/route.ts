import { notices } from "@/lib/store";
import { getSession } from "@/lib/auth";
export const dynamic = "force-dynamic";
// Authorization is checked here, not only in middleware.
export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (session.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });
  return Response.json(notices);
}
