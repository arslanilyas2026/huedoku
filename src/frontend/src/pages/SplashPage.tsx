import { useDailyStore } from "@/stores/dailyStore";
import { useSettingsStore } from "@/stores/settingsStore";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect } from "react";
import { HueDokuLogo } from "../components/HueDokuLogo";

export default function SplashPage() {
  const navigate = useNavigate();
  const { load } = useSettingsStore();
  const { checkReset } = useDailyStore();

  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    load();
    checkReset();
    const timer = setTimeout(() => navigate({ to: "/home" }), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0A0A1A" }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      data-ocid="splash.page"
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(67,97,238,0.14) 0%, rgba(123,45,139,0.08) 45%, transparent 70%)",
        }}
      />

      {/* Outer ring decorations */}
      {[220, 320, 430].map((size, i) => (
        <motion.div
          // biome-ignore lint/suspicious/noArrayIndexKey: positional rings
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size,
            height: size,
            border: "1px solid rgba(255,255,255,0.04)",
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.12, duration: 1, ease: "easeOut" }}
        />
      ))}

      {/* Logo area — constrained so nothing overflows */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-3 px-6"
        style={{ maxWidth: "min(90vw, 360px)" }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.08,
          duration: 0.55,
          ease: [0.34, 1.56, 0.64, 1],
        }}
      >
        {/* HueDoku logo with animated colorful ring */}
        <HueDokuLogo fontSize="clamp(2rem, 10vw, 2.8rem)" animated={true} />

        {/* Subtitle */}
        <motion.p
          className="font-display font-semibold uppercase tracking-[0.22em] select-none text-center"
          style={{
            fontSize: "clamp(0.45rem, 2vw, 0.6rem)",
            color: "rgba(208, 196, 255, 0.45)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          COLOR SUDOKU PUZZLE
        </motion.p>
      </motion.div>

      {/* Tagline */}
      <motion.p
        className="relative z-10 font-display font-semibold uppercase tracking-[0.28em] text-sm select-none text-center"
        style={{ color: "rgba(208, 196, 255, 0.6)", marginTop: "1.5rem" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
      >
        Think in Color
      </motion.p>

      {/* Animated loader dots */}
      <motion.div
        className="absolute bottom-12 flex gap-2.5 items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.4 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: i === 1 ? 8 : 6,
              height: i === 1 ? 8 : 6,
              backgroundColor: "rgba(208, 196, 255, 0.35)",
            }}
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8] }}
            transition={{
              duration: 1.3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.22,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
