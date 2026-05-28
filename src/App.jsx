import { useState, useEffect, useRef } from "react";
import profileImg from "./assets/gaurav_bhai.jpeg";

const person = {
  name: "Gaurav Rajukar",
  age: 29,
  image: profileImg,
  message: ["May your day overflow with laughter, joy, and unforgettable moments.","Wishing you a year ahead filled with love, dreams come true, and endless reasons to smile."],
};

const COLORS = ["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#ff6bdf","#ff9f43","#a29bfe","#fd79a8"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function Particle({ x, delay, color, shape }) {
  const size = randomBetween(8, 16);
  const duration = randomBetween(2.5, 4);
  const drift = randomBetween(-120, 120);

  const style = {
    position: "absolute",
    left: `${x}%`,
    top: "-20px",
    width: shape === "circle" ? size : size * 1.5,
    height: size,
    background: color,
    borderRadius: shape === "circle" ? "50%" : shape === "star" ? "2px" : "2px",
    transform: shape === "star" ? "rotate(45deg)" : "none",
    animation: `fall ${duration}s ease-in ${delay}s infinite`,
    "--drift": `${drift}px`,
    opacity: 0,
    pointerEvents: "none",
    zIndex: 0,
  };
  return <div style={style} />;
}

function Balloon({ color, x, delay }) {
  const style = {
    position: "absolute",
    bottom: "-80px",
    left: `${x}%`,
    animation: `riseUp 6s ease-out ${delay}s infinite`,
    opacity: 0,
    zIndex: 0,
    pointerEvents: "none",
    fontSize: "2.5rem",
    filter: `hue-rotate(${Math.random() * 360}deg)`,
  };
  return <div style={style}>🎈</div>;
}

function StarBurst({ cx, cy, delay }) {
  return (
    <div style={{
      position: "absolute",
      left: cx,
      top: cy,
      animation: `starPop 1.2s ease-out ${delay}s infinite`,
      opacity: 0,
      fontSize: "1.4rem",
      zIndex: 1,
      pointerEvents: "none",
    }}>✨</div>
  );
}

const particles = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: randomBetween(0, 100),
  delay: randomBetween(0, 3),
  color: COLORS[i % COLORS.length],
  shape: ["circle", "rect", "star"][i % 3],
}));

const balloons = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: 5 + i * 12,
  color: COLORS[i % COLORS.length],
  delay: i * 0.7,
}));

const starbursts = [
  { cx: "8%", cy: "12%", delay: 0 },
  { cx: "88%", cy: "8%", delay: 0.4 },
  { cx: "5%", cy: "70%", delay: 0.8 },
  { cx: "92%", cy: "65%", delay: 1.2 },
  { cx: "45%", cy: "5%", delay: 0.2 },
  { cx: "75%", cy: "80%", delay: 1.5 },
];

const keyframes = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  @keyframes fall {
    0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 1; }
    80%  { opacity: 1; }
    100% { transform: translateY(110vh) translateX(var(--drift)) rotate(720deg); opacity: 0; }
  }
  @keyframes riseUp {
    0%   { transform: translateY(0) rotate(-5deg); opacity: 0; }
    10%  { opacity: 0.9; }
    80%  { opacity: 0.7; }
    100% { transform: translateY(-110vh) rotate(5deg); opacity: 0; }
  }
  @keyframes starPop {
    0%   { transform: scale(0) rotate(0deg); opacity: 0; }
    40%  { transform: scale(1.4) rotate(180deg); opacity: 1; }
    100% { transform: scale(0) rotate(360deg); opacity: 0; }
  }
  @keyframes avatarEntrance {
    0%   { transform: scale(0) rotate(-15deg); opacity: 0; }
    60%  { transform: scale(1.08) rotate(3deg); opacity: 1; }
    80%  { transform: scale(0.96) rotate(-1deg); }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,107,223,0.5), 0 0 0 0 rgba(255,107,107,0.3); }
    50%       { box-shadow: 0 0 0 18px rgba(255,107,223,0), 0 0 0 32px rgba(255,107,107,0); }
  }
  @keyframes slideUp {
    from { transform: translateY(40px); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }
  @keyframes shimmerText {
    0%   { background-position: 200% center; }
    100% { background-position: -200% center; }
  }
  @keyframes floatBob {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-10px); }
  }
  @keyframes ringExpand {
    0%   { transform: scale(0.85); opacity: 0.7; }
    100% { transform: scale(1.35); opacity: 0; }
  }
  @keyframes cakeWiggle {
    0%, 100% { transform: rotate(-4deg) scale(1); }
    50%       { transform: rotate(4deg) scale(1.08); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`;

export default function BirthdayWish() {
  const [launched, setLaunched] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!launched) return;
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1100),
      setTimeout(() => setPhase(4), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [launched]);

  return (
    <>
      <style>{keyframes}</style>

      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
        overflow: "hidden",
        position: "relative",
        padding: "2rem",
      }}>

        {launched && (
          <>
            {particles.map(p => <Particle key={p.id} {...p} />)}
            {balloons.map(b => <Balloon key={b.id} {...b} />)}
            {starbursts.map((s, i) => <StarBurst key={i} {...s} />)}
          </>
        )}

        {!launched ? (
          <div style={{
            textAlign: "center",
            animation: "fadeIn 0.8s ease both",
            zIndex: 10,
            position: "relative",
          }}>
            <div style={{ fontSize: "5rem", marginBottom: "1.5rem", animation: "cakeWiggle 2s ease-in-out infinite" }}>
              🎂
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              color: "#fff",
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              fontWeight: 700,
              marginBottom: "0.5rem",
            }}>
              A special surprise awaits
            </h1>
            <p style={{ color: "rgba(255,255,255,0.55)", marginBottom: "2.5rem", fontSize: "1rem" }}>
              for {person.name}
            </p>
            <button
              onClick={() => setLaunched(true)}
              style={{
                background: "linear-gradient(135deg, #ff6bdf, #ff6b6b)",
                border: "none",
                color: "#fff",
                fontSize: "1rem",
                fontWeight: 500,
                padding: "14px 40px",
                borderRadius: "999px",
                cursor: "pointer",
                letterSpacing: "0.05em",
                transition: "transform 0.15s, opacity 0.15s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.target.style.transform = "scale(1)"}
            >
              🎉 Enjoy your celebration!
            </button>
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            zIndex: 10,
            position: "relative",
            maxWidth: 480,
            width: "100%",
          }}>

            {phase >= 1 && (
              <div style={{
                position: "relative",
                display: "inline-block",
                marginBottom: "2rem",
                animation: "avatarEntrance 0.8s cubic-bezier(.34,1.56,.64,1) both",
              }}>
                {[1.2, 1.45, 1.7].map((scale, i) => (
                  <div key={i} style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: `2px solid ${["#ff6bdf","#ffd93d","#4d96ff"][i]}`,
                    animation: `ringExpand ${1.4 + i * 0.4}s ease-out ${i * 0.3}s infinite`,
                    transform: `scale(${scale})`,
                  }} />
                ))}
                <div style={{
                  width: 150,
                  height: 150,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "4px solid #fff",
                  animation: "glowPulse 2s ease-in-out infinite, floatBob 3s ease-in-out infinite",
                  position: "relative",
                  zIndex: 2,
                }}>
                  <img
                    src={person.image}
                    alt={person.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            )}

            {phase >= 2 && (
              <div style={{ animation: "slideUp 0.6s cubic-bezier(.22,1,.36,1) both" }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 6vw, 3.2rem)",
                  fontWeight: 700,
                  background: "linear-gradient(90deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff, #ff6bdf, #ff6b6b)",
                  backgroundSize: "300% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmerText 3s linear infinite",
                  lineHeight: 1.2,
                  marginBottom: "0.25rem",
                }}>
                  Happy Birthday!
                </div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1.3rem, 4vw, 2rem)",
                  color: "#fff",
                  marginBottom: "0.25rem",
                }}>
                  {person.name}
                </div>
                <div style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 999,
                  padding: "4px 18px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "0.85rem",
                  marginBottom: "1.5rem",
                }}>
                  Turning {person.age} today 😄
                </div>
              </div>
            )}

            {phase >= 3 && (
              <div style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: "1.25rem 1.5rem",
                marginBottom: "1.5rem",
                animation: "slideUp 0.6s cubic-bezier(.22,1,.36,1) 0.1s both",
                opacity: 0,
              }}>
                <p style={{
                  color: "rgba(255,255,255,0.88)",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  margin: 0,
                  fontStyle: "italic",
                }}>
                  {person.message.map((line, i) => (
                  <p key={i} style={{ margin: "0.25rem 0" }}>{line}</p>
                ))}
                </p>
              </div>
            )}

            {phase >= 4 && (
              <div style={{ animation: "slideUp 0.5s ease 0.1s both", opacity: 0 }}>
                <div style={{ fontSize: "2.5rem", animation: "cakeWiggle 2s ease-in-out infinite", display: "inline-block" }}>
                  🎂
                </div>
                <div style={{ marginTop: "1.5rem", display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {["🎁 Many more years!", "🥂 Cheers!", "🎉 Happy Moments!"].map((t, i) => (
                    <span key={i} style={{
                      background: `linear-gradient(135deg, ${COLORS[i * 2]}, ${COLORS[i * 2 + 1]})`,
                      color: "#fff",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      padding: "6px 14px",
                      borderRadius: 999,
                      letterSpacing: "0.03em",
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </>
  );
}
