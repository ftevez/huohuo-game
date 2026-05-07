"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const path = usePathname();
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(253,246,232,0.9)",
      backdropFilter: "blur(12px)",
      borderBottom: "1.5px solid rgba(0,0,0,0.08)",
      padding: "0.75rem 2rem",
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span className="font-hand" style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--sage-dark)" }}>
            🦊 Huohuo's Bad Day
          </span>
        </Link>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Link href="/" className={`nav-pill ${path === "/" ? "active" : ""}`}>Play</Link>
          <Link href="/ghosts" className={`nav-pill ${path?.startsWith("/ghosts") ? "active" : ""}`}>Ghosts</Link>
        </div>
      </div>
    </nav>
  );
}
