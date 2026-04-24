import type { GameState, ProgressState } from "../types/game";

const KEYS = {
  GAME: "hue9_game",
  GAME2: "hue9_game2",
  STATS: "hue9_stats",
  SETTINGS: "hue9_settings",
  DAILY: "hue9_daily",
  PROGRESS: "hue9_progress",
} as const;

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage might be unavailable in some contexts
  }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export const storage = {
  // ─── Legacy GAME key (backwards compat) ────────────────────────────────────
  getGame: <T>(fallback: T) => safeGet(KEYS.GAME, fallback),
  setGame: <T>(value: T) => safeSet(KEYS.GAME, value),
  clearGame: () => safeRemove(KEYS.GAME),

  // ─── GAME2 key (new multi-mode format with mode/level fields) ──────────────
  getGame2: (): GameState | null => safeGet<GameState | null>(KEYS.GAME2, null),
  setGame2: (g: GameState): void => safeSet(KEYS.GAME2, g),
  clearGame2: (): void => safeRemove(KEYS.GAME2),

  // ─── Stats ─────────────────────────────────────────────────────────────────
  getStats: <T>(fallback: T) => safeGet(KEYS.STATS, fallback),
  setStats: <T>(value: T) => safeSet(KEYS.STATS, value),

  // ─── Settings ──────────────────────────────────────────────────────────────
  getSettings: <T extends object>(fallback: T): T => {
    const saved = safeGet<Partial<T>>(KEYS.SETTINGS, {});
    // Merge saved values over defaults so new fields always have a value
    return { ...fallback, ...saved };
  },
  setSettings: <T>(value: T) => safeSet(KEYS.SETTINGS, value),

  // ─── Daily ─────────────────────────────────────────────────────────────────
  getDaily: <T>(fallback: T) => safeGet(KEYS.DAILY, fallback),
  setDaily: <T>(value: T) => safeSet(KEYS.DAILY, value),

  // ─── Progress (level completion, unlock state) ─────────────────────────────
  getProgress: (): ProgressState | null =>
    safeGet<ProgressState | null>(KEYS.PROGRESS, null),
  setProgress: (p: ProgressState): void => safeSet(KEYS.PROGRESS, p),
};
