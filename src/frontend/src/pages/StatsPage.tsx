import { formatTime } from "@/lib/formatTime";
import { useProgressStore } from "@/stores/progressStore";
import { useStatsStore } from "@/stores/statsStore";
import type { Difficulty, GameMode } from "@/types/game";
import { MODES } from "@/types/game";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart2,
  Clock,
  Flame,
  Lock,
  Target,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];
const ALL_MODES: GameMode[] = ["mini", "mid", "classic"];

const DIFF_META: Record<Difficulty, { label: string; color: string }> = {
  easy: { label: "Easy", color: "#06D6A0" },
  medium: { label: "Medium", color: "#FFD166" },
  hard: { label: "Hard", color: "#FF3B5C" },
};

const MODE_META: Record<
  GameMode,
  { label: string; gridLabel: string; accent: string }
> = {
  mini: { label: "Mini", gridLabel: "3×3", accent: "#4361EE" },
  mid: { label: "Mid", gridLabel: "6×6", accent: "#06D6A0" },
  classic: { label: "Classic", gridLabel: "9×9", accent: "#FF8C42" },
};

function StatCard({
  icon,
  label,
  value,
  accentColor,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accentColor: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl p-4 flex flex-col gap-1"
      style={{
        background: `${accentColor}10`,
        border: `1px solid ${accentColor}25`,
      }}
    >
      <div
        className="flex items-center gap-1.5 mb-1"
        style={{ color: accentColor }}
      >
        {icon}
        <span className="text-[10px] uppercase tracking-widest font-semibold opacity-80">
          {label}
        </span>
      </div>
      <span
        className="text-3xl font-bold font-display leading-none"
        style={{ color: accentColor }}
      >
        {value}
      </span>
    </motion.div>
  );
}

export default function StatsPage() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<GameMode>("mini");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const { currentStreak, bestStreak, modeStats, reset } = useStatsStore();

  const { isModeUnlocked, getModeLevelsCompleted } = useProgressStore();

  const ms = modeStats[selectedMode];
  const modeUnlocked = isModeUnlocked(selectedMode);
  const levelsCompleted = getModeLevelsCompleted(selectedMode);
  const totalModeLevels = MODES[selectedMode].levelsTotal;
  const progressPct = Math.round((levelsCompleted / totalModeLevels) * 100);

  const modeWinRate =
    ms.totalGames > 0 ? Math.round((ms.wins / ms.totalGames) * 100) : 0;
  const modeAccuracy =
    ms.totalGames > 0 && ms.wins > 0
      ? Math.max(
          0,
          Math.round(100 - (ms.totalMistakes / Math.max(ms.wins, 1)) * 10),
        )
      : null;

  // Average time across all difficulty best times for this mode
  const validBestTimes = DIFFICULTIES.map((d) => ms.bestTimes[d]).filter(
    (t): t is number => t !== null,
  );
  const avgTime =
    validBestTimes.length > 0
      ? Math.round(
          validBestTimes.reduce((a, b) => a + b, 0) / validBestTimes.length,
        )
      : null;

  const hasAnyGames = ALL_MODES.some((m) => modeStats[m].totalGames > 0);

  return (
    <div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] overflow-y-auto scrollbar-hide"
      data-ocid="stats.page"
    >
      {/* Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 35% at 50% 5%, rgba(67,97,238,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 px-5 pt-14 pb-5">
        <motion.button
          type="button"
          data-ocid="stats.back_button"
          onClick={() => navigate({ to: "/home" })}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-4 h-4" />
        </motion.button>
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <h1 className="text-2xl font-display font-bold text-white leading-none">
            Stats
          </h1>
          <p className="text-xs text-white/40 mt-0.5">Your gameplay history</p>
        </motion.div>
      </div>

      {/* Mode tabs */}
      <div className="relative z-10 px-5 pb-5">
        <div
          className="flex rounded-2xl p-1 gap-1"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {ALL_MODES.map((mode) => {
            const unlocked = isModeUnlocked(mode);
            const meta = MODE_META[mode];
            const isActive = selectedMode === mode;
            return (
              <button
                key={mode}
                type="button"
                data-ocid={`stats.mode_tab.${mode}`}
                onClick={() => setSelectedMode(mode)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
                style={{
                  background: isActive ? `${meta.accent}22` : "transparent",
                  border: isActive
                    ? `1px solid ${meta.accent}40`
                    : "1px solid transparent",
                  color: isActive
                    ? meta.accent
                    : unlocked
                      ? "#ffffff60"
                      : "#ffffff30",
                }}
              >
                {!unlocked && <Lock className="w-3 h-3 flex-shrink-0" />}
                <span>{meta.label}</span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{
                    background: isActive
                      ? `${meta.accent}25`
                      : "rgba(255,255,255,0.06)",
                    color: isActive ? meta.accent : "#ffffff40",
                  }}
                >
                  {meta.gridLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex-1 px-5 pb-10 space-y-4">
        {!hasAnyGames ? (
          /* ── Empty state ── */
          <motion.div
            data-ocid="stats.empty_state"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center mt-16 gap-5 text-center"
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: "#4361EE15", border: "1px solid #4361EE30" }}
            >
              <BarChart2 size={40} style={{ color: "#4361EE" }} />
            </div>
            <div>
              <p className="text-xl font-semibold font-display text-white">
                No games played yet
              </p>
              <p className="text-sm text-white/40 mt-1 max-w-xs">
                Complete a puzzle to start tracking your stats and streaks.
              </p>
            </div>
            <motion.button
              type="button"
              data-ocid="stats.play_now_button"
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate({ to: "/level-select" })}
              className="px-7 py-3 rounded-xl font-semibold text-sm transition-colors"
              style={{ background: "#4361EE", color: "#fff" }}
            >
              Play Now
            </motion.button>
          </motion.div>
        ) : !modeUnlocked ? (
          /* ── Mode locked state ── */
          <motion.div
            key={`locked-${selectedMode}`}
            data-ocid={`stats.mode_locked.${selectedMode}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center mt-16 gap-5 text-center"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: `${MODE_META[selectedMode].accent}12`,
                border: `1px solid ${MODE_META[selectedMode].accent}25`,
              }}
            >
              <Lock
                size={32}
                style={{ color: MODE_META[selectedMode].accent }}
              />
            </div>
            <div>
              <p className="text-lg font-semibold font-display text-white">
                {MODE_META[selectedMode].label}{" "}
                {MODE_META[selectedMode].gridLabel} Locked
              </p>
              <p className="text-sm text-white/40 mt-1 max-w-xs">
                {selectedMode === "mid"
                  ? "Complete all 30 Mini 3×3 levels to unlock this mode."
                  : "Complete all 30 Mid 6×6 levels to unlock this mode."}
              </p>
            </div>
            {/* Progress toward unlock */}
            {(() => {
              const prevMode: GameMode =
                selectedMode === "mid" ? "mini" : "mid";
              const prevCompleted = getModeLevelsCompleted(prevMode);
              const prevPct = Math.round((prevCompleted / 30) * 100);
              return (
                <div className="w-full max-w-xs">
                  <div className="flex justify-between text-xs text-white/40 mb-2">
                    <span>{MODE_META[prevMode].label} progress</span>
                    <span>{prevCompleted}/30</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${prevPct}%` }}
                      transition={{
                        delay: 0.4,
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${MODE_META[prevMode].accent}, ${MODE_META[prevMode].accent}88)`,
                      }}
                    />
                  </div>
                </div>
              );
            })()}
          </motion.div>
        ) : (
          /* ── Mode stats ── */
          <motion.div
            key={selectedMode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {/* Progress bar */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: `${MODE_META[selectedMode].accent}0e`,
                border: `1px solid ${MODE_META[selectedMode].accent}25`,
              }}
              data-ocid={`stats.mode_progress.${selectedMode}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50 uppercase tracking-widest font-medium">
                  {MODE_META[selectedMode].label} Progress
                </span>
                <span
                  className="text-sm font-bold font-display"
                  style={{ color: MODE_META[selectedMode].accent }}
                >
                  {levelsCompleted}/{totalModeLevels}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{
                    delay: 0.3,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${MODE_META[selectedMode].accent}, ${MODE_META[selectedMode].accent}88)`,
                  }}
                />
              </div>
              <p className="text-[11px] text-white/30 mt-2">
                {progressPct}% complete
              </p>
            </div>

            {/* Games / Wins / Win Rate */}
            <div
              className="grid grid-cols-3 gap-3"
              data-ocid={`stats.overview.${selectedMode}`}
            >
              <StatCard
                icon={<Target size={13} />}
                label="Games"
                value={ms.totalGames}
                accentColor="#4361EE"
                delay={0.05}
              />
              <StatCard
                icon={<Trophy size={13} />}
                label="Wins"
                value={ms.wins}
                accentColor="#06D6A0"
                delay={0.1}
              />
              <StatCard
                icon={<Flame size={13} />}
                label="Win Rate"
                value={`${modeWinRate}%`}
                accentColor={MODE_META[selectedMode].accent}
                delay={0.15}
              />
            </div>

            {/* Best times per difficulty */}
            <motion.div
              data-ocid={`stats.best_times.${selectedMode}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.18,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl p-5"
              style={{ background: "#ffffff06", border: "1px solid #ffffff10" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock
                  size={13}
                  style={{ color: MODE_META[selectedMode].accent }}
                />
                <span className="text-xs text-white/50 uppercase tracking-widest font-medium">
                  Best Times
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {DIFFICULTIES.map((diff) => {
                  const best = ms.bestTimes[diff];
                  return (
                    <div
                      key={diff}
                      className="flex flex-col items-center gap-1.5 rounded-xl py-3 px-2"
                      style={{
                        background: `${DIFF_META[diff].color}10`,
                        border: `1px solid ${DIFF_META[diff].color}25`,
                      }}
                    >
                      <span
                        className="text-[10px] uppercase tracking-wider font-semibold"
                        style={{ color: DIFF_META[diff].color }}
                      >
                        {DIFF_META[diff].label}
                      </span>
                      <span
                        className="text-base font-bold font-mono"
                        style={{
                          color:
                            best !== null ? DIFF_META[diff].color : "#ffffff25",
                        }}
                      >
                        {best !== null ? formatTime(best) : "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Avg time + Accuracy + Mistakes */}
            <motion.div
              data-ocid={`stats.details.${selectedMode}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.23,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl p-5 space-y-3"
              style={{ background: "#ffffff06", border: "1px solid #ffffff10" }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-white/40" />
                  <span className="text-sm text-white/50">Avg. Time</span>
                </div>
                <span className="text-base font-bold font-mono text-white">
                  {avgTime !== null ? formatTime(avgTime) : "—"}
                </span>
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target size={14} className="text-white/40" />
                  <span className="text-sm text-white/50">Accuracy</span>
                </div>
                <span
                  className="text-base font-bold font-display"
                  style={{
                    color: modeAccuracy !== null ? "#06D6A0" : "#ffffff40",
                  }}
                >
                  {modeAccuracy !== null ? `${modeAccuracy}%` : "—"}
                </span>
              </div>
              <div className="h-px bg-white/[0.06]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart2 size={14} className="text-white/40" />
                  <span className="text-sm text-white/50">Total Mistakes</span>
                </div>
                <span
                  className="text-base font-bold font-display"
                  style={{
                    color: ms.totalMistakes > 0 ? "#FF3B5C" : "#ffffff40",
                  }}
                >
                  {ms.totalMistakes}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ── Daily streak (global) — always shown when there are games ── */}
        {hasAnyGames && (
          <motion.div
            data-ocid="stats.streak_card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl p-5 flex items-center justify-between"
            style={{
              background: "linear-gradient(135deg, #1a1040 0%, #0d1535 100%)",
              border: "1px solid #4361EE35",
            }}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Flame size={13} style={{ color: "#FFD166" }} />
                <span className="text-[10px] uppercase tracking-widest font-semibold text-white/40">
                  Daily Streak
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold font-display text-white leading-none">
                  {currentStreak}
                </span>
                <span className="text-2xl mb-0.5">🔥</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 mb-1">
                <Trophy size={13} style={{ color: "#FFD166" }} />
                <span className="text-[10px] uppercase tracking-widest font-semibold text-white/40">
                  Best Streak
                </span>
              </div>
              <span
                className="text-4xl font-bold font-display leading-none"
                style={{ color: "#FFD166" }}
              >
                {bestStreak}
              </span>
            </div>
          </motion.div>
        )}

        {/* Reset */}
        {hasAnyGames && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-2"
          >
            {showResetConfirm ? (
              <div
                className="rounded-2xl p-5 space-y-4"
                style={{
                  background: "rgba(255,59,92,0.08)",
                  border: "1px solid rgba(255,59,92,0.2)",
                }}
                data-ocid="stats.reset_confirm_dialog"
              >
                <p className="text-sm text-white font-semibold">
                  Reset all stats?
                </p>
                <p className="text-xs text-white/40">
                  This will permanently erase all your game history and streaks.
                  This cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    data-ocid="stats.reset_cancel_button"
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/60 transition-colors"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    data-ocid="stats.reset_confirm_button"
                    onClick={() => {
                      reset();
                      setShowResetConfirm(false);
                    }}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-colors"
                    style={{
                      background: "rgba(255,59,92,0.2)",
                      color: "#FF3B5C",
                      border: "1px solid rgba(255,59,92,0.3)",
                    }}
                  >
                    Reset Stats
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                data-ocid="stats.reset_button"
                onClick={() => setShowResetConfirm(true)}
                className="w-full py-3 rounded-2xl text-sm font-semibold transition-colors"
                style={{
                  background: "rgba(255,59,92,0.07)",
                  color: "#FF3B5C80",
                  border: "1px solid rgba(255,59,92,0.12)",
                }}
              >
                Reset Stats
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
