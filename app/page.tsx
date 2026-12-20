import { notices } from "@/lib/store";
import NoticeForm from "./NoticeForm";
export const dynamic = "force-dynamic";
export default function Home() {
  return (
    <main>
      <h1 style={{ color: "#1f3a5f" }}>CUI Notice Board</h1>
      <p>Post and read campus notices. (CSC337 – Amar Abdur Rehman, FA23-BCS-141)</p>
      <NoticeForm />
      <h2>Latest notices</h2>
      {notices.map((n) => (
        <article key={n.id} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12, marginBottom: 10 }}>
          <h3 style={{ margin: "0 0 6px" }}>{n.title}</h3>
          <p style={{ margin: 0 }}>{n.body}</p>
          <small>by {n.author}</small>
        </article>
      ))}
    </main>
  );
}
