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

export interface DailyCycleInfo {
  isActive: boolean;
  /** 1-10 during active period, null during gap */
  cycleDay: number | null;
  /** 0-19: < 10 = active, >= 10 = gap (kept for API compat; mapped from monthly windows) */
  activePeriodIndex: number;
  /** ms until next active window starts (gap period only) */
  msUntilNextCycle: number;
  /** ms until next PKT 5 AM reset (active period) */
  msUntilReset: number;
  pktDateString: string;
}

/**
 * Monthly window cycle (all times PKT = UTC+5, reset at 5AM PKT = midnight UTC):
 * - Day 1–10  → ACTIVE Window 1, cycleDay = day-of-month
 * - Day 11–20 → GAP, next active = day 21 at 5AM PKT
 * - Day 21–30 → ACTIVE Window 2, cycleDay = day-of-month - 20
 * - Day 31+   → GAP, next active = day 1 of next month at 5AM PKT
 */
export function getDailyCycleInfo(): DailyCycleInfo {
  const now = Date.now();
  // PKT = UTC+5; 5AM PKT daily reset = midnight UTC
  const pktNow = now + 5 * 3600 * 1000;

  // Current PKT calendar date (using UTC methods on pkt-shifted time)
  const pktDate = new Date(pktNow);
  const year = pktDate.getUTCFullYear();
  const month = pktDate.getUTCMonth() + 1; // 1-indexed
  const dom = pktDate.getUTCDate(); // day-of-month in PKT

  // ms until next midnight UTC (= next 5AM PKT reset)
  const pktDayStart = Math.floor(pktNow / 86400000) * 86400000;
  const nextPktDayStartUTC = pktDayStart + 86400000 - 5 * 3600 * 1000;
  const msUntilReset = Math.max(0, nextPktDayStartUTC - now);

  function msUntilPKTDay(
    targetYear: number,
    targetMonth: number,
    targetDom: number,
  ): number {
    // 5AM PKT = midnight UTC
    const targetUTC = Date.UTC(
      targetYear,
      targetMonth - 1,
      targetDom,
      0,
      0,
      0,
      0,
    );
    return Math.max(0, targetUTC - now);
  }

  let isActive: boolean;
  let cycleDay: number | null;
  let activePeriodIndex: number;
  let msUntilNextCycle = 0;

  if (dom >= 1 && dom <= 10) {
    // ACTIVE Window 1
    isActive = true;
    cycleDay = dom;
    activePeriodIndex = dom - 1; // 0–9 (compat: < 10 = active)
  } else if (dom >= 11 && dom <= 20) {
    // GAP → next active: day 21 of current month
    isActive = false;
    cycleDay = null;
    activePeriodIndex = 10 + (dom - 11); // 10–19 (compat: >= 10 = gap)
    msUntilNextCycle = msUntilPKTDay(year, month, 21);
  } else if (dom >= 21 && dom <= 30) {
    // ACTIVE Window 2
    isActive = true;
    cycleDay = dom - 20; // 1–10
    activePeriodIndex = dom - 21; // 0–9 (compat: < 10 = active)
  } else {
    // GAP (day 31+) → next active: day 1 of next month
    isActive = false;
    cycleDay = null;
    activePeriodIndex = 15; // arbitrary compat value >= 10
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    msUntilNextCycle = msUntilPKTDay(nextYear, nextMonth, 1);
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

// ─── Week ID helpers ──────────────────────────────────────────────────────────

/**
 * Returns the ISO week string "YYYY-Www" for the current PKT week.
 * Week starts on Monday. Week number uses ISO 8601 logic.
 */
export function getCurrentWeekId(): string {
  const pktDate = getPKTDate();
  // Use UTC methods since getPKTDate() shifts to PKT via UTC
  const year = pktDate.getUTCFullYear();
  const month = pktDate.getUTCMonth();
  const day = pktDate.getUTCDate();

  // Build a real Date at midnight UTC for the PKT date
  const d = new Date(Date.UTC(year, month, day));

  // ISO week: Thursday of the week determines the year
  const dayOfWeek = d.getUTCDay(); // 0=Sun,1=Mon,...,6=Sat
  // Shift so Monday=0
  const mon = (dayOfWeek + 6) % 7;
  // Move to Thursday of this ISO week
  const thursday = new Date(d);
  thursday.setUTCDate(d.getUTCDate() - mon + 3);
  const thurYear = thursday.getUTCFullYear();
  // Jan 4 is always in week 1
  const jan4 = new Date(Date.UTC(thurYear, 0, 4));
  const jan4Mon = (jan4.getUTCDay() + 6) % 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - jan4Mon);
  const weekNum =
    Math.round((thursday.getTime() - week1Monday.getTime()) / (7 * 86400000)) +
    1;

  return `${thurYear}-W${String(weekNum).padStart(2, "0")}`;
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

  // ── Streak Shield fields ──────────────────────────────────────────────────
  /** Current shields available (0 or 1) */
  streakShields: number;
  /** ISO week string "YYYY-Www" when shield was last granted */
  lastShieldGrantWeek: string;
  /** Whether the shield was consumed during the current week */
  shieldUsedThisWeek: boolean;
  /** True right after a shield is auto-consumed to protect a streak */
  shieldJustUsed: boolean;
  /** The streak count that was protected (displayed in notification) */
  streakProtectedCount: number;

  markCompleted: (elapsed: number) => void;
  markPuzzleCompleted: (dateStr: string, puzzleNum: number) => void;
  isPuzzleCompleted: (dateStr: string, puzzleNum: number) => boolean;
  checkReset: () => void;
  incrementStreak: () => void;
  checkAndGrantWeeklyShield: () => void;
  clearShieldNotification: () => void;
}

function load() {
  const savedData = storage.getDaily<{
    lastDailyDate: string | null;
    dailyCompleted: boolean;
    dailyBestTime: number | null;
    puzzleCompletions: Record<string, boolean>;
    streak: number;
    streakShields: number;
    lastShieldGrantWeek: string;
    shieldUsedThisWeek: boolean;
    shieldJustUsed: boolean;
    streakProtectedCount: number;
  }>({
    lastDailyDate: null,
    dailyCompleted: false,
    dailyBestTime: null,
    puzzleCompletions: {},
    streak: 0,
    streakShields: 1, // grant 1 on first ever load
    lastShieldGrantWeek: getCurrentWeekId(), // mark current week as granted
    shieldUsedThisWeek: false,
    shieldJustUsed: false,
    streakProtectedCount: 0,
  });
  // Always guarantee puzzleCompletions is a valid object, even if stored data is corrupted
  return {
    ...savedData,
    puzzleCompletions: savedData.puzzleCompletions ?? {},
  };
}

/** Count consecutive PKT days back from today where all 3 puzzles completed */
function recalcStreak(
  completions: Record<string, boolean> | undefined | null,
  todayStr: string,
): number {
  if (!completions) return 0;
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
    const completions = { ...(get().puzzleCompletions ?? {}), [key]: true };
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
    return get().puzzleCompletions?.[key] === true;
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
      // New PKT day — check if player missed yesterday (streak break scenario)
      const completions = get().puzzleCompletions ?? {};
      const newStreak = recalcStreak(completions, today);
      const prevStreak = get().streak;

      // Shield logic: if streak would have dropped and we had a shield
      let streakShields = get().streakShields;
      let shieldUsedThisWeek = get().shieldUsedThisWeek;
      let shieldJustUsed = false;
      let streakProtectedCount = 0;
      let finalStreak = newStreak;

      if (prevStreak > 0 && newStreak === 0 && streakShields >= 1) {
        // Shield absorbs the streak break
        streakShields = 0;
        shieldUsedThisWeek = true;
        shieldJustUsed = true;
        streakProtectedCount = prevStreak;
        finalStreak = prevStreak; // preserve it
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
        streakProtectedCount,
      };

      // Check if today is already done (edge case: loaded after midnight)
      const todayAllDone =
        completions[`${today}-1`] === true &&
        completions[`${today}-2`] === true &&
        completions[`${today}-3`] === true;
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
        lastShieldGrantWeek: currentWeekId,
      };
      set(updated);
      storage.setDaily({ ...get(), ...updated });
    }
  },

  clearShieldNotification: () => {
    set({ shieldJustUsed: false });
    storage.setDaily({ ...get(), shieldJustUsed: false });
  },
}));
