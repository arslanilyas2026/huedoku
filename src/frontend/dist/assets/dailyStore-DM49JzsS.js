import { c as create, s as storage } from "./storage-De2iMBRC.js";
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
function getCurrentWeekId() {
  const pktDate = getPKTDate();
  const year = pktDate.getUTCFullYear();
  const month = pktDate.getUTCMonth();
  const day = pktDate.getUTCDate();
  const d = new Date(Date.UTC(year, month, day));
  const dayOfWeek = d.getUTCDay();
  const mon = (dayOfWeek + 6) % 7;
  const thursday = new Date(d);
  thursday.setUTCDate(d.getUTCDate() - mon + 3);
  const thurYear = thursday.getUTCFullYear();
  const jan4 = new Date(Date.UTC(thurYear, 0, 4));
  const jan4Mon = (jan4.getUTCDay() + 6) % 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - jan4Mon);
  const weekNum = Math.round((thursday.getTime() - week1Monday.getTime()) / (7 * 864e5)) + 1;
  return `${thurYear}-W${String(weekNum).padStart(2, "0")}`;
}
function load() {
  const savedData = storage.getDaily({
    lastDailyDate: null,
    dailyCompleted: false,
    dailyBestTime: null,
    puzzleCompletions: {},
    streak: 0,
    streakShields: 1,
    // grant 1 on first ever load
    lastShieldGrantWeek: getCurrentWeekId(),
    // mark current week as granted
    shieldUsedThisWeek: false,
    shieldJustUsed: false,
    streakProtectedCount: 0
  });
  return {
    ...savedData,
    puzzleCompletions: savedData.puzzleCompletions ?? {}
  };
}
function recalcStreak(completions, todayStr) {
  if (!completions) return 0;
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
    const completions = { ...get().puzzleCompletions ?? {}, [key]: true };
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
    var _a;
    const key = `${dateStr}-${puzzleNum}`;
    return ((_a = get().puzzleCompletions) == null ? void 0 : _a[key]) === true;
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
      const completions = get().puzzleCompletions ?? {};
      const newStreak = recalcStreak(completions, today);
      const prevStreak = get().streak;
      let streakShields = get().streakShields;
      let shieldUsedThisWeek = get().shieldUsedThisWeek;
      let shieldJustUsed = false;
      let streakProtectedCount = 0;
      let finalStreak = newStreak;
      if (prevStreak > 0 && newStreak === 0 && streakShields >= 1) {
        streakShields = 0;
        shieldUsedThisWeek = true;
        shieldJustUsed = true;
        streakProtectedCount = prevStreak;
        finalStreak = prevStreak;
      }
      const reset = {
        lastDailyDate: today,
        dailyCompleted: false,
        dailyBestTime: get().dailyBestTime,
        puzzleCompletions: completions,
        streak: finalStreak,
        streakShields,
        shieldUsedThisWeek,
        shieldJustUsed,
        streakProtectedCount
      };
      const todayAllDone = completions[`${today}-1`] === true && completions[`${today}-2`] === true && completions[`${today}-3`] === true;
      const finalReset = { ...reset, dailyCompleted: todayAllDone };
      set(finalReset);
      storage.setDaily(finalReset);
    }
  },
  checkAndGrantWeeklyShield: () => {
    const currentWeekId = getCurrentWeekId();
    const { lastShieldGrantWeek } = get();
    if (lastShieldGrantWeek !== currentWeekId) {
      const updated = {
        streakShields: 1,
        shieldUsedThisWeek: false,
        lastShieldGrantWeek: currentWeekId
      };
      set(updated);
      storage.setDaily({ ...get(), ...updated });
    }
  },
  clearShieldNotification: () => {
    set({ shieldJustUsed: false });
    storage.setDaily({ ...get(), shieldJustUsed: false });
  }
}));
export {
  getPKTDateString as g,
  useDailyStore as u
};
