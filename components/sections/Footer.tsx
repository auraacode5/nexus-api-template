"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus, Terminal, GitBranch, X, BookOpen } from "lucide-react";

const faqs = [
  {
    q: "Is Nexus just a proxy?",
    a: "It starts as one, but it's more than that. On top of routing, you get semantic caching, key vaulting, RBAC, retries with fallback, cost analytics, and a unified observability layer. Think of it as your API infrastructure layer.",
  },
  {
    q: "How does semantic caching work?",
    a: "Nexus embeds each request and compares it against a vector index of recent responses. If the semantic similarity score exceeds your configured threshold, the cached response is returned in <5ms without hitting the upstream. You control the threshold and TTL.",
  },
  {
    q: "Does it work with non-AI APIs?",
    a: "Yes — Nexus works with any HTTP API. AI/LLM providers get first-class support with token tracking and model-level routing, but you can proxy Stripe, Twilio, GitHub, or any REST API through it.",
  },
  {
    q: "What's the latency overhead?",
    a: "For cache misses, Nexus adds roughly 3–8ms of overhead. Cache hits are served in under 5ms regardless of upstream latency. Our edge nodes are deployed in 18 regions, so we co-locate with your compute.",
  },
  {
    q: "Can I self-host?",
    a: "Yes — Nexus is open-source and can be self-hosted on any Kubernetes cluster or single VM. The cloud-hosted version includes managed infra, global edge, and the analytics UI. Full Docker image on GitHub.",
  },
];

function Item({ faq, i }: { faq: typeof faqs[0]; i: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06, duration: 0.4 }}
      style={{
        borderRadius: 8, overflow: "hidden",
        border: `1px solid ${open ? "rgba(0,255,136,0.2)" : "#1c2a3a"}`,
        background: "#0d1117",
        transition: "border-color 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 16,
          padding: "18px 22px", background: "none", border: "none",
          cursor: "pointer", textAlign: "left",
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, color: "#00ff88",
          }}>?</span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600, fontSize: 13.5, color: "#e6edf3",
          }}>{faq.q}</span>
        </div>
        <div style={{
          width: 24, height: 24, borderRadius: 6,
          background: open ? "rgba(0,255,136,0.1)" : "rgba(255,255,255,0.03)",
          border: `1px solid ${open ? "rgba(0,255,136,0.3)" : "#1c2a3a"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "all 0.2s",
        }}>
          {open
            ? <Minus size={11} color="#00ff88" />
            : <Plus size={11} color="#484f58" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: "hidden" }}
          >
            <p style={{
              padding: "0 22px 18px 48px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12.5, color: "#8b949e", lineHeight: 1.8,
            }}>{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const footerLinks = {
  Product: ["Features", "Changelog", "Roadmap", "Status"],
  Developers: ["Documentation", "API Reference", "SDKs", "OpenAPI"],
  Company: ["About", "Blog", "Careers", "OSS"],
};

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const faqRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* FAQ */}
      <section id="faq" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <motion.div
            ref={faqRef}
            initial={{ opacity: 0, y: 20 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: 40 }}
          >
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, color: "#484f58", marginBottom: 12,
            }}>
              <span style={{ color: "#00d4ff" }}>// </span>faq
            </div>
            <h2 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700, fontSize: "clamp(1.4rem, 3vw, 2rem)",
              color: "#e6edf3", letterSpacing: "-0.03em",
            }}>
              Common questions
            </h2>
          </motion.div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {faqInView && faqs.map((f, i) => <Item key={f.q} faq={f} i={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 24px" }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            maxWidth: 900, margin: "0 auto",
            borderRadius: 16,
            background: "#0d1117",
            border: "1px solid rgba(0,255,136,0.2)",
            padding: "64px 40px",
            textAlign: "center",
            position: "relative", overflow: "hidden",
            boxShadow: "0 0 80px rgba(0,255,136,0.06)",
          }}
        >
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `linear-gradient(rgba(0,255,136,0.025) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0,255,136,0.025) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: 400, height: 400, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,255,136,0.07), transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13, color: "#00ff88", marginBottom: 20,
            }}>
              $ nexus init --project my-app
            </div>
            <h2 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
              color: "#e6edf3", letterSpacing: "-0.03em",
              marginBottom: 16, lineHeight: 1.2,
            }}>
              Your first request is<br />
              <span style={{ color: "#00ff88" }}>3 minutes away</span>
            </h2>
            <p style={{
              fontSize: 15, color: "#8b949e", marginBottom: 36,
              maxWidth: 400, margin: "0 auto 36px",
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              Free tier. No credit card. No sales call.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="#" style={{
                display: "inline-block", padding: "13px 28px", borderRadius: 8,
                background: "#00ff88", color: "#000",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700, fontSize: 14, textDecoration: "none",
                boxShadow: "0 0 28px rgba(0,255,136,0.4)",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#00cc6a"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#00ff88"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Get API key →
              </a>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                padding: "13px 24px", borderRadius: 8,
                background: "transparent",
                border: "1px solid #1c2a3a",
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500, fontSize: 14, color: "#8b949e", textDecoration: "none",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#00ff8844"; e.currentTarget.style.color = "#00ff88"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; e.currentTarget.style.color = "#8b949e"; }}
              >
                <BookOpen size={14} /> Read the docs
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1c2a3a",
        padding: "56px 24px 36px",
        background: "#080b0f",
      }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.4fr repeat(3, 1fr)",
            gap: 48, marginBottom: 48,
          }} className="footer-grid">
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: "rgba(0,255,136,0.08)",
                  border: "1px solid rgba(0,255,136,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Terminal size={14} color="#00ff88" />
                </div>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700, fontSize: 15, color: "#e6edf3",
                }}>nexus<span style={{ color: "#00ff88" }}>.api</span></span>
              </div>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, color: "#484f58", lineHeight: 1.8, maxWidth: 200, marginBottom: 20,
              }}>
                The API gateway layer for developers who care about reliability.
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {[GitBranch, X].map((Icon, i) => (
                  <a key={i} href="#" style={{
                    width: 32, height: 32, borderRadius: 6,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid #1c2a3a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,255,136,0.3)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; }}
                  >
                    <Icon size={13} color="#484f58" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, items]) => (
              <div key={title}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, fontWeight: 700, color: "#00ff88",
                  letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16,
                }}>{title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {items.map(item => (
                    <a key={item} href="#" style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12, color: "#484f58", textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = "#8b949e"}
                      onMouseLeave={e => e.currentTarget.style.color = "#484f58"}
                    >{item}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            borderTop: "1px solid #1c2a3a", paddingTop: 24,
            display: "flex", justifyContent: "space-between",
            flexWrap: "wrap", gap: 12,
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, color: "#484f58",
            }}>
              © 2025 Nexus Systems Inc. — MIT Licensed
            </span>
            <div style={{ display: "flex", gap: 20 }}>
              {["Terms", "Privacy", "Security"].map(l => (
                <a key={l} href="#" style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, color: "#484f58", textDecoration: "none",
                }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  );
}
