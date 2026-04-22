import { create } from "zustand";
import { storage } from "../lib/storage";

// ─── PKT / Cycle Helpers (exported for use in DailyPage) ─────────────────────

/** Returns current time shifted to PKT (UTC+5) as a Date object */
function getPKTDate(): Date {
  return new Date(Date.now() + 5 * 3600 * 1000);
}

/** Returns "YYYY-MM-DD" string for current PKT date */
export function getPKTDateString(): string {
  const d = getPKTDate();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Fixed epoch: Jan 1 2026 00:00 UTC */
const EPOCH_MS = Date.UTC(2026, 0, 1, 0, 0, 0, 0);

export interface DailyCycleInfo {
  isActive: boolean;
  /** 1-10 during active period, null during gap */
  cycleDay: number | null;
  /** 0-19: < 10 = active, >= 10 = gap */
  activePeriodIndex: number;
  /** ms until next cycle starts (gap period only) */
  msUntilNextCycle: number;
  /** ms until next PKT 5 AM reset (active period) */
  msUntilReset: number;
  pktDateString: string;
}

export function getDailyCycleInfo(): DailyCycleInfo {
  const now = Date.now();
  // Shift by PKT offset (UTC+5) so "day" boundaries fall at 5 AM PKT
  // PKT day starts at 00:00 PKT = previous day 19:00 UTC...
  // Actually, reset is at 5 AM PKT = 00:00 UTC. So we use UTC day directly.
  // daysSinceEpoch = floor((pktNow - epoch) / 86400000)
  // where pktNow = now + 5*3600*1000  BUT we want the day to reset at 5AM PKT
  // 5 AM PKT = 00:00 UTC, so UTC day === PKT calendar day (offset already applied).
  // We define "PKT day" as UTC midnight (which is 5 AM PKT).
  const pktNow = now + 5 * 3600 * 1000;
  const daysSinceEpoch = Math.floor((pktNow - EPOCH_MS) / 86400000);
  const activePeriodIndex = ((daysSinceEpoch % 20) + 20) % 20;
  const isActive = activePeriodIndex < 10;
  const cycleDay = isActive ? activePeriodIndex + 1 : null;

  // ms until next 5 AM PKT (= next UTC midnight)
  // Current UTC midnight of "today" in PKT terms
  const pktDayStart = Math.floor(pktNow / 86400000) * 86400000;
  const nextPktDayStart = pktDayStart + 86400000;
  // Convert back: pktDayStart = UTC time - 0 (since we add 5h offset above)
  const nextUTCMidnight = nextPktDayStart - 5 * 3600 * 1000;
  const msUntilReset = nextUTCMidnight - now;

  // ms until next cycle (when activePeriodIndex next == 0)
  let msUntilNextCycle = 0;
  if (!isActive) {
    const daysIntoGap = activePeriodIndex - 10;
    const daysRemaining = 20 - activePeriodIndex;
    void daysIntoGap;
    const nextCyclePktDay =
      Math.floor(pktNow / 86400000) * 86400000 + daysRemaining * 86400000;
    const nextCycleUTC = nextCyclePktDay - 5 * 3600 * 1000;
    msUntilNextCycle = nextCycleUTC - now;
  }

  return {
    isActive,
    cycleDay,
    activePeriodIndex,
    msUntilNextCycle,
    msUntilReset,
    pktDateString: getPKTDateString(),
  };
}

// ─── Store types ──────────────────────────────────────────────────────────────

export interface DailyStore {
  lastDailyDate: string | null;
  dailyCompleted: boolean;
  dailyBestTime: number | null;
  /** key: "{pktDateString}-{puzzleNum}" → completed */
  puzzleCompletions: Record<string, boolean>;
  /** daily completion streak (consecutive PKT days with all 3 complete) */
  streak: number;

  markCompleted: (elapsed: number) => void;
  markPuzzleCompleted: (dateStr: string, puzzleNum: number) => void;
  isPuzzleCompleted: (dateStr: string, puzzleNum: number) => boolean;
  checkReset: () => void;
  incrementStreak: () => void;
}

function load() {
  return storage.getDaily<{
    lastDailyDate: string | null;
    dailyCompleted: boolean;
    dailyBestTime: number | null;
    puzzleCompletions: Record<string, boolean>;
    streak: number;
  }>({
    lastDailyDate: null,
    dailyCompleted: false,
    dailyBestTime: null,
    puzzleCompletions: {},
    streak: 0,
  });
}

/** Count consecutive PKT days back from today where all 3 puzzles completed */
function recalcStreak(
  completions: Record<string, boolean>,
  todayStr: string,
): number {
  let streak = 0;
  let dateStr = todayStr;

  // Walk backwards up to 365 days
  for (let i = 0; i < 365; i++) {
    const allDone =
      completions[`${dateStr}-1`] === true &&
      completions[`${dateStr}-2`] === true &&
      completions[`${dateStr}-3`] === true;
    if (!allDone) break;
    streak++;
    // Go back one day
    const d = new Date(`${dateStr}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    dateStr = d.toISOString().slice(0, 10);
  }
  return streak;
}

export const useDailyStore = create<DailyStore>()((set, get) => ({
  ...load(),

  markCompleted: (elapsed) => {
    const today = getPKTDateString();
    const prev = get().dailyBestTime;
    const newBest = prev === null || elapsed < prev ? elapsed : prev;
    const updated = {
      lastDailyDate: today,
      dailyCompleted: true,
      dailyBestTime: newBest,
    };
    set(updated);
    storage.setDaily({ ...get(), ...updated });
  },

  markPuzzleCompleted: (dateStr, puzzleNum) => {
    const key = `${dateStr}-${puzzleNum}`;
    const completions = { ...get().puzzleCompletions, [key]: true };
    const today = getPKTDateString();
    // Recalculate streak based on updated completions
    const newStreak = recalcStreak(completions, today);
    const updated = {
      puzzleCompletions: completions,
      streak: newStreak,
    };
    set(updated);
    // Also update legacy dailyCompleted for home screen badge
    const allDone =
      completions[`${today}-1`] === true &&
      completions[`${today}-2`] === true &&
      completions[`${today}-3`] === true;
    if (allDone) {
      const merged = {
        ...get(),
        ...updated,
        lastDailyDate: today,
        dailyCompleted: true,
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
      // New PKT day — recalculate streak from stored completions
      const completions = get().puzzleCompletions;
      const newStreak = recalcStreak(completions, today);
      const reset = {
        lastDailyDate: today,
        dailyCompleted: false,
        dailyBestTime: get().dailyBestTime,
        puzzleCompletions: completions,
        streak: newStreak,
      };
      // Check if today is already done (edge case: loaded on same PKT day after midnight)
      const todayAllDone =
        completions[`${today}-1`] === true &&
        completions[`${today}-2`] === true &&
        completions[`${today}-3`] === true;
      const finalReset = { ...reset, dailyCompleted: todayAllDone };
      set(finalReset);
      storage.setDaily(finalReset);
    }
  },
}));
