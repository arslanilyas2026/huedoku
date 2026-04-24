import {
  generate3x3Puzzle,
  generate6x6Puzzle,
  generatePuzzle,
} from "@/lib/sudoku";
import { useDailyStore } from "@/stores/dailyStore";
import { useGameStore } from "@/stores/gameStore";
import { useProgressStore } from "@/stores/progressStore";
import { useStatsStore } from "@/stores/statsStore";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  Clock,
  Flame,
  Grid2x2,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import type { GeneratedPuzzle } from "../lib/sudoku";
import type { Difficulty, GameMode } from "../types/game";
import { CLUES_PER_LEVEL } from "../types/game";

// ─── PKT (UTC+5) time utilities ───────────────────────────────────────────────

/** Returns current ms shifted to PKT timezone */
function nowPKTMs(): number {
  return Date.now() + 5 * 60 * 60 * 1000;
}

/** "YYYY-MM-DD" for today in PKT — new day starts at 5:00 AM PKT */
function getPKTDaySeed(): string {
  const pktMs = nowPKTMs();
  const pkt = new Date(pktMs);
  const hours = pkt.getUTCHours();
  // Before 5 AM PKT → still "yesterday"
  if (hours < 5) {
    const prev = new Date(pktMs - 86400 * 1000);
    const y = prev.getUTCFullYear();
    const m = String(prev.getUTCMonth() + 1).padStart(2, "0");
    const d = String(prev.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  const y = pkt.getUTCFullYear();
  const mo = String(pkt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(pkt.getUTCDate()).padStart(2, "0");
  return `${y}-${mo}-${d}`;
}

/** Seconds until next 5:00 AM PKT */
function getSecondsUntilNext5AMPKT(): number {
  const pktMs = nowPKTMs();
  const pkt = new Date(pktMs);
  const next5AM = new Date(pktMs);
  next5AM.setUTCHours(5, 0, 0, 0);
  if (pkt.getUTCHours() >= 5) {
    next5AM.setUTCDate(next5AM.getUTCDate() + 1);
  }
  // Convert back to real UTC ms
  const next5AMRealMs = next5AM.getTime() - 5 * 60 * 60 * 1000;
  return Math.max(0, Math.floor((next5AMRealMs - Date.now()) / 1000));
}

/**
 * Monthly window cycle system:
 * - Day 1–10  of calendar month → ACTIVE (Window 1), cycleDay = day-of-month (1–10)
 * - Day 11–20 of calendar month → GAP, countdown to day 21 at 5AM PKT
 * - Day 21–30 of calendar month → ACTIVE (Window 2), cycleDay = day-of-month - 20 (1–10)
 * - Day 31+   of calendar month → GAP, countdown to day 1 of next month at 5AM PKT
 *
 * "Current day" uses PKT calendar day with 5AM PKT as the daily reset boundary.
 */
interface CycleInfo {
  phase: "active" | "gap";
  cycleDay: number; // 1-10 (only when active; 0 during gap)
  secondsUntilNext: number; // until next 5AM PKT (active) or until next active window (gap)
}

/** Returns seconds from now until a specific PKT calendar day (dayOfMonth) of targetMonth/targetYear at 5AM PKT */
function secondsUntilPKTDay(
  targetYear: number,
  targetMonth: number, // 1-indexed
  targetDayOfMonth: number,
): number {
  // 5AM PKT = 0AM UTC (UTC+5, so 5AM PKT - 5h = midnight UTC)
  const targetUTCMs = Date.UTC(
    targetYear,
    targetMonth - 1,
    targetDayOfMonth,
    0, // 0h UTC = 5AM PKT
    0,
    0,
    0,
  );
  return Math.max(0, Math.floor((targetUTCMs - Date.now()) / 1000));
}

function getCycleInfo(daySeed: string): CycleInfo {
  const [year, month, dayStr] = daySeed.split("-").map(Number);
  const dom = dayStr; // day-of-month in PKT

  // ACTIVE Window 1: days 1–10
  if (dom >= 1 && dom <= 10) {
    return {
      phase: "active",
      cycleDay: dom,
      secondsUntilNext: getSecondsUntilNext5AMPKT(),
    };
  }

  // GAP: days 11–20 → count down to day 21 at 5AM PKT (same month)
  if (dom >= 11 && dom <= 20) {
    return {
      phase: "gap",
      cycleDay: 0,
      secondsUntilNext: secondsUntilPKTDay(year, month, 21),
    };
  }

  // ACTIVE Window 2: days 21–30
  if (dom >= 21 && dom <= 30) {
    return {
      phase: "active",
      cycleDay: dom - 20,
      secondsUntilNext: getSecondsUntilNext5AMPKT(),
    };
  }

  // GAP: day 31+ → count down to day 1 of next month at 5AM PKT
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  return {
    phase: "gap",
    cycleDay: 0,
    secondsUntilNext: secondsUntilPKTDay(nextYear, nextMonth, 1),
  };
}

function formatDate(seed: string): string {
  const [year, month, day] = seed.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getHighestUnlockedMode(unlockedModes: GameMode[]): GameMode {
  if (unlockedModes.includes("classic")) return "classic";
  if (unlockedModes.includes("mid")) return "mid";
  return "mini";
}

const GRID_LABEL: Record<GameMode, string> = {
  mini: "3×3",
  mid: "6×6",
  classic: "9×9",
};

// ─── Puzzle definitions ───────────────────────────────────────────────────────

interface DailyPuzzleDef {
  num: number;
  difficulty: Difficulty;
  label: string;
  diffColor: string;
  diffBg: string;
  estimatedTime: string;
}

const PUZZLE_DEFS: DailyPuzzleDef[] = [
  {
    num: 1,
    difficulty: "easy",
    label: "Easy",
    diffColor: "#06D6A0",
    diffBg: "rgba(6,214,160,0.12)",
    estimatedTime: "~5 min",
  },
  {
    num: 2,
    difficulty: "medium",
    label: "Medium",
    diffColor: "#FFD166",
    diffBg: "rgba(255,209,102,0.12)",
    estimatedTime: "~10 min",
  },
  {
    num: 3,
    difficulty: "hard",
    label: "Hard",
    diffColor: "#FF3B5C",
    diffBg: "rgba(255,59,92,0.12)",
    estimatedTime: "~15 min",
  },
];

// ─── Gap Screen component ─────────────────────────────────────────────────────

function GapScreen({
  countdown,
  onPlayRegular,
}: {
  countdown: number;
  onPlayRegular: () => void;
}) {
  const days = Math.floor(countdown / 86400);
  const hours = Math.floor((countdown % 86400) / 3600);
  const minutes = Math.floor((countdown % 3600) / 60);
  const secs = countdown % 60;

  return (
    <motion.div
      className="flex flex-col items-center gap-6 py-10 px-2"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      data-ocid="daily.gap_screen"
    >
      {/* Icon */}
      <motion.div
        className="w-20 h-20 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(255,209,102,0.08)",
          border: "1px solid rgba(255,209,102,0.2)",
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Calendar className="w-9 h-9" style={{ color: "#FFD166" }} />
      </motion.div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-xl font-display font-bold text-white mb-1">
          Next Daily Challenge
        </h2>
        <p className="text-xs text-white/40 tracking-wide">
          Starts at 5:00 AM PKT
        </p>
      </div>

      {/* Countdown grid */}
      <div
        className="w-full rounded-2xl p-5"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="grid grid-cols-4 gap-2">
          {[
            { val: days, label: "Days" },
            { val: hours, label: "Hours" },
            { val: minutes, label: "Min" },
            { val: secs, label: "Sec" },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className="w-full py-2 rounded-xl text-center"
                style={{
                  background: "rgba(255,209,102,0.1)",
                  border: "1px solid rgba(255,209,102,0.2)",
                }}
              >
                <span
                  className="font-display font-black text-2xl"
                  style={{ color: "#FFD166" }}
                >
                  {String(val).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[10px] text-white/35 font-semibold uppercase tracking-wider">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Play regular levels */}
      <motion.button
        type="button"
        data-ocid="daily.play_regular_button"
        onClick={onPlayRegular}
        className="w-full py-3.5 rounded-2xl font-bold text-sm font-display flex items-center justify-center gap-2 text-white"
        style={{
          background:
            "linear-gradient(135deg, rgba(67,97,238,0.4) 0%, rgba(123,45,139,0.3) 100%)",
          border: "1px solid rgba(67,97,238,0.4)",
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <Grid2x2 className="w-4 h-4" />
        Play Regular Levels
      </motion.button>

      {/* Motivational text */}
      <p className="text-center text-xs text-white/30 leading-relaxed px-4">
        Stay sharp! Practice regular levels while you wait for the next
        challenge.
      </p>
    </motion.div>
  );
}

// ─── DailyPage ────────────────────────────────────────────────────────────────

export default function DailyPage() {
  const navigate = useNavigate();
  const {
    checkReset,
    isPuzzleCompleted,
    markPuzzleCompleted,
    checkAndGrantWeeklyShield,
    clearShieldNotification,
    shieldJustUsed,
    streakProtectedCount,
    streakShields,
  } = useDailyStore();
  const { unlockedModes } = useProgressStore();
  const { currentStreak } = useStatsStore();

  const today = getPKTDaySeed();
  const formattedDate = formatDate(today);
  const cycleInfo = useMemo(() => getCycleInfo(today), [today]);

  const [countdown, setCountdown] = useState(cycleInfo.secondsUntilNext);
  // Shield notification banner state
  const [shieldBannerMsg, setShieldBannerMsg] = useState<string | null>(null);

  const activeMode = getHighestUnlockedMode(unlockedModes);

  useEffect(() => {
    checkReset();
    checkAndGrantWeeklyShield();
  }, [checkReset, checkAndGrantWeeklyShield]);

  // Show shield notification if shield was just consumed
  useEffect(() => {
    if (shieldJustUsed && streakProtectedCount > 0) {
      setShieldBannerMsg(
        `🛡️ Streak Shield used! Your ${streakProtectedCount} day streak is safe.`,
      );
      clearShieldNotification();
      const timer = setTimeout(() => setShieldBannerMsg(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [shieldJustUsed, streakProtectedCount, clearShieldNotification]);

  // Live countdown ticker (recalculates every second)
  useEffect(() => {
    const id = setInterval(() => {
      const info = getCycleInfo(getPKTDaySeed());
      setCountdown(info.secondsUntilNext);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Generate puzzles using cycleDay as seed — ensures global consistency
  // biome-ignore lint/correctness/useExhaustiveDependencies: today is intentionally included for date-based regeneration
  const puzzles = useMemo(() => {
    if (cycleInfo.phase !== "active") return [];
    return PUZZLE_DEFS.map((def) => {
      try {
        const seed = `huedoku-cycle-${cycleInfo.cycleDay}-puzzle-${def.num}`;
        const clueCount = CLUES_PER_LEVEL(activeMode, def.difficulty, def.num);
        let puzzle: GeneratedPuzzle;
        if (activeMode === "mini") {
          puzzle = generate3x3Puzzle(seed, clueCount);
        } else if (activeMode === "mid") {
          puzzle = generate6x6Puzzle(seed, clueCount);
        } else {
          puzzle = generatePuzzle(def.difficulty, seed);
        }
        return { ...def, mode: activeMode, puzzle };
      } catch {
        const fallbackSeed = `huedoku-fallback-${cycleInfo.cycleDay}-${def.num}`;
        const puzzle =
          activeMode === "mini"
            ? generate3x3Puzzle(fallbackSeed, 6)
            : activeMode === "mid"
              ? generate6x6Puzzle(fallbackSeed, 20)
              : generatePuzzle(def.difficulty, fallbackSeed);
        return { ...def, mode: activeMode, puzzle };
      }
    });
  }, [today, activeMode, cycleInfo.cycleDay, cycleInfo.phase]);

  const allCompleted =
    cycleInfo.phase === "active" &&
    puzzles.length === 3 &&
    puzzles.every((p) => isPuzzleCompleted(today, p.num));

  // Mark completion when returning from a completed daily game
  useEffect(() => {
    const returnedDate = sessionStorage.getItem("hue9-daily-completed-date");
    const returnedNum = sessionStorage.getItem("hue9-daily-completed-num");
    if (returnedDate === today && returnedNum) {
      markPuzzleCompleted(today, Number(returnedNum));
      sessionStorage.removeItem("hue9-daily-completed-date");
      sessionStorage.removeItem("hue9-daily-completed-num");
    }
  }, [today, markPuzzleCompleted]);

  function handlePlay(puzzleNum: number) {
    const entry = puzzles.find((p) => p.num === puzzleNum);
    if (!entry?.puzzle) return;

    useGameStore.setState((prev) => ({
      ...prev,
      mode: entry.mode,
      grid: entry.puzzle.grid,
      solution: entry.puzzle.solution,
      clues: entry.puzzle.clues,
      difficulty: entry.difficulty,
      level: puzzleNum,
      source: "daily",
      isActive: true,
      isDaily: true,
      isPaused: false,
      isComplete: false,
      isGameOver: false,
      mistakes: 0,
      elapsed: 0,
      hintsRemaining: 3,
      selectedCell: null,
      selectedColor: null,
    }));

    sessionStorage.setItem("hue9-current-daily-num", String(puzzleNum));
    sessionStorage.setItem("hue9-current-daily-date", today);

    navigate({ to: "/game" });
  }

  return (
    <div
      className="relative min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-12 overflow-hidden"
      data-ocid="daily.page"
    >
      {/* ── Shield notification banner ── */}
      {shieldBannerMsg && (
        <motion.div
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-5 pt-safe"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          data-ocid="daily.shield_banner"
        >
          <div
            className="w-full max-w-sm mt-3 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-lg"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,180,0,0.95) 0%, rgba(255,140,0,0.95) 100%)",
              border: "1px solid rgba(255,200,50,0.5)",
            }}
          >
            <span className="text-xl flex-shrink-0">🛡️</span>
            <p className="text-sm font-semibold text-[#0A0A1A] leading-snug">
              {shieldBannerMsg}
            </p>
          </div>
        </motion.div>
      )}
      {/* Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 35% at 50% 5%, rgba(255,209,102,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-4 pt-14 pb-3">
        <motion.button
          type="button"
          data-ocid="daily.back_button"
          onClick={() => navigate({ to: "/home" })}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-4 h-4" />
        </motion.button>
        <div>
          <motion.h1
            className="text-2xl font-display font-bold text-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
          >
            Daily Challenge
          </motion.h1>
          <motion.p
            className="text-xs text-white/40 mt-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {formattedDate}
          </motion.p>
        </div>
        {/* Phase badge — only shown during active phase */}
        {cycleInfo.phase === "active" && (
          <motion.div
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold flex-shrink-0"
            style={{
              background: "rgba(255,209,102,0.1)",
              border: "1px solid rgba(255,209,102,0.25)",
              color: "#FFD166",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
          >
            {`Day ${cycleInfo.cycleDay}/10`}
          </motion.div>
        )}
      </div>

      {/* ── GAP PERIOD SCREEN ── */}
      {cycleInfo.phase === "gap" && (
        <div className="relative z-10 flex-1 flex flex-col">
          <GapScreen
            countdown={countdown}
            onPlayRegular={() => navigate({ to: "/home" })}
          />
        </div>
      )}

      {/* ── ACTIVE CYCLE SCREEN ── */}
      {cycleInfo.phase === "active" && (
        <>
          {/* Subtitle row */}
          <motion.div
            className="relative z-10 flex items-center justify-between mb-3"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
          >
            <p className="text-xs text-white/35">
              3 puzzles · Resets at 5:00 AM PKT
            </p>
            {currentStreak > 0 && (
              <div className="flex flex-col items-end gap-1">
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,140,66,0.18) 0%, rgba(255,59,92,0.12) 100%)",
                    border: "1px solid rgba(255,140,66,0.3)",
                  }}
                >
                  <Flame className="w-3.5 h-3.5" style={{ color: "#FF8C42" }} />
                  <span
                    className="text-xs font-semibold font-display"
                    style={{ color: "#FF8C42" }}
                  >
                    {currentStreak} Day Streak
                  </span>
                </div>
                {/* Shield status */}
                <div className="flex flex-col items-end gap-0.5">
                  <span
                    className="text-[11px] font-semibold font-display"
                    style={{
                      color:
                        streakShields >= 1
                          ? "#4ade80"
                          : "rgba(255,255,255,0.35)",
                    }}
                    data-ocid="daily.shield_status"
                  >
                    {streakShields >= 1
                      ? "🛡️ Streak Shield: Available"
                      : "🛡️ Streak Shield: Used this week"}
                  </span>
                  <span className="text-[10px] text-white/30">
                    Renews every Monday
                  </span>
                </div>
              </div>
            )}
          </motion.div>

          {/* All done banner */}
          {allCompleted && (
            <motion.div
              className="relative z-10 rounded-2xl p-4 mb-5 flex items-center gap-3"
              style={{
                background:
                  "linear-gradient(135deg, rgba(6,214,160,0.12) 0%, rgba(17,138,178,0.08) 100%)",
                border: "1px solid rgba(6,214,160,0.25)",
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: "spring", bounce: 0.4 }}
              data-ocid="daily.all_done_banner"
            >
              <CheckCircle
                className="w-5 h-5 flex-shrink-0"
                style={{ color: "#06D6A0" }}
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  All Done Today! 🎉
                </p>
                <p className="text-xs text-white/40 mt-0.5">
                  Next challenge in {formatCountdown(countdown)}
                </p>
              </div>
            </motion.div>
          )}

          {/* Puzzle cards */}
          <div className="relative z-10 flex flex-col gap-3">
            {puzzles.map((def, idx) => {
              const completed = isPuzzleCompleted(today, def.num);
              return (
                <motion.div
                  key={def.num}
                  data-ocid={`daily.puzzle_card.${def.num}`}
                  className="relative rounded-2xl p-4 overflow-hidden"
                  style={{
                    background: completed
                      ? "rgba(6,214,160,0.05)"
                      : "rgba(255,255,255,0.04)",
                    border: completed
                      ? "1px solid rgba(6,214,160,0.3)"
                      : "1px solid rgba(255,255,255,0.09)",
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.12 + idx * 0.08,
                    type: "spring",
                    bounce: 0.3,
                  }}
                >
                  {/* Completed overlay badge */}
                  {completed && (
                    <div
                      className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={{
                        color: "#06D6A0",
                        background: "rgba(6,214,160,0.15)",
                        border: "1px solid rgba(6,214,160,0.3)",
                      }}
                    >
                      <CheckCircle className="w-3 h-3" />
                      Completed
                    </div>
                  )}

                  <div className="flex items-center gap-4">
                    {/* Puzzle number badge */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-center"
                      style={{
                        background: completed
                          ? "rgba(6,214,160,0.12)"
                          : def.diffBg,
                        border: `1px solid ${completed ? "rgba(6,214,160,0.25)" : `${def.diffColor}30`}`,
                      }}
                    >
                      <span
                        className="font-display font-black text-xs leading-tight"
                        style={{
                          color: completed ? "#06D6A0" : def.diffColor,
                        }}
                      >
                        #<br />
                        {def.num}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            color: def.diffColor,
                            background: def.diffBg,
                            border: `1px solid ${def.diffColor}25`,
                          }}
                        >
                          {def.label}
                        </span>
                        <span
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{
                            color: "#FFD166aa",
                            background: "rgba(255,209,102,0.08)",
                            border: "1px solid rgba(255,209,102,0.15)",
                          }}
                        >
                          {GRID_LABEL[activeMode]}
                        </span>
                      </div>
                      <p className="text-white font-display font-semibold text-sm">
                        Daily #{def.num}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-white/30" />
                        <span className="text-[11px] text-white/35">
                          {def.estimatedTime}
                        </span>
                      </div>
                    </div>

                    {/* Play / Replay button */}
                    <motion.button
                      type="button"
                      data-ocid={`daily.play_button.${def.num}`}
                      onClick={() => handlePlay(def.num)}
                      className="flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs font-display transition-all duration-150 active:scale-95"
                      style={
                        completed
                          ? {
                              background: "rgba(255,255,255,0.07)",
                              border: "1px solid rgba(255,255,255,0.15)",
                              color: "rgba(255,255,255,0.55)",
                            }
                          : {
                              background: `linear-gradient(135deg, ${def.diffColor}, ${def.diffColor}bb)`,
                              boxShadow: `0 0 16px ${def.diffColor}40`,
                              color: "#0A0A1A",
                            }
                      }
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {completed ? "Replay" : "Play"}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* How it works */}
          {!allCompleted && (
            <motion.div
              className="relative z-10 rounded-2xl p-5 mt-5"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-display font-semibold text-white/70 text-sm mb-3">
                How it works
              </h3>
              <ul className="flex flex-col gap-2">
                {[
                  `Day ${cycleInfo.cycleDay} of 10 — new puzzles at 5:00 AM PKT`,
                  "Everyone gets the same puzzles each day",
                  "Easy → Medium → Hard for increasing challenge",
                  `Today's puzzles use ${GRID_LABEL[activeMode]} grid (your highest unlocked mode)`,
                  "Complete all 3 to keep your daily streak alive",
                ].map((text, i) => (
                  <li
                    // biome-ignore lint/suspicious/noArrayIndexKey: static list
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-white/40 leading-relaxed"
                  >
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold"
                      style={{
                        background: "rgba(255,209,102,0.12)",
                        color: "#FFD166",
                      }}
                    >
                      {i + 1}
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <div className="flex-1" />
        </>
      )}
    </div>
  );
}
