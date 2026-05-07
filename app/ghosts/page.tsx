import Link from "next/link";

export const metadata = { title: "Ghost Gallery — Huohuo's Bad Day" };

export const ghosts = [
  { slug: "heliobus", name: "Heliobus", emoji: "🌀", color: "#9b6dca", tagline: "Will possess you and enjoy it.", fear: 5, description: "Incorporeal beings born from the residual desires of the deceased. They survive by devouring the names and emotions of living people. Tail is one such heliobus — sealed inside Huohuo's tail by Judge Hanya. Huohuo is terrified of them. Tail uses this for personal entertainment." },
  { slug: "lingering-shade", name: "Lingering Shade", emoji: "👤", color: "#7090b0", tagline: "Can't move on. Won't move on.", fear: 2, description: "Spirits of the dead who refuse to leave the mortal realm. Usually harmless but deeply unsettling. Huohuo finds them unbearable to look at, mostly because they always find her first." },
  { slug: "vile-spirit", name: "Vile Spirit", emoji: "💀", color: "#c04040", tagline: "Actively hostile. Run.", fear: 4, description: "Malevolent entities with no interest in peaceful resolution. These are the ones Huohuo is actually supposed to be catching. She usually screams first and asks Tail for help second. Tail usually refuses." },
  { slug: "mischief-wisp", name: "Mischief Wisp", emoji: "🔥", color: "#e8a030", tagline: "Technically just a flame. A mean flame.", fear: 1, description: "Small fire spirits that float around causing minor chaos. They're not dangerous — but Huohuo once saved one from dying out, which is how she got Tail sealed in her tail. She has complicated feelings about wisps now." },
  { slug: "wandering-soul", name: "Wandering Soul", emoji: "🌫️", color: "#90a8c0", tagline: "Lost. Confused. Clingy.", fear: 2, description: "Souls drifting between realms with no destination. They tend to attach themselves to whoever acknowledges them — which is bad news for Huohuo, who can't ignore them. Tail finds this hilarious." },
  { slug: "shadow-fiend", name: "Shadow Fiend", emoji: "🕷️", color: "#2a2a3a", tagline: "It's worse than it looks.", fear: 5, description: "High-ranking malevolent spirits capable of physical interference. A fully manifested Shadow Fiend is a serious threat even to experienced judges. Huohuo has encountered three. She doesn't talk about it." },
];

export default function GhostsPage() {
  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <div style={{ marginBottom: "3rem" }}>
        <h1 className="font-hand" style={{ fontSize: "clamp(2rem, 6vw, 3rem)", color: "var(--sage-dark)", marginBottom: "0.5rem" }}>
          Ghost Gallery
        </h1>
        <p className="font-serif" style={{ fontSize: "1rem", color: "var(--muted)", lineHeight: 1.8 }}>
          A field guide to the spirits Huohuo is definitely not afraid of. (She is very afraid of them.)
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
        {ghosts.map((ghost) => (
          <Link key={ghost.slug} href={`/ghosts/${ghost.slug}`} className="ghost-card" style={{ borderColor: ghost.color, boxShadow: `4px 4px 0 ${ghost.color}` }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{ghost.emoji}</div>
            <h2 className="font-display" style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>{ghost.name}</h2>
            <p className="font-hand" style={{ fontSize: "0.95rem", color: ghost.color, marginBottom: "0.75rem" }}>{ghost.tagline}</p>
            <div style={{ display: "flex", gap: "4px" }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ fontSize: "0.8rem", opacity: i < ghost.fear ? 1 : 0.2 }}>👻</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
