export type Difficulty = "easy" | "medium" | "hard";

export type GameColor =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "teal"
  | "blue"
  | "purple"
  | "pink"
  | "white";

export const GAME_COLORS: GameColor[] = [
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "purple",
  "pink",
  "white",
];

export const COLOR_VALUES: Record<GameColor, string> = {
  red: "#FF3B5C",
  orange: "#FF8C42",
  yellow: "#FFD166",
  green: "#06D6A0",
  teal: "#118AB2",
  blue: "#4361EE",
  purple: "#7B2D8B",
  pink: "#FF6B9D",
  white: "#F8F9FA",
};

export const COLOR_LABELS: Record<GameColor, string> = {
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  teal: "Teal",
  blue: "Blue",
  purple: "Purple",
  pink: "Pink",
  white: "White",
};

/** Numeric representation: 1-9 mapping to GameColor index */
export type ColorIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface CellState {
  value: ColorIndex | null;
  isClue: boolean;
  isError: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isJustFilled: boolean;
}

export interface GameState {
  grid: (ColorIndex | null)[]; // variable length based on mode
  solution: ColorIndex[]; // variable length based on mode
  clues: boolean[]; // variable length based on mode
  errors: boolean[]; // variable length based on mode
  selectedCell: number | null;
  selectedColor: GameColor | null;
  hintsRemaining: number;
  mistakes: number;
  elapsed: number; // seconds
  difficulty: Difficulty;
  isComplete: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  isActive: boolean;
  isDaily: boolean;
  // Multi-mode fields
  mode: GameMode;
  level: number; // 1-10
  source: "regular" | "daily";
}

export interface StatsState {
  totalGames: number;
  wins: number;
  losses: number;
  bestTimes: Record<Difficulty, number | null>;
  currentStreak: number;
  bestStreak: number;
}

export interface SettingsState {
  soundEnabled: boolean;
  animationsEnabled: boolean;
  autoCheck: boolean;
}

export interface DailyState {
  lastDailyDate: string | null;
  dailyCompleted: boolean;
  dailyBestTime: number | null;
  puzzleCompletions?: Record<string, boolean>;
  streakShields?: number;
  lastShieldGrantWeek?: string;
  shieldUsedThisWeek?: boolean;
  shieldJustUsed?: boolean;
  streakProtectedCount?: number;
}

export const DIFFICULTY_CLUES: Record<Difficulty, number> = {
  easy: 35,
  medium: 27,
  hard: 20,
};

// ─── Multi-mode types ────────────────────────────────────────────────────────

export type GameMode = "mini" | "mid" | "classic";

export interface ModeMetadata {
  name: string;
  gridSize: number;
  boxRows: number;
  boxCols: number;
  colorCount: number;
  levelsTotal: number;
  description: string;
}

export const MODES: Record<GameMode, ModeMetadata> = {
  mini: {
    name: "Mini",
    gridSize: 3,
    boxRows: 0,
    boxCols: 0,
    colorCount: 3,
    levelsTotal: 30,
    description: "3×3 grid — beginner-friendly",
  },
  mid: {
    name: "Mid",
    gridSize: 6,
    boxRows: 2,
    boxCols: 3,
    colorCount: 6,
    levelsTotal: 30,
    description: "6×6 grid — step up the challenge",
  },
  classic: {
    name: "Classic",
    gridSize: 9,
    boxRows: 3,
    boxCols: 3,
    colorCount: 9,
    levelsTotal: 30,
    description: "9×9 grid — the full experience",
  },
};

/** Which colors are used per mode (indices into GAME_COLORS 0-based) */
export const MODE_COLORS: Record<GameMode, GameColor[]> = {
  mini: ["red", "yellow", "blue"],
  mid: ["red", "orange", "yellow", "green", "blue", "purple"],
  classic: GAME_COLORS,
};

export interface LevelProgress {
  mode: GameMode;
  difficulty: Difficulty;
  level: number; // 1-10
  stars: number; // 0-3
  completed: boolean;
}

export interface ProgressState {
  levelProgress: Record<string, LevelProgress>;
  unlockedModes: GameMode[];
  pendingUnlock: GameMode | null;
}

// ─── Clues-per-level lookup ───────────────────────────────────────────────────

const CLUE_TABLE: Record<GameMode, Record<Difficulty, number[]>> = {
  mini: {
    easy: [7, 7, 6, 6, 6, 6, 6, 6, 6, 6],
    medium: [5, 5, 4, 4, 4, 4, 4, 4, 4, 4],
    hard: [3, 3, 2, 2, 2, 2, 2, 2, 2, 2],
  },
  mid: {
    easy: [26, 26, 25, 25, 25, 25, 25, 24, 24, 24],
    medium: [20, 20, 19, 19, 19, 19, 19, 18, 18, 18],
    hard: [14, 14, 13, 13, 13, 13, 13, 12, 12, 12],
  },
  classic: {
    easy: [38, 38, 37, 37, 37, 37, 36, 36, 35, 35],
    medium: [30, 30, 29, 29, 29, 29, 28, 28, 27, 27],
    hard: [23, 23, 22, 22, 22, 22, 21, 21, 20, 20],
  },
};

/** Returns the number of pre-filled cells for a given mode/difficulty/level. */
export function CLUES_PER_LEVEL(
  mode: GameMode,
  difficulty: Difficulty,
  level: number,
): number {
  const arr = CLUE_TABLE[mode][difficulty];
  const idx = Math.max(0, Math.min(arr.length - 1, level - 1));
  return arr[idx];
}
