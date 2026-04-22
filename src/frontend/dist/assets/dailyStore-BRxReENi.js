import { c as create, s as storage } from "./storage-DyTJJ3TF.js";
function getPKTDate() {
  return new Date(Date.now() + 5 * 3600 * 1e3);
}
function getPKTDateString() {
  const d = getPKTDate();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function load() {
  return storage.getDaily({
    lastDailyDate: null,
    dailyCompleted: false,
    dailyBestTime: null,
    puzzleCompletions: {},
    streak: 0
  });
}
function recalcStreak(completions, todayStr) {
  let streak = 0;
  let dateStr = todayStr;
  for (let i = 0; i < 365; i++) {
    const allDone = completions[`${dateStr}-1`] === true && completions[`${dateStr}-2`] === true && completions[`${dateStr}-3`] === true;
    if (!allDone) break;
    streak++;
    const d = /* @__PURE__ */ new Date(`${dateStr}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    dateStr = d.toISOString().slice(0, 10);
  }
  return streak;
}
const useDailyStore = create()((set, get) => ({
  ...load(),
  markCompleted: (elapsed) => {
    const today = getPKTDateString();
    const prev = get().dailyBestTime;
    const newBest = prev === null || elapsed < prev ? elapsed : prev;
    const updated = {
      lastDailyDate: today,
      dailyCompleted: true,
      dailyBestTime: newBest
    };
    set(updated);
    storage.setDaily({ ...get(), ...updated });
  },
  markPuzzleCompleted: (dateStr, puzzleNum) => {
    const key = `${dateStr}-${puzzleNum}`;
    const completions = { ...get().puzzleCompletions, [key]: true };
    const today = getPKTDateString();
    const newStreak = recalcStreak(completions, today);
    const updated = {
      puzzleCompletions: completions,
      streak: newStreak
    };
    set(updated);
    const allDone = completions[`${today}-1`] === true && completions[`${today}-2`] === true && completions[`${today}-3`] === true;
    if (allDone) {
      const merged = {
        ...get(),
        ...updated,
        lastDailyDate: today,
        dailyCompleted: true
      };
      storage.setDaily(merged);
    } else {
      storage.setDaily({ ...get(), ...updated });
    }
  },
  isPuzzleCompleted: (dateStr, puzzleNum) => {
    const key = `${dateStr}-${puzzleNum}`;
    return get().puzzleCompletions[key] === true;
  },
  incrementStreak: () => {
    const newStreak = get().streak + 1;
    set({ streak: newStreak });
    storage.setDaily({ ...get(), streak: newStreak });
  },
  checkReset: () => {
    const today = getPKTDateString();
    const { lastDailyDate } = get();
    if (lastDailyDate !== today) {
      const completions = get().puzzleCompletions;
      const newStreak = recalcStreak(completions, today);
      const reset = {
        lastDailyDate: today,
        dailyCompleted: false,
        dailyBestTime: get().dailyBestTime,
        puzzleCompletions: completions,
        streak: newStreak
      };
      const todayAllDone = completions[`${today}-1`] === true && completions[`${today}-2`] === true && completions[`${today}-3`] === true;
      const finalReset = { ...reset, dailyCompleted: todayAllDone };
      set(finalReset);
      storage.setDaily(finalReset);
    }
  }
}));
export {
  getPKTDateString as g,
  useDailyStore as u
};
