"use client";
import { useState, useEffect, useRef } from "react";

type Mood = "normal" | "scared" | "very-scared" | "happy" | "angry" | "ultimate";

const HUOHUO_QUOTES: Record<Mood, string[]> = {
  normal: ["Such a peaceful spot...", "I'm not scared... probably.", "I just need to stay calm.", "Maybe no spirits today...?"],
  scared: ["EEK! W-what was that!?", "S-stay back!!", "I can handle this... I think...", "Somebody help me!!"],
  "very-scared": ["AAAHHH!!", "N-no no no no no!!", "TAIL HELP ME!!", "I QUIT! I QUIT!"],
  happy: ["Ehehe~ ♪", "Th-thank you...", "I-it's not like I wanted to be petted!", "T-tail, stop watching!"],
  angry: ["H-hey! Cut it out!!", "That is NOT okay!!", "I'll catch you, I swear!!", "Don't test me!!"],
  ultimate: ["DIVINE PROVISION!!", "I'll show you what I can do!!", "FOR THE TEN-LORDS COMMISSION!", "Hanya-sama, watch me!!"],
};

const TAIL_QUOTES = [
  "You called? Pathetic.",
  "Handle it yourself.",
  "I'm not your servant.",
  "...Fine. Just this once.",
  "She's useless without me.",
  "Don't pull me like that!!",
  "Ow ow ow ow OW!!",
  "I swear I'll devour her one day.",
];

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// SVG Huohuo drawn entirely in code
function HuohuoSVG({ mood, isTailPulled }: { mood: Mood; isTailPulled: boolean }) {
  const eyeExpr = {
    normal: { leftEye: "M6,0 A6,5 0 0,1 -6,0", rightEye: "M6,0 A6,5 0 0,1 -6,0", pupils: true },
    scared: { leftEye: "M-6,0 Q0,-10 6,0", rightEye: "M-6,0 Q0,-10 6,0", pupils: true },
    "very-scared": { leftEye: "M-7,-3 Q0,-12 7,-3", rightEye: "M-7,-3 Q0,-12 7,-3", pupils: true },
    happy: { leftEye: "M-6,0 Q0,8 6,0", rightEye: "M-6,0 Q0,8 6,0", pupils: false },
    angry: { leftEye: "M-7,3 Q0,-8 7,3", rightEye: "M-7,3 Q0,-8 7,3", pupils: true },
    ultimate: { leftEye: "M-7,-2 Q0,-12 7,-2", rightEye: "M-7,-2 Q0,-12 7,-2", pupils: true },
  };

  const expr = eyeExpr[mood];
  const bodyColor = mood === "ultimate" ? "#9be6c4" : "#b8dcc9";
  const hairColor = "#7db89a";
  const cheekColor = mood === "scared" || mood === "very-scared" || mood === "happy" ? "#ffb0b0" : "transparent";
  const tailColor = isTailPulled ? "#c49ae8" : "#9b6dca";

  return (
    <svg viewBox="0 0 200 280" width="200" height="280" style={{ overflow: "visible", filter: mood === "ultimate" ? "drop-shadow(0 0 20px rgba(155,109,202,0.8))" : "drop-shadow(2px 4px 8px rgba(0,0,0,0.15))" }}>
      {/* Ultimate glow ring */}
      {mood === "ultimate" && (
        <circle cx="100" cy="140" r="120" fill="none" stroke="rgba(155,109,202,0.3)" strokeWidth="4" strokeDasharray="8 6" style={{ animation: "spin-slow 4s linear infinite" }} />
      )}

      {/* TAIL - curvy fox tail coming from behind */}
      <g transform={`translate(140, 200) ${isTailPulled ? "rotate(-40)" : "rotate(-10)"}`} style={{ transition: "transform 0.3s", transformOrigin: "0 0" }}>
        <path
          d={isTailPulled
            ? "M0,0 C20,-20 60,-60 50,-100 C45,-130 20,-140 10,-160"
            : "M0,0 C30,10 60,-10 70,-40 C80,-65 60,-80 50,-100"}
          stroke={tailColor} strokeWidth="18" strokeLinecap="round" fill="none"
          style={{ filter: isTailPulled ? `drop-shadow(0 0 8px ${tailColor})` : "none", transition: "all 0.3s" }}
        />
        {/* White tail tip */}
        <circle
          cx={isTailPulled ? 10 : 50}
          cy={isTailPulled ? -160 : -100}
          r="14" fill="white" stroke={tailColor} strokeWidth="2"
          style={{ transition: "all 0.3s" }}
        />
        {/* Tail face (heliobus) */}
        {isTailPulled && (
          <g transform="translate(10,-160)">
            <circle cx="-5" cy="-2" r="2" fill={tailColor} />
            <circle cx="5" cy="-2" r="2" fill={tailColor} />
            <path d="M-4,4 Q0,8 4,4" stroke={tailColor} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>

      {/* Body */}
      <ellipse cx="100" cy="200" rx="45" ry="60" fill={bodyColor} />

      {/* Dress / Cheongsam details */}
      <ellipse cx="100" cy="195" rx="42" ry="55" fill="white" opacity="0.3" />
      <line x1="100" y1="155" x2="100" y2="250" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />

      {/* Arms */}
      <ellipse cx="58" cy="195" rx="14" ry="30" fill={bodyColor} transform="rotate(15, 58, 195)" />
      <ellipse cx="142" cy="195" rx="14" ry="30" fill={bodyColor} transform="rotate(-15, 142, 195)" />

      {/* Scared arms up */}
      {(mood === "scared" || mood === "very-scared") && (
        <>
          <ellipse cx="55" cy="165" rx="12" ry="28" fill={bodyColor} transform="rotate(-40, 55, 165)" />
          <ellipse cx="145" cy="165" rx="12" ry="28" fill={bodyColor} transform="rotate(40, 145, 165)" />
        </>
      )}

      {/* Neck */}
      <rect x="88" y="128" width="24" height="20" rx="8" fill="#ffe4c4" />

      {/* Head */}
      <ellipse cx="100" cy="105" rx="52" ry="56" fill="#ffe4c4" />

      {/* Hair - sage green */}
      <ellipse cx="100" cy="72" rx="54" ry="36" fill={hairColor} />
      <ellipse cx="100" cy="68" rx="48" ry="28" fill={hairColor} />
      {/* Side hair strands */}
      <path d="M50,90 Q30,120 35,155" stroke={hairColor} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M150,90 Q170,120 165,155" stroke={hairColor} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* Hair white tips */}
      <path d="M35,155 Q32,170 38,180" stroke="white" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M165,155 Q168,170 162,180" stroke="white" strokeWidth="10" strokeLinecap="round" fill="none" />

      {/* Cowlick / ahoge */}
      <path
        d={mood === "very-scared" || mood === "scared" ? "M100,55 Q115,25 108,10 Q102,-5 100,5" : "M100,55 Q108,30 105,15 Q102,5 100,12"}
        stroke={hairColor} strokeWidth="8" strokeLinecap="round" fill="none"
        style={{ transition: "d 0.3s" }}
      />

      {/* Fox ears */}
      <polygon points="50,68 35,30 70,55" fill={hairColor} />
      <polygon points="50,68 40,38 66,57" fill="#ffcdd2" />
      <polygon points="150,68 165,30 130,55" fill={hairColor} />
      <polygon points="150,68 160,38 134,57" fill="#ffcdd2" />
      {/* Folded/clipped right ear detail */}
      <path d="M150,68 Q162,45 155,35" stroke="#5a9a7a" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Eyes */}
      <g transform="translate(72, 108)">
        <path d={expr.leftEye} stroke="var(--ink)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {expr.pupils && <circle cx="0" cy="-2" r="3" fill="var(--ink)" />}
        {expr.pupils && <circle cx="1.5" cy="-3.5" r="1" fill="white" />}
      </g>
      <g transform="translate(128, 108)">
        <path d={expr.rightEye} stroke="var(--ink)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {expr.pupils && <circle cx="0" cy="-2" r="3" fill="var(--ink)" />}
        {expr.pupils && <circle cx="1.5" cy="-3.5" r="1" fill="white" />}
      </g>

      {/* Cheeks */}
      <ellipse cx="68" cy="120" rx="12" ry="8" fill={cheekColor} opacity="0.5" />
      <ellipse cx="132" cy="120" rx="12" ry="8" fill={cheekColor} opacity="0.5" />

      {/* Mouth */}
      {mood === "normal" || mood === "happy" ? (
        <path d="M90,130 Q100,138 110,130" stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : mood === "scared" || mood === "very-scared" ? (
        <ellipse cx="100" cy="135" rx="10" ry="8" fill="var(--ink)" />
      ) : mood === "angry" ? (
        <path d="M90,135 Q100,128 110,135" stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M88,130 Q100,142 112,130" stroke="var(--ink)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}

      {/* Sweat drop when scared */}
      {(mood === "scared" || mood === "very-scared") && (
        <g style={{ animation: "sweat-drop 1s ease-in-out infinite" }}>
          <ellipse cx="145" cy="90" rx="5" ry="8" fill="#88ccff" opacity="0.8" />
          <path d="M145,82 L142,86 L148,86 Z" fill="#88ccff" opacity="0.8" />
        </g>
      )}

      {/* Ultimate sparkles */}
      {mood === "ultimate" && (
        <>
          <text x="20" y="60" fontSize="20" style={{ animation: "bounce-in 0.3s forwards" }}>✨</text>
          <text x="155" y="60" fontSize="20" style={{ animation: "bounce-in 0.3s 0.1s forwards", opacity: 0 }}>✨</text>
          <text x="85" y="30" fontSize="16" style={{ animation: "bounce-in 0.3s 0.2s forwards", opacity: 0 }}>⭐</text>
        </>
      )}
    </svg>
  );
}

// A floating ghost that appears and scares Huohuo
function FloatingGhost({ onScare, onDismiss }: { onScare: () => void; onDismiss: () => void }) {
  const [pos] = useState({ x: Math.random() * 60 + 20, y: Math.random() * 40 + 10 });
  useEffect(() => { onScare(); }, []);
  return (
    <div style={{
      position: "absolute",
      left: `${pos.x}%`,
      top: `${pos.y}%`,
      fontSize: "3rem",
      cursor: "pointer",
      animation: "ghost-float 2s ease-in-out infinite",
      zIndex: 10,
      filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))",
    }}
      onClick={onDismiss}
      title="Click to dismiss!"
    >
      👻
    </div>
  );
}

export default function HuohuoGame() {
  const [mood, setMood] = useState<Mood>("normal");
  const [scareCount, setScareCount] = useState(0);
  const [quote, setQuote] = useState("Such a peaceful spot...");
  const [tailQuote, setTailQuote] = useState<string | null>(null);
  const [isTailPulled, setIsTailPulled] = useState(false);
  const [ghosts, setGhosts] = useState<number[]>([]);
  const [showScare, setShowScare] = useState(false);
  const [ghostCount, setGhostCount] = useState(0);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tailTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setMoodTemp = (m: Mood, duration = 2000) => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
    setMood(m);
    setQuote(getRandom(HUOHUO_QUOTES[m]));
    moodTimer.current = setTimeout(() => {
      setMood("normal");
      setQuote(getRandom(HUOHUO_QUOTES.normal));
    }, duration);
  };

  const handleScare = () => {
    const newCount = scareCount + 1;
    setScareCount(newCount);
    setShowScare(true);
    setTimeout(() => setShowScare(false), 600);
    if (newCount >= 5) {
      setMoodTemp("ultimate", 3000);
      setScareCount(0);
    } else if (newCount >= 3) {
      setMoodTemp("very-scared", 2500);
    } else {
      setMoodTemp("scared", 2000);
    }
  };

  const handlePet = () => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
    setMood("happy");
    setQuote(getRandom(HUOHUO_QUOTES.happy));
    setScareCount(Math.max(0, scareCount - 1));
    moodTimer.current = setTimeout(() => {
      setMood("normal");
      setQuote(getRandom(HUOHUO_QUOTES.normal));
    }, 2500);
  };

  const handleTailPull = () => {
    setIsTailPulled(true);
    setTailQuote(getRandom(TAIL_QUOTES));
    setMoodTemp("angry", 2000);
    if (tailTimer.current) clearTimeout(tailTimer.current);
    tailTimer.current = setTimeout(() => {
      setIsTailPulled(false);
      setTailQuote(null);
    }, 2500);
  };

  const spawnGhost = () => {
    const id = Date.now();
    setGhosts(g => [...g, id]);
    setGhostCount(c => c + 1);
  };

  const dismissGhost = (id: number) => {
    setGhosts(g => g.filter(x => x !== id));
  };

  const scareMeter = Math.min(scareCount / 5 * 100, 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", padding: "2rem 1rem" }}>

      {/* Scare meter */}
      <div style={{ width: "100%", maxWidth: "320px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
          <span className="font-display" style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>SCARE METER</span>
          <span className="font-hand" style={{ fontSize: "0.9rem", color: scareCount >= 4 ? "var(--scared-red)" : "var(--muted)" }}>
            {scareCount >= 4 ? "ULTIMATE READY!!" : `${scareCount}/5`}
          </span>
        </div>
        <div style={{ height: "8px", background: "#e8e0d0", borderRadius: "999px", overflow: "hidden", border: "1.5px solid rgba(0,0,0,0.1)" }}>
          <div style={{
            height: "100%",
            width: `${scareMeter}%`,
            background: scareMeter > 80 ? "var(--tail-purple)" : scareMeter > 50 ? "var(--scared-red)" : "var(--spirit-gold)",
            borderRadius: "999px",
            transition: "width 0.4s ease, background 0.3s",
          }} />
        </div>
      </div>

      {/* Main character area */}
      <div style={{ position: "relative", width: "340px", height: "360px", display: "flex", alignItems: "center", justifyContent: "center" }}>

        {/* Background circle */}
        <div style={{
          position: "absolute",
          width: "280px", height: "280px",
          borderRadius: "50%",
          background: mood === "ultimate"
            ? "radial-gradient(circle, rgba(155,109,202,0.2), rgba(155,109,202,0.05))"
            : mood === "happy"
            ? "radial-gradient(circle, rgba(184,220,201,0.3), transparent)"
            : "radial-gradient(circle, rgba(255,240,220,0.6), transparent)",
          transition: "background 0.5s",
        }} />

        {/* Floating ghosts */}
        {ghosts.map(id => (
          <FloatingGhost key={id} onScare={handleScare} onDismiss={() => dismissGhost(id)} />
        ))}

        {/* Speech bubble */}
        {(mood !== "angry" || !isTailPulled) && (
          <div className="speech-bubble animate-bounce-in" style={{
            position: "absolute",
            top: "0px",
            left: "50%",
            transform: "translateX(-60%)",
            maxWidth: "180px",
            zIndex: 5,
          }}>
            {quote}
          </div>
        )}

        {/* Huohuo */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            animation: showScare ? "shake 0.5s ease-in-out" : mood === "normal" ? "wobble 4s ease-in-out infinite" : "none",
            cursor: "pointer",
          }}
          onClick={handlePet}
          title="Pet Huohuo's head!"
        >
          <HuohuoSVG mood={mood} isTailPulled={isTailPulled} />
        </div>

        {/* Tail speech bubble */}
        {tailQuote && (
          <div className="tail-bubble animate-bounce-in" style={{
            position: "absolute",
            bottom: "20px",
            right: "0px",
            maxWidth: "160px",
            zIndex: 5,
          }}>
            {tailQuote}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
        <button className="btn-main" onClick={handleScare} title="Boo!">
          👻 Scare Her
        </button>
        <button className="btn-main" onClick={handlePet} style={{ background: "var(--ghost-blue)" }} title="There there...">
          🤚 Pet Head
        </button>
        <button className="btn-main" onClick={handleTailPull} style={{ background: "#f0e8ff" }} title="Don't do it">
          🌀 Pull Tail
        </button>
        <button className="btn-ghost" onClick={spawnGhost} title="Spawn a ghost!">
          ✨ Summon Ghost
        </button>
      </div>

      {/* Stats */}
      <div style={{
        display: "flex", gap: "2rem",
        padding: "0.75rem 2rem",
        background: "white",
        borderRadius: "999px",
        border: "1.5px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}>
        <div style={{ textAlign: "center" }}>
          <div className="font-hand" style={{ fontSize: "1.5rem", color: "var(--scared-red)" }}>😱</div>
          <div className="font-display" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>scared</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="font-hand" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--tail-purple)" }}>{ghostCount}</div>
          <div className="font-display" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>ghosts</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="font-hand" style={{ fontSize: "1.5rem", color: "var(--spirit-gold)" }}>⭐</div>
          <div className="font-display" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)" }}>
            {mood === "ultimate" ? "ULTIMATE!" : "waiting"}
          </div>
        </div>
      </div>

      <p className="font-hand" style={{ fontSize: "0.95rem", color: "var(--muted)", textAlign: "center", maxWidth: "320px" }}>
        Scare her 5 times without petting to trigger her Ultimate ✦ Click a ghost to dismiss it ✦ Pull Tail to wake up the heliobus
      </p>
    </div>
  );
}
