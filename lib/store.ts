export type Notice = { id: number; title: string; body: string; author: string; authorEmail: string; createdAt: string };
const g = globalThis as any;
g.__notices ??= [
  { id: 1, title: "Mid-term schedule posted", body: "Check the CS department board for room numbers.", author: "CS Office", authorEmail: "csoffice@comsats.edu.pk", createdAt: new Date().toISOString() },
  { id: 2, title: "CTS hackathon registrations open", body: "Teams of 3, register before Friday.", author: "CUI Tech Society", authorEmail: "cts@comsats.edu.pk", createdAt: new Date().toISOString() },
];
export const notices: Notice[] = g.__notices;
export function addNotice(n: Omit<Notice, "id" | "createdAt">) {
  const notice = { ...n, id: notices.length + 1, createdAt: new Date().toISOString() };
  notices.unshift(notice);
  if (notices.length > 50) notices.pop();
  return notice;
}
