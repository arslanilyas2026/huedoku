import { create } from "zustand";
import { storage } from "../lib/storage";
import type { Difficulty, GameMode } from "../types/game";

interface ModeStats {
  levelsCompleted: number;
  bestTimes: Record<Difficulty, number | null>;
  totalMistakes: number;
  totalGames: number;
  wins: number;
}

function emptyModeStats(): ModeStats {
  return {
    levelsCompleted: 0,
    bestTimes: { easy: null, medium: null, hard: null },
    totalMistakes: 0,
    totalGames: 0,
    wins: 0,
  };
}

const DEFAULT_MODE_STATS: Record<GameMode, ModeStats> = {
  mini: emptyModeStats(),
  mid: emptyModeStats(),
  classic: emptyModeStats(),
};

export interface StatsStore {
  totalGames: number;
  wins: number;
  losses: number;
  bestTimes: Record<Difficulty, number | null>;
  winsByDifficulty: Record<Difficulty, number>;
  currentStreak: number;
  bestStreak: number;
  modeStats: Record<GameMode, ModeStats>;

  recordWin: (
    difficulty: Difficulty,
    elapsed: number,
    mode?: GameMode,
    mistakes?: number,
  ) => void;
  recordLoss: (mode?: GameMode, mistakes?: number) => void;
  reset: () => void;
}

const DEFAULT_BEST: Record<Difficulty, number | null> = {
  easy: null,
  medium: null,
  hard: null,
};

const DEFAULT_WINS_BY_DIFF: Record<Difficulty, number> = {
  easy: 0,
  medium: 0,
  hard: 0,
};

function load() {
  const data = storage.getStats<
    Omit<StatsStore, "recordWin" | "recordLoss" | "reset">
  >({
    totalGames: 0,
    wins: 0,
    losses: 0,
    bestTimes: DEFAULT_BEST,
    winsByDifficulty: DEFAULT_WINS_BY_DIFF,
    currentStreak: 0,
    bestStreak: 0,
    modeStats: { ...DEFAULT_MODE_STATS },
  });
  // Backfill for existing saves that predate winsByDifficulty
  if (!data.winsByDifficulty) {
    data.winsByDifficulty = { ...DEFAULT_WINS_BY_DIFF };
  }
  // Backfill for existing saves that predate modeStats
  if (!data.modeStats) {
    data.modeStats = {
      mini: emptyModeStats(),
      mid: emptyModeStats(),
      classic: emptyModeStats(),
    };
  } else {
    // Ensure all modes present
    for (const m of ["mini", "mid", "classic"] as GameMode[]) {
      if (!data.modeStats[m]) data.modeStats[m] = emptyModeStats();
    }
  }
  return data;
}

export const useStatsStore = create<StatsStore>()((set, get) => ({
  ...load(),

  recordWin: (difficulty, elapsed, mode = "classic", mistakes = 0) => {
    const s = get();
    const prevBest = s.bestTimes[difficulty];
    const newBest =
      prevBest === null || elapsed < prevBest ? elapsed : prevBest;
    const newStreak = s.currentStreak + 1;

    // Update per-mode stats
    const prevModeStats = s.modeStats[mode] ?? emptyModeStats();
    const prevModeBest = prevModeStats.bestTimes[difficulty];
    const newModeBest =
      prevModeBest === null || elapsed < prevModeBest ? elapsed : prevModeBest;

    const updatedModeStats: Record<GameMode, ModeStats> = {
      ...s.modeStats,
      [mode]: {
        levelsCompleted: prevModeStats.levelsCompleted + 1,
        bestTimes: { ...prevModeStats.bestTimes, [difficulty]: newModeBest },
        totalMistakes: prevModeStats.totalMistakes + mistakes,
        totalGames: prevModeStats.totalGames + 1,
        wins: prevModeStats.wins + 1,
      },
    };

    const updated = {
      totalGames: s.totalGames + 1,
      wins: s.wins + 1,
      losses: s.losses,
      bestTimes: { ...s.bestTimes, [difficulty]: newBest },
      winsByDifficulty: {
        ...s.winsByDifficulty,
        [difficulty]: (s.winsByDifficulty[difficulty] ?? 0) + 1,
      },
      currentStreak: newStreak,
      bestStreak: Math.max(s.bestStreak, newStreak),
      modeStats: updatedModeStats,
    };
    set(updated);
    storage.setStats(updated);
  },

  recordLoss: (mode = "classic", mistakes = 0) => {
    const s = get();
    const prevModeStats = s.modeStats[mode] ?? emptyModeStats();

    const updatedModeStats: Record<GameMode, ModeStats> = {
      ...s.modeStats,
      [mode]: {
        ...prevModeStats,
        totalMistakes: prevModeStats.totalMistakes + mistakes,
        totalGames: prevModeStats.totalGames + 1,
      },
    };

    const updated = {
      totalGames: s.totalGames + 1,
      wins: s.wins,
      losses: s.losses + 1,
      bestTimes: s.bestTimes,
      winsByDifficulty: s.winsByDifficulty,
      currentStreak: 0,
      bestStreak: s.bestStreak,
      modeStats: updatedModeStats,
    };
    set(updated);
    storage.setStats(updated);
  },

  reset: () => {
    const fresh = {
      totalGames: 0,
      wins: 0,
      losses: 0,
      bestTimes: DEFAULT_BEST,
      winsByDifficulty: DEFAULT_WINS_BY_DIFF,
      currentStreak: 0,
      bestStreak: 0,
      modeStats: {
        mini: emptyModeStats(),
        mid: emptyModeStats(),
        classic: emptyModeStats(),
      },
    };
    set(fresh);
    storage.setStats(fresh);
  },
}));
