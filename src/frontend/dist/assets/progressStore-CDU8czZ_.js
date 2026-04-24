import { c as create, s as storage } from "./storage-De2iMBRC.js";
const DIFFICULTIES = ["easy", "medium", "hard"];
const LEVELS_PER_TIER = 10;
const TIERS_PER_MODE = 3;
const LEVELS_PER_MODE = LEVELS_PER_TIER * TIERS_PER_MODE;
function progressKey(mode, difficulty, level) {
  return `${mode}-${difficulty}-${level}`;
}
function allLevelsDone(levelProgress, mode) {
  for (const diff of DIFFICULTIES) {
    for (let lvl = 1; lvl <= LEVELS_PER_TIER; lvl++) {
      const entry = levelProgress[progressKey(mode, diff, lvl)];
      if (!(entry == null ? void 0 : entry.completed)) return false;
    }
  }
  return true;
}
const INITIAL_STATE = {
  levelProgress: {},
  unlockedModes: ["mini"],
  pendingUnlock: null
};
function loadState() {
  const saved = storage.getProgress();
  if (!saved) return { ...INITIAL_STATE };
  return {
    levelProgress: saved.levelProgress ?? {},
    unlockedModes: saved.unlockedModes ?? ["mini"],
    pendingUnlock: saved.pendingUnlock ?? null
  };
}
const useProgressStore = create()((set, get) => ({
  ...loadState(),
  completeLevelAction: (mode, difficulty, level, stars, timeSecs) => {
    const state = get();
    const key = progressKey(mode, difficulty, level);
    const existing = state.levelProgress[key];
    if ((existing == null ? void 0 : existing.completed) && existing.stars >= stars) {
      return;
    }
    const entry = {
      mode,
      difficulty,
      level,
      stars,
      completed: true
    };
    const newLevelProgress = { ...state.levelProgress, [key]: entry };
    let newUnlockedModes = [...state.unlockedModes];
    let newPendingUnlock = state.pendingUnlock;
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
      pendingUnlock: newPendingUnlock
    };
    set(newState);
    storage.setProgress(newState);
  },
  clearPendingUnlock: () => {
    const state = get();
    const newState = { ...state };
    set({ pendingUnlock: null });
    storage.setProgress({
      levelProgress: newState.levelProgress,
      unlockedModes: newState.unlockedModes,
      pendingUnlock: null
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
        if (entry == null ? void 0 : entry.completed) count++;
      }
    }
    return Math.min(count, LEVELS_PER_MODE);
  },
  isLevelUnlocked: (mode, difficulty, level) => {
    const state = get();
    if (!state.unlockedModes.includes(mode)) return false;
    if (difficulty === "easy" && level === 1) return true;
    if (difficulty === "easy") {
      const prev = state.levelProgress[progressKey(mode, "easy", level - 1)];
      return (prev == null ? void 0 : prev.completed) === true;
    }
    if (difficulty === "medium") {
      if (level === 1) {
        const easyLast = state.levelProgress[progressKey(mode, "easy", 10)];
        return (easyLast == null ? void 0 : easyLast.completed) === true;
      }
      const prev = state.levelProgress[progressKey(mode, "medium", level - 1)];
      return (prev == null ? void 0 : prev.completed) === true;
    }
    if (difficulty === "hard") {
      if (level === 1) {
        const medLast = state.levelProgress[progressKey(mode, "medium", 10)];
        return (medLast == null ? void 0 : medLast.completed) === true;
      }
      const prev = state.levelProgress[progressKey(mode, "hard", level - 1)];
      return (prev == null ? void 0 : prev.completed) === true;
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
      unlockedModes: ["mini"]
    };
    set(fresh);
    storage.setProgress(fresh);
  }
}));
export {
  useProgressStore as u
};
