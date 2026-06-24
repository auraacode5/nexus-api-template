"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Terminal } from "lucide-react";

const testimonials = [
  {
    quote: "We replaced 6 different API integration layers with Nexus. Our infra bill dropped 34%, and the caching alone made the migration worth it on day one.",
    name: "Rahel Haile",
    role: "Staff Engineer, Forma",
    initials: "RH",
    accent: "#00ff88",
  },
  {
    quote: "The failover is genuinely invisible to end users. We had an OpenAI outage last month — Nexus switched to Claude in 80ms. Zero support tickets.",
    name: "Tomas Nowak",
    role: "CTO, Clarifai",
    initials: "TN",
    accent: "#00d4ff",
  },
  {
    quote: "Key vault alone was the reason we adopted it. No more secret sprawl, no more rotating 14 different provider keys manually. One key, one place.",
    name: "Avni Shah",
    role: "Platform Lead, Kore.ai",
    initials: "AS",
    accent: "#00ff88",
  },
];

const logoBrands = ["Vercel", "Stripe", "Linear", "Resend", "Neon", "Supabase", "Railway", "Fly.io"];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="social-proof" style={{ padding: "80px 24px 100px" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>

        {/* Logo strip */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 80, textAlign: "center" }}
        >
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11, color: "#484f58", marginBottom: 28,
            letterSpacing: "0.1em", textTransform: "uppercase",
          }}>
            // trusted by engineering teams at
          </p>
          <div style={{
            display: "flex", flexWrap: "wrap",
            gap: 12, justifyContent: "center",
          }}>
            {logoBrands.map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: i * 0.06 + 0.2 }}
                style={{
                  padding: "8px 20px", borderRadius: 8,
                  background: "#0d1117",
                  border: "1px solid #1c2a3a",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13, color: "#484f58",
                  transition: "all 0.2s",
                  cursor: "default",
                }}
                whileHover={{ borderColor: "#00ff8833", color: "#8b949e" }}
              >{brand}</motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, color: "#484f58", marginBottom: 36,
          }}
        >
          <span style={{ color: "#00ff88" }}>// </span>testimonials
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 * i + 0.35, duration: 0.5 }}
              style={{
                padding: "28px 24px",
                borderRadius: 12,
                background: "#0d1117",
                border: "1px solid #1c2a3a",
                position: "relative", overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: `linear-gradient(90deg, transparent, ${t.accent}33, transparent)`,
              }} />

              {/* Terminal icon */}
              <div style={{ marginBottom: 16 }}>
                <Terminal size={14} color={t.accent} />
              </div>

              <p style={{
                fontSize: 14, color: "#8b949e", lineHeight: 1.8,
                marginBottom: 24, fontStyle: "italic",
              }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: `${t.accent}15`,
                  border: `1px solid ${t.accent}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12, fontWeight: 700, color: t.accent,
                  flexShrink: 0,
                }}>{t.initials}</div>
                <div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13, fontWeight: 600, color: "#e6edf3",
                  }}>{t.name}</div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, color: "#484f58",
                  }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
