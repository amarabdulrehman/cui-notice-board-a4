// Simple fixed-window limiter (per server instance). Use a shared store (e.g. Upstash Redis) for multi-instance production.
const hits = new Map<string, { n: number; t: number }>();
export function isRateLimited(ip: string, max = 10, windowMs = 60_000) {
  const now = Date.now();
  const e = hits.get(ip);
  if (!e || now - e.t > windowMs) { hits.set(ip, { n: 1, t: now }); return false; }
  e.n += 1;
  return e.n > max;
}
export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
