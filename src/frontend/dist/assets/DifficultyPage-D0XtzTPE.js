import { u as useNavigate, j as jsxRuntimeExports } from "./index-D4nf5oJX.js";
import { u as useGameStore } from "./gameStore-DvFDS6d6.js";
import { G as GAME_COLORS, C as COLOR_VALUES } from "./game-DzXxK-_f.js";
import { m as motion } from "./proxy-Bd7exLMX.js";
import { A as ArrowLeft } from "./arrow-left-DfqkvEdp.js";
import { c as createLucideIcon } from "./createLucideIcon-UL-sGNjL.js";
import { C as Clock } from "./clock-DubkpgUn.js";
import "./sounds-XMHH0pp-.js";
import "./storage-DE54UAH4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
];
const Grid3x3 = createLucideIcon("grid-3x3", __iconNode);
const DIFFICULTIES = [
  {
    id: "easy",
    label: "Easy",
    description: "More colors revealed to guide you. Perfect for learning the ropes.",
    estimatedTime: "5–10 min",
    clues: 35,
    accentColor: "#06D6A0",
    glowColor: "#06D6A080",
    gradient: "linear-gradient(135deg, rgba(6,214,160,0.12) 0%, rgba(17,138,178,0.08) 100%)",
    borderColor: "rgba(6,214,160,0.25)",
    ocid: "difficulty.easy_button",
    tagline: "Relaxed"
  },
  {
    id: "medium",
    label: "Medium",
    description: "Balanced challenge. Think ahead and use deduction to solve each row.",
    estimatedTime: "10–20 min",
    clues: 27,
    accentColor: "#FF8C42",
    glowColor: "#FF8C4280",
    gradient: "linear-gradient(135deg, rgba(255,209,102,0.12) 0%, rgba(255,140,66,0.08) 100%)",
    borderColor: "rgba(255,140,66,0.25)",
    ocid: "difficulty.medium_button",
    tagline: "Balanced"
  },
  {
    id: "hard",
    label: "Hard",
    description: "Very few hints. Only for those who can hold the full grid in mind.",
    estimatedTime: "20–40 min",
    clues: 20,
    accentColor: "#FF3B5C",
    glowColor: "#FF3B5C80",
    gradient: "linear-gradient(135deg, rgba(255,59,92,0.12) 0%, rgba(123,45,139,0.08) 100%)",
    borderColor: "rgba(255,59,92,0.25)",
    ocid: "difficulty.hard_button",
    tagline: "Expert"
  }
];
const DOT_COLORS = GAME_COLORS.map((c) => COLOR_VALUES[c]);
const DOT_ROWS = [
  [DOT_COLORS[0], DOT_COLORS[1], DOT_COLORS[2]],
  [DOT_COLORS[3], DOT_COLORS[4], DOT_COLORS[5]],
  [DOT_COLORS[6], DOT_COLORS[7], DOT_COLORS[8]]
];
function DotGridPreview({ clues }) {
  const filledDots = Math.round(clues / 81 * 9);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1.5 flex-shrink-0", children: DOT_ROWS.flat().map((color, j) => {
    const isFilled = j < filledDots;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-4 h-4 rounded-md",
        style: {
          backgroundColor: isFilled ? color : "rgba(255,255,255,0.06)",
          boxShadow: isFilled ? `0 0 6px ${color}90` : "none",
          transition: "background-color 0.2s"
        }
      },
      j
    );
  }) });
}
function DifficultyPage() {
  const navigate = useNavigate();
  const { startGame } = useGameStore();
  function handleSelect(diff) {
    startGame("classic", diff, 1);
    navigate({ to: "/game" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-12",
      "data-ocid": "difficulty.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-14 pb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "difficulty.back_button",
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
                children: "Choose Difficulty"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                className: "text-xs text-white/40 mt-0.5",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.1 },
                children: "Select your challenge level"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "rounded-2xl p-5 mb-7 flex items-center gap-5",
            style: {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)"
            },
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1, type: "spring", bounce: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "grid grid-cols-3 gap-1.5 p-3 rounded-xl flex-shrink-0",
                  style: { background: "rgba(255,255,255,0.04)" },
                  children: DOT_ROWS.flat().map((color, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "w-7 h-7 rounded-lg",
                      style: {
                        backgroundColor: color,
                        boxShadow: `0 0 8px ${color}70`
                      },
                      initial: { opacity: 0, scale: 0.5 },
                      animate: { opacity: 1, scale: 1 },
                      transition: {
                        delay: 0.15 + j * 0.04,
                        type: "spring",
                        bounce: 0.4
                      }
                    },
                    j
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { className: "w-3.5 h-3.5 text-white/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-white/40 uppercase tracking-wider", children: "HueDoku" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white font-display font-semibold text-base leading-snug", children: [
                  "9 colors.",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  "9 rows. 9 columns."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs mt-1", children: "No number, just color." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3.5", "data-ocid": "difficulty.list", children: DIFFICULTIES.map(
          ({
            id,
            label,
            description,
            estimatedTime,
            clues,
            accentColor,
            glowColor,
            gradient,
            borderColor,
            ocid,
            tagline
          }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              "data-ocid": ocid,
              className: "w-full rounded-2xl p-5 text-left relative overflow-hidden",
              style: {
                background: gradient,
                border: `1px solid ${borderColor}`
              },
              whileHover: {
                scale: 1.015,
                boxShadow: `0 0 30px ${glowColor}30`
              },
              whileTap: { scale: 0.98 },
              onClick: () => handleSelect(id),
              initial: { opacity: 0, x: 60 },
              animate: { opacity: 1, x: 0 },
              transition: {
                delay: 0.18 + i * 0.1,
                type: "spring",
                stiffness: 260,
                damping: 24
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2",
                    style: {
                      background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DotGridPreview, { clues }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xl font-display font-bold",
                          style: { color: accentColor },
                          children: label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
                          style: {
                            color: accentColor,
                            background: `${accentColor}18`,
                            border: `1px solid ${accentColor}30`
                          },
                          children: tagline
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50 leading-relaxed mb-2.5", children: description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-1 text-[11px] font-medium",
                          style: { color: accentColor },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "w-1.5 h-1.5 rounded-full",
                                style: { background: accentColor }
                              }
                            ),
                            clues,
                            " clues"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11px] text-white/30", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                        estimatedTime
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-4xl font-display font-black opacity-10 self-center select-none flex-shrink-0",
                      style: { color: accentColor },
                      children: i + 1
                    }
                  )
                ] })
              ]
            },
            id
          )
        ) })
      ]
    }
  );
}
export {
  DifficultyPage as default
};
