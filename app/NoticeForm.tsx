"use client";
import { useState } from "react";
export default function NoticeForm() {
  const [title, setTitle] = useState(""); const [body, setBody] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/notices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, body, author: "Student", authorEmail: "student@comsats.edu.pk" }) });
    setMsg(r.ok ? "Posted!" : `Error ${r.status}`); if (r.ok) location.reload();
  }
  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8, marginBottom: 20 }}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Notice" value={body} onChange={(e) => setBody(e.target.value)} />
      <button>Post notice</button><span>{msg}</span>
    </form>
  );
}
