import { ColorblindSymbol } from "@/components/ColorblindSymbol";
import { formatTime } from "@/lib/formatTime";
import {
  HAPTIC_BOX,
  HAPTIC_ERROR,
  HAPTIC_HINT,
  HAPTIC_PLACE,
  HAPTIC_SELECT,
  HAPTIC_UNDO,
  haptic,
} from "@/lib/haptics";
import { getCellsForMode } from "@/lib/sudoku";
import { useGameStore } from "@/stores/gameStore";
import { useSettingsStore } from "@/stores/settingsStore";
import { useStatsStore } from "@/stores/statsStore";
import {
  COLOR_LABELS,
  COLOR_VALUES,
  type GameColor,
  type GameMode,
  MODES,
  MODE_COLORS,
} from "@/types/game";
import { useNavigate } from "@tanstack/react-router";
import {
  Eraser,
  Heart,
  Lightbulb,
  Pause,
  Play,
  Redo2,
  RotateCcw,
  Undo2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ─── Multi-mode grid helpers ───────────────────────────────────────────────────

function getGridSize(mode: GameMode): number {
  return MODES[mode].gridSize;
}

function getBoxRows(mode: GameMode): number {
  return MODES[mode].boxRows;
}
function getBoxCols(mode: GameMode): number {
  return MODES[mode].boxCols;
}

/** Box index for a cell in multi-mode grids. Returns -1 for mini (no boxes). */
function getBoxIndexForMode(idx: number, mode: GameMode): number {
  if (mode === "mini") return -1;
  const gs = getGridSize(mode);
  const br = getBoxRows(mode);
  const bc = getBoxCols(mode);
  const row = Math.floor(idx / gs);
  const col = idx % gs;
  return Math.floor(row / br) * (gs / bc) + Math.floor(col / bc);
}

function getBoxCellsForMode(idx: number, mode: GameMode): Set<number> {
  const cells = new Set<number>();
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

function isBoxCompleteForMode(
  grid: (number | null)[],
  boxIdx: number,
  mode: GameMode,
): boolean {
  if (mode === "mini") return false;
  const gs = getGridSize(mode);
  const br = getBoxRows(mode);
  const bc = getBoxCols(mode);
  const boxesPerRow = gs / bc;
  const startRow = Math.floor(boxIdx / boxesPerRow) * br;
  const startCol = (boxIdx % boxesPerRow) * bc;
  for (let r = startRow; r < startRow + br; r++) {
    for (let c = startCol; c < startCol + bc; c++) {
      if (grid[r * gs + c] === null) return false;
    }
  }
  return true;
}

function rowHighlight(sel: number | null, idx: number, gs: number): boolean {
  if (sel === null) return false;
  return Math.floor(sel / gs) === Math.floor(idx / gs);
}
function colHighlight(sel: number | null, idx: number, gs: number): boolean {
  if (sel === null) return false;
  return sel % gs === idx % gs;
}
function boxHighlight(
  sel: number | null,
  idx: number,
  mode: GameMode,
): boolean {
  if (sel === null || mode === "mini") return false;
  return getBoxIndexForMode(sel, mode) === getBoxIndexForMode(idx, mode);
}

/** Whether this cell has a thick right border (box boundary) */
function hasBorderRight(col: number, mode: GameMode): boolean {
  if (mode === "mini") return false;
  const bc = getBoxCols(mode);
  const gs = getGridSize(mode);
  return col % bc === bc - 1 && col !== gs - 1;
}
/** Whether this cell has a thick bottom border (box boundary) */
function hasBorderBottom(row: number, mode: GameMode): boolean {
  if (mode === "mini") return false;
  const br = getBoxRows(mode);
  const gs = getGridSize(mode);
  return row % br === br - 1 && row !== gs - 1;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface HeartIconProps {
  filled: boolean;
  index: number;
  mistakes: number;
}

function MistakeHeart({ filled, index, mistakes }: HeartIconProps) {
  const lostJustNow = filled && index === mistakes - 1;
  return (
    <motion.div
      animate={lostJustNow ? { scale: [1, 1.4, 1] } : { scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Heart
        className="w-5 h-5"
        style={{
          color: filled ? "#FF3B5C" : "transparent",
          fill: filled ? "#FF3B5C" : "transparent",
          stroke: filled ? "#FF3B5C" : "#ffffff25",
          filter: filled ? "drop-shadow(0 0 4px #FF3B5C)" : "none",
        }}
      />
    </motion.div>
  );
}

// ─── Compact action button ────────────────────────────────────────────────────

interface ActionTileProps {
  ocid: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  accentColor?: string;
  accentBg?: string;
}

function ActionTile({
  ocid,
  icon,
  label,
  onClick,
  disabled = false,
  accentColor,
  accentBg,
}: ActionTileProps) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      disabled={disabled}
      className="flex flex-col items-center justify-center gap-1 rounded-2xl transition-all duration-150 active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed"
      style={{
        width: 64,
        height: 64,
        background: accentBg ?? "#ffffff0a",
        border: `1px solid ${accentColor ? `${accentColor}35` : "#ffffff12"}`,
      }}
    >
      {icon}
      <span
        className="text-[10px] font-medium leading-none"
        style={{ color: accentColor ?? "#ffffff55" }}
      >
        {label}
      </span>
    </button>
  );
}

// ─── Grid cell size helper ────────────────────────────────────────────────────

function gridColsClass(mode: GameMode): string {
  if (mode === "mini") return "grid-cols-3";
  if (mode === "mid") return "grid-cols-6";
  return "grid-cols-9";
}

// ─── GamePage ─────────────────────────────────────────────────────────────────

export default function GamePage() {
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [glowBoxCells, setGlowBoxCells] = useState<Set<number>>(new Set());
  const [hintGlowCells, setHintGlowCells] = useState<Set<number>>(new Set());
  const prevFilledRef = useRef<number>(0);
  const prevGridRef = useRef<(number | null)[]>(Array(81).fill(null));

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
    moveCount,
  } = useGameStore();

  const { recordLoss } = useStatsStore();
  const { animationsEnabled, autoCheck, colorblindMode } = useSettingsStore();

  const gridSize = useMemo(() => getGridSize(mode), [mode]);
  const totalCells = useMemo(() => getCellsForMode(mode), [mode]);
  const modeColors = useMemo(() => MODE_COLORS[mode], [mode]);
  const modeName = MODES[mode].name;

  const canUndo = moveHistory.length > 0;
  const canRedo = redoStack.length > 0;

  // biome-ignore lint/correctness/useExhaustiveDependencies: run-once mount effect
  useEffect(() => {
    if (!isActive && !isComplete && !isGameOver) {
      const loaded = loadSaved();
      if (!loaded) navigate({ to: "/home" });
    }
  }, []);

  useEffect(() => {
    if (isActive && !isPaused) {
      timerRef.current = setInterval(() => tick(), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isPaused, tick]);

  // Box completion glow effect
  useEffect(() => {
    if (mode === "mini") return; // no boxes in mini
    const prevGrid = prevGridRef.current;
    const prevFilled = prevFilledRef.current;
    const curFilled = grid.filter((v) => v !== null).length;

    if (curFilled > prevFilled) {
      const newlyFilled: number[] = [];
      for (let i = 0; i < totalCells; i++) {
        if (grid[i] !== null && prevGrid[i] === null) newlyFilled.push(i);
      }
      const newGlowCells = new Set<number>();
      for (const idx of newlyFilled) {
        const boxIdx = getBoxIndexForMode(idx, mode);
        if (boxIdx >= 0 && isBoxCompleteForMode(grid, boxIdx, mode)) {
          for (const cell of getBoxCellsForMode(idx, mode))
            newGlowCells.add(cell);
        }
      }
      if (newGlowCells.size > 0) {
        setGlowBoxCells(newGlowCells);
        setTimeout(() => setGlowBoxCells(new Set()), 600);
        // Only fire haptic for classic 9x9 boxes
        if (mode === "classic") haptic(HAPTIC_BOX);
      }
    }

    prevGridRef.current = [...grid];
    prevFilledRef.current = curFilled;
  }, [grid, mode, totalCells]);

  // Win / loss navigation — pass full context to VictoryPage
  useEffect(() => {
    if (isComplete) {
      const hintsUsed = 3 - hintsRemaining;
      const t = setTimeout(
        () =>
          navigate({
            to: "/victory",
            state: {
              isDaily: source === "daily",
              mode,
              difficulty,
              level,
              elapsed,
              mistakes,
              hintsUsed,
            } as Record<string, unknown>,
          }),
        1500,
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
    navigate,
  ]);

  useEffect(() => {
    if (isGameOver) {
      recordLoss(mode, mistakes);
      const t = setTimeout(() => navigate({ to: "/game-over" }), 1200);
      return () => clearTimeout(t);
    }
  }, [isGameOver, mode, mistakes, recordLoss, navigate]);

  const handleCellPress = useCallback(
    (idx: number) => {
      if (isPaused || !isActive) return;
      haptic(HAPTIC_SELECT);
      selectCell(idx);
    },
    [isPaused, isActive, selectCell],
  );

  const handleColorPress = useCallback(
    (color: GameColor) => {
      if (isPaused || !isActive) return;
      // Capture mistakes before placement so we can detect errors
      const mistakesBefore = useGameStore.getState().mistakes;
      const cellBefore = useGameStore.getState().selectedCell;
      selectColor(color);
      // Only fire haptic if a cell was already selected (meaning a placement happened)
      if (cellBefore !== null) {
        const mistakesAfter = useGameStore.getState().mistakes;
        if (mistakesAfter > mistakesBefore) {
          haptic(HAPTIC_ERROR);
        } else {
          haptic(HAPTIC_PLACE);
        }
      }
    },
    [isPaused, isActive, selectColor],
  );

  const handleHint = useCallback(() => {
    if (hintsRemaining <= 0 || !isActive || isPaused) return;
    haptic(HAPTIC_HINT);
    const emptyBefore = grid
      .map((v, i) => (v === null ? i : -1))
      .filter((i) => i !== -1);
    const applyHintAction = useGameStore.getState().useHint;
    applyHintAction();
    setTimeout(() => {
      const newGrid = useGameStore.getState().grid;
      for (const idx of emptyBefore) {
        if (newGrid[idx] !== null) {
          setHintGlowCells(new Set([idx]));
          setTimeout(() => setHintGlowCells(new Set()), 700);
          break;
        }
      }
    }, 50);
  }, [hintsRemaining, isActive, isPaused, grid]);

  const handleRestart = useCallback(() => {
    resetGame();
    startGame(mode, difficulty, level, source);
  }, [resetGame, startGame, mode, difficulty, level, source]);

  const handleUndo = useCallback(() => {
    if (!canUndo || isPaused || !isActive) return;
    undoMove();
    haptic(HAPTIC_UNDO);
  }, [canUndo, isPaused, isActive, undoMove]);

  const handleRedo = useCallback(() => {
    if (!canRedo || isPaused || !isActive) return;
    redoMove();
  }, [canRedo, isPaused, isActive, redoMove]);

  // Dynamic grid styles by mode
  const cellGap = mode === "mini" ? "gap-1" : "gap-px";
  const gridPadding = mode === "mini" ? "p-2" : "p-px";

  return (
    <div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] select-none overflow-hidden"
      data-ocid="game.page"
    >
      {/* ── Top Bar ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 pt-safe-top pt-10 pb-2 shrink-0">
        <div className="flex flex-col gap-0.5">
          <span
            className="text-xs uppercase tracking-widest font-semibold"
            style={{ color: "#ffffff40" }}
          >
            {source === "daily"
              ? `Daily #${level} — ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}`
              : `${modeName} · ${difficulty} Lv.${level}`}
          </span>
          <div
            className="font-mono text-xl font-bold tabular-nums leading-none"
            style={{ color: isPaused ? "#FFD166" : "#ffffffcc" }}
            data-ocid="game.timer"
          >
            {formatTime(elapsed)}
          </div>
          {/* Move counter */}
          <div
            className="text-xs tabular-nums leading-none mt-0.5"
            style={{ color: "#ffffff40" }}
            data-ocid="game.move_counter"
          >
            Moves: {moveCount}
          </div>
        </div>

        <div className="flex items-center gap-2" data-ocid="game.mistakes">
          {[0, 1, 2].map((i) => (
            <MistakeHeart
              key={i}
              filled={i < mistakes}
              index={i}
              mistakes={mistakes}
            />
          ))}
        </div>

        <button
          type="button"
          data-ocid="game.pause_button"
          onClick={togglePause}
          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-150 active:scale-90"
          style={{
            background: "#ffffff08",
            border: "1px solid #ffffff18",
          }}
        >
          {isPaused ? (
            <Play className="w-4 h-4" style={{ color: "#ffffffaa" }} />
          ) : (
            <Pause className="w-4 h-4" style={{ color: "#ffffffaa" }} />
          )}
        </button>
      </div>

      {/* ── Grid ────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-2 py-2 min-h-0">
        <div
          className="w-full aspect-square"
          style={{
            maxWidth:
              mode === "mini"
                ? "min(calc(100vw - 4rem), calc(100dvh - 320px), 280px)"
                : "min(calc(100vw - 1rem), calc(100dvh - 280px))",
          }}
        >
          <div
            className={`w-full h-full rounded-2xl overflow-hidden ${gridPadding}`}
            style={{
              background: "#ffffff10",
              border: "1.5px solid #ffffff15",
            }}
            data-ocid="game.grid"
          >
            <div
              className={`grid ${gridColsClass(mode)} w-full h-full ${cellGap}`}
            >
              {grid.map((val, idx) => {
                const row = Math.floor(idx / gridSize);
                const col = idx % gridSize;
                const isSelected = selectedCell === idx;
                const isClue = clues[idx];
                const hasError = autoCheck && errors[idx];
                // Map color index (1-based) to GameColor
                const colorIdx = val !== null ? val - 1 : null;
                const colorKey: GameColor | null =
                  colorIdx !== null
                    ? (modeColors[colorIdx] ?? modeColors[0])
                    : null;
                const colorHex =
                  colorKey !== null ? COLOR_VALUES[colorKey] : null;

                const isRowH =
                  !isSelected && rowHighlight(selectedCell, idx, gridSize);
                const isColH =
                  !isSelected && colHighlight(selectedCell, idx, gridSize);
                const isBoxH =
                  !isSelected && boxHighlight(selectedCell, idx, mode);
                const isHighlighted = isRowH || isColH || isBoxH;
                const isGlowingBox = glowBoxCells.has(idx);
                const isHintGlow = hintGlowCells.has(idx);

                const borderRight = hasBorderRight(col, mode);
                const borderBottom = hasBorderBottom(row, mode);

                let cellBg = "#ffffff04";
                if (isSelected) cellBg = "#4361EE28";
                else if (isHighlighted) cellBg = "#ffffff0a";

                return (
                  <motion.button
                    type="button"
                    // biome-ignore lint/suspicious/noArrayIndexKey: grid cells have stable positions
                    key={idx}
                    data-ocid={`game.cell.${idx + 1}`}
                    onClick={() => handleCellPress(idx)}
                    className={`
                      relative flex items-center justify-center w-full h-full
                      transition-colors duration-100
                      ${hasError && animationsEnabled ? "animate-shake" : ""}
                    `}
                    style={{
                      backgroundColor: cellBg,
                      borderRight: borderRight
                        ? "2px solid #ffffff35"
                        : undefined,
                      borderBottom: borderBottom
                        ? "2px solid #ffffff35"
                        : undefined,
                      outline: isSelected
                        ? "2px solid #ffffffcc"
                        : hasError
                          ? "1.5px solid #FF3B5C80"
                          : "none",
                      outlineOffset: "-1.5px",
                      boxShadow: isSelected
                        ? "inset 0 0 12px #4361EE40"
                        : isGlowingBox && colorHex
                          ? `0 0 12px ${colorHex}80`
                          : isHintGlow
                            ? "0 0 14px #FFD16699, inset 0 0 8px #FFD16640"
                            : "none",
                      // Slightly larger corner radius for mini cells
                      borderRadius: mode === "mini" ? "8px" : "2px",
                    }}
                    whileTap={
                      !isClue && animationsEnabled ? { scale: 0.85 } : undefined
                    }
                  >
                    {colorHex && (
                      <motion.div
                        style={{
                          width: mode === "mini" ? "68%" : "74%",
                          height: mode === "mini" ? "68%" : "74%",
                          backgroundColor: colorHex,
                          borderRadius: mode === "mini" ? "6px" : "3px",
                          boxShadow: isHintGlow
                            ? "0 0 10px #FFD166, 0 0 4px #FFD166"
                            : hasError
                              ? "0 0 6px #FF3B5C, 0 0 3px #FF3B5C"
                              : isGlowingBox
                                ? `0 0 8px ${colorHex}`
                                : `0 0 5px ${colorHex}60`,
                          opacity: isClue ? 1 : 0.92,
                          border: isHintGlow ? "1px solid #FFD16680" : "none",
                        }}
                        initial={
                          animationsEnabled && !isClue
                            ? { scale: 0, opacity: 0 }
                            : false
                        }
                        animate={{
                          scale: isGlowingBox ? [1, 1.08, 1] : 1,
                          opacity: 1,
                        }}
                        transition={
                          isGlowingBox
                            ? { duration: 0.4, ease: "easeOut" }
                            : { type: "spring", bounce: 0.55, duration: 0.28 }
                        }
                      />
                    )}

                    {isClue && colorHex && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `linear-gradient(135deg, ${colorHex}20 0%, transparent 60%)`,
                          borderRadius: mode === "mini" ? "8px" : "2px",
                        }}
                      />
                    )}

                    {colorblindMode && colorKey && (
                      <ColorblindSymbol color={colorKey} />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Color Palette ────────────────────────────────────── */}
      <div className="px-3 pb-2 shrink-0" data-ocid="game.palette">
        <div className="flex gap-2 justify-center max-w-sm mx-auto flex-wrap">
          {modeColors.map((color) => {
            const hex = COLOR_VALUES[color];
            const isColorSelected = selectedColor === color;
            return (
              <motion.button
                type="button"
                key={color}
                data-ocid={`game.color.${color}`}
                onClick={() => handleColorPress(color)}
                className="relative aspect-square rounded-full transition-all duration-100 shrink-0 flex items-center justify-center"
                style={{
                  width: mode === "mini" ? 44 : mode === "mid" ? 40 : 34,
                  height: mode === "mini" ? 44 : mode === "mid" ? 40 : 34,
                  backgroundColor: hex,
                  boxShadow: isColorSelected
                    ? `0 0 18px ${hex}cc, 0 0 8px ${hex}`
                    : `0 0 4px ${hex}40`,
                  outline: isColorSelected ? "2.5px solid #ffffffdd" : "none",
                  outlineOffset: "2px",
                  transform: isColorSelected ? "scale(1.18)" : "scale(1)",
                }}
                whileTap={{ scale: 0.88 }}
                title={COLOR_LABELS[color]}
                aria-label={COLOR_LABELS[color]}
              >
                {colorblindMode && (
                  <ColorblindSymbol
                    color={color}
                    size={Math.round(
                      (mode === "mini" ? 44 : mode === "mid" ? 40 : 34) * 0.42,
                    )}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Bottom Controls — compact icon tiles ─────────────── */}
      <div
        className="px-4 pb-safe-bottom pb-8 pt-3 flex items-center justify-evenly max-w-sm mx-auto w-full shrink-0"
        data-ocid="game.controls"
      >
        {/* Erase */}
        <ActionTile
          ocid="game.erase_button"
          label="Erase"
          onClick={() => {
            if (selectedCell !== null) eraseCell(selectedCell);
          }}
          icon={<Eraser className="w-5 h-5" style={{ color: "#ffffff80" }} />}
        />

        {/* Undo */}
        <ActionTile
          ocid="game.undo_button"
          label="Undo"
          onClick={handleUndo}
          disabled={!canUndo || isPaused || !isActive}
          icon={
            <Undo2
              className="w-5 h-5"
              style={{ color: canUndo ? "#ffffff80" : "#ffffff30" }}
            />
          }
        />

        {/* Redo */}
        <ActionTile
          ocid="game.redo_button"
          label="Redo"
          onClick={handleRedo}
          disabled={!canRedo || isPaused || !isActive}
          icon={
            <Redo2
              className="w-5 h-5"
              style={{ color: canRedo ? "#ffffff80" : "#ffffff30" }}
            />
          }
        />

        {/* Hint */}
        <ActionTile
          ocid="game.hint_button"
          label="Hint"
          onClick={handleHint}
          disabled={hintsRemaining === 0}
          accentColor={hintsRemaining > 0 ? "#FFD166" : undefined}
          accentBg={hintsRemaining > 0 ? "#FFD16615" : "#ffffff0a"}
          icon={
            <div className="relative">
              <Lightbulb
                className="w-5 h-5"
                style={{ color: hintsRemaining > 0 ? "#FFD166" : "#ffffff80" }}
              />
              {hintsRemaining > 0 && (
                <span
                  className="absolute -top-1 -right-1.5 text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center"
                  style={{ background: "#FFD166", color: "#0A0A1A" }}
                >
                  {hintsRemaining}
                </span>
              )}
            </div>
          }
        />

        {/* Restart */}
        <ActionTile
          ocid="game.restart_button"
          label="Restart"
          onClick={handleRestart}
          icon={
            <RotateCcw className="w-5 h-5" style={{ color: "#ffffff80" }} />
          }
        />
      </div>

      {/* ── Pause Overlay ────────────────────────────────────── */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            className="absolute inset-0 z-50 flex flex-col items-center justify-center"
            style={{ background: "#0A0A1Aee" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-ocid="game.pause_overlay"
          >
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: 280,
                height: 280,
                background:
                  "radial-gradient(circle, #4361EE18 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <motion.div
              className="relative flex flex-col items-center gap-5 px-8 w-full max-w-xs"
              initial={{ scale: 0.88, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, y: 10 }}
              transition={{ type: "spring", bounce: 0.35, duration: 0.4 }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: "#4361EE1a",
                  border: "1.5px solid #4361EE50",
                  boxShadow: "0 0 30px #4361EE30",
                }}
              >
                <Pause className="w-8 h-8" style={{ color: "#4361EE" }} />
              </div>

              <h2
                className="text-4xl font-display font-bold tracking-widest uppercase"
                style={{ color: "#ffffffdd" }}
              >
                Paused
              </h2>

              <div
                className="flex items-center gap-6 px-4 py-2.5 rounded-xl w-full justify-center"
                style={{
                  background: "#ffffff08",
                  border: "1px solid #ffffff10",
                }}
              >
                <div className="flex flex-col items-center">
                  <span className="text-xs" style={{ color: "#ffffff40" }}>
                    Time
                  </span>
                  <span
                    className="font-mono text-sm font-semibold tabular-nums"
                    style={{ color: "#FFD166" }}
                  >
                    {formatTime(elapsed)}
                  </span>
                </div>
                <div className="w-px h-8" style={{ background: "#ffffff15" }} />
                <div className="flex flex-col items-center">
                  <span className="text-xs" style={{ color: "#ffffff40" }}>
                    Mistakes
                  </span>
                  <span
                    className="font-mono text-sm font-semibold"
                    style={{ color: mistakes > 0 ? "#FF3B5C" : "#06D6A0" }}
                  >
                    {mistakes}/3
                  </span>
                </div>
                <div className="w-px h-8" style={{ background: "#ffffff15" }} />
                <div className="flex flex-col items-center">
                  <span className="text-xs" style={{ color: "#ffffff40" }}>
                    Moves
                  </span>
                  <span
                    className="font-mono text-sm font-semibold"
                    style={{ color: "#ffffffcc" }}
                  >
                    {moveCount}
                  </span>
                </div>
                <div className="w-px h-8" style={{ background: "#ffffff15" }} />
                <div className="flex flex-col items-center">
                  <span className="text-xs" style={{ color: "#ffffff40" }}>
                    Hints
                  </span>
                  <span
                    className="font-mono text-sm font-semibold"
                    style={{ color: "#FFD166" }}
                  >
                    {hintsRemaining}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <button
                  type="button"
                  data-ocid="game.resume_button"
                  onClick={togglePause}
                  className="w-full py-4 rounded-2xl font-bold text-base tracking-wide transition-all duration-150 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, #4361EE, #7B2D8B)",
                    boxShadow: "0 0 24px #4361EE50",
                    color: "#fff",
                  }}
                >
                  Resume
                </button>

                <button
                  type="button"
                  data-ocid="game.restart_from_pause_button"
                  onClick={() => {
                    togglePause();
                    setTimeout(handleRestart, 200);
                  }}
                  className="w-full py-3.5 rounded-2xl font-semibold text-sm transition-all duration-150 active:scale-95"
                  style={{
                    background: "#ffffff0a",
                    border: "1px solid #ffffff20",
                    color: "#ffffffcc",
                  }}
                >
                  Restart Puzzle
                </button>

                <button
                  type="button"
                  data-ocid="game.quit_button"
                  onClick={() => navigate({ to: "/home" })}
                  className="w-full py-3 rounded-2xl font-medium text-sm transition-all duration-150 active:scale-95"
                  style={{
                    background: "transparent",
                    color: "#ffffff50",
                  }}
                >
                  Quit to Home
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
