const GAME_COLORS = [
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "purple",
  "pink",
  "white"
];
const COLOR_VALUES = {
  red: "#FF3B5C",
  orange: "#FF8C42",
  yellow: "#FFD166",
  green: "#06D6A0",
  teal: "#118AB2",
  blue: "#4361EE",
  purple: "#7B2D8B",
  pink: "#FF6B9D",
  white: "#F8F9FA"
};
const COLOR_LABELS = {
  red: "Red",
  orange: "Orange",
  yellow: "Yellow",
  green: "Green",
  teal: "Teal",
  blue: "Blue",
  purple: "Purple",
  pink: "Pink",
  white: "White"
};
const DIFFICULTY_CLUES = {
  easy: 35,
  medium: 27,
  hard: 20
};
const MODES = {
  mini: {
    name: "Mini",
    gridSize: 3,
    boxRows: 0,
    boxCols: 0,
    colorCount: 3,
    levelsTotal: 30,
    description: "3×3 grid — beginner-friendly"
  },
  mid: {
    name: "Mid",
    gridSize: 6,
    boxRows: 2,
    boxCols: 3,
    colorCount: 6,
    levelsTotal: 30,
    description: "6×6 grid — step up the challenge"
  },
  classic: {
    name: "Classic",
    gridSize: 9,
    boxRows: 3,
    boxCols: 3,
    colorCount: 9,
    levelsTotal: 30,
    description: "9×9 grid — the full experience"
  }
};
const MODE_COLORS = {
  mini: ["red", "yellow", "blue"],
  mid: ["red", "orange", "yellow", "green", "blue", "purple"],
  classic: GAME_COLORS
};
const CLUE_TABLE = {
  mini: {
    easy: [7, 7, 6, 6, 6, 6, 6, 6, 6, 6],
    medium: [5, 5, 4, 4, 4, 4, 4, 4, 4, 4],
    hard: [3, 3, 2, 2, 2, 2, 2, 2, 2, 2]
  },
  mid: {
    easy: [26, 26, 25, 25, 25, 25, 25, 24, 24, 24],
    medium: [20, 20, 19, 19, 19, 19, 19, 18, 18, 18],
    hard: [14, 14, 13, 13, 13, 13, 13, 12, 12, 12]
  },
  classic: {
    easy: [38, 38, 37, 37, 37, 37, 36, 36, 35, 35],
    medium: [30, 30, 29, 29, 29, 29, 28, 28, 27, 27],
    hard: [23, 23, 22, 22, 22, 22, 21, 21, 20, 20]
  }
};
function CLUES_PER_LEVEL(mode, difficulty, level) {
  const arr = CLUE_TABLE[mode][difficulty];
  const idx = Math.max(0, Math.min(arr.length - 1, level - 1));
  return arr[idx];
}
export {
  COLOR_VALUES as C,
  DIFFICULTY_CLUES as D,
  GAME_COLORS as G,
  MODES as M,
  MODE_COLORS as a,
  COLOR_LABELS as b,
  CLUES_PER_LEVEL as c
};
