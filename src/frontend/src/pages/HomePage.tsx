import { getDailySeed } from "@/lib/sudoku";
import { useDailyStore } from "@/stores/dailyStore";
import { useGameStore } from "@/stores/gameStore";
import { useProgressStore } from "@/stores/progressStore";
import { useStatsStore } from "@/stores/statsStore";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronRight,
  Flame,
  Grid2x2,
  Lock,
  Play,
  Settings,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { HueDokuLogo } from "../components/HueDokuLogo";
import type { GameMode } from "../types/game";
import { COLOR_VALUES, MODES, MODE_COLORS } from "../types/game";

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

interface MenuRowProps {
  ocid: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  label: string;
  subtitle?: string;
  onClick: () => void;
  delay: number;
  badge?: React.ReactNode;
}

function MenuRow({
  ocid,
  icon: Icon,
  iconColor,
  iconBg,
  label,
  subtitle,
  onClick,
  delay,
  badge,
}: MenuRowProps) {
  return (
    <motion.button
      type="button"
      data-ocid={ocid}
      className="relative z-10 w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-150 active:scale-[0.98]"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      {/* Icon */}
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: iconBg }}
      >
        <Icon className="w-4 h-4" style={{ color: iconColor }} />
      </div>

      {/* Text */}
      <div className="flex-1 text-left min-w-0">
        <div className="text-sm font-semibold font-display text-white leading-tight">
          {label}
        </div>
        {subtitle && (
          <div className="text-[11px] text-white/40 mt-0.5 truncate">
            {subtitle}
          </div>
        )}
      </div>

      {/* Badge or chevron */}
      {badge ?? (
        <ChevronRight className="w-4 h-4 text-white/25 flex-shrink-0" />
      )}
    </motion.button>
  );
}

// Mode tab accent colors
const MODE_ACCENT: Record<
  GameMode,
  { color: string; glow: string; bg: string; activeBg: string }
> = {
  mini: {
    color: "#FF3B5C",
    glow: "rgba(255,59,92,0.4)",
    bg: "rgba(255,59,92,0.08)",
    activeBg:
      "linear-gradient(135deg, rgba(255,59,92,0.35) 0%, rgba(255,140,66,0.25) 100%)",
  },
  mid: {
    color: "#4361EE",
    glow: "rgba(67,97,238,0.4)",
    bg: "rgba(67,97,238,0.08)",
    activeBg:
      "linear-gradient(135deg, rgba(67,97,238,0.35) 0%, rgba(123,45,139,0.25) 100%)",
  },
  classic: {
    color: "#06D6A0",
    glow: "rgba(6,214,160,0.4)",
    bg: "rgba(6,214,160,0.08)",
    activeBg:
      "linear-gradient(135deg, rgba(6,214,160,0.35) 0%, rgba(17,138,178,0.25) 100%)",
  },
};

const MODE_TABS: { mode: GameMode; label: string }[] = [
  { mode: "mini", label: "Mini 3×3" },
  { mode: "mid", label: "Mid 6×6" },
  { mode: "classic", label: "Classic 9×9" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { dailyCompleted, streakShields, checkAndGrantWeeklyShield } =
    useDailyStore();
  const { currentStreak } = useStatsStore();

  // Grant shield on mount if new week
  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    checkAndGrantWeeklyShield();
  }, []);
  const {
    loadSaved,
    isActive,
    isPaused,
    difficulty,
    elapsed,
    mode: savedMode,
    level: savedLevel,
    source,
  } = useGameStore();
  const { getModeLevelsCompleted, isModeUnlocked } = useProgressStore();
  const [hasSaved, setHasSaved] = useState(false);
  const [selectedMode, setSelectedMode] = useState<GameMode>("mini");
  const today = getDailySeed();

  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    const loaded = loadSaved();
    setHasSaved(loaded);
  }, []);

  const modeLevels = getModeLevelsCompleted(selectedMode);
  const modeInfo = MODES[selectedMode];
  const modeAccent = MODE_ACCENT[selectedMode];
  const modeColors = MODE_COLORS[selectedMode];

  const showResume = hasSaved && (isActive || isPaused) && source !== "daily";
  const resumeLabel = showResume
    ? `Resume — ${MODES[savedMode]?.name ?? ""} ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level ${savedLevel}`
    : "";

  return (
    <motion.div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] px-5 pb-10 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      data-ocid="home.page"
    >
      {/* Ambient background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 10%, rgba(67,97,238,0.1) 0%, transparent 65%)",
        }}
      />

      {/* Header */}
      <motion.header
        className="relative z-10 flex items-center justify-between pt-14 pb-6"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
      >
        <div>
          <HueDokuLogo fontSize="2.8rem" animated={false} />
          <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase mt-1 font-medium">
            Color Sudoku
          </p>
        </div>
      </motion.header>

      {/* Streak badge */}
      {currentStreak > 0 && (
        <motion.div
          className="relative z-10 flex items-center gap-2 mb-4 self-start"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.45, ease: "easeOut" }}
        >
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,140,66,0.2) 0%, rgba(255,59,92,0.15) 100%)",
              border: "1px solid rgba(255,140,66,0.35)",
            }}
          >
            <Flame className="w-3.5 h-3.5" style={{ color: "#FF8C42" }} />
            <span
              className="text-xs font-semibold font-display"
              style={{ color: "#FF8C42" }}
            >
              {currentStreak} Day Streak
            </span>
            {/* Shield separator */}
            <span className="text-white/20 text-xs">·</span>
            {/* Shield indicator */}
            <span
              className="text-xs font-semibold font-display flex items-center gap-0.5"
              style={{
                color: streakShields >= 1 ? "#FFD166" : "rgba(255,255,255,0.3)",
              }}
            >
              🛡️ {streakShields}
            </span>
          </div>
        </motion.div>
      )}

      {/* ── Mode Selector Tabs ── */}
      <motion.div
        className="relative z-10 mb-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.4, ease: "easeOut" }}
      >
        <div
          className="flex rounded-2xl p-1 gap-1"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
          data-ocid="home.mode_selector"
        >
          {MODE_TABS.map(({ mode, label }) => {
            const isSelected = selectedMode === mode;
            const unlocked = isModeUnlocked(mode);
            const accent = MODE_ACCENT[mode];
            return (
              <button
                key={mode}
                type="button"
                data-ocid={`home.mode_tab.${mode}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl text-xs font-semibold font-display transition-all duration-200"
                style={
                  isSelected
                    ? {
                        background: accent.activeBg,
                        border: `1px solid ${accent.color}55`,
                        color: "#fff",
                        boxShadow: `0 0 12px ${accent.glow}`,
                      }
                    : {
                        background: "transparent",
                        border: "1px solid transparent",
                        color: unlocked
                          ? "rgba(255,255,255,0.45)"
                          : "rgba(255,255,255,0.25)",
                      }
                }
                onClick={() => setSelectedMode(mode)}
              >
                {!unlocked && (
                  <Lock
                    className="w-3 h-3 flex-shrink-0"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  />
                )}
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* ── Mode Info Panel ── */}
      <motion.div
        key={selectedMode}
        className="relative z-10 mb-4 px-4 py-3 rounded-2xl"
        style={{
          background: modeAccent.bg,
          border: `1px solid ${modeAccent.color}25`,
        }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        data-ocid="home.mode_info"
      >
        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-sm font-bold font-display text-white">
              {modeInfo.name} Sudoku
            </span>
            <span className="text-[11px] text-white/40 ml-2">
              {modeInfo.description}
            </span>
          </div>
          {/* Mode color dots */}
          <div className="flex gap-1 items-center">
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

        {/* Progress bar */}
        <div className="flex items-center gap-3">
          <div
            className="flex-1 h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: modeAccent.color,
                boxShadow: `0 0 8px ${modeAccent.glow}`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${(modeLevels / 30) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            />
          </div>
          <span className="text-[11px] font-semibold text-white/50 flex-shrink-0 font-display">
            {modeLevels}/30
          </span>
        </div>
      </motion.div>

      {/* Menu rows */}
      <div className="relative z-10 flex flex-col gap-2">
        {/* Resume Game — only shown if game in progress (any mode, not daily) */}
        {showResume && (
          <motion.button
            type="button"
            data-ocid="home.resume_button"
            className="relative w-full flex items-center gap-4 px-4 py-4 rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,214,160,0.15) 0%, rgba(17,138,178,0.10) 100%)",
              border: "1px solid rgba(6,214,160,0.35)",
              boxShadow: "0 0 20px rgba(6,214,160,0.08)",
            }}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.22,
              duration: 0.4,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate({ to: "/game" })}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "#06D6A0",
                boxShadow: "0 0 12px rgba(6,214,160,0.6)",
              }}
            >
              <Play className="w-4 h-4 fill-[#0A0A1A] text-[#0A0A1A]" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-sm font-semibold font-display text-white leading-tight">
                Resume Game
              </div>
              <div className="text-[11px] text-white/40 mt-0.5 truncate">
                {resumeLabel} · {formatTime(elapsed)} elapsed
              </div>
            </div>
            <div
              className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
              style={{ backgroundColor: "#06D6A0" }}
            />
          </motion.button>
        )}

        {/* New Game */}
        <MenuRow
          ocid="home.play_button"
          icon={Grid2x2}
          iconColor="#4361EE"
          iconBg="rgba(67,97,238,0.2)"
          label="New Game"
          subtitle="Choose your difficulty"
          onClick={() =>
            navigate({ to: "/level-select", search: { mode: selectedMode } })
          }
          delay={0.28}
        />

        {/* Daily Challenge */}
        <MenuRow
          ocid="home.daily_button"
          icon={Calendar}
          iconColor={dailyCompleted ? "#06D6A0" : "#FFD166"}
          iconBg={
            dailyCompleted ? "rgba(6,214,160,0.2)" : "rgba(255,209,102,0.2)"
          }
          label="Daily Challenge"
          subtitle={
            dailyCompleted ? `${today} · ✓ Completed` : "Today's color puzzle"
          }
          onClick={() => navigate({ to: "/daily" })}
          delay={0.34}
          badge={
            dailyCompleted ? (
              <motion.span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{
                  color: "#06D6A0",
                  background: "rgba(6,214,160,0.15)",
                  border: "1px solid rgba(6,214,160,0.3)",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
              >
                ✓
              </motion.span>
            ) : (
              <ChevronRight className="w-4 h-4 text-white/25 flex-shrink-0" />
            )
          }
        />

        {/* How to Play */}
        <MenuRow
          ocid="home.how_to_play_button"
          icon={BookOpen}
          iconColor="#FF6B9D"
          iconBg="rgba(255,107,157,0.2)"
          label="How to Play"
          subtitle="Learn the rules"
          onClick={() => navigate({ to: "/how-to-play" })}
          delay={0.4}
        />

        {/* Statistics */}
        <MenuRow
          ocid="home.stats_button"
          icon={BarChart3}
          iconColor="#FF6B9D"
          iconBg="rgba(255,107,157,0.15)"
          label="Statistics"
          onClick={() => navigate({ to: "/stats" })}
          delay={0.46}
        />

        {/* Settings */}
        <MenuRow
          ocid="home.settings_button"
          icon={Settings}
          iconColor="#06D6A0"
          iconBg="rgba(6,214,160,0.15)"
          label="Settings"
          onClick={() => navigate({ to: "/settings" })}
          delay={0.52}
        />
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-auto pt-10 text-center text-xs text-muted-foreground/35">
        © {new Date().getFullYear()} HueDoku Studio
      </div>
    </motion.div>
  );
}
