import { useGameStore } from "@/stores/gameStore";
import type { Difficulty } from "@/types/game";
import { COLOR_VALUES, GAME_COLORS } from "@/types/game";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Clock, Grid3x3 } from "lucide-react";
import { motion } from "motion/react";

interface DifficultyConfig {
  id: Difficulty;
  label: string;
  description: string;
  estimatedTime: string;
  clues: number;
  accentColor: string;
  glowColor: string;
  gradient: string;
  borderColor: string;
  ocid: string;
  tagline: string;
}

const DIFFICULTIES: DifficultyConfig[] = [
  {
    id: "easy",
    label: "Easy",
    description:
      "More colors revealed to guide you. Perfect for learning the ropes.",
    estimatedTime: "5–10 min",
    clues: 35,
    accentColor: "#06D6A0",
    glowColor: "#06D6A080",
    gradient:
      "linear-gradient(135deg, rgba(6,214,160,0.12) 0%, rgba(17,138,178,0.08) 100%)",
    borderColor: "rgba(6,214,160,0.25)",
    ocid: "difficulty.easy_button",
    tagline: "Relaxed",
  },
  {
    id: "medium",
    label: "Medium",
    description:
      "Balanced challenge. Think ahead and use deduction to solve each row.",
    estimatedTime: "10–20 min",
    clues: 27,
    accentColor: "#FF8C42",
    glowColor: "#FF8C4280",
    gradient:
      "linear-gradient(135deg, rgba(255,209,102,0.12) 0%, rgba(255,140,66,0.08) 100%)",
    borderColor: "rgba(255,140,66,0.25)",
    ocid: "difficulty.medium_button",
    tagline: "Balanced",
  },
  {
    id: "hard",
    label: "Hard",
    description:
      "Very few hints. Only for those who can hold the full grid in mind.",
    estimatedTime: "20–40 min",
    clues: 20,
    accentColor: "#FF3B5C",
    glowColor: "#FF3B5C80",
    gradient:
      "linear-gradient(135deg, rgba(255,59,92,0.12) 0%, rgba(123,45,139,0.08) 100%)",
    borderColor: "rgba(255,59,92,0.25)",
    ocid: "difficulty.hard_button",
    tagline: "Expert",
  },
];

// 3x3 dot grid using 9 unique game colors
const DOT_COLORS = GAME_COLORS.map((c) => COLOR_VALUES[c]);
const DOT_ROWS = [
  [DOT_COLORS[0], DOT_COLORS[1], DOT_COLORS[2]],
  [DOT_COLORS[3], DOT_COLORS[4], DOT_COLORS[5]],
  [DOT_COLORS[6], DOT_COLORS[7], DOT_COLORS[8]],
];

function DotGridPreview({ clues }: { clues: number }) {
  // Show proportional filled dots based on clues (out of 9 preview dots)
  const filledDots = Math.round((clues / 81) * 9);
  return (
    <div className="grid grid-cols-3 gap-1.5 flex-shrink-0">
      {DOT_ROWS.flat().map((color, j) => {
        const isFilled = j < filledDots;
        return (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: stable 3x3 grid positions
            key={j}
            className="w-4 h-4 rounded-md"
            style={{
              backgroundColor: isFilled ? color : "rgba(255,255,255,0.06)",
              boxShadow: isFilled ? `0 0 6px ${color}90` : "none",
              transition: "background-color 0.2s",
            }}
          />
        );
      })}
    </div>
  );
}

export default function DifficultyPage() {
  const navigate = useNavigate();
  const { startGame } = useGameStore();

  function handleSelect(diff: Difficulty) {
    startGame("classic", diff, 1);
    navigate({ to: "/game" });
  }

  return (
    <div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-12"
      data-ocid="difficulty.page"
    >
      {/* Header */}
      <div className="flex items-center gap-4 pt-14 pb-8">
        <motion.button
          type="button"
          data-ocid="difficulty.back_button"
          onClick={() => navigate({ to: "/home" })}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-4 h-4" />
        </motion.button>
        <div>
          <motion.h1
            className="text-2xl font-display font-bold text-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
          >
            Choose Difficulty
          </motion.h1>
          <motion.p
            className="text-xs text-white/40 mt-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Select your challenge level
          </motion.p>
        </div>
      </div>

      {/* Preview banner */}
      <motion.div
        className="rounded-2xl p-5 mb-7 flex items-center gap-5"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, type: "spring", bounce: 0.3 }}
      >
        {/* Dot grid */}
        <div
          className="grid grid-cols-3 gap-1.5 p-3 rounded-xl flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          {DOT_ROWS.flat().map((color, j) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: stable 3x3 grid positions
              key={j}
              className="w-7 h-7 rounded-lg"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}70`,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.15 + j * 0.04,
                type: "spring",
                bounce: 0.4,
              }}
            />
          ))}
        </div>
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <Grid3x3 className="w-3.5 h-3.5 text-white/40" />
            <span className="text-xs font-medium text-white/40 uppercase tracking-wider">
              HueDoku
            </span>
          </div>
          <p className="text-white font-display font-semibold text-base leading-snug">
            9 colors.
            <br />9 rows. 9 columns.
          </p>
          <p className="text-white/40 text-xs mt-1">No number, just color.</p>
        </div>
      </motion.div>

      {/* Difficulty cards */}
      <div className="flex flex-col gap-3.5" data-ocid="difficulty.list">
        {DIFFICULTIES.map(
          (
            {
              id,
              label,
              description,
              estimatedTime,
              clues,
              accentColor,
              glowColor,
              gradient,
              borderColor,
              ocid,
              tagline,
            },
            i,
          ) => (
            <motion.button
              key={id}
              type="button"
              data-ocid={ocid}
              className="w-full rounded-2xl p-5 text-left relative overflow-hidden"
              style={{
                background: gradient,
                border: `1px solid ${borderColor}`,
              }}
              whileHover={{
                scale: 1.015,
                boxShadow: `0 0 30px ${glowColor}30`,
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(id)}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.18 + i * 0.1,
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
            >
              {/* Subtle glow corner */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
                style={{
                  background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
                }}
              />

              <div className="flex items-start gap-4">
                {/* Dot grid preview */}
                <DotGridPreview clues={clues} />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xl font-display font-bold"
                      style={{ color: accentColor }}
                    >
                      {label}
                    </span>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        color: accentColor,
                        background: `${accentColor}18`,
                        border: `1px solid ${accentColor}30`,
                      }}
                    >
                      {tagline}
                    </span>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed mb-2.5">
                    {description}
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center gap-1 text-[11px] font-medium"
                      style={{ color: accentColor }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: accentColor }}
                      />
                      {clues} clues
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-white/30">
                      <Clock className="w-3 h-3" />
                      {estimatedTime}
                    </div>
                  </div>
                </div>

                {/* Index badge */}
                <div
                  className="text-4xl font-display font-black opacity-10 self-center select-none flex-shrink-0"
                  style={{ color: accentColor }}
                >
                  {i + 1}
                </div>
              </div>
            </motion.button>
          ),
        )}
      </div>
    </div>
  );
}
