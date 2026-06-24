"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Hobby",
    price: 0,
    unit: "forever",
    desc: "For side projects and exploration",
    features: [
      "100k requests / month",
      "3 API providers",
      "Basic routing",
      "7-day request logs",
      "Community support",
    ],
    cta: "Start building",
    accent: "#8b949e",
    highlight: false,
  },
  {
    name: "Pro",
    price: 49,
    unit: "/month",
    desc: "For production apps and small teams",
    features: [
      "5M requests / month",
      "Unlimited providers",
      "Semantic caching",
      "Failover & retries",
      "Key vault (10 keys)",
      "90-day logs + analytics",
      "Webhook support",
      "Email support",
    ],
    cta: "Start free trial",
    accent: "#00ff88",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Scale",
    price: 299,
    unit: "/month",
    desc: "For high-traffic and enterprise teams",
    features: [
      "Unlimited requests",
      "Custom rate limits",
      "RBAC + SSO",
      "Key vault (unlimited)",
      "1-year log retention",
      "OpenTelemetry export",
      "SLA 99.99%",
      "Dedicated Slack channel",
    ],
    cta: "Talk to us",
    accent: "#00d4ff",
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" style={{ padding: "80px 24px 120px" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 56 }}
        >
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, color: "#484f58", marginBottom: 16,
          }}>
            <span style={{ color: "#00ff88" }}>// </span>pricing
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <h2 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              color: "#e6edf3", letterSpacing: "-0.03em",
            }}>
              Pay for what you use.<br />
              <span style={{ color: "#00ff88" }}>Nothing else.</span>
            </h2>

            {/* Toggle */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12, color: yearly ? "#484f58" : "#8b949e",
              }}>monthly</span>
              <button onClick={() => setYearly(!yearly)} style={{
                width: 44, height: 24, borderRadius: 999,
                background: yearly ? "rgba(0,255,136,0.15)" : "#1c2a3a",
                border: `1px solid ${yearly ? "rgba(0,255,136,0.3)" : "#243447"}`,
                cursor: "pointer", position: "relative",
                transition: "all 0.2s",
              }}>
                <motion.div
                  animate={{ x: yearly ? 20 : 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  style={{
                    position: "absolute", top: 3,
                    width: 16, height: 16, borderRadius: "50%",
                    background: yearly ? "#00ff88" : "#484f58",
                    transition: "background 0.2s",
                  }}
                />
              </button>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12, color: yearly ? "#00ff88" : "#484f58",
              }}>
                yearly <span style={{
                  background: "rgba(0,255,136,0.1)",
                  border: "1px solid rgba(0,255,136,0.2)",
                  borderRadius: 4, padding: "1px 6px", fontSize: 10,
                }}>-20%</span>
              </span>
            </div>
          </div>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: 16, alignItems: "start",
        }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              style={{
                padding: "32px 28px", borderRadius: 12,
                background: plan.highlight ? "#0d1117" : "#0d1117",
                border: `1px solid ${plan.highlight ? plan.accent + "44" : "#1c2a3a"}`,
                boxShadow: plan.highlight ? `0 0 40px ${plan.accent}10` : "none",
                position: "relative", overflow: "hidden",
              }}
            >
              {plan.highlight && (
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, transparent, ${plan.accent}, transparent)`,
                }} />
              )}

              {plan.badge && (
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  padding: "3px 10px", borderRadius: 4,
                  background: `${plan.accent}15`,
                  border: `1px solid ${plan.accent}30`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, color: plan.accent, fontWeight: 700,
                }}>{plan.badge}</div>
              )}

              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, color: "#484f58", marginBottom: 8,
              }}>{plan.desc}</div>

              <h3 style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700, fontSize: 20, color: "#e6edf3",
                marginBottom: 20, letterSpacing: "-0.02em",
              }}>
                <span style={{ color: plan.accent }}>&gt;</span> {plan.name}
              </h3>

              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 28 }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700, fontSize: 36,
                  color: "#e6edf3", letterSpacing: "-0.04em",
                }}>
                  {plan.price === 0 ? "Free" : `$${yearly && plan.price ? Math.round(plan.price * 0.8) : plan.price}`}
                </span>
                {plan.price > 0 && (
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12, color: "#484f58",
                  }}>{plan.unit}</span>
                )}
              </div>

              <a href="#" style={{
                display: "block", textAlign: "center",
                padding: "11px 20px", borderRadius: 8,
                background: plan.highlight ? plan.accent : "transparent",
                border: `1px solid ${plan.highlight ? "transparent" : "#1c2a3a"}`,
                color: plan.highlight ? "#000" : "#8b949e",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: plan.highlight ? 700 : 500,
                fontSize: 13, textDecoration: "none",
                marginBottom: 28,
                boxShadow: plan.highlight ? `0 0 20px ${plan.accent}30` : "none",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => {
                  if (!plan.highlight) { e.currentTarget.style.borderColor = plan.accent + "44"; e.currentTarget.style.color = plan.accent; }
                  else { e.currentTarget.style.opacity = "0.85"; }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = plan.highlight ? "transparent" : "#1c2a3a";
                  e.currentTarget.style.color = plan.highlight ? "#000" : "#8b949e";
                  e.currentTarget.style.opacity = "1";
                }}
              >
                {plan.cta}
              </a>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <Check size={13} color={plan.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12.5, color: "#8b949e", lineHeight: 1.6,
                    }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
