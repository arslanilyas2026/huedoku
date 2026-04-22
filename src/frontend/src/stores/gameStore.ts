import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { playSound } from "../lib/sounds";
import { storage } from "../lib/storage";
import {
  applyHint,
  checkWin,
  generatePuzzle,
  generatePuzzleForLevel,
  getCellsForMode,
  getConflictsMultiMode,
  getDailySeed,
} from "../lib/sudoku";
import { CLUES_PER_LEVEL } from "../types/game";
import type {
  ColorIndex,
  Difficulty,
  GameColor,
  GameMode,
} from "../types/game";
import { MODE_COLORS } from "../types/game";

export interface GameStore {
  // State
  grid: (ColorIndex | null)[];
  solution: ColorIndex[];
  clues: boolean[];
  errors: boolean[];
  selectedCell: number | null;
  selectedColor: GameColor | null;
  hintsRemaining: number;
  mistakes: number;
  elapsed: number;
  difficulty: Difficulty;
  isComplete: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  isActive: boolean;
  isDaily: boolean;
  // Multi-mode fields
  mode: GameMode;
  level: number;
  source: "regular" | "daily";

  // Actions
  startGame: (
    mode: GameMode,
    difficulty: Difficulty,
    level: number,
    source?: "regular" | "daily",
  ) => void;
  selectCell: (idx: number) => void;
  selectColor: (color: GameColor) => void;
  placeColor: (idx: number, color: GameColor) => void;
  eraseCell: (idx: number) => void;
  useHint: () => void;
  togglePause: () => void;
  tick: () => void;
  resetGame: () => void;
  loadSaved: () => boolean;
}

const MAX_MISTAKES = 3;
const MAX_HINTS = 3;

const INITIAL_STATE = {
  grid: Array(81).fill(null) as (ColorIndex | null)[],
  solution: [] as ColorIndex[],
  clues: Array(81).fill(false) as boolean[],
  errors: Array(81).fill(false) as boolean[],
  selectedCell: null,
  selectedColor: null,
  hintsRemaining: MAX_HINTS,
  mistakes: 0,
  elapsed: 0,
  difficulty: "easy" as Difficulty,
  isComplete: false,
  isPaused: false,
  isGameOver: false,
  isActive: false,
  isDaily: false,
  mode: "classic" as GameMode,
  level: 1,
  source: "regular" as "regular" | "daily",
};

function colorToIndex(color: GameColor, mode: GameMode): ColorIndex {
  const modeColorList = MODE_COLORS[mode];
  const idx = modeColorList.indexOf(color);
  // idx should always be >= 0 for a valid color in the current mode
  return (idx + 1) as ColorIndex;
}

/** Derive a numeric seed from mode/difficulty/level string */
function deriveSeed(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export const useGameStore = create<GameStore>()(
  subscribeWithSelector((set, get) => ({
    ...INITIAL_STATE,

    startGame: (mode, difficulty, level, source = "regular") => {
      const isDaily = source === "daily";

      let puzzle: import("../lib/sudoku").GeneratedPuzzle;
      if (isDaily) {
        // Daily puzzles use legacy generator with daily seed
        const dailySeed = getDailySeed();
        puzzle = generatePuzzle(difficulty, `${dailySeed}-${level}`);
      } else {
        // Regular levels use mode-aware generator
        const clueCount = CLUES_PER_LEVEL(mode, difficulty, level);
        const seedStr = `${mode}-${difficulty}-${level}`;
        const numericSeed = deriveSeed(seedStr);
        puzzle = generatePuzzleForLevel(mode, difficulty, level, clueCount);
        void numericSeed; // seed is embedded in generatePuzzleForLevel via string
      }

      const cells = getCellsForMode(mode);
      const newState = {
        ...INITIAL_STATE,
        grid: puzzle.grid,
        solution: puzzle.solution,
        clues: puzzle.clues,
        errors: Array(cells).fill(false) as boolean[],
        difficulty,
        mode,
        level,
        source,
        isActive: true,
        isDaily,
        hintsRemaining: MAX_HINTS,
        elapsed: 0,
        mistakes: 0,
      };

      set(newState);
      // Save with game2 (multi-mode format)
      storage.setGame2(
        newState as unknown as import("../types/game").GameState,
      );
      // Also save legacy key for old resume logic
      storage.setGame(newState);
    },

    selectCell: (idx) => {
      playSound("tap");
      set({ selectedCell: idx });
      const { selectedColor } = get();
      if (selectedColor !== null) {
        get().placeColor(idx, selectedColor);
      }
    },

    selectColor: (color) => {
      set({ selectedColor: color });
      const { selectedCell } = get();
      if (selectedCell !== null) {
        get().placeColor(selectedCell, color);
      }
    },

    placeColor: (idx, color) => {
      const state = get();
      if (
        !state.isActive ||
        state.isPaused ||
        state.isComplete ||
        state.isGameOver
      )
        return;
      if (state.clues[idx]) return;

      const colorIdx = colorToIndex(color, state.mode);
      const newGrid = [...state.grid];
      newGrid[idx] = colorIdx;

      // Use mode-aware conflict detection
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const cellHasError = newErrors[idx];

      let newMistakes = state.mistakes;
      if (cellHasError) {
        newMistakes++;
        playSound("error");
      } else {
        playSound("fill");
      }

      const won = !cellHasError && checkWin(newGrid, state.solution);
      const lost = newMistakes >= MAX_MISTAKES;

      if (won) playSound("victory");
      if (lost) playSound("gameover");

      const updated = {
        grid: newGrid,
        errors: newErrors,
        mistakes: newMistakes,
        isComplete: won,
        isGameOver: lost,
        isActive: !won && !lost,
        selectedColor: null as GameColor | null,
      };

      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged as unknown as import("../types/game").GameState);
      storage.setGame(merged);
    },

    eraseCell: (idx) => {
      const state = get();
      if (!state.isActive || state.isPaused || state.clues[idx]) return;
      const newGrid = [...state.grid];
      newGrid[idx] = null;
      // Use mode-aware conflict detection
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const updated = { grid: newGrid, errors: newErrors };
      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged as unknown as import("../types/game").GameState);
      storage.setGame(merged);
    },

    useHint: () => {
      const state = get();
      if (!state.isActive || state.isPaused || state.hintsRemaining <= 0)
        return;

      const result = applyHint(state.grid, state.solution);
      if (!result) return;

      const newGrid = result.newGrid;
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const won = checkWin(newGrid, state.solution);

      playSound("hint");
      if (won) playSound("victory");

      const updated = {
        grid: newGrid,
        errors: newErrors,
        hintsRemaining: state.hintsRemaining - 1,
        isComplete: won,
        isActive: !won,
      };

      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged as unknown as import("../types/game").GameState);
      storage.setGame(merged);
    },

    togglePause: () => {
      const { isPaused, isActive } = get();
      if (!isActive && !isPaused) return;
      playSound("pause");
      set({ isPaused: !isPaused });
    },

    tick: () => {
      const { isActive, isPaused } = get();
      if (!isActive || isPaused) return;
      set((s) => ({ elapsed: s.elapsed + 1 }));
    },

    resetGame: () => {
      storage.clearGame2();
      storage.clearGame();
      set(INITIAL_STATE);
    },

    loadSaved: () => {
      // Try game2 (new multi-mode format) first
      const saved2 = storage.getGame2();
      if (saved2?.grid && saved2?.solution) {
        const mode: GameMode = saved2.mode ?? "classic";
        const cells = getCellsForMode(mode);
        set({
          grid: saved2.grid,
          solution: saved2.solution,
          clues: saved2.clues ?? Array(cells).fill(false),
          errors: saved2.errors ?? Array(cells).fill(false),
          selectedCell: null,
          selectedColor: null,
          hintsRemaining: saved2.hintsRemaining ?? MAX_HINTS,
          mistakes: saved2.mistakes ?? 0,
          elapsed: saved2.elapsed ?? 0,
          difficulty: saved2.difficulty ?? "easy",
          mode,
          level: saved2.level ?? 1,
          source: saved2.source ?? "regular",
          isComplete: saved2.isComplete ?? false,
          isPaused: true, // resume paused
          isGameOver: saved2.isGameOver ?? false,
          isActive: saved2.isActive ?? false,
          isDaily: saved2.isDaily ?? false,
        });
        return true;
      }

      // Fall back to legacy game key (old 9×9 saves)
      const saved = storage.getGame<Partial<GameStore> | null>(null);
      if (!saved || !saved.grid || !saved.solution) return false;
      set({
        grid: saved.grid,
        solution: saved.solution,
        clues: saved.clues ?? Array(81).fill(false),
        errors: saved.errors ?? Array(81).fill(false),
        selectedCell: null,
        selectedColor: null,
        hintsRemaining: saved.hintsRemaining ?? MAX_HINTS,
        mistakes: saved.mistakes ?? 0,
        elapsed: saved.elapsed ?? 0,
        difficulty: saved.difficulty ?? "easy",
        mode: (saved.mode as GameMode) ?? "classic",
        level: saved.level ?? 1,
        source: (saved.source as "regular" | "daily") ?? "regular",
        isComplete: saved.isComplete ?? false,
        isPaused: true, // resume paused
        isGameOver: saved.isGameOver ?? false,
        isActive: saved.isActive ?? false,
        isDaily: saved.isDaily ?? false,
      });
      return true;
    },
  })),
);
