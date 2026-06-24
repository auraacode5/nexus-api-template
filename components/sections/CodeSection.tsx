"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Copy, Check } from "lucide-react";

const tabs = ["Node.js", "Python", "cURL", "Go"];

const snippets: Record<string, { lines: { text: string; color: string }[] }> = {
  "Node.js": {
    lines: [
      { text: "import { NexusClient } from '@nexus/sdk';", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "const nexus = new NexusClient({", color: "#e6edf3" },
      { text: "  apiKey: process.env.NEXUS_API_KEY,", color: "#8b949e" },
      { text: "  // fallback chain: gpt-4o → claude-3.5 → gemini", color: "#484f58" },
      { text: "  providers: ['openai', 'anthropic', 'google'],", color: "#8b949e" },
      { text: "  cache: { strategy: 'semantic', ttl: 3600 },", color: "#8b949e" },
      { text: "});", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "const res = await nexus.chat.complete({", color: "#e6edf3" },
      { text: '  model: "gpt-4o",', color: "#ffd666" },
      { text: '  messages: [{ role: "user", content: prompt }],', color: "#ffd666" },
      { text: "});", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "console.log(res.usage.cost_usd); // $0.0024", color: "#00ff88" },
    ],
  },
  "Python": {
    lines: [
      { text: "from nexus import NexusClient", color: "#d2a8ff" },
      { text: "import os", color: "#d2a8ff" },
      { text: "", color: "" },
      { text: "client = NexusClient(", color: "#e6edf3" },
      { text: '    api_key=os.environ["NEXUS_API_KEY"],', color: "#8b949e" },
      { text: '    providers=["openai", "anthropic"],', color: "#ffd666" },
      { text: '    cache={"strategy": "semantic"},', color: "#ffd666" },
      { text: ")", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "response = client.chat.complete(", color: "#e6edf3" },
      { text: '    model="gpt-4o",', color: "#8b949e" },
      { text: '    messages=[{"role": "user", "content": prompt}]', color: "#8b949e" },
      { text: ")", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "print(f\"Cost: ${response.usage.cost_usd}\")", color: "#00ff88" },
    ],
  },
  "cURL": {
    lines: [
      { text: "curl -X POST https://api.nexus.dev/v1/chat \\", color: "#e6edf3" },
      { text: '  -H "Content-Type: application/json" \\', color: "#8b949e" },
      { text: '  -H "Authorization: Bearer $NEXUS_API_KEY" \\', color: "#8b949e" },
      { text: "  -d '{", color: "#e6edf3" },
      { text: '    "model": "gpt-4o",', color: "#ffd666" },
      { text: '    "providers": ["openai", "anthropic"],', color: "#ffd666" },
      { text: '    "messages": [', color: "#8b949e" },
      { text: '      { "role": "user", "content": "Hello" }', color: "#8b949e" },
      { text: "    ]", color: "#8b949e" },
      { text: "  }'", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "# → 200 OK · 43ms · cached: false", color: "#00ff88" },
    ],
  },
  "Go": {
    lines: [
      { text: 'import "github.com/nexus-dev/nexus-go"', color: "#d2a8ff" },
      { text: "", color: "" },
      { text: "client := nexus.NewClient(nexus.Config{", color: "#e6edf3" },
      { text: '    APIKey:    os.Getenv("NEXUS_API_KEY"),', color: "#8b949e" },
      { text: '    Providers: []string{"openai", "anthropic"},', color: "#ffd666" },
      { text: "    Cache: &nexus.CacheConfig{", color: "#8b949e" },
      { text: '        Strategy: "semantic",', color: "#8b949e" },
      { text: "        TTL:      3600,", color: "#00d4ff" },
      { text: "    },", color: "#8b949e" },
      { text: "})", color: "#e6edf3" },
      { text: "", color: "" },
      { text: "resp, err := client.Chat.Complete(ctx, req)", color: "#e6edf3" },
      { text: "", color: "" },
      { text: `fmt.Printf("Cost: $%.4f\\n", resp.Usage.CostUSD)`, color: "#00ff88" },
    ],
  },
};

export default function CodeSection() {
  const [active, setActive] = useState("Node.js");
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const handleCopy = () => {
    const text = snippets[active].lines.map(l => l.text).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{
      padding: "80px 24px 120px",
      background: "linear-gradient(180deg, transparent, rgba(0,255,136,0.02) 50%, transparent)",
    }} id="code">
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.1fr",
          gap: 64, alignItems: "center",
        }} className="code-grid">

          {/* Left — copy */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, color: "#484f58", marginBottom: 16,
            }}>
              <span style={{ color: "#00d4ff" }}>// </span>integration
            </div>
            <h2 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              color: "#e6edf3", letterSpacing: "-0.03em",
              lineHeight: 1.2, marginBottom: 20,
            }}>
              Integrate in<br />
              <span style={{ color: "#00d4ff" }}>under 5 minutes</span>
            </h2>
            <p style={{ fontSize: 15, color: "#8b949e", lineHeight: 1.8, marginBottom: 32 }}>
              Drop-in replacement for any OpenAI-compatible SDK. Point your base URL at Nexus and get routing, caching, and observability for free — no code changes needed.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { color: "#00ff88", text: "OpenAI-compatible drop-in" },
                { color: "#00d4ff", text: "SDKs for Node, Python, Go, Ruby, PHP" },
                { color: "#ffd666", text: "REST API with full OpenAPI spec" },
                { color: "#00ff88", text: "Webhooks for async workflows" },
              ].map(item => (
                <div key={item.text} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 14, color: item.color,
                  }}>→</span>
                  <span style={{ fontSize: 14, color: "#8b949e" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — code block */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div style={{
              borderRadius: 12, overflow: "hidden",
              background: "#0d1117",
              border: "1px solid #1c2a3a",
              boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
            }}>
              {/* Tab bar */}
              <div style={{
                display: "flex", alignItems: "center",
                background: "#111820",
                borderBottom: "1px solid #1c2a3a",
                padding: "0 16px",
                gap: 2,
              }}>
                {tabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActive(tab)}
                    style={{
                      padding: "10px 14px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12, fontWeight: 500,
                      background: "none", border: "none", cursor: "pointer",
                      color: active === tab ? "#00ff88" : "#484f58",
                      borderBottom: `2px solid ${active === tab ? "#00ff88" : "transparent"}`,
                      transition: "all 0.15s",
                    }}
                  >{tab}</button>
                ))}
                <div style={{ flex: 1 }} />
                <button onClick={handleCopy} style={{
                  display: "flex", alignItems: "center", gap: 5,
                  padding: "5px 10px", borderRadius: 6,
                  background: "none", border: "1px solid #1c2a3a",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, color: "#484f58", cursor: "pointer",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#00ff88"; e.currentTarget.style.color = "#00ff88"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; e.currentTarget.style.color = "#484f58"; }}
                >
                  {copied ? <Check size={10} color="#00ff88" /> : <Copy size={10} />}
                  {copied ? "copied!" : "copy"}
                </button>
              </div>

              {/* Code */}
              <div style={{ padding: "20px 24px", overflowX: "auto" }}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {snippets[active].lines.map((line, i) => (
                    <div key={i} style={{
                      display: "flex", gap: 16,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12.5, lineHeight: 1.85,
                    }}>
                      <span style={{
                        color: "#484f58", userSelect: "none",
                        minWidth: 20, textAlign: "right",
                        fontSize: 11,
                      }}>{i + 1}</span>
                      <span style={{
                        color: line.color || "transparent",
                        whiteSpace: "pre",
                      }}>{line.text || " "}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .code-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
