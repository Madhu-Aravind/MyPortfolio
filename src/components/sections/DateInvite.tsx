"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, CalendarHeart, CheckCircle, AlertCircle } from "lucide-react";

// Same Formspree endpoint already used in public/birthday.html
const FORMSPREE_URL = "https://formspree.io/f/mrpkevej";
const MAX_GROWTH = 10;

type Stage = "ask" | "pick" | "sending" | "done" | "error";

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function DateInvite() {
  const [stage, setStage] = useState<Stage>("ask");
  const [noOn, setNoOn] = useState(false); // "No" can toggle, but never counts as an answer
  const [growth, setGrowth] = useState(0);
  const [date, setDate] = useState("");

  const toggleNo = () => {
    setNoOn((v) => !v);
    setGrowth((g) => Math.min(g + 1, MAX_GROWTH)); // every toggle makes Yes bigger
  };

  const submit = async (picked: string) => {
    setDate(picked);
    setStage("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Date confirmed: ${picked}`,
          answer: "Yes",
          date: picked,
          message: `They said YES to a date on ${picked}.`,
        }),
      });
      setStage(res.ok ? "done" : "error");
    } catch {
      setStage("error");
    }
  };

  const formatted = date
    ? new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "";

  return (
    <section className="max-w-6xl mx-auto px-6 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-10 md:p-14 text-center relative overflow-hidden"
      >
        <div
          className="orb"
          style={{ width: "360px", height: "360px", background: "radial-gradient(circle,rgba(236,72,153,0.18),transparent)", bottom: "-120px", left: "50%", transform: "translateX(-50%)" }}
        />
        <div className="relative z-10">
          <div className="section-tag mx-auto w-fit">one small question</div>
          <h2
            className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] mb-8"
            style={{ fontFamily: "'Outfit',sans-serif", letterSpacing: "-0.02em" }}
          >
            Can we have a <span className="gradient-text">date?</span>
          </h2>

          <AnimatePresence mode="wait">
            {stage === "ask" && (
              <motion.div
                key="ask"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap items-center justify-center gap-4 min-h-[120px]"
              >
                <motion.button
                  layout
                  type="button"
                  onClick={() => setStage("pick")}
                  className="glow-btn inline-flex items-center gap-2 rounded-xl font-semibold"
                  style={{ fontSize: 14 + growth * 3, padding: `${12 + growth * 2}px ${24 + growth * 4}px` }}
                >
                  <Heart size={14 + growth * 2} fill="currentColor" /> Yes
                </motion.button>

                <motion.button
                  layout
                  type="button"
                  role="switch"
                  aria-checked={noOn}
                  onClick={toggleNo}
                  className="outline-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
                  style={noOn ? { borderColor: "var(--accent)", color: "var(--accent)", background: "rgba(99,102,241,0.08)" } : undefined}
                  animate={{ scale: Math.max(1 - growth * 0.04, 0.65) }}
                >
                  No
                </motion.button>
              </motion.div>
            )}

            {(stage === "pick" || stage === "sending" || stage === "error") && (
              <motion.div
                key="pick"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-sm mx-auto space-y-4"
              >
                <p className="text-[var(--text-secondary)] flex items-center justify-center gap-2">
                  <CalendarHeart size={16} className="text-[var(--accent)]" /> Yay! Pick a date that works for you
                </p>
                <input
                  type="date"
                  min={todayISO()}
                  value={date}
                  disabled={stage === "sending"}
                  onChange={(e) => e.target.value && submit(e.target.value)}
                  className="input-glass text-center"
                  style={{ colorScheme: "dark light" }}
                  aria-label="Choose a date"
                />
                {stage === "sending" && (
                  <p className="text-sm text-[var(--text-muted)] flex items-center justify-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full border border-[var(--accent)] border-t-transparent animate-spin" /> Confirming...
                  </p>
                )}
                {stage === "error" && (
                  <p className="flex items-center justify-center gap-2 text-sm" style={{ color: "#ef4444" }}>
                    <AlertCircle size={16} /> Couldn&apos;t send that. Pick the date again to retry.
                  </p>
                )}
              </motion.div>
            )}

            {stage === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto p-5 rounded-xl"
                style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", color: "#10b981" }}
              >
                <p className="flex items-center justify-center gap-2 font-semibold">
                  <CheckCircle size={18} /> Date confirmed!
                </p>
                <p className="text-sm mt-1">{formatted}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
