import { z } from "zod";
import { notices, addNotice, type Notice } from "@/lib/store";
import { isRateLimited, clientIp } from "@/lib/rateLimit";
export const dynamic = "force-dynamic";

const NoticeSchema = z.object({
  title: z.string().trim().min(3).max(100),
  body: z.string().trim().min(1).max(1000),
  author: z.string().trim().min(1).max(60),
  authorEmail: z.string().email(),
}).strict();

export async function GET() {
  return Response.json(notices.map(({ authorEmail, ...n }) => n));
}

export async function POST(req: Request) {
  if (isRateLimited(clientIp(req)))
    return Response.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": "60" } });
  const parsed = NoticeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid input" }, { status: 400 });
  const notice = addNotice(parsed.data as Omit<Notice, "id" | "createdAt">);
  return Response.json(notice, { status: 201 });
}
