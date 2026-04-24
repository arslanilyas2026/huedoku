import { formatTime } from "@/lib/formatTime";
import { HAPTIC_GAMEOVER, haptic } from "@/lib/haptics";
import { getCellsForMode } from "@/lib/sudoku";
import { useGameStore } from "@/stores/gameStore";
import { useNavigate } from "@tanstack/react-router";
import { Frown, Home, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function GameOverPage() {
  const navigate = useNavigate();
  const {
    difficulty,
    elapsed,
    mistakes,
    grid,
    mode,
    level,
    source,
    resetGame,
    startGame,
  } = useGameStore();

  // Fire game over haptic once on mount
  // biome-ignore lint/correctness/useExhaustiveDependencies: run-once mount effect
  useEffect(() => {
    haptic(HAPTIC_GAMEOVER);
  }, []);

  const totalCells = getCellsForMode(mode);
  const filledCells = grid.filter((c) => c !== null).length;
  const progressPct = Math.round((filledCells / totalCells) * 100);

  function handleTryAgain() {
    resetGame();
    startGame(mode, difficulty, level, source);
    navigate({ to: "/game" });
  }

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center bg-[#0A0A1A] px-6 text-center relative overflow-hidden"
      data-ocid="gameover.page"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, #FF3B5C18 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 max-w-sm w-full"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 22,
          duration: 0.55,
        }}
      >
        {/* Frown icon with shake + pulse */}
        <motion.div
          className="w-28 h-28 rounded-full flex items-center justify-center"
          style={{ background: "#FF3B5C12", border: "2px solid #FF3B5C35" }}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.12, 1] }}
          transition={{ duration: 0.55, times: [0, 0.65, 1] }}
        >
          <motion.div
            animate={{
              rotate: [0, -14, 14, -8, 8, -4, 0],
              scale: [1, 1.05, 1.05, 1.02, 1.02, 1, 1],
            }}
            transition={{ delay: 0.6, duration: 0.55 }}
          >
            <Frown
              size={52}
              strokeWidth={1.8}
              style={{
                color: "#FF3B5C",
                filter: "drop-shadow(0 0 12px #FF3B5C80)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1
            className="text-4xl font-display font-bold"
            style={{ color: "#FF3B5C", textShadow: "0 0 30px #FF3B5C60" }}
          >
            Game Over
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm capitalize tracking-wide">
            Too many mistakes · {difficulty} Level {level}
          </p>
        </motion.div>

        {/* Progress indicator */}
        <motion.div
          className="w-full rounded-2xl py-4 px-5"
          style={{ background: "#ffffff07", border: "1px solid #ffffff10" }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
          data-ocid="gameover.progress_card"
        >
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="text-xs font-semibold text-foreground">
              {filledCells} / {totalCells} cells
            </span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "#ffffff12" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #FF3B5C, #FF8C42)" }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-right">
            {progressPct}% complete
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="w-full grid grid-cols-2 gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          data-ocid="gameover.stats_row"
        >
          {[
            { label: "Time Survived", value: formatTime(elapsed) },
            { label: "Mistakes Made", value: `${mistakes}/3` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl py-4 px-3 flex flex-col items-center"
              style={{ background: "#ffffff08", border: "1px solid #ffffff12" }}
            >
              <span className="text-xl font-display font-bold text-foreground">
                {value}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Encouragement */}
        <motion.p
          className="text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          {progressPct >= 70
            ? "So close! Give it another shot 💪"
            : progressPct >= 40
              ? "Keep practicing — you'll get there!"
              : "Everyone starts somewhere. Try again!"}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="w-full flex flex-col gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68 }}
        >
          <button
            type="button"
            data-ocid="gameover.try_again_button"
            onClick={handleTryAgain}
            className="w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95"
            style={{ background: "#FF3B5C", boxShadow: "0 0 28px #FF3B5C50" }}
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <button
            type="button"
            data-ocid="gameover.home_button"
            onClick={() => navigate({ to: "/home" })}
            className="w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20"
          >
            <Home size={15} />
            Go Home
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
