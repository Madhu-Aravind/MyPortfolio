"use client";
import { motion } from "framer-motion";
import { ArrowRight, Gift, Heart, Sparkles } from "lucide-react";

/**
 * Bottom-of-home-page feature: a teaser card that opens the standalone
 * birthday-surprise experience (served from /public/birthday.html).
 */
export function BirthdaySurprise() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-12 relative overflow-hidden"
      >
        <div
          className="orb"
          style={{
            width: "420px",
            height: "420px",
            background: "radial-gradient(circle,rgba(244,114,182,0.18),transparent)",
            top: "-120px",
            right: "-80px",
          }}
        />
        <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="section-tag w-fit">
              <Sparkles size={12} /> little surprises
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] mb-4"
              style={{ fontFamily: "'Outfit',sans-serif", letterSpacing: "-0.02em" }}
            >
              A birthday surprise, <span className="gradient-text">built with code</span>
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              Beyond firmware and embedded systems, I like building small things that make people smile. This one is a
              mobile-first birthday experience: a passcode lock, a pastel envelope with a teddy and a bunny, a hug-able
              teddy bear, a candle you blow out, and rockets that write the name in stars.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/birthday.html"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
              >
                <Gift size={15} /> Open the surprise <ArrowRight size={15} />
              </a>
              <span className="text-xs text-[var(--text-muted)]">
                Demo passcode: <span className="font-mono text-[var(--accent)]">1234</span>
              </span>
            </div>
          </div>

          {/* mini phone preview of the passcode screen (pure CSS, no iframe) */}
          <div className="flex justify-center">
            <div
              className="relative w-[210px] rounded-[34px] p-3 shadow-2xl"
              style={{ background: "linear-gradient(160deg,#1f1b2e,#0b0a14)", border: "1px solid var(--bg-border)" }}
              aria-hidden="true"
            >
              <div
                className="rounded-[24px] px-4 pt-6 pb-5 text-center"
                style={{ background: "linear-gradient(180deg,#ffdced,#ffc4e1 55%,#ffaed6)" }}
              >
                <Heart size={34} className="mx-auto mb-2" style={{ color: "#ff3d93", fill: "#ff3d93" }} />
                <div className="text-[9px] font-bold tracking-[0.14em]" style={{ color: "#c2185b" }}>
                  ENTER PASSCODE
                </div>
                <div className="flex justify-center gap-1.5 my-2.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="w-6 h-6 rounded-md" style={{ background: "linear-gradient(180deg,#ff49a1,#ff1a85)" }} />
                  ))}
                </div>
                <div className="text-[8px] mb-3" style={{ color: "#a63a74" }}>
                  Something special is waiting for you
                </div>
                <div className="grid grid-cols-3 gap-1.5 justify-items-center">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "×"].map((k, i) => (
                    <span
                      key={i}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] italic"
                      style={{
                        visibility: k ? "visible" : "hidden",
                        color: "#c2185b",
                        background: "radial-gradient(circle at 35% 28%,#fff,#fff1f7 55%,#f8d0e2)",
                        boxShadow: "0 3px 6px rgba(194,24,91,0.2)",
                        fontFamily: "Georgia,serif",
                      }}
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
