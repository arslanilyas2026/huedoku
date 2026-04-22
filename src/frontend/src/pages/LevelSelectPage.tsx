import { useGameStore } from "@/stores/gameStore";
import { useProgressStore } from "@/stores/progressStore";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, Lock, Star } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Difficulty, GameMode } from "../types/game";
import { COLOR_VALUES, MODES, MODE_COLORS } from "../types/game";

const DIFFICULTIES: { key: Difficulty; label: string; color: string }[] = [
  { key: "easy", label: "Easy", color: "#06D6A0" },
  { key: "medium", label: "Medium", color: "#FFD166" },
  { key: "hard", label: "Hard", color: "#FF3B5C" },
];

function StarRow({ count, max = 3 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => i).map((i) => (
        <Star
          key={i}
          className="w-3 h-3"
          style={{
            fill: i < count ? "#FFD166" : "transparent",
            color: i < count ? "#FFD166" : "rgba(255,255,255,0.15)",
          }}
        />
      ))}
    </div>
  );
}

export default function LevelSelectPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { mode?: string };
  const rawMode = (search?.mode ?? "mini") as GameMode;

  // Validate mode
  const validModes: GameMode[] = ["mini", "mid", "classic"];
  const mode: GameMode = validModes.includes(rawMode) ? rawMode : "mini";

  const { startGame } = useGameStore();
  const { isLevelUnlocked, getLevelProgress, isModeUnlocked } =
    useProgressStore();
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>("easy");

  // Guard: redirect home if mode is locked
  useEffect(() => {
    if (!isModeUnlocked(mode)) {
      navigate({ to: "/home" });
    }
  }, [mode, isModeUnlocked, navigate]);

  const modeInfo = MODES[mode];
  const modeColors = MODE_COLORS[mode];

  function handleLevelTap(level: number) {
    if (!isLevelUnlocked(mode, selectedDifficulty, level)) return;
    startGame(mode, selectedDifficulty, level, "regular");
    navigate({ to: "/game" });
  }

  // Find the first incomplete level (highlight as "current")
  function isCurrentLevel(level: number): boolean {
    const progress = getLevelProgress(mode, selectedDifficulty, level);
    if (progress?.completed) return false;
    if (!isLevelUnlocked(mode, selectedDifficulty, level)) return false;
    // It's unlocked but not completed → first incomplete
    for (let l = 1; l < level; l++) {
      const p = getLevelProgress(mode, selectedDifficulty, l);
      if (!p?.completed) return false;
    }
    return true;
  }

  const diffColor =
    DIFFICULTIES.find((d) => d.key === selectedDifficulty)?.color ?? "#4361EE";

  return (
    <motion.div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-10 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      data-ocid="level_select.page"
    >
      {/* Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 35% at 50% 0%, rgba(67,97,238,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center gap-3 pt-14 pb-6">
        <motion.button
          type="button"
          data-ocid="level_select.back_button"
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          whileTap={{ scale: 0.92 }}
          onClick={() => navigate({ to: "/home" })}
        >
          <ArrowLeft className="w-4 h-4 text-white/70" />
        </motion.button>

        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold font-display text-white leading-tight">
            Choose Level
          </h1>
          <p className="text-xs text-white/40 mt-0.5">
            {modeInfo.name} {modeInfo.gridSize}×{modeInfo.gridSize} —{" "}
            {modeInfo.description}
          </p>
        </div>

        {/* Mode color dots */}
        <div className="flex gap-1 items-center flex-shrink-0">
          {modeColors.map((c) => (
            <div
              key={c}
              className="rounded-full w-3 h-3"
              style={{
                backgroundColor: COLOR_VALUES[c],
                boxShadow: `0 0 6px ${COLOR_VALUES[c]}80`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Difficulty tabs */}
      <motion.div
        className="relative z-10 mb-5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.35 }}
      >
        <div
          className="flex rounded-2xl p-1 gap-1"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
          data-ocid="level_select.difficulty_tabs"
        >
          {DIFFICULTIES.map(({ key, label, color }) => {
            const isSelected = selectedDifficulty === key;
            return (
              <button
                key={key}
                type="button"
                data-ocid={`level_select.difficulty_tab.${key}`}
                className="flex-1 py-2 px-3 rounded-xl text-sm font-semibold font-display transition-all duration-200"
                style={
                  isSelected
                    ? {
                        background: `${color}25`,
                        border: `1px solid ${color}55`,
                        color: color,
                        boxShadow: `0 0 12px ${color}30`,
                      }
                    : {
                        background: "transparent",
                        border: "1px solid transparent",
                        color: "rgba(255,255,255,0.4)",
                      }
                }
                onClick={() => setSelectedDifficulty(key)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Level grid — 2 columns × 5 rows */}
      <div
        className="relative z-10 grid grid-cols-2 gap-3"
        data-ocid="level_select.level_grid"
      >
        {Array.from({ length: 10 }, (_, i) => i + 1).map((level) => {
          const unlocked = isLevelUnlocked(mode, selectedDifficulty, level);
          const progress = getLevelProgress(mode, selectedDifficulty, level);
          const completed = progress?.completed ?? false;
          const stars = progress?.stars ?? 0;
          const isCurrent = isCurrentLevel(level);

          return (
            <motion.button
              key={level}
              type="button"
              data-ocid={`level_select.level.${level}`}
              className="relative flex flex-col items-center justify-center rounded-2xl py-5 px-3 transition-all duration-150"
              style={
                unlocked
                  ? isCurrent
                    ? {
                        background: `linear-gradient(135deg, ${diffColor}20 0%, ${diffColor}10 100%)`,
                        border: `1px solid ${diffColor}55`,
                        boxShadow: `0 0 16px ${diffColor}20`,
                      }
                    : completed
                      ? {
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }
                  : {
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                      opacity: 0.5,
                    }
              }
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: unlocked ? 1 : 0.5, scale: 1, y: 0 }}
              transition={{
                delay: 0.15 + (level - 1) * 0.05,
                duration: 0.35,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              whileTap={unlocked ? { scale: 0.95 } : {}}
              onClick={() => handleLevelTap(level)}
              disabled={!unlocked}
            >
              {/* Lock overlay */}
              {!unlocked && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                  <Lock className="w-5 h-5 text-white/20" />
                </div>
              )}

              {/* Current level pulse ring */}
              {isCurrent && (
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ border: `1px solid ${diffColor}`, opacity: 0.6 }}
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              )}

              {/* Level number */}
              <span
                className="text-3xl font-bold font-display leading-none mb-2"
                style={{
                  color: !unlocked
                    ? "rgba(255,255,255,0.2)"
                    : isCurrent
                      ? diffColor
                      : completed
                        ? "rgba(255,255,255,0.8)"
                        : "rgba(255,255,255,0.6)",
                }}
              >
                {level}
              </span>

              {/* Stars */}
              {completed ? (
                <StarRow count={stars} />
              ) : unlocked ? (
                <StarRow count={0} />
              ) : (
                <div className="h-3" />
              )}

              {/* "Next" badge for current level */}
              {isCurrent && (
                <motion.div
                  className="absolute -top-1.5 -right-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: diffColor, color: "#0A0A1A" }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.4 + (level - 1) * 0.05,
                    type: "spring",
                    stiffness: 400,
                  }}
                >
                  NEXT
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
