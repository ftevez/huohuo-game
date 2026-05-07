import HuohuoGame from "@/components/HuohuoGame";

export default function Home() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <h1 className="font-hand" style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", color: "var(--sage-dark)", marginBottom: "0.5rem" }}>
          Huohuo's Bad Day
        </h1>
        <p className="font-serif" style={{ fontSize: "0.95rem", color: "var(--muted)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
          A pitiable foxian girl who fears ghosts but must catch them. Today is not her day.
        </p>
      </div>
      <HuohuoGame />
    </div>
  );
}
