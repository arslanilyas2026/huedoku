import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-D4nf5oJX.js";
import { u as useGameStore, g as getDailySeed } from "./gameStore-DvFDS6d6.js";
import { u as useDailyStore } from "./dailyStore-CTkghRhd.js";
import { u as useProgressStore } from "./progressStore-BhPbdR8H.js";
import { u as useStatsStore } from "./statsStore-CKvENVva.js";
import { H as HueDokuLogo } from "./HueDokuLogo-CDXVeAsA.js";
import { M as MODES, a as MODE_COLORS, C as COLOR_VALUES } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-Bd7exLMX.js";
import { F as Flame } from "./flame-CNci2y41.js";
import { L as Lock } from "./lock-R8JSS9zO.js";
import { P as Play } from "./play-DHvyL6NQ.js";
import { G as Grid2x2, C as Calendar } from "./grid-2x2-CUY7E2Xf.js";
import { C as ChevronRight } from "./chevron-right-gZY6xLq8.js";
import { c as createLucideIcon } from "./createLucideIcon-UL-sGNjL.js";
import "./sounds-XMHH0pp-.js";
import "./storage-DE54UAH4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
function MenuRow({
  ocid,
  icon: Icon,
  iconColor,
  iconBg,
  label,
  subtitle,
  onClick,
  delay,
  badge
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      "data-ocid": ocid,
      className: "relative z-10 w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-150 active:scale-[0.98]",
      style: {
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)"
      },
      initial: { opacity: 0, x: -16 },
      animate: { opacity: 1, x: 0 },
      transition: { delay, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
      whileTap: { scale: 0.97 },
      onClick,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0",
            style: { background: iconBg },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4", style: { color: iconColor } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold font-display text-white leading-tight", children: label }),
          subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-white/40 mt-0.5 truncate", children: subtitle })
        ] }),
        badge ?? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-white/25 flex-shrink-0" })
      ]
    }
  );
}
const MODE_ACCENT = {
  mini: {
    color: "#FF3B5C",
    glow: "rgba(255,59,92,0.4)",
    bg: "rgba(255,59,92,0.08)",
    activeBg: "linear-gradient(135deg, rgba(255,59,92,0.35) 0%, rgba(255,140,66,0.25) 100%)"
  },
  mid: {
    color: "#4361EE",
    glow: "rgba(67,97,238,0.4)",
    bg: "rgba(67,97,238,0.08)",
    activeBg: "linear-gradient(135deg, rgba(67,97,238,0.35) 0%, rgba(123,45,139,0.25) 100%)"
  },
  classic: {
    color: "#06D6A0",
    glow: "rgba(6,214,160,0.4)",
    bg: "rgba(6,214,160,0.08)",
    activeBg: "linear-gradient(135deg, rgba(6,214,160,0.35) 0%, rgba(17,138,178,0.25) 100%)"
  }
};
const MODE_TABS = [
  { mode: "mini", label: "Mini 3×3" },
  { mode: "mid", label: "Mid 6×6" },
  { mode: "classic", label: "Classic 9×9" }
];
function HomePage() {
  var _a;
  const navigate = useNavigate();
  const { dailyCompleted, streakShields, checkAndGrantWeeklyShield } = useDailyStore();
  const { currentStreak } = useStatsStore();
  reactExports.useEffect(() => {
    checkAndGrantWeeklyShield();
  }, []);
  const {
    loadSaved,
    isActive,
    isPaused,
    difficulty,
    elapsed,
    mode: savedMode,
    level: savedLevel,
    source
  } = useGameStore();
  const { getModeLevelsCompleted, isModeUnlocked } = useProgressStore();
  const [hasSaved, setHasSaved] = reactExports.useState(false);
  const [selectedMode, setSelectedMode] = reactExports.useState("mini");
  const today = getDailySeed();
  reactExports.useEffect(() => {
    const loaded = loadSaved();
    setHasSaved(loaded);
  }, []);
  const modeLevels = getModeLevelsCompleted(selectedMode);
  const modeInfo = MODES[selectedMode];
  const modeAccent = MODE_ACCENT[selectedMode];
  const modeColors = MODE_COLORS[selectedMode];
  const showResume = hasSaved && (isActive || isPaused) && source !== "daily";
  const resumeLabel = showResume ? `Resume — ${((_a = MODES[savedMode]) == null ? void 0 : _a.name) ?? ""} ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level ${savedLevel}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-10 relative overflow-hidden",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.5, ease: "easeOut" },
      "data-ocid": "home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 40% at 50% 10%, rgba(67,97,238,0.1) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.header,
          {
            className: "relative z-10 flex items-center justify-between pt-14 pb-6",
            initial: { opacity: 0, y: -16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.05, duration: 0.5, ease: "easeOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(HueDokuLogo, { fontSize: "2.8rem", animated: false }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-[0.2em] uppercase mt-1 font-medium", children: "Color Sudoku" })
            ] })
          }
        ),
        currentStreak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "relative z-10 flex items-center gap-2 mb-4 self-start",
            initial: { opacity: 0, x: -12 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.15, duration: 0.45, ease: "easeOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 px-3 py-1.5 rounded-full",
                style: {
                  background: "linear-gradient(135deg, rgba(255,140,66,0.2) 0%, rgba(255,59,92,0.15) 100%)",
                  border: "1px solid rgba(255,140,66,0.35)"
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
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/20 text-xs", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-xs font-semibold font-display flex items-center gap-0.5",
                      style: {
                        color: streakShields >= 1 ? "#FFD166" : "rgba(255,255,255,0.3)"
                      },
                      children: [
                        "🛡️ ",
                        streakShields
                      ]
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "relative z-10 mb-3",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.18, duration: 0.4, ease: "easeOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex rounded-2xl p-1 gap-1",
                style: {
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.07)"
                },
                "data-ocid": "home.mode_selector",
                children: MODE_TABS.map(({ mode, label }) => {
                  const isSelected = selectedMode === mode;
                  const unlocked = isModeUnlocked(mode);
                  const accent = MODE_ACCENT[mode];
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      "data-ocid": `home.mode_tab.${mode}`,
                      className: "flex-1 flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold font-display transition-all duration-200",
                      style: isSelected ? {
                        background: accent.activeBg,
                        border: `1px solid ${accent.color}55`,
                        color: "#fff",
                        boxShadow: `0 0 12px ${accent.glow}`
                      } : {
                        background: "transparent",
                        border: "1px solid transparent",
                        color: unlocked ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.25)"
                      },
                      onClick: () => setSelectedMode(mode),
                      children: [
                        !unlocked && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Lock,
                          {
                            className: "w-3 h-3 flex-shrink-0",
                            style: { color: "rgba(255,255,255,0.3)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: label })
                      ]
                    },
                    mode
                  );
                })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 mb-4 px-4 py-3 rounded-2xl",
            style: {
              background: modeAccent.bg,
              border: `1px solid ${modeAccent.color}25`
            },
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3, ease: "easeOut" },
            "data-ocid": "home.mode_info",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold font-display text-white", children: [
                    modeInfo.name,
                    " Sudoku"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-white/40 ml-2", children: modeInfo.description })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 items-center", children: modeColors.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "rounded-full w-3 h-3",
                    style: {
                      backgroundColor: COLOR_VALUES[c],
                      boxShadow: `0 0 6px ${COLOR_VALUES[c]}80`
                    }
                  },
                  c
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-1 h-1.5 rounded-full overflow-hidden",
                    style: { background: "rgba(255,255,255,0.1)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "h-full rounded-full",
                        style: {
                          background: modeAccent.color,
                          boxShadow: `0 0 8px ${modeAccent.glow}`
                        },
                        initial: { width: 0 },
                        animate: { width: `${modeLevels / 30 * 100}%` },
                        transition: { duration: 0.6, ease: "easeOut", delay: 0.1 }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold text-white/50 flex-shrink-0 font-display", children: [
                  modeLevels,
                  "/30"
                ] })
              ] })
            ]
          },
          selectedMode
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col gap-2", children: [
          showResume && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              "data-ocid": "home.resume_button",
              className: "relative w-full flex items-center gap-4 px-4 py-4 rounded-2xl overflow-hidden",
              style: {
                background: "linear-gradient(135deg, rgba(6,214,160,0.15) 0%, rgba(17,138,178,0.10) 100%)",
                border: "1px solid rgba(6,214,160,0.35)",
                boxShadow: "0 0 20px rgba(6,214,160,0.08)"
              },
              initial: { opacity: 0, x: -16 },
              animate: { opacity: 1, x: 0 },
              transition: {
                delay: 0.22,
                duration: 0.4,
                ease: [0.34, 1.56, 0.64, 1]
              },
              whileTap: { scale: 0.97 },
              onClick: () => navigate({ to: "/game" }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0",
                    style: {
                      background: "#06D6A0",
                      boxShadow: "0 0 12px rgba(6,214,160,0.6)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4 fill-[#0A0A1A] text-[#0A0A1A]" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold font-display text-white leading-tight", children: "Resume Game" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] text-white/40 mt-0.5 truncate", children: [
                    resumeLabel,
                    " · ",
                    formatTime(elapsed),
                    " elapsed"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-2 h-2 rounded-full animate-pulse flex-shrink-0",
                    style: { backgroundColor: "#06D6A0" }
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuRow,
            {
              ocid: "home.play_button",
              icon: Grid2x2,
              iconColor: "#4361EE",
              iconBg: "rgba(67,97,238,0.2)",
              label: "New Game",
              subtitle: "Choose your difficulty",
              onClick: () => navigate({ to: "/level-select", search: { mode: selectedMode } }),
              delay: 0.28
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuRow,
            {
              ocid: "home.daily_button",
              icon: Calendar,
              iconColor: dailyCompleted ? "#06D6A0" : "#FFD166",
              iconBg: dailyCompleted ? "rgba(6,214,160,0.2)" : "rgba(255,209,102,0.2)",
              label: "Daily Challenge",
              subtitle: dailyCompleted ? `${today} · ✓ Completed` : "Today's color puzzle",
              onClick: () => navigate({ to: "/daily" }),
              delay: 0.34,
              badge: dailyCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  className: "text-[11px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0",
                  style: {
                    color: "#06D6A0",
                    background: "rgba(6,214,160,0.15)",
                    border: "1px solid rgba(6,214,160,0.3)"
                  },
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  transition: { delay: 0.5, type: "spring", stiffness: 300 },
                  children: "✓"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-white/25 flex-shrink-0" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuRow,
            {
              ocid: "home.how_to_play_button",
              icon: BookOpen,
              iconColor: "#FF6B9D",
              iconBg: "rgba(255,107,157,0.2)",
              label: "How to Play",
              subtitle: "Learn the rules",
              onClick: () => navigate({ to: "/how-to-play" }),
              delay: 0.4
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuRow,
            {
              ocid: "home.stats_button",
              icon: ChartColumn,
              iconColor: "#FF6B9D",
              iconBg: "rgba(255,107,157,0.15)",
              label: "Statistics",
              onClick: () => navigate({ to: "/stats" }),
              delay: 0.46
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MenuRow,
            {
              ocid: "home.settings_button",
              icon: Settings,
              iconColor: "#06D6A0",
              iconBg: "rgba(6,214,160,0.15)",
              label: "Settings",
              onClick: () => navigate({ to: "/settings" }),
              delay: 0.52
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mt-auto pt-10 text-center text-xs text-muted-foreground/35", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " HueDoku Studio"
        ] })
      ]
    }
  );
}
export {
  HomePage as default
};
