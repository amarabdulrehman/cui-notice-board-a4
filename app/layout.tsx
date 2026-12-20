export const metadata = { title: "CUI Notice Board", description: "CSC337 Assignment demo app" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 760, margin: "40px auto", padding: "0 16px", color: "#1f2937" }}>{children}</body></html>);
}
