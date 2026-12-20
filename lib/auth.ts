import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
const SECRET = process.env.SESSION_SECRET ?? "dev-only-secret-change-me";
// session cookie format: "<role>.<hmac>"
export async function getSession(): Promise<{ role: string } | null> {
  const raw = (await cookies()).get("session")?.value;
  if (!raw) return null;
  const [role, sig] = raw.split(".");
  const expected = createHmac("sha256", SECRET).update(role).digest("hex");
  if (!sig || sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return { role };
}
