import { c as create, s as storage } from "./storage-DE54UAH4.js";
function emptyModeStats() {
  return {
    levelsCompleted: 0,
    bestTimes: { easy: null, medium: null, hard: null },
    totalMistakes: 0,
    totalGames: 0,
    wins: 0
  };
}
const DEFAULT_MODE_STATS = {
  mini: emptyModeStats(),
  mid: emptyModeStats(),
  classic: emptyModeStats()
};
const DEFAULT_BEST = {
  easy: null,
  medium: null,
  hard: null
};
const DEFAULT_WINS_BY_DIFF = {
  easy: 0,
  medium: 0,
  hard: 0
};
function load() {
  const data = storage.getStats({
    totalGames: 0,
    wins: 0,
    losses: 0,
    bestTimes: DEFAULT_BEST,
    winsByDifficulty: DEFAULT_WINS_BY_DIFF,
    currentStreak: 0,
    bestStreak: 0,
    modeStats: { ...DEFAULT_MODE_STATS }
  });
  if (!data.winsByDifficulty) {
    data.winsByDifficulty = { ...DEFAULT_WINS_BY_DIFF };
  }
  if (!data.modeStats) {
    data.modeStats = {
      mini: emptyModeStats(),
      mid: emptyModeStats(),
      classic: emptyModeStats()
    };
  } else {
    for (const m of ["mini", "mid", "classic"]) {
      if (!data.modeStats[m]) data.modeStats[m] = emptyModeStats();
    }
  }
  return data;
}
const useStatsStore = create()((set, get) => ({
  ...load(),
  recordWin: (difficulty, elapsed, mode = "classic", mistakes = 0) => {
    const s = get();
    const prevBest = s.bestTimes[difficulty];
    const newBest = prevBest === null || elapsed < prevBest ? elapsed : prevBest;
    const newStreak = s.currentStreak + 1;
    const prevModeStats = s.modeStats[mode] ?? emptyModeStats();
    const prevModeBest = prevModeStats.bestTimes[difficulty];
    const newModeBest = prevModeBest === null || elapsed < prevModeBest ? elapsed : prevModeBest;
    const updatedModeStats = {
      ...s.modeStats,
      [mode]: {
        levelsCompleted: prevModeStats.levelsCompleted + 1,
        bestTimes: { ...prevModeStats.bestTimes, [difficulty]: newModeBest },
        totalMistakes: prevModeStats.totalMistakes + mistakes,
        totalGames: prevModeStats.totalGames + 1,
        wins: prevModeStats.wins + 1
      }
    };
    const updated = {
      totalGames: s.totalGames + 1,
      wins: s.wins + 1,
      losses: s.losses,
      bestTimes: { ...s.bestTimes, [difficulty]: newBest },
      winsByDifficulty: {
        ...s.winsByDifficulty,
        [difficulty]: (s.winsByDifficulty[difficulty] ?? 0) + 1
      },
      currentStreak: newStreak,
      bestStreak: Math.max(s.bestStreak, newStreak),
      modeStats: updatedModeStats
    };
    set(updated);
    storage.setStats(updated);
  },
  recordLoss: (mode = "classic", mistakes = 0) => {
    const s = get();
    const prevModeStats = s.modeStats[mode] ?? emptyModeStats();
    const updatedModeStats = {
      ...s.modeStats,
      [mode]: {
        ...prevModeStats,
        totalMistakes: prevModeStats.totalMistakes + mistakes,
        totalGames: prevModeStats.totalGames + 1
      }
    };
    const updated = {
      totalGames: s.totalGames + 1,
      wins: s.wins,
      losses: s.losses + 1,
      bestTimes: s.bestTimes,
      winsByDifficulty: s.winsByDifficulty,
      currentStreak: 0,
      bestStreak: s.bestStreak,
      modeStats: updatedModeStats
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
        classic: emptyModeStats()
      }
    };
    set(fresh);
    storage.setStats(fresh);
  }
}));
export {
  useStatsStore as u
};
