import type { ColorIndex, Difficulty, GameMode } from "../types/game";
import { DIFFICULTY_CLUES } from "../types/game";

type SolvedGrid = ColorIndex[];

// ─── Seeded random utilities ──────────────────────────────────────────────────

function createSeededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function seedFromString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (Math.imul(31, hash) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Classic 9×9 helpers ─────────────────────────────────────────────────────

/** Get row, col, box peers of a cell index in a 9×9 grid */
function getPeers(idx: number): number[] {
  const row = Math.floor(idx / 9);
  const col = idx % 9;
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  const peers = new Set<number>();
  for (let i = 0; i < 9; i++) {
    peers.add(row * 9 + i);
    peers.add(i * 9 + col);
  }
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      peers.add(r * 9 + c);
    }
  }
  peers.delete(idx);
  return Array.from(peers);
}

function isValid(
  grid: (ColorIndex | null)[],
  idx: number,
  val: ColorIndex,
): boolean {
  for (const peer of getPeers(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}

/** Backtracking solver for 9×9 — fills grid in place. Returns true if solved. */
function solve(grid: (ColorIndex | null)[], rand?: () => number): boolean {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;

  const values: ColorIndex[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const ordered = rand ? shuffle(values, rand) : values;

  for (const val of ordered) {
    if (isValid(grid, empty, val)) {
      grid[empty] = val;
      if (solve(grid, rand)) return true;
      grid[empty] = null;
    }
  }
  return false;
}

/** Count solutions — stops at 2 to check uniqueness */
function countSolutions(grid: (ColorIndex | null)[], limit = 2): number {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;

  let count = 0;
  for (let val = 1; val <= 9 && count < limit; val++) {
    if (isValid(grid, empty, val as ColorIndex)) {
      grid[empty] = val as ColorIndex;
      count += countSolutions(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}

function generateFullGrid(rand: () => number): SolvedGrid {
  const grid: (ColorIndex | null)[] = Array(81).fill(null);
  solve(grid, rand);
  return grid as SolvedGrid;
}

function removeClues(
  solution: SolvedGrid,
  targetClues: number,
  rand: () => number,
  size = 81,
  countFn?: (g: (ColorIndex | null)[]) => number,
): boolean[] {
  const clues = Array(size).fill(true) as boolean[];
  const indices = shuffle(
    Array.from({ length: size }, (_, i) => i),
    rand,
  );
  let filledCount = size;
  const counter = countFn ?? countSolutions;

  for (const idx of indices) {
    if (filledCount <= targetClues) break;

    const testGrid: (ColorIndex | null)[] = solution.map((v, i) =>
      clues[i] && i !== idx ? v : null,
    );
    clues[idx] = false;
    testGrid[idx] = null;

    if (counter(testGrid) === 1) {
      filledCount--;
    } else {
      clues[idx] = true;
    }
  }

  return clues;
}

// ─── 3×3 Mini Sudoku (Latin square, no boxes) ────────────────────────────────

/** Peers for a 3×3 Latin square: only row and column constraints */
function getPeers3x3(idx: number): number[] {
  const row = Math.floor(idx / 3);
  const col = idx % 3;
  const peers = new Set<number>();
  for (let i = 0; i < 3; i++) {
    peers.add(row * 3 + i);
    peers.add(i * 3 + col);
  }
  peers.delete(idx);
  return Array.from(peers);
}

function isValid3x3(
  grid: (ColorIndex | null)[],
  idx: number,
  val: ColorIndex,
): boolean {
  for (const peer of getPeers3x3(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}

function solve3x3(grid: (ColorIndex | null)[], rand?: () => number): boolean {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;

  const values: ColorIndex[] = [1, 2, 3];
  const ordered = rand ? shuffle(values, rand) : values;

  for (const val of ordered) {
    if (isValid3x3(grid, empty, val)) {
      grid[empty] = val;
      if (solve3x3(grid, rand)) return true;
      grid[empty] = null;
    }
  }
  return false;
}

function countSolutions3x3(grid: (ColorIndex | null)[], limit = 2): number {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;

  let count = 0;
  for (let val = 1; val <= 3 && count < limit; val++) {
    if (isValid3x3(grid, empty, val as ColorIndex)) {
      grid[empty] = val as ColorIndex;
      count += countSolutions3x3(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}

export interface GeneratedPuzzle {
  solution: SolvedGrid;
  clues: boolean[];
  grid: (ColorIndex | null)[];
}

export function generate3x3Puzzle(
  seed: string,
  clueCount: number,
): GeneratedPuzzle {
  const rand = createSeededRandom(seedFromString(seed));
  const grid: (ColorIndex | null)[] = Array(9).fill(null);
  solve3x3(grid, rand);
  const solution = grid as SolvedGrid;

  const clues = removeClues(
    [...solution] as SolvedGrid,
    clueCount,
    rand,
    9,
    countSolutions3x3,
  );

  return {
    solution,
    clues,
    grid: solution.map((v, i) => (clues[i] ? v : null)),
  };
}

// ─── 6×6 Mid Sudoku (2×3 boxes) ──────────────────────────────────────────────

/**
 * Box index for a 6×6 grid with 2×3 boxes:
 * 3 columns of boxes × 2 rows of boxes = 6 boxes total.
 * Box (br, bc) covers rows br*2..br*2+1, cols bc*3..bc*3+2.
 */
function getBox6x6(row: number, col: number): number {
  return Math.floor(row / 2) * 3 + Math.floor(col / 3);
}

function getPeers6x6(idx: number): number[] {
  const row = Math.floor(idx / 6);
  const col = idx % 6;
  const boxRow = Math.floor(row / 2) * 2;
  const boxCol = Math.floor(col / 3) * 3;
  const peers = new Set<number>();
  for (let i = 0; i < 6; i++) {
    peers.add(row * 6 + i);
    peers.add(i * 6 + col);
  }
  for (let r = boxRow; r < boxRow + 2; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      peers.add(r * 6 + c);
    }
  }
  peers.delete(idx);
  return Array.from(peers);
}

function isValid6x6(
  grid: (ColorIndex | null)[],
  idx: number,
  val: ColorIndex,
): boolean {
  for (const peer of getPeers6x6(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}

function solve6x6(grid: (ColorIndex | null)[], rand?: () => number): boolean {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;

  const values: ColorIndex[] = [1, 2, 3, 4, 5, 6];
  const ordered = rand ? shuffle(values, rand) : values;

  for (const val of ordered) {
    if (isValid6x6(grid, empty, val)) {
      grid[empty] = val;
      if (solve6x6(grid, rand)) return true;
      grid[empty] = null;
    }
  }
  return false;
}

function countSolutions6x6(grid: (ColorIndex | null)[], limit = 2): number {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;

  let count = 0;
  for (let val = 1; val <= 6 && count < limit; val++) {
    if (isValid6x6(grid, empty, val as ColorIndex)) {
      grid[empty] = val as ColorIndex;
      count += countSolutions6x6(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}

export function generate6x6Puzzle(
  seed: string,
  clueCount: number,
): GeneratedPuzzle {
  const rand = createSeededRandom(seedFromString(seed));
  const grid: (ColorIndex | null)[] = Array(36).fill(null);
  solve6x6(grid, rand);
  const solution = grid as SolvedGrid;

  const clues = removeClues(
    [...solution] as SolvedGrid,
    clueCount,
    rand,
    36,
    countSolutions6x6,
  );

  return {
    solution,
    clues,
    grid: solution.map((v, i) => (clues[i] ? v : null)),
  };
}

// ─── Dispatcher ───────────────────────────────────────────────────────────────

export function generatePuzzleForLevel(
  mode: GameMode,
  difficulty: Difficulty,
  level: number,
  clueCount: number,
): GeneratedPuzzle {
  const seed = `${mode}-${difficulty}-${level}`;
  if (mode === "mini") return generate3x3Puzzle(seed, clueCount);
  if (mode === "mid") return generate6x6Puzzle(seed, clueCount);
  // classic — use existing generator with seed
  return generatePuzzle(difficulty, seed);
}

// ─── Multi-mode helpers ───────────────────────────────────────────────────────

/** Returns the box index for a given (row, col) in the specified mode, or null for mini. */
export function getBoxIndex(
  mode: GameMode,
  row: number,
  col: number,
): number | null {
  if (mode === "mini") return null;
  if (mode === "mid") return getBox6x6(row, col);
  // classic
  return Math.floor(row / 3) * 3 + Math.floor(col / 3);
}

/** Returns total cell count for a mode. */
export function getCellsForMode(mode: GameMode): number {
  if (mode === "mini") return 9;
  if (mode === "mid") return 36;
  return 81;
}

/** Validates a color placement in any mode's grid. */
export function validateCellMultiMode(
  grid: (ColorIndex | null)[],
  index: number,
  value: ColorIndex,
  mode: GameMode,
): boolean {
  if (mode === "mini") return isValid3x3(grid, index, value);
  if (mode === "mid") return isValid6x6(grid, index, value);
  return isValid(grid, index, value);
}

/** Returns boolean array of conflicted cells for any mode. */
export function getConflictsMultiMode(
  grid: (ColorIndex | null)[],
  mode: GameMode,
): boolean[] {
  const size = getCellsForMode(mode);
  const errors = Array(size).fill(false) as boolean[];

  const getPeersFn =
    mode === "mini" ? getPeers3x3 : mode === "mid" ? getPeers6x6 : getPeers;

  for (let i = 0; i < size; i++) {
    if (grid[i] === null) continue;
    for (const peer of getPeersFn(i)) {
      if (grid[peer] !== null && grid[peer] === grid[i]) {
        errors[i] = true;
        break;
      }
    }
  }
  return errors;
}

// ─── Original 9×9 API (kept intact) ──────────────────────────────────────────

export function generatePuzzle(
  difficulty: Difficulty,
  seed?: string,
): GeneratedPuzzle {
  const effectiveSeed = seed ?? Math.random().toString();
  const rand = createSeededRandom(seedFromString(effectiveSeed));

  const solution = generateFullGrid(rand);
  const targetClues = DIFFICULTY_CLUES[difficulty];
  const clues = removeClues([...solution] as SolvedGrid, targetClues, rand);

  const grid: (ColorIndex | null)[] = solution.map((v, i) =>
    clues[i] ? v : null,
  );

  return { solution, clues, grid };
}

export function getDailySeed(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function validateCell(
  grid: (ColorIndex | null)[],
  idx: number,
  val: ColorIndex,
): boolean {
  return isValid(grid, idx, val);
}

/** Returns index of one cell that can be hinted, or null */
export function getHintCell(grid: (ColorIndex | null)[]): number | null {
  const empties = grid
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empties.length === 0) return null;
  return empties[0];
}

export function applyHint(
  grid: (ColorIndex | null)[],
  solution: SolvedGrid,
): { newGrid: (ColorIndex | null)[]; hintIdx: number } | null {
  const idx = getHintCell(grid);
  if (idx === null) return null;
  const newGrid = [...grid];
  newGrid[idx] = solution[idx];
  return { newGrid, hintIdx: idx };
}

export function checkWin(
  grid: (ColorIndex | null)[],
  solution: SolvedGrid,
): boolean {
  return grid.every((v, i) => v === solution[i]);
}

export function getConflicts(grid: (ColorIndex | null)[]): boolean[] {
  const errors = Array(81).fill(false) as boolean[];
  for (let i = 0; i < 81; i++) {
    if (grid[i] === null) continue;
    for (const peer of getPeers(i)) {
      if (grid[peer] !== null && grid[peer] === grid[i]) {
        errors[i] = true;
        break;
      }
    }
  }
  return errors;
}
