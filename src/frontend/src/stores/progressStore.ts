import { create } from "zustand";
import { storage } from "../lib/storage";
import type { Difficulty, GameMode, LevelProgress } from "../types/game";

const ALL_MODES: GameMode[] = ["mini", "mid", "classic"];
const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];
const LEVELS_PER_TIER = 10;
const TIERS_PER_MODE = 3;
const LEVELS_PER_MODE = LEVELS_PER_TIER * TIERS_PER_MODE; // 30

function progressKey(
  mode: GameMode,
  difficulty: Difficulty,
  level: number,
): string {
  return `${mode}-${difficulty}-${level}`;
}

/** Check if all 30 levels of a mode are completed */
function allLevelsDone(
  levelProgress: Record<string, LevelProgress>,
  mode: GameMode,
): boolean {
  for (const diff of DIFFICULTIES) {
    for (let lvl = 1; lvl <= LEVELS_PER_TIER; lvl++) {
      const entry = levelProgress[progressKey(mode, diff, lvl)];
      if (!entry?.completed) return false;
    }
  }
  return true;
}

export interface ProgressStore {
  levelProgress: Record<string, LevelProgress>;
  unlockedModes: GameMode[];
  pendingUnlock: GameMode | null;

  // Actions
  completeLevelAction: (
    mode: GameMode,
    difficulty: Difficulty,
    level: number,
    stars: number,
    timeSecs: number,
  ) => void;
  clearPendingUnlock: () => void;
  getLevelProgress: (
    mode: GameMode,
    difficulty: Difficulty,
    level: number,
  ) => LevelProgress | undefined;
  getModeLevelsCompleted: (mode: GameMode) => number;
  isLevelUnlocked: (
    mode: GameMode,
    difficulty: Difficulty,
    level: number,
  ) => boolean;
  isModeUnlocked: (mode: GameMode) => boolean;
  resetProgress: () => void;
}

const INITIAL_STATE = {
  levelProgress: {} as Record<string, LevelProgress>,
  unlockedModes: ["mini"] as GameMode[],
  pendingUnlock: null as GameMode | null,
};

function loadState(): typeof INITIAL_STATE {
  const saved = storage.getProgress();
  if (!saved) return { ...INITIAL_STATE };
  return {
    levelProgress: saved.levelProgress ?? {},
    unlockedModes: saved.unlockedModes ?? ["mini"],
    pendingUnlock: saved.pendingUnlock ?? null,
  };
}

export const useProgressStore = create<ProgressStore>()((set, get) => ({
  ...loadState(),

  completeLevelAction: (mode, difficulty, level, stars, timeSecs) => {
    const state = get();
    const key = progressKey(mode, difficulty, level);

    // Only update if new result is better (more stars) or not yet completed
    const existing = state.levelProgress[key];
    if (existing?.completed && existing.stars >= stars) {
      // Already have a better or equal result — still persist but no upgrade needed
      return;
    }

    const entry: LevelProgress = {
      mode,
      difficulty,
      level,
      stars,
      completed: true,
    };

    const newLevelProgress = { ...state.levelProgress, [key]: entry };
    let newUnlockedModes = [...state.unlockedModes];
    let newPendingUnlock = state.pendingUnlock;

    // Check if entire mode is now done → unlock next mode
    const allDone = allLevelsDone(newLevelProgress, mode);
    if (allDone) {
      if (mode === "mini" && !newUnlockedModes.includes("mid")) {
        newUnlockedModes.push("mid");
        newPendingUnlock = "mid";
      } else if (mode === "mid" && !newUnlockedModes.includes("classic")) {
        newUnlockedModes.push("classic");
        newPendingUnlock = "classic";
      }
    }

    const newState = {
      levelProgress: newLevelProgress,
      unlockedModes: newUnlockedModes,
      pendingUnlock: newPendingUnlock,
    };

    set(newState);
    storage.setProgress(newState);

    // Suppress unused timeSecs — available for callers that want to log it
    void timeSecs;
  },

  clearPendingUnlock: () => {
    const state = get();
    const newState = { ...state, pendingUnlock: null };
    set({ pendingUnlock: null });
    storage.setProgress({
      levelProgress: newState.levelProgress,
      unlockedModes: newState.unlockedModes,
      pendingUnlock: null,
    });
  },

  getLevelProgress: (mode, difficulty, level) => {
    return get().levelProgress[progressKey(mode, difficulty, level)];
  },

  getModeLevelsCompleted: (mode) => {
    const { levelProgress } = get();
    let count = 0;
    for (const diff of DIFFICULTIES) {
      for (let lvl = 1; lvl <= LEVELS_PER_TIER; lvl++) {
        const entry = levelProgress[progressKey(mode, diff, lvl)];
        if (entry?.completed) count++;
      }
    }
    return Math.min(count, LEVELS_PER_MODE);
  },

  isLevelUnlocked: (mode, difficulty, level) => {
    const state = get();
    // Mode must be unlocked first
    if (!state.unlockedModes.includes(mode)) return false;

    // Level 1 of Easy is always unlocked
    if (difficulty === "easy" && level === 1) return true;

    if (difficulty === "easy") {
      // Level N unlocked if level N-1 is completed
      const prev = state.levelProgress[progressKey(mode, "easy", level - 1)];
      return prev?.completed === true;
    }

    if (difficulty === "medium") {
      if (level === 1) {
        // Unlocked after Easy level 10
        const easyLast = state.levelProgress[progressKey(mode, "easy", 10)];
        return easyLast?.completed === true;
      }
      const prev = state.levelProgress[progressKey(mode, "medium", level - 1)];
      return prev?.completed === true;
    }

    if (difficulty === "hard") {
      if (level === 1) {
        // Unlocked after Medium level 10
        const medLast = state.levelProgress[progressKey(mode, "medium", 10)];
        return medLast?.completed === true;
      }
      const prev = state.levelProgress[progressKey(mode, "hard", level - 1)];
      return prev?.completed === true;
    }

    return false;
  },

  isModeUnlocked: (mode) => {
    return get().unlockedModes.includes(mode);
  },

  resetProgress: () => {
    const fresh = {
      ...INITIAL_STATE,
      levelProgress: {},
      unlockedModes: ["mini"] as GameMode[],
    };
    set(fresh);
    storage.setProgress(fresh);
  },
}));

// Re-export for convenience
export type { LevelProgress };
export { ALL_MODES, LEVELS_PER_MODE, LEVELS_PER_TIER };
