"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Route, Shield, Zap, Database, RefreshCw, BarChart2 } from "lucide-react";

const features = [
  {
    icon: Route,
    label: "routing",
    title: "Intelligent routing",
    desc: "Round-robin, latency-based, or cost-optimised. Failover to a backup provider in milliseconds. Zero downtime, even when your upstream goes dark.",
    accent: "#00ff88",
    tag: "core",
  },
  {
    icon: Database,
    label: "caching",
    title: "Semantic caching",
    desc: "Cache by exact match or semantic similarity. Cut your LLM spend by up to 40% on the first deploy. Cache hits served in <5ms.",
    accent: "#00d4ff",
    tag: "performance",
  },
  {
    icon: Shield,
    label: "security",
    title: "Key vault & RBAC",
    desc: "Never expose upstream API keys in client code again. Scope keys by team, endpoint, or budget. Rotate without redeploying.",
    accent: "#00ff88",
    tag: "security",
  },
  {
    icon: RefreshCw,
    label: "retries",
    title: "Retry & fallback",
    desc: "Exponential backoff, jitter, and configurable retry budgets. Falls back to secondary providers automatically. Idempotency keys included.",
    accent: "#00d4ff",
    tag: "reliability",
  },
  {
    icon: Zap,
    label: "rate_limiting",
    title: "Rate limiting",
    desc: "Per-user, per-key, or per-tenant rate limits. Token bucket or sliding window. Block abusers without touching your application code.",
    accent: "#ffd666",
    tag: "control",
  },
  {
    icon: BarChart2,
    label: "observability",
    title: "Full observability",
    desc: "Request logs, cost tracking, latency percentiles, error rates. Export to Datadog, Grafana, or any OpenTelemetry-compatible backend.",
    accent: "#00ff88",
    tag: "monitoring",
  },
];

function Card({ f, i }: { f: typeof features[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = f.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.07 }}
      whileHover={{ y: -4, transition: { duration: 0.18 } }}
      style={{
        padding: "28px 24px", borderRadius: 12,
        background: "#0d1117",
        border: "1px solid #1c2a3a",
        cursor: "default",
        transition: "border-color 0.25s",
        position: "relative", overflow: "hidden",
      }}
      onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = f.accent + "44"}
      onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#1c2a3a"}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${f.accent}44, transparent)`,
      }} />

      {/* Tag */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        marginBottom: 20,
      }}>
        <div style={{
          padding: "3px 10px", borderRadius: 4,
          background: `${f.accent}10`, border: `1px solid ${f.accent}30`,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10, color: f.accent, fontWeight: 600,
          letterSpacing: "0.04em",
        }}>
          .{f.tag}
        </div>
      </div>

      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: `${f.accent}0d`, border: `1px solid ${f.accent}22`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 18,
      }}>
        <Icon size={18} color={f.accent} />
      </div>

      <h3 style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 700, fontSize: 15, color: "#e6edf3",
        marginBottom: 10, letterSpacing: "-0.02em",
      }}>
        {f.title}
      </h3>
      <p style={{ fontSize: 13.5, color: "#8b949e", lineHeight: 1.75 }}>
        {f.desc}
      </p>
    </motion.div>
  );
}

export default function Features() {
  const headRef = useRef(null);
  const inView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="features" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          {/* Section label */}
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12, color: "#484f58", marginBottom: 16,
          }}>
            <span style={{ color: "#00ff88" }}>// </span>features
          </div>
          <h2 style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
            color: "#e6edf3", letterSpacing: "-0.03em",
            lineHeight: 1.2, maxWidth: 540,
          }}>
            Everything between your code<br />
            <span style={{ color: "#00ff88" }}>and the outside world</span>
          </h2>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}>
          {features.map((f, i) => <Card key={f.label} f={f} i={i} />)}
        </div>
      </div>
    </section>
  );
}
