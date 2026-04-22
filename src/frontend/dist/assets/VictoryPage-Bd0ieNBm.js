import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-8S03BbRD.js";
import { f as formatTime } from "./formatTime-DE8aADJR.js";
import { u as useDailyStore, g as getPKTDateString } from "./dailyStore-BRxReENi.js";
import { u as useGameStore } from "./gameStore-DtC57POD.js";
import { u as useProgressStore } from "./progressStore-DqjxefQm.js";
import { u as useStatsStore } from "./statsStore-B66tc2aM.js";
import { M as MODES, G as GAME_COLORS, C as COLOR_VALUES } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-Dg4DRvzN.js";
import { A as AnimatePresence } from "./index-BfhY6rV9.js";
import { T as Trophy } from "./trophy-C5D9swhC.js";
import { H as House, R as RefreshCw } from "./refresh-cw-BBXkTMZC.js";
import { c as createLucideIcon } from "./createLucideIcon-BFt5J5zr.js";
import { S as Star } from "./star-BQbd7f5G.js";
import "./storage-DyTJJ3TF.js";
import "./sounds-XMHH0pp-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
];
const LockOpen = createLucideIcon("lock-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const CONFETTI_COLORS = [
  "#FF3B5C",
  "#FF8C42",
  "#FFD166",
  "#06D6A0",
  "#118AB2",
  "#4361EE",
  "#7B2D8B",
  "#FF6B9D",
  "#F8F9FA"
];
function useParticles(count) {
  return reactExports.useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 6 + Math.floor(Math.random() * 6),
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 1.8,
      duration: 2.2 + Math.random() * 1.2,
      shape: Math.random() > 0.5 ? "circle" : "square",
      rotateEnd: 180 + Math.floor(Math.random() * 360),
      drift: (Math.random() - 0.5) * 120
    })),
    [count]
  );
}
function Confetti({ count = 68 }) {
  const particles = useParticles(count);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 pointer-events-none overflow-hidden z-0", children: particles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: p.shape === "circle" ? "absolute rounded-full" : "absolute rounded-sm",
      style: {
        left: `${p.x}%`,
        top: -p.size * 2,
        width: p.size,
        height: p.size,
        backgroundColor: p.color
      },
      animate: {
        y: ["0vh", "108vh"],
        x: [0, p.drift],
        rotate: [0, p.rotateEnd],
        opacity: [1, 1, 0]
      },
      transition: {
        duration: p.duration,
        delay: p.delay,
        ease: "linear",
        times: [0, 0.7, 1]
      }
    },
    p.id
  )) });
}
function StarRating({ stars }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "flex gap-2 justify-center",
      initial: { opacity: 0, scale: 0.5 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: 0.65, type: "spring", bounce: 0.55 },
      children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { scale: 0, rotate: -30 },
          animate: { scale: 1, rotate: 0 },
          transition: {
            delay: 0.7 + (n - 1) * 0.12,
            type: "spring",
            bounce: 0.6
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 36,
              fill: n <= stars ? "#FFD166" : "transparent",
              stroke: n <= stars ? "#FFD166" : "#ffffff20",
              strokeWidth: 1.5,
              style: n <= stars ? { filter: "drop-shadow(0 0 8px #FFD16680)" } : {}
            }
          )
        },
        n
      ))
    }
  );
}
function ColorWheel() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "relative w-28 h-28",
      initial: { scale: 0, rotate: -180 },
      animate: { scale: 1, rotate: 0 },
      transition: { type: "spring", bounce: 0.5, duration: 0.75 },
      children: [
        GAME_COLORS.map((color, i) => {
          const angle = i * 360 / 9 - 90;
          const rad = angle * Math.PI / 180;
          const r = 42;
          const x = Math.cos(rad) * r;
          const y = Math.sin(rad) * r;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute w-7 h-7 rounded-full",
              style: {
                backgroundColor: COLOR_VALUES[color],
                left: `calc(50% + ${x}px - 14px)`,
                top: `calc(50% + ${y}px - 14px)`,
                boxShadow: `0 0 10px ${COLOR_VALUES[color]}99`
              },
              initial: { scale: 0, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: { delay: 0.4 + i * 0.07, type: "spring", bounce: 0.6 }
            },
            color
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center text-2xl select-none", children: "🏆" })
      ]
    }
  );
}
function UnlockOverlay({ newMode, onDismiss, onStartNew }) {
  const meta = MODES[newMode];
  const colors = [
    "#FFD166",
    "#FF8C42",
    "#FF3B5C",
    "#06D6A0",
    "#4361EE",
    "#7B2D8B"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "fixed inset-0 z-50 flex items-center justify-center px-6",
      style: { background: "#0A0A1Af2" },
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.3 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Confetti, { count: 90 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute pointer-events-none",
            style: {
              width: 480,
              height: 480,
              borderRadius: "50%",
              background: "radial-gradient(circle, #FFD16628 0%, #4361EE18 50%, transparent 75%)",
              filter: "blur(60px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-6 max-w-sm w-full text-center",
            initial: { scale: 0.7, y: 30, opacity: 0 },
            animate: { scale: 1, y: 0, opacity: 1 },
            transition: {
              type: "spring",
              bounce: 0.45,
              duration: 0.65,
              delay: 0.1
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-28 h-28 rounded-full flex items-center justify-center relative",
                  style: {
                    background: "linear-gradient(135deg, #FFD16620, #4361EE20)",
                    border: "2px solid #FFD16650",
                    boxShadow: "0 0 60px #FFD16640, 0 0 30px #4361EE30"
                  },
                  animate: {
                    boxShadow: [
                      "0 0 40px #FFD16630",
                      "0 0 80px #FFD16660",
                      "0 0 40px #FFD16630"
                    ]
                  },
                  transition: {
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LockOpen,
                      {
                        size: 44,
                        style: {
                          color: "#FFD166",
                          filter: "drop-shadow(0 0 12px #FFD16699)"
                        }
                      }
                    ),
                    colors.map((hex, i) => {
                      const angle = i * 360 / colors.length - 90;
                      const rad = angle * Math.PI / 180;
                      const r = 52;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "absolute w-4 h-4 rounded-full",
                          style: {
                            backgroundColor: hex,
                            left: `calc(50% + ${Math.cos(rad) * r}px - 8px)`,
                            top: `calc(50% + ${Math.sin(rad) * r}px - 8px)`,
                            boxShadow: `0 0 8px ${hex}`
                          },
                          initial: { scale: 0 },
                          animate: { scale: [0, 1.2, 1] },
                          transition: {
                            delay: 0.3 + i * 0.08,
                            type: "spring",
                            bounce: 0.7
                          }
                        },
                        hex
                      );
                    })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.4 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-sm font-semibold uppercase tracking-widest mb-2",
                        style: { color: "#FFD16699" },
                        children: "New Mode Unlocked"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "h1",
                      {
                        className: "text-4xl font-display font-bold leading-tight",
                        style: {
                          background: "linear-gradient(135deg, #FFD166 0%, #FF8C42 50%, #FF6B9D 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: [
                          "🎉 ",
                          meta.name,
                          " ",
                          meta.gridSize,
                          "×",
                          meta.gridSize
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base mt-1", style: { color: "#ffffffaa" }, children: newMode === "mid" ? "You've mastered Mini! Ready for the next challenge?" : "You've conquered Mid! Take on the Classic!" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full rounded-2xl py-4 px-5",
                  style: { background: "#ffffff08", border: "1px solid #FFD16630" },
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.55 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", style: { color: "#ffffffcc" }, children: meta.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs mt-1", style: { color: "#ffffff55" }, children: [
                      meta.colorCount,
                      " colors · ",
                      meta.levelsTotal,
                      " levels"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full flex flex-col gap-3",
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.65 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.start_new_mode_button",
                        onClick: onStartNew,
                        className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg transition-all active:scale-95",
                        style: {
                          background: "linear-gradient(135deg, #FFD166, #FF8C42)",
                          boxShadow: "0 0 30px #FFD16650",
                          color: "#0A0A1A"
                        },
                        children: [
                          "Start Playing ",
                          meta.name,
                          "!"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.unlock_home_button",
                        onClick: onDismiss,
                        className: "w-full py-3 rounded-2xl font-medium text-sm transition-all active:scale-95",
                        style: { color: "#ffffff60", background: "transparent" },
                        children: "Go Home"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function TierCompleteCard({ tierName }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "w-full rounded-2xl py-4 px-5 text-center",
      style: {
        background: "linear-gradient(135deg, #FFD16615, #4361EE15)",
        border: "1px solid #FFD16640"
      },
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: 0.55, type: "spring", bounce: 0.4 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-1", children: "🎖️" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "font-display font-bold text-base",
            style: { color: "#FFD166" },
            children: [
              tierName,
              " Complete!"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs mt-0.5", style: { color: "#ffffff60" }, children: "All 10 levels mastered" })
      ]
    }
  );
}
function VictoryPage() {
  const navigate = useNavigate();
  const {
    difficulty,
    elapsed,
    mistakes,
    hintsRemaining,
    source,
    mode,
    level,
    grid
  } = useGameStore();
  const { completeLevelAction, pendingUnlock, clearPendingUnlock } = useProgressStore();
  const { recordWin, bestTimes, currentStreak } = useStatsStore();
  const { markCompleted, markPuzzleCompleted, isPuzzleCompleted } = useDailyStore();
  const [copied, setCopied] = reactExports.useState(false);
  const [showUnlock, setShowUnlock] = reactExports.useState(false);
  const copiedTimerRef = reactExports.useRef(null);
  const recordedRef = reactExports.useRef(false);
  const isDaily = source === "daily";
  const hintsUsed = 3 - hintsRemaining;
  grid.filter((c) => c !== null).length;
  const stars = reactExports.useMemo(() => {
    if (hintsUsed === 0 && mistakes === 0) return 3;
    if (hintsUsed <= 1 && mistakes <= 2) return 2;
    return 1;
  }, [hintsUsed, mistakes]);
  const isLastLevelOfTier = level === 10;
  const isLastLevelOfMode = level === 10 && difficulty === "hard";
  const nextLevel = reactExports.useMemo(() => {
    if (isLastLevelOfMode) return null;
    if (isLastLevelOfTier) {
      const nextDiff = difficulty === "easy" ? "medium" : difficulty === "medium" ? "hard" : null;
      return nextDiff ? { difficulty: nextDiff, level: 1 } : null;
    }
    return { difficulty, level: level + 1 };
  }, [difficulty, level, isLastLevelOfTier, isLastLevelOfMode]);
  const isNewBest = bestTimes[difficulty] !== null && bestTimes[difficulty] === elapsed;
  reactExports.useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    if (isDaily) {
      recordWin(difficulty, elapsed, mode, mistakes);
      const today = getPKTDateString();
      if (!isPuzzleCompleted(today, level)) {
        markPuzzleCompleted(today, level);
      }
      markCompleted(elapsed);
      sessionStorage.setItem("hue9-daily-completed-date", today);
      sessionStorage.setItem("hue9-daily-completed-num", String(level));
    } else {
      completeLevelAction(mode, difficulty, level, stars, elapsed);
      recordWin(difficulty, elapsed, mode, mistakes);
    }
  }, [
    isDaily,
    difficulty,
    elapsed,
    mode,
    level,
    mistakes,
    stars,
    completeLevelAction,
    recordWin,
    markCompleted,
    markPuzzleCompleted,
    isPuzzleCompleted
  ]);
  reactExports.useEffect(() => {
    if (!isDaily && isLastLevelOfMode && pendingUnlock) {
      const t = setTimeout(() => setShowUnlock(true), 1800);
      return () => clearTimeout(t);
    }
  }, [isDaily, isLastLevelOfMode, pendingUnlock]);
  function handleShare() {
    const starStr = "⭐".repeat(stars);
    const modeLabel2 = MODES[mode].name;
    const text = `🎨 HueDoku – ${isDaily ? "Daily Challenge" : `${modeLabel2} ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Lv.${level}`} complete!
${starStr} ${stars}/3 stars
⏱ ${formatTime(elapsed)}  ❌ ${mistakes} mistakes  💡 ${hintsUsed} hints
Play at huedoku.game`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2500);
    });
  }
  reactExports.useEffect(() => {
    return () => {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    };
  }, []);
  function handleNextLevel() {
    if (!nextLevel) return;
    useGameStore.getState().startGame(mode, nextLevel.difficulty, nextLevel.level, "regular");
    navigate({ to: "/game" });
  }
  function handleUnlockStartNew() {
    if (!pendingUnlock) return;
    const newMode = pendingUnlock;
    clearPendingUnlock();
    setShowUnlock(false);
    useGameStore.getState().startGame(newMode, "easy", 1, "regular");
    navigate({ to: "/game" });
  }
  function handleUnlockGoHome() {
    clearPendingUnlock();
    setShowUnlock(false);
    navigate({ to: "/home" });
  }
  const modeLabel = MODES[mode].name;
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col items-center justify-center bg-[#0A0A1A] px-6 text-center relative overflow-hidden",
      "data-ocid": "victory.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Confetti, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-5 max-w-sm w-full",
            initial: { scale: 0.85, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            transition: { type: "spring", bounce: 0.4, duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColorWheel, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.35 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "text-4xl font-display font-bold",
                        style: {
                          background: "linear-gradient(135deg, #FFD166 0%, #FF8C42 40%, #FF6B9D 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: isNewBest ? "New Best!" : "Puzzle Complete!"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1 text-sm capitalize tracking-wide", children: [
                      isDaily ? `Daily Challenge · ${diffLabel}` : `${modeLabel} · ${diffLabel} Level ${level}`,
                      isLastLevelOfMode && !isDaily && " · 🏆 Mode Complete!"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { stars }),
              !isDaily && isLastLevelOfTier && !isLastLevelOfMode && /* @__PURE__ */ jsxRuntimeExports.jsx(TierCompleteCard, { tierName: diffLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-full grid grid-cols-3 gap-2.5",
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.5 },
                  "data-ocid": "victory.stats_row",
                  children: [
                    { label: "Time", value: formatTime(elapsed) },
                    { label: "Mistakes", value: `${mistakes}/3` },
                    { label: "Hints", value: `${hintsUsed}/3` }
                  ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl py-3 px-2 flex flex-col items-center",
                      style: { background: "#ffffff08", border: "1px solid #ffffff12" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-display font-bold text-foreground leading-tight", children: value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: label })
                      ]
                    },
                    label
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: currentStreak > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "text-sm font-medium px-4 py-1.5 rounded-full",
                  style: {
                    background: "#FFD16618",
                    border: "1px solid #FFD16640",
                    color: "#FFD166"
                  },
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0 },
                  transition: { delay: 0.85 },
                  children: [
                    "🔥 ",
                    currentStreak,
                    " game streak!"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-full flex flex-col gap-3 mt-1",
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.7 },
                  children: isDaily ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.back_to_daily_button",
                        onClick: () => navigate({ to: "/daily" }),
                        className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95",
                        style: {
                          background: "#4361EE",
                          boxShadow: "0 0 28px #4361EE55"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18 }),
                          "Back to Daily"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.home_button",
                        onClick: () => navigate({ to: "/home" }),
                        className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                          "Go Home"
                        ]
                      }
                    )
                  ] }) : isLastLevelOfMode ? (
                    /* LAST LEVEL OF MODE — just Home (unlock overlay will appear) */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.share_button",
                          onClick: handleShare,
                          className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: copied ? "#06D6A015" : "#ffffff0a",
                            border: `1px solid ${copied ? "#06D6A040" : "#ffffff18"}`,
                            color: copied ? "#06D6A0" : "#ffffffcc"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                            copied ? "Copied to clipboard!" : "Share Result"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.home_button",
                          onClick: () => navigate({ to: "/home" }),
                          className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                            "Go Home"
                          ]
                        }
                      )
                    ] })
                  ) : nextLevel ? (
                    /* HAS NEXT LEVEL */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.next_level_button",
                          onClick: handleNextLevel,
                          className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: "#4361EE",
                            boxShadow: "0 0 28px #4361EE55"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 18 }),
                            isLastLevelOfTier ? `Continue to ${difficulty === "easy" ? "Medium" : "Hard"}` : "Next Level"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.share_button",
                          onClick: handleShare,
                          className: "w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95",
                          style: {
                            background: copied ? "#06D6A015" : "#ffffff0a",
                            border: `1px solid ${copied ? "#06D6A040" : "#ffffff18"}`,
                            color: copied ? "#06D6A0" : "#ffffffcc"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                            copied ? "Copied to clipboard!" : "Share Result"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "victory.home_button",
                          onClick: () => navigate({ to: "/home" }),
                          className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                            "Go Home"
                          ]
                        }
                      )
                    ] })
                  ) : (
                    /* Fallback */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "victory.home_button",
                        onClick: () => navigate({ to: "/home" }),
                        className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                          "Go Home"
                        ]
                      }
                    )
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showUnlock && pendingUnlock && /* @__PURE__ */ jsxRuntimeExports.jsx(
          UnlockOverlay,
          {
            newMode: pendingUnlock,
            onDismiss: handleUnlockGoHome,
            onStartNew: handleUnlockStartNew
          }
        ) })
      ]
    }
  );
}
export {
  VictoryPage as default
};
