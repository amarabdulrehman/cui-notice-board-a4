import { notices, addNotice } from "@/lib/store";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(notices.map(({ authorEmail, ...n }) => n));
}
export async function POST(req: Request) {
  const body = await req.json();          // no validation, no rate limit
  const notice = addNotice(body);
  return Response.json(notice, { status: 201 });
}
