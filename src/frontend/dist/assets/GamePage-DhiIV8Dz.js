import { j as jsxRuntimeExports, u as useNavigate, r as reactExports } from "./index-D4nf5oJX.js";
import { f as formatTime } from "./formatTime-DE8aADJR.js";
import { h as haptic, H as HAPTIC_SELECT, a as HAPTIC_ERROR, b as HAPTIC_PLACE, c as HAPTIC_UNDO, d as HAPTIC_HINT, e as HAPTIC_BOX } from "./haptics-CE520eIp.js";
import { u as useGameStore, a as getCellsForMode } from "./gameStore-DvFDS6d6.js";
import { u as useSettingsStore } from "./settingsStore-eaNFHeSQ.js";
import { u as useStatsStore } from "./statsStore-CKvENVva.js";
import { a as MODE_COLORS, M as MODES, C as COLOR_VALUES, b as COLOR_LABELS } from "./game-DzXxK-_f.js";
import { P as Play } from "./play-DHvyL6NQ.js";
import { c as createLucideIcon } from "./createLucideIcon-UL-sGNjL.js";
import { m as motion } from "./proxy-Bd7exLMX.js";
import { L as Lightbulb, H as Heart } from "./lightbulb-43lhfr3j.js";
import { A as AnimatePresence } from "./index-DmZjxcjK.js";
import "./sounds-XMHH0pp-.js";
import "./storage-DE54UAH4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",
      key: "182aya"
    }
  ],
  ["path", { d: "M22 21H7", key: "t4ddhn" }],
  ["path", { d: "m5 11 9 9", key: "1mo9qw" }]
];
const Eraser = createLucideIcon("eraser", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
];
const Pause = createLucideIcon("pause", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
];
const Redo2 = createLucideIcon("redo-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
];
const Undo2 = createLucideIcon("undo-2", __iconNode);
const COLOR_SYMBOLS = {
  red: "●",
  // filled circle
  orange: "■",
  // filled square
  yellow: "▲",
  // filled triangle
  green: "★",
  // filled star
  teal: "♦",
  // filled diamond
  blue: "✚",
  // filled plus/cross
  purple: "⬟",
  // filled pentagon (or fallback: ⬡)
  pink: "♥",
  // filled heart
  white: "✦"
  // 4-point star
};
const DARK_SYMBOL_COLORS = {
  white: true,
  yellow: true
};
function ColorblindSymbol({
  color,
  size,
  className = ""
}) {
  const symbol = COLOR_SYMBOLS[color];
  const isDark = !!DARK_SYMBOL_COLORS[color];
  const symbolColor = isDark ? "#111111" : "#ffffff";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `absolute inset-0 flex items-center justify-center pointer-events-none select-none ${className}`,
      style: {
        zIndex: 10,
        fontSize: size !== void 0 ? `${size}px` : "40%",
        color: symbolColor,
        lineHeight: 1,
        fontFamily: "system-ui, -apple-system, 'Segoe UI Symbol', 'Apple Color Emoji', sans-serif",
        // Subtle text shadow so symbol is visible even on mid-tones
        textShadow: isDark ? "0 1px 2px rgba(255,255,255,0.3)" : "0 1px 3px rgba(0,0,0,0.6)"
      },
      "aria-hidden": "true",
      children: symbol
    }
  );
}
function getGridSize(mode) {
  return MODES[mode].gridSize;
}
function getBoxRows(mode) {
  return MODES[mode].boxRows;
}
function getBoxCols(mode) {
  return MODES[mode].boxCols;
}
function getBoxIndexForMode(idx, mode) {
  if (mode === "mini") return -1;
  const gs = getGridSize(mode);
  const br = getBoxRows(mode);
  const bc = getBoxCols(mode);
  const row = Math.floor(idx / gs);
  const col = idx % gs;
  return Math.floor(row / br) * (gs / bc) + Math.floor(col / bc);
}
function getBoxCellsForMode(idx, mode) {
  const cells = /* @__PURE__ */ new Set();
  if (mode === "mini") return cells;
  const gs = getGridSize(mode);
  const br = getBoxRows(mode);
  const bc = getBoxCols(mode);
  const row = Math.floor(idx / gs);
  const col = idx % gs;
  const boxRow = Math.floor(row / br) * br;
  const boxCol = Math.floor(col / bc) * bc;
  for (let r = boxRow; r < boxRow + br; r++) {
    for (let c = boxCol; c < boxCol + bc; c++) {
      cells.add(r * gs + c);
    }
  }
  return cells;
}
function isBoxCompleteForMode(grid, boxIdx, mode) {
  if (mode === "mini") return false;
  const gs = getGridSize(mode);
  const br = getBoxRows(mode);
  const bc = getBoxCols(mode);
  const boxesPerRow = gs / bc;
  const startRow = Math.floor(boxIdx / boxesPerRow) * br;
  const startCol = boxIdx % boxesPerRow * bc;
  for (let r = startRow; r < startRow + br; r++) {
    for (let c = startCol; c < startCol + bc; c++) {
      if (grid[r * gs + c] === null) return false;
    }
  }
  return true;
}
function rowHighlight(sel, idx, gs) {
  if (sel === null) return false;
  return Math.floor(sel / gs) === Math.floor(idx / gs);
}
function colHighlight(sel, idx, gs) {
  if (sel === null) return false;
  return sel % gs === idx % gs;
}
function boxHighlight(sel, idx, mode) {
  if (sel === null || mode === "mini") return false;
  return getBoxIndexForMode(sel, mode) === getBoxIndexForMode(idx, mode);
}
function hasBorderRight(col, mode) {
  if (mode === "mini") return false;
  const bc = getBoxCols(mode);
  const gs = getGridSize(mode);
  return col % bc === bc - 1 && col !== gs - 1;
}
function hasBorderBottom(row, mode) {
  if (mode === "mini") return false;
  const br = getBoxRows(mode);
  const gs = getGridSize(mode);
  return row % br === br - 1 && row !== gs - 1;
}
function MistakeHeart({ filled, index, mistakes }) {
  const lostJustNow = filled && index === mistakes - 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      animate: lostJustNow ? { scale: [1, 1.4, 1] } : { scale: 1 },
      transition: { duration: 0.3 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Heart,
        {
          className: "w-5 h-5",
          style: {
            color: filled ? "#FF3B5C" : "transparent",
            fill: filled ? "#FF3B5C" : "transparent",
            stroke: filled ? "#FF3B5C" : "#ffffff25",
            filter: filled ? "drop-shadow(0 0 4px #FF3B5C)" : "none"
          }
        }
      )
    }
  );
}
function ActionTile({
  ocid,
  icon,
  label,
  onClick,
  disabled = false,
  accentColor,
  accentBg
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": ocid,
      onClick,
      disabled,
      className: "flex flex-col items-center justify-center gap-1 rounded-2xl transition-all duration-150 active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed",
      style: {
        width: 64,
        height: 64,
        background: accentBg ?? "#ffffff0a",
        border: `1px solid ${accentColor ? `${accentColor}35` : "#ffffff12"}`
      },
      children: [
        icon,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-[10px] font-medium leading-none",
            style: { color: accentColor ?? "#ffffff55" },
            children: label
          }
        )
      ]
    }
  );
}
function gridColsClass(mode) {
  if (mode === "mini") return "grid-cols-3";
  if (mode === "mid") return "grid-cols-6";
  return "grid-cols-9";
}
function GamePage() {
  const navigate = useNavigate();
  const timerRef = reactExports.useRef(null);
  const [glowBoxCells, setGlowBoxCells] = reactExports.useState(/* @__PURE__ */ new Set());
  const [hintGlowCells, setHintGlowCells] = reactExports.useState(/* @__PURE__ */ new Set());
  const prevFilledRef = reactExports.useRef(0);
  const prevGridRef = reactExports.useRef(Array(81).fill(null));
  const {
    grid,
    clues,
    errors,
    selectedCell,
    selectedColor,
    hintsRemaining,
    mistakes,
    elapsed,
    difficulty,
    mode,
    level,
    source,
    isComplete,
    isPaused,
    isGameOver,
    isActive,
    selectCell,
    selectColor,
    eraseCell,
    togglePause,
    tick,
    loadSaved,
    startGame,
    resetGame,
    undoMove,
    redoMove,
    moveHistory,
    redoStack,
    moveCount
  } = useGameStore();
  const { recordLoss } = useStatsStore();
  const { animationsEnabled, autoCheck, colorblindMode } = useSettingsStore();
  const gridSize = reactExports.useMemo(() => getGridSize(mode), [mode]);
  const totalCells = reactExports.useMemo(() => getCellsForMode(mode), [mode]);
  const modeColors = reactExports.useMemo(() => MODE_COLORS[mode], [mode]);
  const modeName = MODES[mode].name;
  const canUndo = moveHistory.length > 0;
  const canRedo = redoStack.length > 0;
  reactExports.useEffect(() => {
    if (!isActive && !isComplete && !isGameOver) {
      const loaded = loadSaved();
      if (!loaded) navigate({ to: "/home" });
    }
  }, []);
  reactExports.useEffect(() => {
    if (isActive && !isPaused) {
      timerRef.current = setInterval(() => tick(), 1e3);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isPaused, tick]);
  reactExports.useEffect(() => {
    if (mode === "mini") return;
    const prevGrid = prevGridRef.current;
    const prevFilled = prevFilledRef.current;
    const curFilled = grid.filter((v) => v !== null).length;
    if (curFilled > prevFilled) {
      const newlyFilled = [];
      for (let i = 0; i < totalCells; i++) {
        if (grid[i] !== null && prevGrid[i] === null) newlyFilled.push(i);
      }
      const newGlowCells = /* @__PURE__ */ new Set();
      for (const idx of newlyFilled) {
        const boxIdx = getBoxIndexForMode(idx, mode);
        if (boxIdx >= 0 && isBoxCompleteForMode(grid, boxIdx, mode)) {
          for (const cell of getBoxCellsForMode(idx, mode))
            newGlowCells.add(cell);
        }
      }
      if (newGlowCells.size > 0) {
        setGlowBoxCells(newGlowCells);
        setTimeout(() => setGlowBoxCells(/* @__PURE__ */ new Set()), 600);
        if (mode === "classic") haptic(HAPTIC_BOX);
      }
    }
    prevGridRef.current = [...grid];
    prevFilledRef.current = curFilled;
  }, [grid, mode, totalCells]);
  reactExports.useEffect(() => {
    if (isComplete) {
      const hintsUsed = 3 - hintsRemaining;
      const t = setTimeout(
        () => navigate({
          to: "/victory",
          state: {
            isDaily: source === "daily",
            mode,
            difficulty,
            level,
            elapsed,
            mistakes,
            hintsUsed
          }
        }),
        1500
      );
      return () => clearTimeout(t);
    }
  }, [
    isComplete,
    difficulty,
    elapsed,
    mode,
    level,
    source,
    mistakes,
    hintsRemaining,
    navigate
  ]);
  reactExports.useEffect(() => {
    if (isGameOver) {
      recordLoss(mode, mistakes);
      const t = setTimeout(() => navigate({ to: "/game-over" }), 1200);
      return () => clearTimeout(t);
    }
  }, [isGameOver, mode, mistakes, recordLoss, navigate]);
  const handleCellPress = reactExports.useCallback(
    (idx) => {
      if (isPaused || !isActive) return;
      haptic(HAPTIC_SELECT);
      selectCell(idx);
    },
    [isPaused, isActive, selectCell]
  );
  const handleColorPress = reactExports.useCallback(
    (color) => {
      if (isPaused || !isActive) return;
      const mistakesBefore = useGameStore.getState().mistakes;
      const cellBefore = useGameStore.getState().selectedCell;
      selectColor(color);
      if (cellBefore !== null) {
        const mistakesAfter = useGameStore.getState().mistakes;
        if (mistakesAfter > mistakesBefore) {
          haptic(HAPTIC_ERROR);
        } else {
          haptic(HAPTIC_PLACE);
        }
      }
    },
    [isPaused, isActive, selectColor]
  );
  const handleHint = reactExports.useCallback(() => {
    if (hintsRemaining <= 0 || !isActive || isPaused) return;
    haptic(HAPTIC_HINT);
    const emptyBefore = grid.map((v, i) => v === null ? i : -1).filter((i) => i !== -1);
    const applyHintAction = useGameStore.getState().useHint;
    applyHintAction();
    setTimeout(() => {
      const newGrid = useGameStore.getState().grid;
      for (const idx of emptyBefore) {
        if (newGrid[idx] !== null) {
          setHintGlowCells(/* @__PURE__ */ new Set([idx]));
          setTimeout(() => setHintGlowCells(/* @__PURE__ */ new Set()), 700);
          break;
        }
      }
    }, 50);
  }, [hintsRemaining, isActive, isPaused, grid]);
  const handleRestart = reactExports.useCallback(() => {
    resetGame();
    startGame(mode, difficulty, level, source);
  }, [resetGame, startGame, mode, difficulty, level, source]);
  const handleUndo = reactExports.useCallback(() => {
    if (!canUndo || isPaused || !isActive) return;
    undoMove();
    haptic(HAPTIC_UNDO);
  }, [canUndo, isPaused, isActive, undoMove]);
  const handleRedo = reactExports.useCallback(() => {
    if (!canRedo || isPaused || !isActive) return;
    redoMove();
  }, [canRedo, isPaused, isActive, redoMove]);
  const cellGap = mode === "mini" ? "gap-1" : "gap-px";
  const gridPadding = mode === "mini" ? "p-2" : "p-px";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-dvh flex flex-col bg-[#0A0A1A] select-none overflow-hidden",
      "data-ocid": "game.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-safe-top pt-10 pb-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs uppercase tracking-widest font-semibold",
                style: { color: "#ffffff40" },
                children: source === "daily" ? `Daily #${level} — ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}` : `${modeName} · ${difficulty} Lv.${level}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "font-mono text-xl font-bold tabular-nums leading-none",
                style: { color: isPaused ? "#FFD166" : "#ffffffcc" },
                "data-ocid": "game.timer",
                children: formatTime(elapsed)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-xs tabular-nums leading-none mt-0.5",
                style: { color: "#ffffff40" },
                "data-ocid": "game.move_counter",
                children: [
                  "Moves: ",
                  moveCount
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", "data-ocid": "game.mistakes", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            MistakeHeart,
            {
              filled: i < mistakes,
              index: i,
              mistakes
            },
            i
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "game.pause_button",
              onClick: togglePause,
              className: "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 active:scale-90",
              style: {
                background: "#ffffff08",
                border: "1px solid #ffffff18"
              },
              children: isPaused ? /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4", style: { color: "#ffffffaa" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-4 h-4", style: { color: "#ffffffaa" } })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-2 py-2 min-h-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full aspect-square",
            style: {
              maxWidth: mode === "mini" ? "min(calc(100vw - 4rem), calc(100dvh - 320px), 280px)" : "min(calc(100vw - 1rem), calc(100dvh - 280px))"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-full h-full rounded-2xl overflow-hidden ${gridPadding}`,
                style: {
                  background: "#ffffff10",
                  border: "1.5px solid #ffffff15"
                },
                "data-ocid": "game.grid",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `grid ${gridColsClass(mode)} w-full h-full ${cellGap}`,
                    children: grid.map((val, idx) => {
                      const row = Math.floor(idx / gridSize);
                      const col = idx % gridSize;
                      const isSelected = selectedCell === idx;
                      const isClue = clues[idx];
                      const hasError = autoCheck && errors[idx];
                      const colorIdx = val !== null ? val - 1 : null;
                      const colorKey = colorIdx !== null ? modeColors[colorIdx] ?? modeColors[0] : null;
                      const colorHex = colorKey !== null ? COLOR_VALUES[colorKey] : null;
                      const isRowH = !isSelected && rowHighlight(selectedCell, idx, gridSize);
                      const isColH = !isSelected && colHighlight(selectedCell, idx, gridSize);
                      const isBoxH = !isSelected && boxHighlight(selectedCell, idx, mode);
                      const isHighlighted = isRowH || isColH || isBoxH;
                      const isGlowingBox = glowBoxCells.has(idx);
                      const isHintGlow = hintGlowCells.has(idx);
                      const borderRight = hasBorderRight(col, mode);
                      const borderBottom = hasBorderBottom(row, mode);
                      let cellBg = "#ffffff04";
                      if (isSelected) cellBg = "#4361EE28";
                      else if (isHighlighted) cellBg = "#ffffff0a";
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.button,
                        {
                          type: "button",
                          "data-ocid": `game.cell.${idx + 1}`,
                          onClick: () => handleCellPress(idx),
                          className: `
                      relative flex items-center justify-center w-full h-full
                      transition-colors duration-100
                      ${hasError && animationsEnabled ? "animate-shake" : ""}
                    `,
                          style: {
                            backgroundColor: cellBg,
                            borderRight: borderRight ? "2px solid #ffffff35" : void 0,
                            borderBottom: borderBottom ? "2px solid #ffffff35" : void 0,
                            outline: isSelected ? "2px solid #ffffffcc" : hasError ? "1.5px solid #FF3B5C80" : "none",
                            outlineOffset: "-1.5px",
                            boxShadow: isSelected ? "inset 0 0 12px #4361EE40" : isGlowingBox && colorHex ? `0 0 12px ${colorHex}80` : isHintGlow ? "0 0 14px #FFD16699, inset 0 0 8px #FFD16640" : "none",
                            // Slightly larger corner radius for mini cells
                            borderRadius: mode === "mini" ? "8px" : "2px"
                          },
                          whileTap: !isClue && animationsEnabled ? { scale: 0.85 } : void 0,
                          children: [
                            colorHex && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              motion.div,
                              {
                                style: {
                                  width: mode === "mini" ? "68%" : "74%",
                                  height: mode === "mini" ? "68%" : "74%",
                                  backgroundColor: colorHex,
                                  borderRadius: mode === "mini" ? "6px" : "3px",
                                  boxShadow: isHintGlow ? "0 0 10px #FFD166, 0 0 4px #FFD166" : hasError ? "0 0 6px #FF3B5C, 0 0 3px #FF3B5C" : isGlowingBox ? `0 0 8px ${colorHex}` : `0 0 5px ${colorHex}60`,
                                  opacity: isClue ? 1 : 0.92,
                                  border: isHintGlow ? "1px solid #FFD16680" : "none"
                                },
                                initial: animationsEnabled && !isClue ? { scale: 0, opacity: 0 } : false,
                                animate: {
                                  scale: isGlowingBox ? [1, 1.08, 1] : 1,
                                  opacity: 1
                                },
                                transition: isGlowingBox ? { duration: 0.4, ease: "easeOut" } : { type: "spring", bounce: 0.55, duration: 0.28 }
                              }
                            ),
                            isClue && colorHex && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "absolute inset-0 pointer-events-none",
                                style: {
                                  background: `linear-gradient(135deg, ${colorHex}20 0%, transparent 60%)`,
                                  borderRadius: mode === "mini" ? "8px" : "2px"
                                }
                              }
                            ),
                            colorblindMode && colorKey && /* @__PURE__ */ jsxRuntimeExports.jsx(ColorblindSymbol, { color: colorKey })
                          ]
                        },
                        idx
                      );
                    })
                  }
                )
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-2 shrink-0", "data-ocid": "game.palette", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-center max-w-sm mx-auto flex-wrap", children: modeColors.map((color) => {
          const hex = COLOR_VALUES[color];
          const isColorSelected = selectedColor === color;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              "data-ocid": `game.color.${color}`,
              onClick: () => handleColorPress(color),
              className: "relative aspect-square rounded-full transition-all duration-100 shrink-0 flex items-center justify-center",
              style: {
                width: mode === "mini" ? 44 : mode === "mid" ? 40 : 34,
                height: mode === "mini" ? 44 : mode === "mid" ? 40 : 34,
                backgroundColor: hex,
                boxShadow: isColorSelected ? `0 0 18px ${hex}cc, 0 0 8px ${hex}` : `0 0 4px ${hex}40`,
                outline: isColorSelected ? "2.5px solid #ffffffdd" : "none",
                outlineOffset: "2px",
                transform: isColorSelected ? "scale(1.18)" : "scale(1)"
              },
              whileTap: { scale: 0.88 },
              title: COLOR_LABELS[color],
              "aria-label": COLOR_LABELS[color],
              children: colorblindMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ColorblindSymbol,
                {
                  color,
                  size: Math.round(
                    (mode === "mini" ? 44 : mode === "mid" ? 40 : 34) * 0.42
                  )
                }
              )
            },
            color
          );
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-4 pb-safe-bottom pb-8 pt-3 flex items-center justify-evenly max-w-sm mx-auto w-full shrink-0",
            "data-ocid": "game.controls",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ActionTile,
                {
                  ocid: "game.erase_button",
                  label: "Erase",
                  onClick: () => {
                    if (selectedCell !== null) eraseCell(selectedCell);
                  },
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eraser, { className: "w-5 h-5", style: { color: "#ffffff80" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ActionTile,
                {
                  ocid: "game.undo_button",
                  label: "Undo",
                  onClick: handleUndo,
                  disabled: !canUndo || isPaused || !isActive,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Undo2,
                    {
                      className: "w-5 h-5",
                      style: { color: canUndo ? "#ffffff80" : "#ffffff30" }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ActionTile,
                {
                  ocid: "game.redo_button",
                  label: "Redo",
                  onClick: handleRedo,
                  disabled: !canRedo || isPaused || !isActive,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Redo2,
                    {
                      className: "w-5 h-5",
                      style: { color: canRedo ? "#ffffff80" : "#ffffff30" }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ActionTile,
                {
                  ocid: "game.hint_button",
                  label: "Hint",
                  onClick: handleHint,
                  disabled: hintsRemaining === 0,
                  accentColor: hintsRemaining > 0 ? "#FFD166" : void 0,
                  accentBg: hintsRemaining > 0 ? "#FFD16615" : "#ffffff0a",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Lightbulb,
                      {
                        className: "w-5 h-5",
                        style: { color: hintsRemaining > 0 ? "#FFD166" : "#ffffff80" }
                      }
                    ),
                    hintsRemaining > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "absolute -top-1 -right-1.5 text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center",
                        style: { background: "#FFD166", color: "#0A0A1A" },
                        children: hintsRemaining
                      }
                    )
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ActionTile,
                {
                  ocid: "game.restart_button",
                  label: "Restart",
                  onClick: handleRestart,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-5 h-5", style: { color: "#ffffff80" } })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isPaused && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "absolute inset-0 z-50 flex flex-col items-center justify-center",
            style: { background: "#0A0A1Aee" },
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
            "data-ocid": "game.pause_overlay",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute rounded-full pointer-events-none",
                  style: {
                    width: 280,
                    height: 280,
                    background: "radial-gradient(circle, #4361EE18 0%, transparent 70%)",
                    filter: "blur(40px)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "relative flex flex-col items-center gap-5 px-8 w-full max-w-xs",
                  initial: { scale: 0.88, y: 10 },
                  animate: { scale: 1, y: 0 },
                  exit: { scale: 0.88, y: 10 },
                  transition: { type: "spring", bounce: 0.35, duration: 0.4 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-20 h-20 rounded-full flex items-center justify-center",
                        style: {
                          background: "#4361EE1a",
                          border: "1.5px solid #4361EE50",
                          boxShadow: "0 0 30px #4361EE30"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-8 h-8", style: { color: "#4361EE" } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h2",
                      {
                        className: "text-4xl font-display font-bold tracking-widest uppercase",
                        style: { color: "#ffffffdd" },
                        children: "Paused"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-6 px-4 py-2.5 rounded-xl w-full justify-center",
                        style: {
                          background: "#ffffff08",
                          border: "1px solid #ffffff10"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#ffffff40" }, children: "Time" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "font-mono text-sm font-semibold tabular-nums",
                                style: { color: "#FFD166" },
                                children: formatTime(elapsed)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8", style: { background: "#ffffff15" } }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#ffffff40" }, children: "Mistakes" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "span",
                              {
                                className: "font-mono text-sm font-semibold",
                                style: { color: mistakes > 0 ? "#FF3B5C" : "#06D6A0" },
                                children: [
                                  mistakes,
                                  "/3"
                                ]
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8", style: { background: "#ffffff15" } }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#ffffff40" }, children: "Moves" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "font-mono text-sm font-semibold",
                                style: { color: "#ffffffcc" },
                                children: moveCount
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8", style: { background: "#ffffff15" } }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#ffffff40" }, children: "Hints" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "font-mono text-sm font-semibold",
                                style: { color: "#FFD166" },
                                children: hintsRemaining
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 w-full", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "game.resume_button",
                          onClick: togglePause,
                          className: "w-full py-4 rounded-2xl font-bold text-base tracking-wide transition-all duration-150 active:scale-95",
                          style: {
                            background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                            boxShadow: "0 0 24px #4361EE50",
                            color: "#fff"
                          },
                          children: "Resume"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "game.restart_from_pause_button",
                          onClick: () => {
                            togglePause();
                            setTimeout(handleRestart, 200);
                          },
                          className: "w-full py-3.5 rounded-2xl font-semibold text-sm transition-all duration-150 active:scale-95",
                          style: {
                            background: "#ffffff0a",
                            border: "1px solid #ffffff20",
                            color: "#ffffffcc"
                          },
                          children: "Restart Puzzle"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": "game.quit_button",
                          onClick: () => navigate({ to: "/home" }),
                          className: "w-full py-3 rounded-2xl font-medium text-sm transition-all duration-150 active:scale-95",
                          style: {
                            background: "transparent",
                            color: "#ffffff50"
                          },
                          children: "Quit to Home"
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  GamePage as default
};
