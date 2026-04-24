import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DjEu5d0X.js";
import { f as formatTime } from "./formatTime-DE8aADJR.js";
import { h as haptic, g as HAPTIC_GAMEOVER } from "./haptics-DFKJl0pv.js";
import { u as useGameStore, a as getCellsForMode } from "./gameStore-DFhKiC1A.js";
import { m as motion } from "./proxy-9sjQmw_1.js";
import { c as createLucideIcon } from "./createLucideIcon-bq_6S0Iu.js";
import { R as RefreshCw, H as House } from "./refresh-cw-CZmiJXRM.js";
import "./settingsStore-Bb4_cbWp.js";
import "./sounds-XMHH0pp-.js";
import "./storage-De2iMBRC.js";
import "./game-DzXxK-_f.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M16 16s-1.5-2-4-2-4 2-4 2", key: "epbg0q" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
];
const Frown = createLucideIcon("frown", __iconNode);
function GameOverPage() {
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
    startGame
  } = useGameStore();
  reactExports.useEffect(() => {
    haptic(HAPTIC_GAMEOVER);
  }, []);
  const totalCells = getCellsForMode(mode);
  const filledCells = grid.filter((c) => c !== null).length;
  const progressPct = Math.round(filledCells / totalCells * 100);
  function handleTryAgain() {
    resetGame();
    startGame(mode, difficulty, level, source);
    navigate({ to: "/game" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col items-center justify-center bg-[#0A0A1A] px-6 text-center relative overflow-hidden",
      "data-ocid": "gameover.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 40% at 50% 40%, #FF3B5C18 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-6 max-w-sm w-full",
            initial: { y: 80, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            transition: {
              type: "spring",
              stiffness: 220,
              damping: 22,
              duration: 0.55
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-28 h-28 rounded-full flex items-center justify-center",
                  style: { background: "#FF3B5C12", border: "2px solid #FF3B5C35" },
                  initial: { scale: 0 },
                  animate: { scale: [0, 1.12, 1] },
                  transition: { duration: 0.55, times: [0, 0.65, 1] },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      animate: {
                        rotate: [0, -14, 14, -8, 8, -4, 0],
                        scale: [1, 1.05, 1.05, 1.02, 1.02, 1, 1]
                      },
                      transition: { delay: 0.6, duration: 0.55 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Frown,
                        {
                          size: 52,
                          strokeWidth: 1.8,
                          style: {
                            color: "#FF3B5C",
                            filter: "drop-shadow(0 0 12px #FF3B5C80)"
                          }
                        }
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.3 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "text-4xl font-display font-bold",
                        style: { color: "#FF3B5C", textShadow: "0 0 30px #FF3B5C60" },
                        children: "Game Over"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1.5 text-sm capitalize tracking-wide", children: [
                      "Too many mistakes · ",
                      difficulty,
                      " Level ",
                      level
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full rounded-2xl py-4 px-5",
                  style: { background: "#ffffff07", border: "1px solid #ffffff10" },
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.42 },
                  "data-ocid": "gameover.progress_card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Progress" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground", children: [
                        filledCells,
                        " / ",
                        totalCells,
                        " cells"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-full h-2 rounded-full overflow-hidden",
                        style: { background: "#ffffff12" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            className: "h-full rounded-full",
                            style: { background: "linear-gradient(90deg, #FF3B5C, #FF8C42)" },
                            initial: { width: 0 },
                            animate: { width: `${progressPct}%` },
                            transition: { delay: 0.7, duration: 0.6, ease: "easeOut" }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2 text-right", children: [
                      progressPct,
                      "% complete"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "w-full grid grid-cols-2 gap-3",
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.5 },
                  "data-ocid": "gameover.stats_row",
                  children: [
                    { label: "Time Survived", value: formatTime(elapsed) },
                    { label: "Mistakes Made", value: `${mistakes}/3` }
                  ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl py-4 px-3 flex flex-col items-center",
                      style: { background: "#ffffff08", border: "1px solid #ffffff12" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-display font-bold text-foreground", children: value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-0.5", children: label })
                      ]
                    },
                    label
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  className: "text-sm text-muted-foreground",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 0.65 },
                  children: progressPct >= 70 ? "So close! Give it another shot 💪" : progressPct >= 40 ? "Keep practicing — you'll get there!" : "Everyone starts somewhere. Try again!"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "w-full flex flex-col gap-3",
                  initial: { opacity: 0, y: 14 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.68 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "gameover.try_again_button",
                        onClick: handleTryAgain,
                        className: "w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95",
                        style: { background: "#FF3B5C", boxShadow: "0 0 28px #FF3B5C50" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 18 }),
                          "Try Again"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "gameover.home_button",
                        onClick: () => navigate({ to: "/home" }),
                        className: "w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 15 }),
                          "Go Home"
                        ]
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
export {
  GameOverPage as default
};
