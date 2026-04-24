import { p as playSound } from "./sounds-XMHH0pp-.js";
import { c as create, s as storage } from "./storage-DE54UAH4.js";
import { D as DIFFICULTY_CLUES, c as CLUES_PER_LEVEL, a as MODE_COLORS } from "./game-DzXxK-_f.js";
function createSeededRandom(seed) {
  let s = seed;
  return () => {
    s = s * 1664525 + 1013904223 & 4294967295;
    return (s >>> 0) / 4294967295;
  };
}
function seedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(31, hash) + str.charCodeAt(i) | 0;
  }
  return Math.abs(hash);
}
function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function getPeers(idx) {
  const row = Math.floor(idx / 9);
  const col = idx % 9;
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  const peers = /* @__PURE__ */ new Set();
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
function isValid(grid, idx, val) {
  for (const peer of getPeers(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}
function solve(grid, rand) {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;
  const values = [1, 2, 3, 4, 5, 6, 7, 8, 9];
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
function countSolutions(grid, limit = 2) {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;
  let count = 0;
  for (let val = 1; val <= 9 && count < limit; val++) {
    if (isValid(grid, empty, val)) {
      grid[empty] = val;
      count += countSolutions(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}
function generateFullGrid(rand) {
  const grid = Array(81).fill(null);
  solve(grid, rand);
  return grid;
}
function removeClues(solution, targetClues, rand, size = 81, countFn) {
  const clues = Array(size).fill(true);
  const indices = shuffle(
    Array.from({ length: size }, (_, i) => i),
    rand
  );
  let filledCount = size;
  const counter = countFn ?? countSolutions;
  for (const idx of indices) {
    if (filledCount <= targetClues) break;
    const testGrid = solution.map(
      (v, i) => clues[i] && i !== idx ? v : null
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
function getPeers3x3(idx) {
  const row = Math.floor(idx / 3);
  const col = idx % 3;
  const peers = /* @__PURE__ */ new Set();
  for (let i = 0; i < 3; i++) {
    peers.add(row * 3 + i);
    peers.add(i * 3 + col);
  }
  peers.delete(idx);
  return Array.from(peers);
}
function isValid3x3(grid, idx, val) {
  for (const peer of getPeers3x3(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}
function solve3x3(grid, rand) {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;
  const values = [1, 2, 3];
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
function countSolutions3x3(grid, limit = 2) {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;
  let count = 0;
  for (let val = 1; val <= 3 && count < limit; val++) {
    if (isValid3x3(grid, empty, val)) {
      grid[empty] = val;
      count += countSolutions3x3(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}
function generate3x3Puzzle(seed, clueCount) {
  const rand = createSeededRandom(seedFromString(seed));
  const grid = Array(9).fill(null);
  solve3x3(grid, rand);
  const solution = grid;
  const clues = removeClues(
    [...solution],
    clueCount,
    rand,
    9,
    countSolutions3x3
  );
  return {
    solution,
    clues,
    grid: solution.map((v, i) => clues[i] ? v : null)
  };
}
function getPeers6x6(idx) {
  const row = Math.floor(idx / 6);
  const col = idx % 6;
  const boxRow = Math.floor(row / 2) * 2;
  const boxCol = Math.floor(col / 3) * 3;
  const peers = /* @__PURE__ */ new Set();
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
function isValid6x6(grid, idx, val) {
  for (const peer of getPeers6x6(idx)) {
    if (grid[peer] === val) return false;
  }
  return true;
}
function solve6x6(grid, rand) {
  const empty = grid.indexOf(null);
  if (empty === -1) return true;
  const values = [1, 2, 3, 4, 5, 6];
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
function countSolutions6x6(grid, limit = 2) {
  const empty = grid.indexOf(null);
  if (empty === -1) return 1;
  let count = 0;
  for (let val = 1; val <= 6 && count < limit; val++) {
    if (isValid6x6(grid, empty, val)) {
      grid[empty] = val;
      count += countSolutions6x6(grid, limit - count);
      grid[empty] = null;
    }
  }
  return count;
}
function generate6x6Puzzle(seed, clueCount) {
  const rand = createSeededRandom(seedFromString(seed));
  const grid = Array(36).fill(null);
  solve6x6(grid, rand);
  const solution = grid;
  const clues = removeClues(
    [...solution],
    clueCount,
    rand,
    36,
    countSolutions6x6
  );
  return {
    solution,
    clues,
    grid: solution.map((v, i) => clues[i] ? v : null)
  };
}
function generatePuzzleForLevel(mode, difficulty, level, clueCount) {
  const seed = `${mode}-${difficulty}-${level}`;
  if (mode === "mini") return generate3x3Puzzle(seed, clueCount);
  if (mode === "mid") return generate6x6Puzzle(seed, clueCount);
  return generatePuzzle(difficulty, seed);
}
function getCellsForMode(mode) {
  if (mode === "mini") return 9;
  if (mode === "mid") return 36;
  return 81;
}
function getConflictsMultiMode(grid, mode) {
  const size = getCellsForMode(mode);
  const errors = Array(size).fill(false);
  const getPeersFn = mode === "mini" ? getPeers3x3 : mode === "mid" ? getPeers6x6 : getPeers;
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
function generatePuzzle(difficulty, seed) {
  const effectiveSeed = seed ?? Math.random().toString();
  const rand = createSeededRandom(seedFromString(effectiveSeed));
  const solution = generateFullGrid(rand);
  const targetClues = DIFFICULTY_CLUES[difficulty];
  const clues = removeClues([...solution], targetClues, rand);
  const grid = solution.map(
    (v, i) => clues[i] ? v : null
  );
  return { solution, clues, grid };
}
function getDailySeed() {
  const now = /* @__PURE__ */ new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function getHintCell(grid) {
  const empties = grid.map((v, i) => v === null ? i : -1).filter((i) => i !== -1);
  if (empties.length === 0) return null;
  return empties[0];
}
function applyHint(grid, solution) {
  const idx = getHintCell(grid);
  if (idx === null) return null;
  const newGrid = [...grid];
  newGrid[idx] = solution[idx];
  return { newGrid, hintIdx: idx };
}
function checkWin(grid, solution) {
  return grid.every((v, i) => v === solution[i]);
}
const subscribeWithSelectorImpl = (fn) => (set, get, api) => {
  const origSubscribe = api.subscribe;
  api.subscribe = (selector, optListener, options) => {
    let listener = selector;
    if (optListener) {
      const equalityFn = (options == null ? void 0 : options.equalityFn) || Object.is;
      let currentSlice = selector(api.getState());
      listener = (state) => {
        const nextSlice = selector(state);
        if (!equalityFn(currentSlice, nextSlice)) {
          const previousSlice = currentSlice;
          optListener(currentSlice = nextSlice, previousSlice);
        }
      };
      if (options == null ? void 0 : options.fireImmediately) {
        optListener(currentSlice, currentSlice);
      }
    }
    return origSubscribe(listener);
  };
  const initialState = fn(set, get, api);
  return initialState;
};
const subscribeWithSelector = subscribeWithSelectorImpl;
const MAX_MISTAKES = 3;
const MAX_HINTS = 3;
const INITIAL_STATE = {
  grid: Array(81).fill(null),
  solution: [],
  clues: Array(81).fill(false),
  errors: Array(81).fill(false),
  selectedCell: null,
  selectedColor: null,
  hintsRemaining: MAX_HINTS,
  mistakes: 0,
  elapsed: 0,
  difficulty: "easy",
  isComplete: false,
  isPaused: false,
  isGameOver: false,
  isActive: false,
  isDaily: false,
  mode: "classic",
  level: 1,
  source: "regular",
  moveHistory: [],
  redoStack: [],
  moveCount: 0
};
function colorToIndex(color, mode) {
  const modeColorList = MODE_COLORS[mode];
  const idx = modeColorList.indexOf(color);
  return idx + 1;
}
const useGameStore = create()(
  subscribeWithSelector((set, get) => ({
    ...INITIAL_STATE,
    startGame: (mode, difficulty, level, source = "regular") => {
      const isDaily = source === "daily";
      let puzzle;
      if (isDaily) {
        const dailySeed = getDailySeed();
        puzzle = generatePuzzle(difficulty, `${dailySeed}-${level}`);
      } else {
        const clueCount = CLUES_PER_LEVEL(mode, difficulty, level);
        puzzle = generatePuzzleForLevel(mode, difficulty, level, clueCount);
      }
      const cells = getCellsForMode(mode);
      const newState = {
        ...INITIAL_STATE,
        grid: puzzle.grid,
        solution: puzzle.solution,
        clues: puzzle.clues,
        errors: Array(cells).fill(false),
        difficulty,
        mode,
        level,
        source,
        isActive: true,
        isDaily,
        hintsRemaining: MAX_HINTS,
        elapsed: 0,
        mistakes: 0,
        moveHistory: [],
        redoStack: [],
        moveCount: 0
      };
      set(newState);
      storage.setGame2(
        newState
      );
      storage.setGame(newState);
    },
    selectCell: (idx) => {
      playSound("tap");
      set({ selectedCell: idx });
      const { selectedColor } = get();
      if (selectedColor !== null) {
        get().placeColor(idx, selectedColor);
      }
    },
    selectColor: (color) => {
      set({ selectedColor: color });
      const { selectedCell } = get();
      if (selectedCell !== null) {
        get().placeColor(selectedCell, color);
      }
    },
    placeColor: (idx, color) => {
      const state = get();
      if (!state.isActive || state.isPaused || state.isComplete || state.isGameOver)
        return;
      if (state.clues[idx]) return;
      const colorIdx = colorToIndex(color, state.mode);
      const prevColor = state.grid[idx];
      const moveEntry = {
        cellIndex: idx,
        prevColor,
        newColor: colorIdx,
        wasMistake: false
        // will be updated below
      };
      const newGrid = [...state.grid];
      newGrid[idx] = colorIdx;
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const cellHasError = newErrors[idx];
      let newMistakes = state.mistakes;
      if (cellHasError) {
        newMistakes++;
        playSound("error");
        moveEntry.wasMistake = true;
      } else {
        playSound("fill");
      }
      const won = !cellHasError && checkWin(newGrid, state.solution);
      const lost = newMistakes >= MAX_MISTAKES;
      if (won) playSound("victory");
      if (lost) playSound("gameover");
      const updated = {
        grid: newGrid,
        errors: newErrors,
        mistakes: newMistakes,
        isComplete: won,
        isGameOver: lost,
        isActive: !won && !lost,
        selectedColor: null,
        // Append to move history, clear redo stack, increment move count
        moveHistory: [...state.moveHistory, moveEntry],
        redoStack: [],
        moveCount: state.moveCount + 1
      };
      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged);
      storage.setGame(merged);
    },
    eraseCell: (idx) => {
      const state = get();
      if (!state.isActive || state.isPaused || state.clues[idx]) return;
      const prevColor = state.grid[idx];
      if (prevColor !== null) {
        const moveEntry = {
          cellIndex: idx,
          prevColor,
          newColor: null,
          wasMistake: false
        };
        const newGrid = [...state.grid];
        newGrid[idx] = null;
        const newErrors = getConflictsMultiMode(newGrid, state.mode);
        const updated = {
          grid: newGrid,
          errors: newErrors,
          moveHistory: [...state.moveHistory, moveEntry],
          redoStack: [],
          moveCount: state.moveCount + 1
        };
        set(updated);
        const merged = { ...state, ...updated };
        storage.setGame2(
          merged
        );
        storage.setGame(merged);
      } else {
        const newGrid = [...state.grid];
        newGrid[idx] = null;
        const newErrors = getConflictsMultiMode(newGrid, state.mode);
        const updated = { grid: newGrid, errors: newErrors };
        set(updated);
        const merged = { ...state, ...updated };
        storage.setGame2(
          merged
        );
        storage.setGame(merged);
      }
    },
    useHint: () => {
      const state = get();
      if (!state.isActive || state.isPaused || state.hintsRemaining <= 0)
        return;
      const result = applyHint(state.grid, state.solution);
      if (!result) return;
      const newGrid = result.newGrid;
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const won = checkWin(newGrid, state.solution);
      playSound("hint");
      if (won) playSound("victory");
      const updated = {
        grid: newGrid,
        errors: newErrors,
        hintsRemaining: state.hintsRemaining - 1,
        isComplete: won,
        isActive: !won,
        // Hints clear redo stack (they are a non-undoable action)
        redoStack: []
      };
      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged);
      storage.setGame(merged);
    },
    togglePause: () => {
      const { isPaused, isActive } = get();
      if (!isActive && !isPaused) return;
      playSound("pause");
      set({ isPaused: !isPaused });
    },
    tick: () => {
      const { isActive, isPaused } = get();
      if (!isActive || isPaused) return;
      set((s) => ({ elapsed: s.elapsed + 1 }));
    },
    resetGame: () => {
      storage.clearGame2();
      storage.clearGame();
      set(INITIAL_STATE);
    },
    undoMove: () => {
      const state = get();
      if (state.moveHistory.length === 0) return;
      const history = [...state.moveHistory];
      const entry = history.pop();
      const redoStack = [...state.redoStack, entry];
      const newGrid = [...state.grid];
      newGrid[entry.cellIndex] = entry.prevColor;
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const newMistakes = entry.wasMistake ? Math.max(0, state.mistakes - 1) : state.mistakes;
      const wasGameOver = state.isGameOver && entry.wasMistake;
      const isActive = wasGameOver ? true : state.isActive;
      const isGameOver = wasGameOver ? false : state.isGameOver;
      const updated = {
        grid: newGrid,
        errors: newErrors,
        mistakes: newMistakes,
        isActive,
        isGameOver,
        moveHistory: history,
        redoStack,
        moveCount: Math.max(0, state.moveCount - 1)
      };
      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged);
      storage.setGame(merged);
    },
    redoMove: () => {
      const state = get();
      if (state.redoStack.length === 0) return;
      const redoStack = [...state.redoStack];
      const entry = redoStack.pop();
      const history = [...state.moveHistory, entry];
      const newGrid = [...state.grid];
      newGrid[entry.cellIndex] = entry.newColor;
      const newErrors = getConflictsMultiMode(newGrid, state.mode);
      const newMistakes = entry.wasMistake ? Math.min(MAX_MISTAKES, state.mistakes + 1) : state.mistakes;
      const lost = newMistakes >= MAX_MISTAKES;
      const updated = {
        grid: newGrid,
        errors: newErrors,
        mistakes: newMistakes,
        isGameOver: lost,
        isActive: lost ? false : state.isActive,
        moveHistory: history,
        redoStack,
        moveCount: state.moveCount + 1
      };
      set(updated);
      const merged = { ...state, ...updated };
      storage.setGame2(merged);
      storage.setGame(merged);
    },
    loadSaved: () => {
      const saved2 = storage.getGame2();
      if ((saved2 == null ? void 0 : saved2.grid) && (saved2 == null ? void 0 : saved2.solution)) {
        const mode = saved2.mode ?? "classic";
        const cells = getCellsForMode(mode);
        set({
          grid: saved2.grid,
          solution: saved2.solution,
          clues: saved2.clues ?? Array(cells).fill(false),
          errors: saved2.errors ?? Array(cells).fill(false),
          selectedCell: null,
          selectedColor: null,
          hintsRemaining: saved2.hintsRemaining ?? MAX_HINTS,
          mistakes: saved2.mistakes ?? 0,
          elapsed: saved2.elapsed ?? 0,
          difficulty: saved2.difficulty ?? "easy",
          mode,
          level: saved2.level ?? 1,
          source: saved2.source ?? "regular",
          isComplete: saved2.isComplete ?? false,
          isPaused: true,
          // resume paused
          isGameOver: saved2.isGameOver ?? false,
          isActive: saved2.isActive ?? false,
          isDaily: saved2.isDaily ?? false,
          // Don't restore history on load (clean slate for resumed game)
          moveHistory: [],
          redoStack: [],
          moveCount: 0
        });
        return true;
      }
      const saved = storage.getGame(null);
      if (!saved || !saved.grid || !saved.solution) return false;
      set({
        grid: saved.grid,
        solution: saved.solution,
        clues: saved.clues ?? Array(81).fill(false),
        errors: saved.errors ?? Array(81).fill(false),
        selectedCell: null,
        selectedColor: null,
        hintsRemaining: saved.hintsRemaining ?? MAX_HINTS,
        mistakes: saved.mistakes ?? 0,
        elapsed: saved.elapsed ?? 0,
        difficulty: saved.difficulty ?? "easy",
        mode: saved.mode ?? "classic",
        level: saved.level ?? 1,
        source: saved.source ?? "regular",
        isComplete: saved.isComplete ?? false,
        isPaused: true,
        // resume paused
        isGameOver: saved.isGameOver ?? false,
        isActive: saved.isActive ?? false,
        isDaily: saved.isDaily ?? false,
        moveHistory: [],
        redoStack: [],
        moveCount: 0
      });
      return true;
    }
  }))
);
export {
  getCellsForMode as a,
  generate3x3Puzzle as b,
  generate6x6Puzzle as c,
  generatePuzzle as d,
  getDailySeed as g,
  useGameStore as u
};
