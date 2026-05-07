import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Huohuo's Bad Day",
  description: "A silly interactive site about Huohuo from Honkai: Star Rail",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <footer style={{ textAlign: "center", padding: "2rem", marginTop: "4rem", borderTop: "1px dashed #ccc" }}>
          <p className="font-hand" style={{ fontSize: "1rem", color: "var(--muted)" }}>
            Fan site — not affiliated with HoYoverse ✦ Huohuo &amp; Tail © HoYoverse
          </p>
        </footer>
      </body>
    </html>
  );
}
