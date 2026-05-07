import { notFound } from "next/navigation";
import Link from "next/link";
import { ghosts } from "../page";

export async function generateStaticParams() {
  return ghosts.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ghost = ghosts.find(g => g.slug === slug);
  if (!ghost) return { title: "Not Found" };
  return { title: `${ghost.name} — Ghost Gallery` };
}

const HUOHUO_REACTIONS: Record<string, string> = {
  heliobus: "I LIVE WITH ONE OF THESE. IN MY TAIL. THIS IS FINE.",
  "lingering-shade": "They always look right at me... why do they always look right at me...",
  "vile-spirit": "I've caught three. I don't remember how. I think I blacked out.",
  "mischief-wisp": "I just wanted to help it... I didn't know...",
  "wandering-soul": "One followed me home for a week. Tail had to scare it off. He charged me for it.",
  "shadow-fiend": "We don't talk about the shadow fiend.",
};

export default async function GhostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ghost = ghosts.find(g => g.slug === slug);
  if (!ghost) notFound();

  const reaction = HUOHUO_REACTIONS[ghost.slug] ?? "...I'd rather not discuss this one.";
  const idx = ghosts.findIndex(g => g.slug === slug);
  const prev = ghosts[idx - 1];
  const next = ghosts[idx + 1];

  return (
    <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <Link href="/ghosts" style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", marginBottom: "2rem" }}>
        ← Back to gallery
      </Link>

      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div style={{ fontSize: "5rem", marginBottom: "1rem", filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15))" }}>{ghost.emoji}</div>
        <h1 className="font-hand" style={{ fontSize: "clamp(2rem, 6vw, 3rem)", marginBottom: "0.5rem" }}>{ghost.name}</h1>
        <p className="font-hand" style={{ fontSize: "1.1rem", color: ghost.color }}>{ghost.tagline}</p>
        <div style={{ display: "flex", gap: "4px", justifyContent: "center", marginTop: "0.75rem" }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ fontSize: "1rem", opacity: i < ghost.fear ? 1 : 0.2 }}>👻</span>
          ))}
          <span className="font-display" style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", alignSelf: "center", marginLeft: "4px" }}>FEAR LEVEL</span>
        </div>
      </div>

      <div style={{ background: "white", border: `2px solid ${ghost.color}`, borderRadius: "16px", padding: "2rem", marginBottom: "2rem", boxShadow: `4px 4px 0 ${ghost.color}` }}>
        <p className="font-serif" style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--ink)" }}>{ghost.description}</p>
      </div>

      <div style={{ background: "var(--cream)", border: "2px dashed var(--sage)", borderRadius: "16px", padding: "1.5rem", marginBottom: "3rem" }}>
        <p className="font-display" style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--sage-dark)", marginBottom: "0.75rem" }}>HUOHUO'S NOTES</p>
        <p className="font-hand" style={{ fontSize: "1.15rem", color: "var(--ink)", lineHeight: 1.5 }}>"{reaction}"</p>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {prev ? (
          <Link href={`/ghosts/${prev.slug}`} className="btn-ghost" style={{ textDecoration: "none" }}>
            ← {prev.name}
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/ghosts/${next.slug}`} className="btn-main" style={{ textDecoration: "none" }}>
            {next.name} →
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
