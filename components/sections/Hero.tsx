"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Copy, Check } from "lucide-react";

/* Animated terminal block */
const lines = [
  { delay: 0,    text: "$ curl https://api.nexus.dev/v1/gateway \\", color: "#e6edf3" },
  { delay: 600,  text: '  -H "Authorization: Bearer nx_live_••••••••" \\', color: "#8b949e" },
  { delay: 1100, text: '  -d \'{"endpoint": "openai", "model": "gpt-4o"}\'', color: "#8b949e" },
  { delay: 1800, text: "", color: "" },
  { delay: 1900, text: "→ 200 OK  ·  47ms  ·  tokens: 1,240", color: "#00ff88" },
  { delay: 2400, text: "{", color: "#8b949e" },
  { delay: 2600, text: '  "id": "req_01JX8K2M",', color: "#e6edf3" },
  { delay: 2800, text: '  "model": "gpt-4o",', color: "#e6edf3" },
  { delay: 3000, text: '  "latency_ms": 47,', color: "#00ff88" },
  { delay: 3200, text: '  "cached": true,', color: "#ffd666" },
  { delay: 3400, text: '  "cost_usd": 0.0024', color: "#00d4ff" },
  { delay: 3600, text: "}", color: "#8b949e" },
];

function Terminal() {
  const [visible, setVisible] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timers = lines.map((l, i) =>
      setTimeout(() => setVisible(v => [...v, i]), l.delay + 400)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(`curl https://api.nexus.dev/v1/gateway \\\n  -H "Authorization: Bearer nx_live_key" \\\n  -d '{"endpoint": "openai"}'`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      borderRadius: 14,
      background: "#0d1117",
      border: "1px solid #1c2a3a",
      overflow: "hidden",
      boxShadow: "0 0 0 1px #0d1117, 0 32px 64px rgba(0,0,0,0.6), 0 0 80px rgba(0,255,136,0.06)",
      maxWidth: 580, width: "100%",
    }}>
      {/* Title bar */}
      <div style={{
        padding: "10px 16px",
        background: "#111820",
        borderBottom: "1px solid #1c2a3a",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#ff5f57","#febc2e","#28c840"].map((c, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <span style={{
          flex: 1, textAlign: "center",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12, color: "#484f58",
        }}>nexus — gateway request</span>
        <button onClick={handleCopy} style={{
          background: "none", border: "1px solid #1c2a3a",
          borderRadius: 6, padding: "3px 8px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 4,
          color: "#484f58", fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#00ff88"; e.currentTarget.style.color = "#00ff88"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; e.currentTarget.style.color = "#484f58"; }}
        >
          {copied ? <Check size={11} color="#00ff88" /> : <Copy size={11} />}
          {copied ? "copied!" : "copy"}
        </button>
      </div>

      {/* Code area */}
      <div style={{ padding: "20px 24px", minHeight: 280 }}>
        {lines.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: visible.includes(i) ? 1 : 0 }}
            transition={{ duration: 0.15 }}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13, lineHeight: 1.9,
              color: l.color || "transparent",
              whiteSpace: "pre",
            }}
          >
            {l.text || "\u00A0"}
          </motion.div>
        ))}
        {visible.length < lines.length && (
          <span style={{
            display: "inline-block", width: 8, height: 16,
            background: "#00ff88",
            animation: "blink 1s infinite",
            verticalAlign: "middle",
          }} />
        )}
      </div>
    </div>
  );
}

/* Stats row */
const stats = [
  { val: "99.99%", label: "Uptime SLA" },
  { val: "<20ms", label: "Median latency" },
  { val: "50B+", label: "Requests / month" },
  { val: "170+", label: "API providers" },
];

export default function Hero() {
  return (
    <section style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center",
      overflow: "hidden", paddingTop: 80,
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />
      {/* Green orb */}
      <div style={{
        position: "absolute", top: "20%", right: "10%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "5%",
        width: 350, height: 350, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1140, margin: "0 auto", padding: "60px 24px",
        width: "100%", position: "relative", zIndex: 1,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60, alignItems: "center",
        }} className="hero-grid">

          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ marginBottom: 28 }}
            >
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "6px 14px", borderRadius: 6,
                background: "rgba(0,255,136,0.06)",
                border: "1px solid rgba(0,255,136,0.2)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12, color: "#00ff88",
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#00ff88",
                  boxShadow: "0 0 8px #00ff88",
                  display: "inline-block",
                }} />
                v3.1.0 — now with semantic caching
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                lineHeight: 1.15, letterSpacing: "-0.03em",
                marginBottom: 24, color: "#e6edf3",
              }}
            >
              One key.<br />
              <span style={{ color: "#00ff88" }}>Every API.</span><br />
              Full control.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{
                fontSize: 16, color: "#8b949e", lineHeight: 1.8,
                marginBottom: 36, maxWidth: 460,
              }}
            >
              Nexus sits between your app and every third-party API. Route, cache, retry, throttle, and monitor — from a single dashboard or a single line of code.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 48 }}
            >
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "12px 24px", borderRadius: 8,
                background: "#00ff88", color: "#000",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700, fontSize: 14, textDecoration: "none",
                boxShadow: "0 0 24px rgba(0,255,136,0.35)",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#00cc6a"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#00ff88"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Start for free <ArrowRight size={15} />
              </a>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "12px 24px", borderRadius: 8,
                background: "transparent",
                border: "1px solid #1c2a3a",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500, fontSize: 14, color: "#8b949e", textDecoration: "none",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#00ff88"; e.currentTarget.style.color = "#00ff88"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; e.currentTarget.style.color = "#8b949e"; }}
              >
                View docs →
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{
                display: "grid", gridTemplateColumns: "repeat(4,1fr)",
                gap: 1, background: "#1c2a3a",
                borderRadius: 10, overflow: "hidden",
                border: "1px solid #1c2a3a",
              }}
            >
              {stats.map(s => (
                <div key={s.label} style={{
                  padding: "16px 12px", background: "#0d1117", textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700, fontSize: 16, color: "#00ff88",
                    marginBottom: 4,
                  }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: "#484f58", fontFamily: "'JetBrains Mono', monospace" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
