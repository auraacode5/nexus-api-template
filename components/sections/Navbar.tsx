"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X, GitBranch } from "lucide-react";

const links = [
  { label: "Docs", href: "#code" },
  { label: "Pricing", href: "#pricing" },
  { label: "Changelog", href: "#social-proof" },
  { label: "Status", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "all 0.3s",
          background: scrolled ? "rgba(8,11,15,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid #1c2a3a" : "1px solid transparent",
        }}
      >
        <div style={{
          maxWidth: 1140, margin: "0 auto", padding: "0 24px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Terminal size={15} color="#00ff88" />
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 16, color: "#e6edf3", letterSpacing: "-0.02em" }}>
              nexus<span style={{ color: "#00ff88" }}>.api</span>
            </span>
          </div>

          <div className="hide-mobile" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={(e) => handleNav(e, l.href)}
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#8b949e", textDecoration: "none", transition: "color 0.2s", fontWeight: 500 }}
                onMouseEnter={e => e.currentTarget.style.color = "#00ff88"}
                onMouseLeave={e => e.currentTarget.style.color = "#8b949e"}
              >{l.label}</a>
            ))}
          </div>

          <div className="hide-mobile" style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 8,
              background: "rgba(230,237,243,0.05)", border: "1px solid #1c2a3a",
              fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#8b949e", textDecoration: "none", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#243447"; e.currentTarget.style.color = "#e6edf3"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c2a3a"; e.currentTarget.style.color = "#8b949e"; }}
            >
              <GitBranch size={13} /> Star on GitHub
            </a>
            <a href="#pricing" onClick={(e) => handleNav(e, "#pricing")} style={{
              padding: "8px 18px", borderRadius: 8,
              background: "#00ff88", color: "#000",
              fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, textDecoration: "none",
              boxShadow: "0 0 20px rgba(0,255,136,0.3)", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#00cc6a"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#00ff88"; e.currentTarget.style.transform = "translateY(0)"; }}
            >Get API key</a>
          </div>

          <button className="show-mobile" onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#8b949e" }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            style={{
              position: "fixed", top: 64, left: 0, right: 0, zIndex: 40,
              background: "#0d1117", borderBottom: "1px solid #1c2a3a",
              padding: "24px", display: "flex", flexDirection: "column", gap: 16,
            }}
          >
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={(e) => handleNav(e, l.href)}
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "#8b949e", textDecoration: "none" }}
              >{l.label}</a>
            ))}
            <a href="#pricing" onClick={(e) => handleNav(e, "#pricing")} style={{
              padding: "10px 18px", borderRadius: 8, textAlign: "center",
              background: "#00ff88", color: "#000",
              fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, textDecoration: "none",
            }}>Get API key →</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .hide-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
