import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DjEu5d0X.js";
import { f as formatTime } from "./formatTime-DE8aADJR.js";
import { u as useProgressStore } from "./progressStore-CDU8czZ_.js";
import { u as useStatsStore } from "./statsStore-DUoRCuyN.js";
import { M as MODES } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-9sjQmw_1.js";
import { A as ArrowLeft } from "./arrow-left-BQSNP0R8.js";
import { L as Lock } from "./lock-2TUmLE3v.js";
import { c as createLucideIcon } from "./createLucideIcon-bq_6S0Iu.js";
import { T as Target } from "./target-BMlOJJjc.js";
import { T as Trophy } from "./trophy-DBAJZNJH.js";
import { F as Flame } from "./flame-BtaZmN5z.js";
import { C as Clock } from "./clock-fvgDWazv.js";
import "./storage-De2iMBRC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode);
const DIFFICULTIES = ["easy", "medium", "hard"];
const ALL_MODES = ["mini", "mid", "classic"];
const DIFF_META = {
  easy: { label: "Easy", color: "#06D6A0" },
  medium: { label: "Medium", color: "#FFD166" },
  hard: { label: "Hard", color: "#FF3B5C" }
};
const MODE_META = {
  mini: { label: "Mini", gridLabel: "3×3", accent: "#4361EE" },
  mid: { label: "Mid", gridLabel: "6×6", accent: "#06D6A0" },
  classic: { label: "Classic", gridLabel: "9×9", accent: "#FF8C42" }
};
function StatCard({
  icon,
  label,
  value,
  accentColor,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      className: "rounded-2xl p-4 flex flex-col gap-1",
      style: {
        background: `${accentColor}10`,
        border: `1px solid ${accentColor}25`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5 mb-1",
            style: { color: accentColor },
            children: [
              icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-widest font-semibold opacity-80", children: label })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-3xl font-bold font-display leading-none",
            style: { color: accentColor },
            children: value
          }
        )
      ]
    }
  );
}
function StatsPage() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = reactExports.useState("mini");
  const [showResetConfirm, setShowResetConfirm] = reactExports.useState(false);
  const { currentStreak, bestStreak, modeStats, reset } = useStatsStore();
  const { isModeUnlocked, getModeLevelsCompleted } = useProgressStore();
  const ms = modeStats[selectedMode];
  const modeUnlocked = isModeUnlocked(selectedMode);
  const levelsCompleted = getModeLevelsCompleted(selectedMode);
  const totalModeLevels = MODES[selectedMode].levelsTotal;
  const progressPct = Math.round(levelsCompleted / totalModeLevels * 100);
  const modeWinRate = ms.totalGames > 0 ? Math.round(ms.wins / ms.totalGames * 100) : 0;
  const modeAccuracy = ms.totalGames > 0 && ms.wins > 0 ? Math.max(
    0,
    Math.round(100 - ms.totalMistakes / Math.max(ms.wins, 1) * 10)
  ) : null;
  const validBestTimes = DIFFICULTIES.map((d) => ms.bestTimes[d]).filter(
    (t) => t !== null
  );
  const avgTime = validBestTimes.length > 0 ? Math.round(
    validBestTimes.reduce((a, b) => a + b, 0) / validBestTimes.length
  ) : null;
  const hasAnyGames = ALL_MODES.some((m) => modeStats[m].totalGames > 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] overflow-y-auto scrollbar-hide",
      "data-ocid": "stats.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 35% at 50% 5%, rgba(67,97,238,0.07) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3 px-5 pt-14 pb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "stats.back_button",
              onClick: () => navigate({ to: "/home" }),
              whileTap: { scale: 0.9 },
              initial: { opacity: 0, x: -10 },
              animate: { opacity: 1, x: 0 },
              className: "w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors",
              "aria-label": "Back to home",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.05 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-white leading-none", children: "Stats" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 mt-0.5", children: "Your gameplay history" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex rounded-2xl p-1 gap-1",
            style: {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)"
            },
            children: ALL_MODES.map((mode) => {
              const unlocked = isModeUnlocked(mode);
              const meta = MODE_META[mode];
              const isActive = selectedMode === mode;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `stats.mode_tab.${mode}`,
                  onClick: () => setSelectedMode(mode),
                  className: "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200",
                  style: {
                    background: isActive ? `${meta.accent}22` : "transparent",
                    border: isActive ? `1px solid ${meta.accent}40` : "1px solid transparent",
                    color: isActive ? meta.accent : unlocked ? "#ffffff60" : "#ffffff30"
                  },
                  children: [
                    !unlocked && /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: meta.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-[10px] px-1.5 py-0.5 rounded-full",
                        style: {
                          background: isActive ? `${meta.accent}25` : "rgba(255,255,255,0.06)",
                          color: isActive ? meta.accent : "#ffffff40"
                        },
                        children: meta.gridLabel
                      }
                    )
                  ]
                },
                mode
              );
            })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex-1 px-5 pb-10 space-y-4", children: [
          !hasAnyGames ? (
            /* ── Empty state ── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                "data-ocid": "stats.empty_state",
                initial: { opacity: 0, scale: 0.92 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                className: "flex flex-col items-center justify-center mt-16 gap-5 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-24 h-24 rounded-full flex items-center justify-center",
                      style: { background: "#4361EE15", border: "1px solid #4361EE30" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 40, style: { color: "#4361EE" } })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-semibold font-display text-white", children: "No games played yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/40 mt-1 max-w-xs", children: "Complete a puzzle to start tracking your stats and streaks." })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.button,
                    {
                      type: "button",
                      "data-ocid": "stats.play_now_button",
                      whileTap: { scale: 0.96 },
                      onClick: () => navigate({ to: "/level-select" }),
                      className: "px-7 py-3 rounded-xl font-semibold text-sm transition-colors",
                      style: { background: "#4361EE", color: "#fff" },
                      children: "Play Now"
                    }
                  )
                ]
              }
            )
          ) : !modeUnlocked ? (
            /* ── Mode locked state ── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                "data-ocid": `stats.mode_locked.${selectedMode}`,
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                className: "flex flex-col items-center justify-center mt-16 gap-5 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-20 h-20 rounded-full flex items-center justify-center",
                      style: {
                        background: `${MODE_META[selectedMode].accent}12`,
                        border: `1px solid ${MODE_META[selectedMode].accent}25`
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Lock,
                        {
                          size: 32,
                          style: { color: MODE_META[selectedMode].accent }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-semibold font-display text-white", children: [
                      MODE_META[selectedMode].label,
                      " ",
                      MODE_META[selectedMode].gridLabel,
                      " Locked"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/40 mt-1 max-w-xs", children: selectedMode === "mid" ? "Complete all 30 Mini 3×3 levels to unlock this mode." : "Complete all 30 Mid 6×6 levels to unlock this mode." })
                  ] }),
                  (() => {
                    const prevMode = selectedMode === "mid" ? "mini" : "mid";
                    const prevCompleted = getModeLevelsCompleted(prevMode);
                    const prevPct = Math.round(prevCompleted / 30 * 100);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-xs", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-white/40 mb-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          MODE_META[prevMode].label,
                          " progress"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          prevCompleted,
                          "/30"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 rounded-full bg-white/[0.06] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { width: 0 },
                          animate: { width: `${prevPct}%` },
                          transition: {
                            delay: 0.4,
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1]
                          },
                          className: "h-full rounded-full",
                          style: {
                            background: `linear-gradient(90deg, ${MODE_META[prevMode].accent}, ${MODE_META[prevMode].accent}88)`
                          }
                        }
                      ) })
                    ] });
                  })()
                ]
              },
              `locked-${selectedMode}`
            )
          ) : (
            /* ── Mode stats ── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                className: "space-y-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-2xl p-5",
                      style: {
                        background: `${MODE_META[selectedMode].accent}0e`,
                        border: `1px solid ${MODE_META[selectedMode].accent}25`
                      },
                      "data-ocid": `stats.mode_progress.${selectedMode}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-white/50 uppercase tracking-widest font-medium", children: [
                            MODE_META[selectedMode].label,
                            " Progress"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "text-sm font-bold font-display",
                              style: { color: MODE_META[selectedMode].accent },
                              children: [
                                levelsCompleted,
                                "/",
                                totalModeLevels
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 rounded-full bg-white/[0.06] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            initial: { width: 0 },
                            animate: { width: `${progressPct}%` },
                            transition: {
                              delay: 0.3,
                              duration: 0.9,
                              ease: [0.22, 1, 0.36, 1]
                            },
                            className: "h-full rounded-full",
                            style: {
                              background: `linear-gradient(90deg, ${MODE_META[selectedMode].accent}, ${MODE_META[selectedMode].accent}88)`
                            }
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-white/30 mt-2", children: [
                          progressPct,
                          "% complete"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "grid grid-cols-3 gap-3",
                      "data-ocid": `stats.overview.${selectedMode}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatCard,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { size: 13 }),
                            label: "Games",
                            value: ms.totalGames,
                            accentColor: "#4361EE",
                            delay: 0.05
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatCard,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 13 }),
                            label: "Wins",
                            value: ms.wins,
                            accentColor: "#06D6A0",
                            delay: 0.1
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatCard,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 13 }),
                            label: "Win Rate",
                            value: `${modeWinRate}%`,
                            accentColor: MODE_META[selectedMode].accent,
                            delay: 0.15
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      "data-ocid": `stats.best_times.${selectedMode}`,
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        delay: 0.18,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1]
                      },
                      className: "rounded-2xl p-5",
                      style: { background: "#ffffff06", border: "1px solid #ffffff10" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Clock,
                            {
                              size: 13,
                              style: { color: MODE_META[selectedMode].accent }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/50 uppercase tracking-widest font-medium", children: "Best Times" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: DIFFICULTIES.map((diff) => {
                          const best = ms.bestTimes[diff];
                          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex flex-col items-center gap-1.5 rounded-xl py-3 px-2",
                              style: {
                                background: `${DIFF_META[diff].color}10`,
                                border: `1px solid ${DIFF_META[diff].color}25`
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "text-[10px] uppercase tracking-wider font-semibold",
                                    style: { color: DIFF_META[diff].color },
                                    children: DIFF_META[diff].label
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "text-base font-bold font-mono",
                                    style: {
                                      color: best !== null ? DIFF_META[diff].color : "#ffffff25"
                                    },
                                    children: best !== null ? formatTime(best) : "—"
                                  }
                                )
                              ]
                            },
                            diff
                          );
                        }) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      "data-ocid": `stats.details.${selectedMode}`,
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        delay: 0.23,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1]
                      },
                      className: "rounded-2xl p-5 space-y-3",
                      style: { background: "#ffffff06", border: "1px solid #ffffff10" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14, className: "text-white/40" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/50", children: "Avg. Time" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-mono text-white", children: avgTime !== null ? formatTime(avgTime) : "—" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-white/[0.06]" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { size: 14, className: "text-white/40" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/50", children: "Accuracy" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-base font-bold font-display",
                              style: {
                                color: modeAccuracy !== null ? "#06D6A0" : "#ffffff40"
                              },
                              children: modeAccuracy !== null ? `${modeAccuracy}%` : "—"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-white/[0.06]" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { size: 14, className: "text-white/40" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/50", children: "Total Mistakes" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-base font-bold font-display",
                              style: {
                                color: ms.totalMistakes > 0 ? "#FF3B5C" : "#ffffff40"
                              },
                              children: ms.totalMistakes
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ]
              },
              selectedMode
            )
          ),
          hasAnyGames && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              "data-ocid": "stats.streak_card",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              className: "rounded-2xl p-5 flex items-center justify-between",
              style: {
                background: "linear-gradient(135deg, #1a1040 0%, #0d1535 100%)",
                border: "1px solid #4361EE35"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 13, style: { color: "#FFD166" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-widest font-semibold text-white/40", children: "Daily Streak" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-bold font-display text-white leading-none", children: currentStreak }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl mb-0.5", children: "🔥" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1.5 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 13, style: { color: "#FFD166" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-widest font-semibold text-white/40", children: "Best Streak" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-4xl font-bold font-display leading-none",
                      style: { color: "#FFD166" },
                      children: bestStreak
                    }
                  )
                ] })
              ]
            }
          ),
          hasAnyGames && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.5 },
              className: "pt-2",
              children: showResetConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-2xl p-5 space-y-4",
                  style: {
                    background: "rgba(255,59,92,0.08)",
                    border: "1px solid rgba(255,59,92,0.2)"
                  },
                  "data-ocid": "stats.reset_confirm_dialog",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white font-semibold", children: "Reset all stats?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40", children: "This will permanently erase all your game history and streaks. This cannot be undone." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "stats.reset_cancel_button",
                          onClick: () => setShowResetConfirm(false),
                          className: "flex-1 py-2.5 rounded-xl text-sm font-semibold text-white/60 transition-colors",
                          style: {
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.1)"
                          },
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "stats.reset_confirm_button",
                          onClick: () => {
                            reset();
                            setShowResetConfirm(false);
                          },
                          className: "flex-1 py-2.5 rounded-xl text-sm font-bold transition-colors",
                          style: {
                            background: "rgba(255,59,92,0.2)",
                            color: "#FF3B5C",
                            border: "1px solid rgba(255,59,92,0.3)"
                          },
                          children: "Reset Stats"
                        }
                      )
                    ] })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "stats.reset_button",
                  onClick: () => setShowResetConfirm(true),
                  className: "w-full py-3 rounded-2xl text-sm font-semibold transition-colors",
                  style: {
                    background: "rgba(255,59,92,0.07)",
                    color: "#FF3B5C80",
                    border: "1px solid rgba(255,59,92,0.12)"
                  },
                  children: "Reset Stats"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  StatsPage as default
};
