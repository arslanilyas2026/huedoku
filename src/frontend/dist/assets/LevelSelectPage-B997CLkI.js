import { u as useNavigate, c as useSearch, r as reactExports, j as jsxRuntimeExports } from "./index-8S03BbRD.js";
import { u as useGameStore } from "./gameStore-DtC57POD.js";
import { u as useProgressStore } from "./progressStore-DqjxefQm.js";
import { M as MODES, a as MODE_COLORS, C as COLOR_VALUES } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-Dg4DRvzN.js";
import { A as ArrowLeft } from "./arrow-left-Cimxam7j.js";
import { L as Lock } from "./lock-D0M8b-fg.js";
import { S as Star } from "./star-BQbd7f5G.js";
import "./sounds-XMHH0pp-.js";
import "./storage-DyTJJ3TF.js";
import "./createLucideIcon-BFt5J5zr.js";
const DIFFICULTIES = [
  { key: "easy", label: "Easy", color: "#06D6A0" },
  { key: "medium", label: "Medium", color: "#FFD166" },
  { key: "hard", label: "Hard", color: "#FF3B5C" }
];
function StarRow({ count, max = 3 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from({ length: max }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      className: "w-3 h-3",
      style: {
        fill: i < count ? "#FFD166" : "transparent",
        color: i < count ? "#FFD166" : "rgba(255,255,255,0.15)"
      }
    },
    i
  )) });
}
function LevelSelectPage() {
  var _a;
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const rawMode = (search == null ? void 0 : search.mode) ?? "mini";
  const validModes = ["mini", "mid", "classic"];
  const mode = validModes.includes(rawMode) ? rawMode : "mini";
  const { startGame } = useGameStore();
  const { isLevelUnlocked, getLevelProgress, isModeUnlocked } = useProgressStore();
  const [selectedDifficulty, setSelectedDifficulty] = reactExports.useState("easy");
  reactExports.useEffect(() => {
    if (!isModeUnlocked(mode)) {
      navigate({ to: "/home" });
    }
  }, [mode, isModeUnlocked, navigate]);
  const modeInfo = MODES[mode];
  const modeColors = MODE_COLORS[mode];
  function handleLevelTap(level) {
    if (!isLevelUnlocked(mode, selectedDifficulty, level)) return;
    startGame(mode, selectedDifficulty, level, "regular");
    navigate({ to: "/game" });
  }
  function isCurrentLevel(level) {
    const progress = getLevelProgress(mode, selectedDifficulty, level);
    if (progress == null ? void 0 : progress.completed) return false;
    if (!isLevelUnlocked(mode, selectedDifficulty, level)) return false;
    for (let l = 1; l < level; l++) {
      const p = getLevelProgress(mode, selectedDifficulty, l);
      if (!(p == null ? void 0 : p.completed)) return false;
    }
    return true;
  }
  const diffColor = ((_a = DIFFICULTIES.find((d) => d.key === selectedDifficulty)) == null ? void 0 : _a.color) ?? "#4361EE";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-10 relative overflow-hidden",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.4, ease: "easeOut" },
      "data-ocid": "level_select.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 35% at 50% 0%, rgba(67,97,238,0.08) 0%, transparent 60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3 pt-14 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "level_select.back_button",
              className: "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
              style: {
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)"
              },
              whileTap: { scale: 0.92 },
              onClick: () => navigate({ to: "/home" }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 text-white/70" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold font-display text-white leading-tight", children: "Choose Level" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-white/40 mt-0.5", children: [
              modeInfo.name,
              " ",
              modeInfo.gridSize,
              "×",
              modeInfo.gridSize,
              " —",
              " ",
              modeInfo.description
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 items-center flex-shrink-0", children: modeColors.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "relative z-10 mb-5",
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1, duration: 0.35 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex rounded-2xl p-1 gap-1",
                style: {
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.07)"
                },
                "data-ocid": "level_select.difficulty_tabs",
                children: DIFFICULTIES.map(({ key, label, color }) => {
                  const isSelected = selectedDifficulty === key;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": `level_select.difficulty_tab.${key}`,
                      className: "flex-1 py-2 px-3 rounded-xl text-sm font-semibold font-display transition-all duration-200",
                      style: isSelected ? {
                        background: `${color}25`,
                        border: `1px solid ${color}55`,
                        color,
                        boxShadow: `0 0 12px ${color}30`
                      } : {
                        background: "transparent",
                        border: "1px solid transparent",
                        color: "rgba(255,255,255,0.4)"
                      },
                      onClick: () => setSelectedDifficulty(key),
                      children: label
                    },
                    key
                  );
                })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative z-10 grid grid-cols-2 gap-3",
            "data-ocid": "level_select.level_grid",
            children: Array.from({ length: 10 }, (_, i) => i + 1).map((level) => {
              const unlocked = isLevelUnlocked(mode, selectedDifficulty, level);
              const progress = getLevelProgress(mode, selectedDifficulty, level);
              const completed = (progress == null ? void 0 : progress.completed) ?? false;
              const stars = (progress == null ? void 0 : progress.stars) ?? 0;
              const isCurrent = isCurrentLevel(level);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.button,
                {
                  type: "button",
                  "data-ocid": `level_select.level.${level}`,
                  className: "relative flex flex-col items-center justify-center rounded-2xl py-5 px-3 transition-all duration-150",
                  style: unlocked ? isCurrent ? {
                    background: `linear-gradient(135deg, ${diffColor}20 0%, ${diffColor}10 100%)`,
                    border: `1px solid ${diffColor}55`,
                    boxShadow: `0 0 16px ${diffColor}20`
                  } : completed ? {
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)"
                  } : {
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)"
                  } : {
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    opacity: 0.5
                  },
                  initial: { opacity: 0, scale: 0.85, y: 8 },
                  animate: { opacity: unlocked ? 1 : 0.5, scale: 1, y: 0 },
                  transition: {
                    delay: 0.15 + (level - 1) * 0.05,
                    duration: 0.35,
                    ease: [0.34, 1.56, 0.64, 1]
                  },
                  whileTap: unlocked ? { scale: 0.95 } : {},
                  onClick: () => handleLevelTap(level),
                  disabled: !unlocked,
                  children: [
                    !unlocked && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-white/20" }) }),
                    isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "absolute inset-0 rounded-2xl pointer-events-none",
                        style: { border: `1px solid ${diffColor}`, opacity: 0.6 },
                        animate: { opacity: [0.3, 0.7, 0.3] },
                        transition: {
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-3xl font-bold font-display leading-none mb-2",
                        style: {
                          color: !unlocked ? "rgba(255,255,255,0.2)" : isCurrent ? diffColor : completed ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.6)"
                        },
                        children: level
                      }
                    ),
                    completed ? /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { count: stars }) : unlocked ? /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { count: 0 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3" }),
                    isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "absolute -top-1.5 -right-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full",
                        style: { background: diffColor, color: "#0A0A1A" },
                        initial: { scale: 0 },
                        animate: { scale: 1 },
                        transition: {
                          delay: 0.4 + (level - 1) * 0.05,
                          type: "spring",
                          stiffness: 400
                        },
                        children: "NEXT"
                      }
                    )
                  ]
                },
                level
              );
            })
          }
        )
      ]
    }
  );
}
export {
  LevelSelectPage as default
};
