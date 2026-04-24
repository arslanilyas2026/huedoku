import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-DjEu5d0X.js";
import { m as motion } from "./proxy-9sjQmw_1.js";
import { A as ArrowLeft } from "./arrow-left-BQSNP0R8.js";
import { A as AnimatePresence } from "./index-D-5MhXrR.js";
import { c as createLucideIcon } from "./createLucideIcon-bq_6S0Iu.js";
import { C as ChevronRight } from "./chevron-right-9RRuvva5.js";
import { H as Heart, L as Lightbulb } from "./lightbulb-BRMLuBz_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
const DEMO_COLORS = ["#FF3B5C", "#FFD166", "#4361EE"];
const DEMO_LABELS = ["Red", "Yellow", "Blue"];
const BASE_GRID = [
  { id: "r0c0", v: 0 },
  { id: "r0c1", v: null },
  { id: "r0c2", v: 2 },
  { id: "r1c0", v: 2 },
  { id: "r1c1", v: 1 },
  { id: "r1c2", v: null },
  { id: "r2c0", v: null },
  { id: "r2c1", v: 0 },
  { id: "r2c2", v: 1 }
];
function MiniCell({
  color,
  selected,
  highlight,
  glow,
  pulse,
  error,
  size = 60
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "relative flex items-center justify-center rounded-xl overflow-hidden",
      style: {
        width: size,
        height: size,
        background: selected ? "rgba(67,97,238,0.25)" : highlight ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.05)",
        border: selected ? "2px solid rgba(255,255,255,0.85)" : highlight ? `2px solid ${highlight === "row" ? "#FF3B5C70" : "#4361EE70"}` : "1px solid rgba(255,255,255,0.12)",
        boxShadow: glow && color ? `0 0 18px ${color}90, inset 0 0 8px ${color}30` : selected ? "inset 0 0 12px rgba(67,97,238,0.4)" : "none"
      },
      animate: pulse ? { scale: [1, 1.07, 1] } : { scale: 1 },
      transition: pulse ? {
        duration: 1.1,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut"
      } : {},
      children: color && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "rounded-lg",
          style: {
            width: "68%",
            height: "68%",
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}80`,
            border: error ? "2.5px solid #FF3B5C" : "none"
          },
          initial: { scale: 0 },
          animate: { scale: 1 },
          transition: { type: "spring", bounce: 0.5, duration: 0.35 }
        }
      )
    }
  );
}
function StepWelcome() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: BASE_GRID.map(({ id, v }) => /* @__PURE__ */ jsxRuntimeExports.jsx(MiniCell, { color: v !== null ? DEMO_COLORS[v] : null }, id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 items-center justify-center", children: DEMO_COLORS.map((hex, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-full",
        style: {
          width: 22,
          height: 22,
          backgroundColor: hex,
          boxShadow: `0 0 8px ${hex}80`
        },
        "aria-label": DEMO_LABELS[i]
      },
      hex
    )) })
  ] });
}
function StepSelectCell() {
  const [phase, setPhase] = reactExports.useState("idle");
  const targetId = "r0c1";
  reactExports.useEffect(() => {
    const cycle = () => {
      setPhase("idle");
      const t1 = setTimeout(() => setPhase("selected"), 1400);
      const t2 = setTimeout(() => cycle(), 3800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: BASE_GRID.map(({ id, v }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      MiniCell,
      {
        color: v !== null ? DEMO_COLORS[v] : null,
        selected: phase === "selected" && id === targetId,
        pulse: phase === "idle" && id === targetId
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: phase === "idle" ? "Tap an empty cell…" : "Cell selected!" })
  ] });
}
function StepFillColor() {
  const [phase, setPhase] = reactExports.useState(
    "waiting"
  );
  const [filledColor, setFilledColor] = reactExports.useState(null);
  const targetId = "r0c1";
  const fillColorIdx = 1;
  reactExports.useEffect(() => {
    const cycle = () => {
      setPhase("waiting");
      setFilledColor(null);
      const t1 = setTimeout(() => setPhase("filling"), 1400);
      const t2 = setTimeout(() => {
        setFilledColor(fillColorIdx);
        setPhase("filled");
      }, 2200);
      const t3 = setTimeout(() => cycle(), 5e3);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  const displayGrid = BASE_GRID.map(({ id, v }) => ({
    id,
    v: id === targetId ? filledColor !== null ? filledColor : null : v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: displayGrid.map(({ id, v }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      MiniCell,
      {
        color: v !== null ? DEMO_COLORS[v] : null,
        selected: id === targetId && phase === "filling",
        glow: id === targetId && phase === "filled"
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5 items-center", children: DEMO_COLORS.map((hex, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "rounded-full",
        style: {
          width: 34,
          height: 34,
          backgroundColor: hex,
          boxShadow: phase !== "waiting" && i === fillColorIdx ? `0 0 18px ${hex}cc, 0 0 8px ${hex}` : `0 0 4px ${hex}40`,
          border: phase !== "waiting" && i === fillColorIdx ? "2.5px solid #ffffffcc" : "2px solid transparent"
        },
        animate: phase === "filling" && i === fillColorIdx ? { scale: [1, 1.2, 1] } : { scale: 1 },
        transition: { duration: 0.4 },
        "aria-label": DEMO_LABELS[i]
      },
      hex
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: phase === "filled" ? "Color placed!" : phase === "filling" ? "Filling…" : "Select a color…" })
  ] });
}
function StepRules() {
  const [highlight, setHighlight] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const cycle = () => {
      setHighlight(null);
      const t1 = setTimeout(() => setHighlight("row"), 700);
      const t2 = setTimeout(() => setHighlight("col"), 2e3);
      const t3 = setTimeout(() => cycle(), 3800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  const getHighlight = (id) => {
    const row = Number(id[1]);
    const col = Number(id[3]);
    if (!highlight) return null;
    if (highlight === "row" && row === 0) return "row";
    if (highlight === "col" && col === 0) return "col";
    return null;
  };
  const fullGrid = [
    { id: "r0c0", v: 0 },
    { id: "r0c1", v: 1 },
    { id: "r0c2", v: 2 },
    { id: "r1c0", v: 2 },
    { id: "r1c1", v: 0 },
    { id: "r1c2", v: 1 },
    { id: "r2c0", v: 1 },
    { id: "r2c1", v: 2 },
    { id: "r2c2", v: 0 }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: fullGrid.map(({ id, v }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      MiniCell,
      {
        color: DEMO_COLORS[v],
        highlight: getHighlight(id)
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: highlight === "row" ? "Row highlighted ✓" : highlight === "col" ? "Column highlighted ✓" : "Watch the groups…" })
  ] });
}
function StepNoRepeats() {
  const [phase, setPhase] = reactExports.useState("normal");
  const errorTargetId = "r0c1";
  const errorGrid = [
    { id: "r0c0", v: 0 },
    // Red — already here
    { id: "r0c1", v: null },
    // empty — will be filled with Red (error)
    { id: "r0c2", v: 2 },
    { id: "r1c0", v: 2 },
    { id: "r1c1", v: 1 },
    { id: "r1c2", v: null },
    { id: "r2c0", v: null },
    { id: "r2c1", v: 0 },
    { id: "r2c2", v: 1 }
  ];
  reactExports.useEffect(() => {
    const cycle = () => {
      setPhase("normal");
      const t1 = setTimeout(() => setPhase("error"), 1500);
      const t2 = setTimeout(() => cycle(), 4e3);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  const displayGrid = errorGrid.map(({ id, v }) => ({
    id,
    v: id === errorTargetId && phase === "error" ? 0 : v
    // placing Red where Red already is in row
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "grid grid-cols-3 gap-2",
        animate: phase === "error" ? { x: [-4, 4, -4, 4, 0] } : { x: 0 },
        transition: phase === "error" ? { duration: 0.35 } : {},
        children: displayGrid.map(({ id, v }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          MiniCell,
          {
            color: v !== null ? DEMO_COLORS[v] : null,
            error: phase === "error" && (id === errorTargetId || id === "r0c0")
          },
          id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: phase === "error" ? "⚠ Same color twice! Mistake!" : "Placing a color…" })
  ] });
}
function StepMistakes() {
  const [lostHeart, setLostHeart] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const cycle = () => {
      setLostHeart(false);
      const t1 = setTimeout(() => setLostHeart(true), 1500);
      const t2 = setTimeout(() => cycle(), 4200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 items-center", children: [0, 1, 2].map((i) => {
      const isFilled = lostHeart ? i < 2 : i < 3;
      const isLosing = lostHeart && i === 2;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          animate: isLosing ? { scale: [1, 1.3, 0.7, 0.7], opacity: [1, 1, 0.25, 0.25] } : { scale: 1, opacity: 1 },
          transition: isLosing ? { duration: 0.65 } : {},
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Heart,
            {
              style: {
                width: 44,
                height: 44,
                color: isFilled ? "#FF3B5C" : "#ffffff15",
                fill: isFilled ? "#FF3B5C" : "transparent",
                stroke: isFilled ? "#FF3B5C" : "#ffffff20",
                filter: isFilled ? "drop-shadow(0 0 8px #FF3B5C)" : "none"
              }
            }
          )
        },
        i
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: lostHeart ? "One life lost — 2 remaining!" : "You have 3 lives…" })
  ] });
}
function StepHints() {
  const [phase, setPhase] = reactExports.useState("idle");
  reactExports.useEffect(() => {
    const cycle = () => {
      setPhase("idle");
      const t1 = setTimeout(() => setPhase("pulsing"), 1e3);
      const t2 = setTimeout(() => setPhase("used"), 2600);
      const t3 = setTimeout(() => cycle(), 5200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    };
    const cleanup = cycle();
    return cleanup;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex flex-col items-center justify-center gap-1.5 rounded-2xl",
        style: {
          width: 80,
          height: 80,
          background: phase !== "idle" ? "#FFD16618" : "#ffffff0a",
          border: `1px solid ${phase !== "idle" ? "#FFD16640" : "#ffffff12"}`
        },
        animate: phase === "pulsing" ? {
          boxShadow: [
            "0 0 0px #FFD16600",
            "0 0 30px #FFD16680",
            "0 0 0px #FFD16600"
          ]
        } : { boxShadow: "0 0 0px #FFD16600" },
        transition: phase === "pulsing" ? { duration: 1, repeat: Number.POSITIVE_INFINITY } : {},
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Lightbulb,
            {
              className: "w-7 h-7",
              style: { color: phase !== "idle" ? "#FFD166" : "#ffffff60" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-medium",
              style: { color: phase !== "idle" ? "#FFD16699" : "#ffffff40" },
              children: "Hint"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: phase === "used" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        className: "text-[#FFD166] text-sm font-semibold",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0 },
        children: "Hint used! ✓"
      },
      "used"
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        className: "text-white/50 text-xs text-center",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        children: phase === "idle" ? "Stuck? Use a hint…" : "Hint button activated!"
      },
      "idle"
    ) })
  ] });
}
const STEPS = [
  {
    title: "Welcome to HueDoku",
    description: "No numbers. Just colors. Pure logic. Fill the grid so every row and column has each color exactly once.",
    component: StepWelcome
  },
  {
    title: "Select a cell",
    description: "Tap any empty cell to select it. It will glow to show it's ready for a color.",
    component: StepSelectCell
  },
  {
    title: "Fill with color",
    description: "Tap a color from the palette below the grid to fill the selected cell.",
    component: StepFillColor
  },
  {
    title: "Follow the rules",
    description: "Every row and every column must contain each color exactly once — no repeats!",
    component: StepRules
  },
  {
    title: "No repeats allowed",
    description: "Same color twice in a row or column? That's a mistake! Watch the red flash.",
    component: StepNoRepeats
  },
  {
    title: "You have 3 lives",
    description: "3 mistakes and the game is over. Think before you place — every move counts!",
    component: StepMistakes
  },
  {
    title: "Use Hints wisely",
    description: "Stuck? Use a hint to reveal a cell — but you only get a few per game!",
    component: StepHints
  },
  {
    title: "Ready to play!",
    description: "Start with Mini 3×3 to learn the basics. Master it, then unlock 6×6 and 9×9!",
    component: StepWelcome
  }
];
function HowToPlayPage() {
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState(0);
  const [direction, setDirection] = reactExports.useState(1);
  const isLast = step === STEPS.length - 1;
  const isFirst = step === 0;
  function goNext() {
    if (isLast) {
      navigate({ to: "/level-select" });
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  }
  function goPrev() {
    if (isFirst) return;
    setDirection(-1);
    setStep((s) => s - 1);
  }
  const StepComponent = STEPS[step].component;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] overflow-hidden",
      "data-ocid": "how_to_play.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 60% 35% at 50% 5%, rgba(67,97,238,0.09) 0%, transparent 65%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-4 px-5 pt-14 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "how_to_play.back_button",
              onClick: () => navigate({ to: "/home" }),
              className: "w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors flex-shrink-0",
              whileTap: { scale: 0.92 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-white", children: "How to Play" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "how_to_play.skip_button",
              onClick: () => navigate({ to: "/level-select" }),
              className: "ml-auto text-xs text-white/35 hover:text-white/60 transition-colors font-medium",
              children: "Skip"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex justify-center gap-2 pb-5", children: STEPS.map((_s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "rounded-full transition-all duration-300",
            animate: {
              width: i === step ? 24 : 8,
              backgroundColor: i === step ? "#9b87f5" : i < step ? "#9b87f540" : "#ffffff20"
            },
            style: { height: 8 }
          },
          i
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex-1 flex flex-col px-5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            custom: direction,
            variants: {
              enter: (d) => ({ x: d * 60, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d) => ({ x: d * -60, opacity: 0 })
            },
            initial: "enter",
            animate: "center",
            exit: "exit",
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
            className: "flex flex-col items-center gap-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest",
                  style: {
                    color: "#9b87f5",
                    background: "rgba(155,135,245,0.12)",
                    border: "1px solid rgba(155,135,245,0.25)"
                  },
                  children: [
                    "Step ",
                    step + 1,
                    " of ",
                    STEPS.length
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full rounded-3xl p-7 flex items-center justify-center",
                  style: {
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    minHeight: 200
                  },
                  "data-ocid": `how_to_play.step_${step + 1}_demo`,
                  children: isLast ? (
                    /* Final step: show color trio as celebration */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [
                        "#FF3B5C",
                        "#FFD166",
                        "#4361EE",
                        "#06D6A0",
                        "#FF8C42",
                        "#7B2D8B"
                      ].map((hex) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "rounded-full",
                          style: {
                            width: 28,
                            height: 28,
                            backgroundColor: hex,
                            boxShadow: `0 0 12px ${hex}80`
                          },
                          animate: { scale: [1, 1.15, 1] },
                          transition: {
                            duration: 1.4,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                            delay: Math.random() * 0.8
                          }
                        },
                        hex
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs text-center", children: "All modes await you!" })
                    ] })
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(StepComponent, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center px-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-white mb-2", children: STEPS[step].title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/55 leading-relaxed", children: STEPS[step].description })
              ] })
            ]
          },
          step
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-5 pb-10 pt-6 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "how_to_play.prev_button",
              onClick: goPrev,
              disabled: isFirst,
              className: "w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-150 disabled:opacity-20 disabled:cursor-not-allowed",
              style: {
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)"
              },
              whileTap: !isFirst ? { scale: 0.92 } : void 0,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-white/70" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": "how_to_play.next_button",
              onClick: goNext,
              className: "flex-1 h-12 rounded-2xl font-display font-bold text-sm tracking-wide transition-all duration-150 active:scale-[0.98]",
              style: {
                background: isLast ? "linear-gradient(135deg, #4361EE 0%, #7B2D8B 100%)" : "rgba(155,135,245,0.15)",
                border: isLast ? "none" : "1px solid rgba(155,135,245,0.3)",
                color: isLast ? "#fff" : "#9b87f5",
                boxShadow: isLast ? "0 0 24px rgba(67,97,238,0.4)" : "none"
              },
              whileTap: { scale: 0.97 },
              children: isLast ? "Let's Play!" : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-1", children: [
                "Next ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              ] })
            }
          )
        ] })
      ]
    }
  );
}
export {
  HowToPlayPage as default
};
