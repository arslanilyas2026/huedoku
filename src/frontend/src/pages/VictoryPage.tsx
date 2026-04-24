import { ShareCard } from "@/components/ShareCard";
import { formatTime } from "@/lib/formatTime";
import { HAPTIC_VICTORY, haptic } from "@/lib/haptics";
import { getPKTDateString, useDailyStore } from "@/stores/dailyStore";
import { useGameStore } from "@/stores/gameStore";
import { useProgressStore } from "@/stores/progressStore";
import { useStatsStore } from "@/stores/statsStore";
import { COLOR_VALUES, GAME_COLORS, type GameMode, MODES } from "@/types/game";
import { useNavigate } from "@tanstack/react-router";
import { Home, RefreshCw, Share2, Star, Trophy, Unlock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

// ─── Confetti ────────────────────────────────────────────────
const CONFETTI_COLORS = [
  "#FF3B5C",
  "#FF8C42",
  "#FFD166",
  "#06D6A0",
  "#118AB2",
  "#4361EE",
  "#7B2D8B",
  "#FF6B9D",
  "#F8F9FA",
];

interface Particle {
  id: number;
  x: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  shape: "circle" | "square";
  rotateEnd: number;
  drift: number;
}

function useParticles(count: number): Particle[] {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 6 + Math.floor(Math.random() * 6),
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: Math.random() * 1.8,
        duration: 2.2 + Math.random() * 1.2,
        shape: (Math.random() > 0.5 ? "circle" : "square") as
          | "circle"
          | "square",
        rotateEnd: 180 + Math.floor(Math.random() * 360),
        drift: (Math.random() - 0.5) * 120,
      })),
    [count],
  );
}

function Confetti({ count = 68 }: { count?: number }) {
  const particles = useParticles(count);
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={
            p.shape === "circle"
              ? "absolute rounded-full"
              : "absolute rounded-sm"
          }
          style={{
            left: `${p.x}%`,
            top: -p.size * 2,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: ["0vh", "108vh"],
            x: [0, p.drift],
            rotate: [0, p.rotateEnd],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "linear",
            times: [0, 0.7, 1],
          }}
        />
      ))}
    </div>
  );
}

// ─── Star Rating ─────────────────────────────────────────────
function StarRating({ stars }: { stars: number }) {
  return (
    <motion.div
      className="flex gap-2 justify-center"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.65, type: "spring", bounce: 0.55 }}
    >
      {[1, 2, 3].map((n) => (
        <motion.div
          key={n}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.7 + (n - 1) * 0.12,
            type: "spring",
            bounce: 0.6,
          }}
        >
          <Star
            size={36}
            fill={n <= stars ? "#FFD166" : "transparent"}
            stroke={n <= stars ? "#FFD166" : "#ffffff20"}
            strokeWidth={1.5}
            style={
              n <= stars ? { filter: "drop-shadow(0 0 8px #FFD16680)" } : {}
            }
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

// ─── Color Wheel ─────────────────────────────────────────────
function ColorWheel() {
  return (
    <motion.div
      className="relative w-28 h-28"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", bounce: 0.5, duration: 0.75 }}
    >
      {GAME_COLORS.map((color, i) => {
        const angle = (i * 360) / 9 - 90;
        const rad = (angle * Math.PI) / 180;
        const r = 42;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <motion.div
            key={color}
            className="absolute w-7 h-7 rounded-full"
            style={{
              backgroundColor: COLOR_VALUES[color],
              left: `calc(50% + ${x}px - 14px)`,
              top: `calc(50% + ${y}px - 14px)`,
              boxShadow: `0 0 10px ${COLOR_VALUES[color]}99`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 + i * 0.07, type: "spring", bounce: 0.6 }}
          />
        );
      })}
      <div className="absolute inset-0 flex items-center justify-center text-2xl select-none">
        🏆
      </div>
    </motion.div>
  );
}

// ─── Unlock Celebration Overlay ───────────────────────────────
interface UnlockOverlayProps {
  newMode: GameMode;
  onDismiss: () => void;
  onStartNew: () => void;
}

function UnlockOverlay({ newMode, onDismiss, onStartNew }: UnlockOverlayProps) {
  const meta = MODES[newMode];
  const colors = [
    "#FFD166",
    "#FF8C42",
    "#FF3B5C",
    "#06D6A0",
    "#4361EE",
    "#7B2D8B",
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ background: "#0A0A1Af2" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Big burst confetti */}
      <Confetti count={90} />

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 480,
          height: 480,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #FFD16628 0%, #4361EE18 50%, transparent 75%)",
          filter: "blur(60px)",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-6 max-w-sm w-full text-center"
        initial={{ scale: 0.7, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          bounce: 0.45,
          duration: 0.65,
          delay: 0.1,
        }}
      >
        {/* Unlock icon ring */}
        <motion.div
          className="w-28 h-28 rounded-full flex items-center justify-center relative"
          style={{
            background: "linear-gradient(135deg, #FFD16620, #4361EE20)",
            border: "2px solid #FFD16650",
            boxShadow: "0 0 60px #FFD16640, 0 0 30px #4361EE30",
          }}
          animate={{
            boxShadow: [
              "0 0 40px #FFD16630",
              "0 0 80px #FFD16660",
              "0 0 40px #FFD16630",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Unlock
            size={44}
            style={{
              color: "#FFD166",
              filter: "drop-shadow(0 0 12px #FFD16699)",
            }}
          />
          {/* Orbiting color dots */}
          {colors.map((hex, i) => {
            const angle = (i * 360) / colors.length - 90;
            const rad = (angle * Math.PI) / 180;
            const r = 52;
            return (
              <motion.div
                key={hex}
                className="absolute w-4 h-4 rounded-full"
                style={{
                  backgroundColor: hex,
                  left: `calc(50% + ${Math.cos(rad) * r}px - 8px)`,
                  top: `calc(50% + ${Math.sin(rad) * r}px - 8px)`,
                  boxShadow: `0 0 8px ${hex}`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{
                  delay: 0.3 + i * 0.08,
                  type: "spring",
                  bounce: 0.7,
                }}
              />
            );
          })}
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div
            className="text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ color: "#FFD16699" }}
          >
            New Mode Unlocked
          </div>
          <h1
            className="text-4xl font-display font-bold leading-tight"
            style={{
              background:
                "linear-gradient(135deg, #FFD166 0%, #FF8C42 50%, #FF6B9D 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            🎉 {meta.name} {meta.gridSize}×{meta.gridSize}
          </h1>
          <p className="text-base mt-1" style={{ color: "#ffffffaa" }}>
            {newMode === "mid"
              ? "You've mastered Mini! Ready for the next challenge?"
              : "You've conquered Mid! Take on the Classic!"}
          </p>
        </motion.div>

        {/* Mode info card */}
        <motion.div
          className="w-full rounded-2xl py-4 px-5"
          style={{ background: "#ffffff08", border: "1px solid #FFD16630" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <div className="text-sm" style={{ color: "#ffffffcc" }}>
            {meta.description}
          </div>
          <div className="text-xs mt-1" style={{ color: "#ffffff55" }}>
            {meta.colorCount} colors · {meta.levelsTotal} levels
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="w-full flex flex-col gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <button
            type="button"
            data-ocid="victory.start_new_mode_button"
            onClick={onStartNew}
            className="w-full py-4 rounded-2xl font-display font-bold text-white text-lg transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FFD166, #FF8C42)",
              boxShadow: "0 0 30px #FFD16650",
              color: "#0A0A1A",
            }}
          >
            Start Playing {meta.name}!
          </button>
          <button
            type="button"
            data-ocid="victory.unlock_home_button"
            onClick={onDismiss}
            className="w-full py-3 rounded-2xl font-medium text-sm transition-all active:scale-95"
            style={{ color: "#ffffff60", background: "transparent" }}
          >
            Go Home
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// ─── Tier Complete Banner ─────────────────────────────────────
function TierCompleteCard({ tierName }: { tierName: string }) {
  return (
    <motion.div
      className="w-full rounded-2xl py-4 px-5 text-center"
      style={{
        background: "linear-gradient(135deg, #FFD16615, #4361EE15)",
        border: "1px solid #FFD16640",
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.55, type: "spring", bounce: 0.4 }}
    >
      <div className="text-2xl mb-1">🎖️</div>
      <div
        className="font-display font-bold text-base"
        style={{ color: "#FFD166" }}
      >
        {tierName} Complete!
      </div>
      <div className="text-xs mt-0.5" style={{ color: "#ffffff60" }}>
        All 10 levels mastered
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────
export default function VictoryPage() {
  const navigate = useNavigate();

  const {
    difficulty,
    elapsed,
    mistakes,
    hintsRemaining,
    source,
    mode,
    level,
    grid,
  } = useGameStore();

  const { completeLevelAction, pendingUnlock, clearPendingUnlock } =
    useProgressStore();
  const { recordWin, bestTimes, currentStreak } = useStatsStore();
  const { markCompleted, markPuzzleCompleted, isPuzzleCompleted } =
    useDailyStore();

  const [showShareCard, setShowShareCard] = useState(false);
  const [showUnlock, setShowUnlock] = useState(false);
  const recordedRef = useRef(false);

  // Fire victory haptic once on mount
  // biome-ignore lint/correctness/useExhaustiveDependencies: run-once mount effect
  useEffect(() => {
    haptic(HAPTIC_VICTORY);
  }, []);

  const isDaily = source === "daily";
  const hintsUsed = 3 - hintsRemaining;
  const filledCells = grid.filter((c) => c !== null).length;
  void filledCells; // used for reference; all cells filled on win

  const stars = useMemo(() => {
    if (hintsUsed === 0 && mistakes === 0) return 3;
    if (hintsUsed <= 1 && mistakes <= 2) return 2;
    return 1;
  }, [hintsUsed, mistakes]);

  const isLastLevelOfTier = level === 10;
  const isLastLevelOfMode = level === 10 && difficulty === "hard";

  // Next level info
  const nextLevel = useMemo(() => {
    if (isLastLevelOfMode) return null;
    if (isLastLevelOfTier) {
      // Move to next difficulty, level 1
      const nextDiff =
        difficulty === "easy"
          ? "medium"
          : difficulty === "medium"
            ? "hard"
            : null;
      return nextDiff
        ? { difficulty: nextDiff as typeof difficulty, level: 1 }
        : null;
    }
    return { difficulty, level: level + 1 };
  }, [difficulty, level, isLastLevelOfTier, isLastLevelOfMode]);

  const isNewBest =
    bestTimes[difficulty] !== null && bestTimes[difficulty] === elapsed;

  // Record progress on mount (once)
  useEffect(() => {
    if (recordedRef.current) return;
    recordedRef.current = true;

    if (isDaily) {
      // Daily is separate — only track stats + mark completion
      recordWin(difficulty, elapsed, mode, mistakes);
      // Get today's PKT date string for daily tracking
      const today = getPKTDateString();
      // Mark puzzle completed (level 1/2/3 maps to puzzle number)
      if (!isPuzzleCompleted(today, level)) {
        markPuzzleCompleted(today, level);
      }
      markCompleted(elapsed);
      // Also store in session storage so DailyPage can pick it up on return
      sessionStorage.setItem("hue9-daily-completed-date", today);
      sessionStorage.setItem("hue9-daily-completed-num", String(level));
    } else {
      // Regular level — update progress and check for unlock
      completeLevelAction(mode, difficulty, level, stars, elapsed);
      recordWin(difficulty, elapsed, mode, mistakes);
    }
  }, [
    isDaily,
    difficulty,
    elapsed,
    mode,
    level,
    mistakes,
    stars,
    completeLevelAction,
    recordWin,
    markCompleted,
    markPuzzleCompleted,
    isPuzzleCompleted,
  ]);

  // Show unlock overlay immediately after last level
  useEffect(() => {
    if (!isDaily && isLastLevelOfMode && pendingUnlock) {
      // Small delay so confetti/victory screen renders first
      const t = setTimeout(() => setShowUnlock(true), 1800);
      return () => clearTimeout(t);
    }
  }, [isDaily, isLastLevelOfMode, pendingUnlock]);

  function handleOpenShare() {
    setShowShareCard(true);
  }

  function handleNextLevel() {
    if (!nextLevel) return;
    useGameStore
      .getState()
      .startGame(mode, nextLevel.difficulty, nextLevel.level, "regular");
    navigate({ to: "/game" });
  }

  function handleUnlockStartNew() {
    if (!pendingUnlock) return;
    const newMode = pendingUnlock;
    clearPendingUnlock();
    setShowUnlock(false);
    useGameStore.getState().startGame(newMode, "easy", 1, "regular");
    navigate({ to: "/game" });
  }

  function handleUnlockGoHome() {
    clearPendingUnlock();
    setShowUnlock(false);
    navigate({ to: "/home" });
  }

  const modeLabel = MODES[mode].name;
  const diffLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center bg-[#0A0A1A] px-6 text-center relative overflow-hidden"
      data-ocid="victory.page"
    >
      <Confetti />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-5 max-w-sm w-full"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
      >
        {/* Color Wheel Trophy */}
        <ColorWheel />

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h1
            className="text-4xl font-display font-bold"
            style={{
              background:
                "linear-gradient(135deg, #FFD166 0%, #FF8C42 40%, #FF6B9D 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {isNewBest ? "New Best!" : "Puzzle Complete!"}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm capitalize tracking-wide">
            {isDaily
              ? `Daily Challenge · ${diffLabel}`
              : `${modeLabel} · ${diffLabel} Level ${level}`}
            {isLastLevelOfMode && !isDaily && " · 🏆 Mode Complete!"}
          </p>
        </motion.div>

        {/* Star Rating */}
        <StarRating stars={stars} />

        {/* Tier complete banner (non-daily, last level of tier but not mode) */}
        {!isDaily && isLastLevelOfTier && !isLastLevelOfMode && (
          <TierCompleteCard tierName={diffLabel} />
        )}

        {/* Stats Row */}
        <motion.div
          className="w-full grid grid-cols-3 gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          data-ocid="victory.stats_row"
        >
          {[
            { label: "Time", value: formatTime(elapsed) },
            { label: "Mistakes", value: `${mistakes}/3` },
            { label: "Hints", value: `${hintsUsed}/3` },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl py-3 px-2 flex flex-col items-center"
              style={{ background: "#ffffff08", border: "1px solid #ffffff12" }}
            >
              <span className="text-base font-display font-bold text-foreground leading-tight">
                {value}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Streak Badge */}
        <AnimatePresence>
          {currentStreak > 1 && (
            <motion.div
              className="text-sm font-medium px-4 py-1.5 rounded-full"
              style={{
                background: "#FFD16618",
                border: "1px solid #FFD16640",
                color: "#FFD166",
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.85 }}
            >
              🔥 {currentStreak} game streak!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          className="w-full flex flex-col gap-3 mt-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          {/* DAILY FLOW: Back to Daily + Share + Home */}
          {isDaily ? (
            <>
              <button
                type="button"
                data-ocid="victory.back_to_daily_button"
                onClick={() => navigate({ to: "/daily" })}
                className="w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95"
                style={{
                  background: "#4361EE",
                  boxShadow: "0 0 28px #4361EE55",
                }}
              >
                <Trophy size={18} />
                Back to Daily
              </button>
              <button
                type="button"
                data-ocid="victory.share_button"
                onClick={handleOpenShare}
                className="w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95"
                style={{
                  background: "#ffffff0a",
                  border: "1px solid #ffffff18",
                  color: "#ffffffcc",
                }}
              >
                <Share2 size={16} />
                Share Result 📤
              </button>
              <button
                type="button"
                data-ocid="victory.home_button"
                onClick={() => navigate({ to: "/home" })}
                className="w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20"
              >
                <Home size={15} />
                Go Home
              </button>
            </>
          ) : isLastLevelOfMode ? (
            /* LAST LEVEL OF MODE — just Home (unlock overlay will appear) */
            <>
              <button
                type="button"
                data-ocid="victory.share_button"
                onClick={handleOpenShare}
                className="w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95"
                style={{
                  background: "#ffffff0a",
                  border: "1px solid #ffffff18",
                  color: "#ffffffcc",
                }}
              >
                <Share2 size={16} />
                Share Result 📤
              </button>
              <button
                type="button"
                data-ocid="victory.home_button"
                onClick={() => navigate({ to: "/home" })}
                className="w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20"
              >
                <Home size={15} />
                Go Home
              </button>
            </>
          ) : nextLevel ? (
            /* HAS NEXT LEVEL */
            <>
              <button
                type="button"
                data-ocid="victory.next_level_button"
                onClick={handleNextLevel}
                className="w-full py-4 rounded-2xl font-display font-bold text-white text-lg flex items-center justify-center gap-2 transition-smooth active:scale-95"
                style={{
                  background: "#4361EE",
                  boxShadow: "0 0 28px #4361EE55",
                }}
              >
                <RefreshCw size={18} />
                {isLastLevelOfTier
                  ? `Continue to ${difficulty === "easy" ? "Medium" : "Hard"}`
                  : "Next Level"}
              </button>
              <button
                type="button"
                data-ocid="victory.share_button"
                onClick={handleOpenShare}
                className="w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-smooth active:scale-95"
                style={{
                  background: "#ffffff0a",
                  border: "1px solid #ffffff18",
                  color: "#ffffffcc",
                }}
              >
                <Share2 size={16} />
                Share Result 📤
              </button>
              <button
                type="button"
                data-ocid="victory.home_button"
                onClick={() => navigate({ to: "/home" })}
                className="w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20"
              >
                <Home size={15} />
                Go Home
              </button>
            </>
          ) : (
            /* Fallback */
            <button
              type="button"
              data-ocid="victory.home_button"
              onClick={() => navigate({ to: "/home" })}
              className="w-full py-3 rounded-2xl font-medium flex items-center justify-center gap-2 text-muted-foreground transition-smooth active:scale-95 border border-border/20"
            >
              <Home size={15} />
              Go Home
            </button>
          )}
        </motion.div>
      </motion.div>

      {/* ── Unlock Celebration Overlay (immediate, before home) ── */}
      <AnimatePresence>
        {showUnlock && pendingUnlock && (
          <UnlockOverlay
            newMode={pendingUnlock}
            onDismiss={handleUnlockGoHome}
            onStartNew={handleUnlockStartNew}
          />
        )}
      </AnimatePresence>

      {/* ── Share Result Card ── */}
      <AnimatePresence>
        {showShareCard && (
          <ShareCard
            mode={mode}
            difficulty={difficulty}
            level={level}
            isDaily={isDaily}
            dailyNumber={isDaily ? level : undefined}
            elapsed={elapsed}
            mistakes={mistakes}
            hintsUsed={hintsUsed}
            stars={stars}
            grid={grid}
            onClose={() => setShowShareCard(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
