import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DjEu5d0X.js";
import { b as generate3x3Puzzle, c as generate6x6Puzzle, d as generatePuzzle, u as useGameStore } from "./gameStore-DFhKiC1A.js";
import { u as useDailyStore } from "./dailyStore-DM49JzsS.js";
import { u as useProgressStore } from "./progressStore-CDU8czZ_.js";
import { u as useStatsStore } from "./statsStore-DUoRCuyN.js";
import { c as CLUES_PER_LEVEL } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-9sjQmw_1.js";
import { A as ArrowLeft } from "./arrow-left-BQSNP0R8.js";
import { F as Flame } from "./flame-BtaZmN5z.js";
import { c as createLucideIcon } from "./createLucideIcon-bq_6S0Iu.js";
import { C as Clock } from "./clock-fvgDWazv.js";
import { C as Calendar, G as Grid2x2 } from "./grid-2x2-IjQk6knE.js";
import "./sounds-XMHH0pp-.js";
import "./storage-De2iMBRC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
function nowPKTMs() {
  return Date.now() + 5 * 60 * 60 * 1e3;
}
function getPKTDaySeed() {
  const pktMs = nowPKTMs();
  const pkt = new Date(pktMs);
  const hours = pkt.getUTCHours();
  if (hours < 5) {
    const prev = new Date(pktMs - 86400 * 1e3);
    const y2 = prev.getUTCFullYear();
    const m = String(prev.getUTCMonth() + 1).padStart(2, "0");
    const d2 = String(prev.getUTCDate()).padStart(2, "0");
    return `${y2}-${m}-${d2}`;
  }
  const y = pkt.getUTCFullYear();
  const mo = String(pkt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(pkt.getUTCDate()).padStart(2, "0");
  return `${y}-${mo}-${d}`;
}
function getSecondsUntilNext5AMPKT() {
  const pktMs = nowPKTMs();
  const pkt = new Date(pktMs);
  const next5AM = new Date(pktMs);
  next5AM.setUTCHours(5, 0, 0, 0);
  if (pkt.getUTCHours() >= 5) {
    next5AM.setUTCDate(next5AM.getUTCDate() + 1);
  }
  const next5AMRealMs = next5AM.getTime() - 5 * 60 * 60 * 1e3;
  return Math.max(0, Math.floor((next5AMRealMs - Date.now()) / 1e3));
}
function getCycleInfo(daySeed) {
  const EPOCH_DATE = "2026-01-01";
  function seedToEpochDays(seed) {
    const [y1, m1, d1] = EPOCH_DATE.split("-").map(Number);
    const [y2, m2, d2] = seed.split("-").map(Number);
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((t2 - t1) / 864e5);
  }
  const CYCLE = 20;
  const dayIndex = seedToEpochDays(daySeed);
  const posInCycle = (dayIndex % CYCLE + CYCLE) % CYCLE;
  if (posInCycle < 10) {
    return {
      phase: "active",
      cycleDay: posInCycle + 1,
      secondsUntilNext: getSecondsUntilNext5AMPKT()
    };
  }
  const gapDaysPassed = posInCycle - 10;
  const gapDaysLeft = 10 - gapDaysPassed;
  const secondsUntilNext = (gapDaysLeft - 1) * 86400 + getSecondsUntilNext5AMPKT();
  return {
    phase: "gap",
    cycleDay: 0,
    secondsUntilNext
  };
}
function formatDate(seed) {
  const [year, month, day] = seed.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}
function formatCountdown(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function getHighestUnlockedMode(unlockedModes) {
  if (unlockedModes.includes("classic")) return "classic";
  if (unlockedModes.includes("mid")) return "mid";
  return "mini";
}
const GRID_LABEL = {
  mini: "3×3",
  mid: "6×6",
  classic: "9×9"
};
const PUZZLE_DEFS = [
  {
    num: 1,
    difficulty: "easy",
    label: "Easy",
    diffColor: "#06D6A0",
    diffBg: "rgba(6,214,160,0.12)",
    estimatedTime: "~5 min"
  },
  {
    num: 2,
    difficulty: "medium",
    label: "Medium",
    diffColor: "#FFD166",
    diffBg: "rgba(255,209,102,0.12)",
    estimatedTime: "~10 min"
  },
  {
    num: 3,
    difficulty: "hard",
    label: "Hard",
    diffColor: "#FF3B5C",
    diffBg: "rgba(255,59,92,0.12)",
    estimatedTime: "~15 min"
  }
];
function GapScreen({
  countdown,
  onPlayRegular
}) {
  const days = Math.floor(countdown / 86400);
  const hours = Math.floor(countdown % 86400 / 3600);
  const minutes = Math.floor(countdown % 3600 / 60);
  const secs = countdown % 60;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col items-center gap-6 py-10 px-2",
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: "easeOut" },
      "data-ocid": "daily.gap_screen",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "w-20 h-20 rounded-full flex items-center justify-center",
            style: {
              background: "rgba(255,209,102,0.08)",
              border: "1px solid rgba(255,209,102,0.2)"
            },
            animate: { scale: [1, 1.04, 1] },
            transition: {
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-9 h-9", style: { color: "#FFD166" } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-white mb-1", children: "Next Daily Challenge" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 tracking-wide", children: "Starts at 5:00 AM PKT" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full rounded-2xl p-5",
            style: {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: [
              { val: days, label: "Days" },
              { val: hours, label: "Hours" },
              { val: minutes, label: "Min" },
              { val: secs, label: "Sec" }
            ].map(({ val, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full py-2 rounded-xl text-center",
                  style: {
                    background: "rgba(255,209,102,0.1)",
                    border: "1px solid rgba(255,209,102,0.2)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-display font-black text-2xl",
                      style: { color: "#FFD166" },
                      children: String(val).padStart(2, "0")
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/35 font-semibold uppercase tracking-wider", children: label })
            ] }, label)) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full rounded-xl px-4 py-3",
            style: {
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.06)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 mb-1", children: "Next cycle preview" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-white/70", children: "Day 1 — Easy L1, Medium L1, Hard L1" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            "data-ocid": "daily.play_regular_button",
            onClick: onPlayRegular,
            className: "w-full py-3.5 rounded-2xl font-bold text-sm font-display flex items-center justify-center gap-2 text-white",
            style: {
              background: "linear-gradient(135deg, rgba(67,97,238,0.4) 0%, rgba(123,45,139,0.3) 100%)",
              border: "1px solid rgba(67,97,238,0.4)"
            },
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.97 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Grid2x2, { className: "w-4 h-4" }),
              "Play Regular Levels"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-white/30 leading-relaxed px-4", children: "Stay sharp! Practice regular levels while you wait for the next challenge." })
      ]
    }
  );
}
function DailyPage() {
  const navigate = useNavigate();
  const {
    checkReset,
    isPuzzleCompleted,
    markPuzzleCompleted,
    checkAndGrantWeeklyShield,
    clearShieldNotification,
    shieldJustUsed,
    streakProtectedCount,
    streakShields
  } = useDailyStore();
  const { unlockedModes } = useProgressStore();
  const { currentStreak } = useStatsStore();
  const today = getPKTDaySeed();
  const formattedDate = formatDate(today);
  const cycleInfo = reactExports.useMemo(() => getCycleInfo(today), [today]);
  const [countdown, setCountdown] = reactExports.useState(cycleInfo.secondsUntilNext);
  const [shieldBannerMsg, setShieldBannerMsg] = reactExports.useState(null);
  const activeMode = getHighestUnlockedMode(unlockedModes);
  reactExports.useEffect(() => {
    checkReset();
    checkAndGrantWeeklyShield();
  }, [checkReset, checkAndGrantWeeklyShield]);
  reactExports.useEffect(() => {
    if (shieldJustUsed && streakProtectedCount > 0) {
      setShieldBannerMsg(
        `🛡️ Streak Shield used! Your ${streakProtectedCount} day streak is safe.`
      );
      clearShieldNotification();
      const timer = setTimeout(() => setShieldBannerMsg(null), 4e3);
      return () => clearTimeout(timer);
    }
  }, [shieldJustUsed, streakProtectedCount, clearShieldNotification]);
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      const info = getCycleInfo(getPKTDaySeed());
      setCountdown(info.secondsUntilNext);
    }, 1e3);
    return () => clearInterval(id);
  }, []);
  const puzzles = reactExports.useMemo(() => {
    if (cycleInfo.phase !== "active") return [];
    return PUZZLE_DEFS.map((def) => {
      try {
        const seed = `huedoku-cycle-${cycleInfo.cycleDay}-puzzle-${def.num}`;
        const clueCount = CLUES_PER_LEVEL(activeMode, def.difficulty, def.num);
        let puzzle;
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
        const puzzle = activeMode === "mini" ? generate3x3Puzzle(fallbackSeed, 6) : activeMode === "mid" ? generate6x6Puzzle(fallbackSeed, 20) : generatePuzzle(def.difficulty, fallbackSeed);
        return { ...def, mode: activeMode, puzzle };
      }
    });
  }, [today, activeMode, cycleInfo.cycleDay, cycleInfo.phase]);
  const allCompleted = cycleInfo.phase === "active" && puzzles.length === 3 && puzzles.every((p) => isPuzzleCompleted(today, p.num));
  reactExports.useEffect(() => {
    const returnedDate = sessionStorage.getItem("hue9-daily-completed-date");
    const returnedNum = sessionStorage.getItem("hue9-daily-completed-num");
    if (returnedDate === today && returnedNum) {
      markPuzzleCompleted(today, Number(returnedNum));
      sessionStorage.removeItem("hue9-daily-completed-date");
      sessionStorage.removeItem("hue9-daily-completed-num");
    }
  }, [today, markPuzzleCompleted]);
  function handlePlay(puzzleNum) {
    const entry = puzzles.find((p) => p.num === puzzleNum);
    if (!(entry == null ? void 0 : entry.puzzle)) return;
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
      selectedColor: null
    }));
    sessionStorage.setItem("hue9-current-daily-num", String(puzzleNum));
    sessionStorage.setItem("hue9-current-daily-date", today);
    navigate({ to: "/game" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-12 overflow-hidden",
      "data-ocid": "daily.page",
      children: [
        shieldBannerMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-5 pt-safe",
            initial: { y: -80, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            exit: { y: -80, opacity: 0 },
            transition: { type: "spring", stiffness: 300, damping: 25 },
            "data-ocid": "daily.shield_banner",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "w-full max-w-sm mt-3 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-lg",
                style: {
                  background: "linear-gradient(135deg, rgba(255,180,0,0.95) 0%, rgba(255,140,0,0.95) 100%)",
                  border: "1px solid rgba(255,200,50,0.5)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl flex-shrink-0", children: "🛡️" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-[#0A0A1A] leading-snug", children: shieldBannerMsg })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 35% at 50% 5%, rgba(255,209,102,0.07) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-4 pt-14 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "daily.back_button",
              onClick: () => navigate({ to: "/home" }),
              className: "w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors",
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.95 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h1,
              {
                className: "text-2xl font-display font-bold text-white",
                initial: { opacity: 0, x: -10 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.05 },
                children: "Daily Challenge"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                className: "text-xs text-white/40 mt-0.5",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.1 },
                children: formattedDate
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold flex-shrink-0",
              style: {
                background: cycleInfo.phase === "active" ? "rgba(255,209,102,0.1)" : "rgba(255,255,255,0.06)",
                border: cycleInfo.phase === "active" ? "1px solid rgba(255,209,102,0.25)" : "1px solid rgba(255,255,255,0.1)",
                color: cycleInfo.phase === "active" ? "#FFD166" : "rgba(255,255,255,0.4)"
              },
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.15 },
              children: cycleInfo.phase === "active" ? `Day ${cycleInfo.cycleDay}/10` : "Gap Period"
            }
          )
        ] }),
        cycleInfo.phase === "gap" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex-1 flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          GapScreen,
          {
            countdown,
            onPlayRegular: () => navigate({ to: "/home" })
          }
        ) }),
        cycleInfo.phase === "active" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative z-10 flex items-center justify-between mb-3",
              initial: { opacity: 0, y: 6 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.18 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/35", children: "3 puzzles · Resets at 5:00 AM PKT" }),
                currentStreak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full",
                      style: {
                        background: "linear-gradient(135deg, rgba(255,140,66,0.18) 0%, rgba(255,59,92,0.12) 100%)",
                        border: "1px solid rgba(255,140,66,0.3)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5", style: { color: "#FF8C42" } }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "text-xs font-semibold font-display",
                            style: { color: "#FF8C42" },
                            children: [
                              currentStreak,
                              " Day Streak"
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-[11px] font-semibold font-display",
                        style: {
                          color: streakShields >= 1 ? "#4ade80" : "rgba(255,255,255,0.35)"
                        },
                        "data-ocid": "daily.shield_status",
                        children: streakShields >= 1 ? "🛡️ Streak Shield: Available" : "🛡️ Streak Shield: Used this week"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/30", children: "Renews every Monday" })
                  ] })
                ] })
              ]
            }
          ),
          allCompleted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative z-10 rounded-2xl p-4 mb-5 flex items-center gap-3",
              style: {
                background: "linear-gradient(135deg, rgba(6,214,160,0.12) 0%, rgba(17,138,178,0.08) 100%)",
                border: "1px solid rgba(6,214,160,0.25)"
              },
              initial: { opacity: 0, scale: 0.96 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.15, type: "spring", bounce: 0.4 },
              "data-ocid": "daily.all_done_banner",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheckBig,
                  {
                    className: "w-5 h-5 flex-shrink-0",
                    style: { color: "#06D6A0" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-white", children: "All Done Today! 🎉" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-white/40 mt-0.5", children: [
                    "Next challenge in ",
                    formatCountdown(countdown)
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex flex-col gap-3", children: puzzles.map((def, idx) => {
            const completed = isPuzzleCompleted(today, def.num);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                "data-ocid": `daily.puzzle_card.${def.num}`,
                className: "relative rounded-2xl p-4 overflow-hidden",
                style: {
                  background: completed ? "rgba(6,214,160,0.05)" : "rgba(255,255,255,0.04)",
                  border: completed ? "1px solid rgba(6,214,160,0.3)" : "1px solid rgba(255,255,255,0.09)"
                },
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  delay: 0.12 + idx * 0.08,
                  type: "spring",
                  bounce: 0.3
                },
                children: [
                  completed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
                      style: {
                        color: "#06D6A0",
                        background: "rgba(6,214,160,0.15)",
                        border: "1px solid rgba(6,214,160,0.3)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
                        "Completed"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-center",
                        style: {
                          background: completed ? "rgba(6,214,160,0.12)" : def.diffBg,
                          border: `1px solid ${completed ? "rgba(6,214,160,0.25)" : `${def.diffColor}30`}`
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "font-display font-black text-xs leading-tight",
                            style: {
                              color: completed ? "#06D6A0" : def.diffColor
                            },
                            children: [
                              "#",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                              def.num
                            ]
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs font-bold px-2 py-0.5 rounded-full",
                            style: {
                              color: def.diffColor,
                              background: def.diffBg,
                              border: `1px solid ${def.diffColor}25`
                            },
                            children: def.label
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                            style: {
                              color: "#FFD166aa",
                              background: "rgba(255,209,102,0.08)",
                              border: "1px solid rgba(255,209,102,0.15)"
                            },
                            children: GRID_LABEL[activeMode]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-display font-semibold text-sm", children: [
                        "Daily #",
                        def.num
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-white/30" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-white/35", children: def.estimatedTime })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.button,
                      {
                        type: "button",
                        "data-ocid": `daily.play_button.${def.num}`,
                        onClick: () => handlePlay(def.num),
                        className: "flex-shrink-0 px-4 py-2 rounded-xl font-bold text-xs font-display transition-all duration-150 active:scale-95",
                        style: completed ? {
                          background: "rgba(255,255,255,0.07)",
                          border: "1px solid rgba(255,255,255,0.15)",
                          color: "rgba(255,255,255,0.55)"
                        } : {
                          background: `linear-gradient(135deg, ${def.diffColor}, ${def.diffColor}bb)`,
                          boxShadow: `0 0 16px ${def.diffColor}40`,
                          color: "#0A0A1A"
                        },
                        whileHover: { scale: 1.04 },
                        whileTap: { scale: 0.95 },
                        children: completed ? "Replay" : "Play"
                      }
                    )
                  ] })
                ]
              },
              def.num
            );
          }) }),
          !allCompleted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative z-10 rounded-2xl p-5 mt-5",
              style: {
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)"
              },
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.4 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-white/70 text-sm mb-3", children: "How it works" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: [
                  `Day ${cycleInfo.cycleDay} of 10-day cycle — new puzzles at 5:00 AM PKT`,
                  "Everyone gets the same puzzles each cycle day",
                  "Easy → Medium → Hard for increasing challenge",
                  `Today's puzzles use ${GRID_LABEL[activeMode]} grid (your highest unlocked mode)`,
                  "Complete all 3 to keep your daily streak alive"
                ].map((text, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2.5 text-xs text-white/40 leading-relaxed",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold",
                          style: {
                            background: "rgba(255,209,102,0.12)",
                            color: "#FFD166"
                          },
                          children: i + 1
                        }
                      ),
                      text
                    ]
                  },
                  i
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" })
        ] })
      ]
    }
  );
}
export {
  DailyPage as default
};
