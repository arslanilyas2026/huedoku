import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { isHapticSupported } from "@/lib/haptics";
import { type ColorPalette, useSettingsStore } from "@/stores/settingsStore";
import { useStatsStore } from "@/stores/statsStore";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Eye,
  Palette,
  Smartphone,
  Target,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

/* ─── Color Palette Definitions ────────────────────────────── */
const PALETTES: {
  id: ColorPalette;
  label: string;
  description: string;
  swatches: string[];
}[] = [
  {
    id: "vivid",
    label: "Vivid",
    description: "Bold, saturated game colors",
    swatches: ["#FF3B5C", "#FFD166", "#06D6A0", "#4361EE", "#FF6B9D"],
  },
  {
    id: "pastel",
    label: "Pastel",
    description: "Soft, muted tones",
    swatches: ["#FF9BAE", "#FFE4A0", "#A8E6CF", "#A0B4F8", "#FFC8E4"],
  },
  {
    id: "neon",
    label: "Neon",
    description: "Electric, high-contrast glow",
    swatches: ["#FF0040", "#FFEE00", "#00FFB3", "#0033FF", "#FF00CC"],
  },
];

/* ─── Setting Toggle Row ───────────────────────────────────── */
function SettingRow({
  icon,
  label,
  description,
  checked,
  onToggle,
  accentColor,
  ocid,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
  accentColor: string;
  ocid: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-between py-4 border-b border-white/[0.06] last:border-0"
    >
      <div className="flex items-center gap-3 flex-1 min-w-0 pr-4">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${accentColor}18`, color: accentColor }}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {label}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">
            {description}
          </p>
        </div>
      </div>
      <Switch
        data-ocid={ocid}
        checked={checked}
        onCheckedChange={onToggle}
        aria-label={label}
      />
    </motion.div>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const {
    soundEnabled,
    animationsEnabled,
    autoCheck,
    colorPalette,
    colorblindMode,
    hapticEnabled,
    toggleSound,
    toggleAnimations,
    toggleAutoCheck,
    setColorPalette,
    toggleColorblindMode,
    toggleHaptic,
  } = useSettingsStore();
  const resetStats = useStatsStore((s) => s.reset);

  return (
    <div
      className="min-h-dvh flex flex-col bg-[#0A0A1A] overflow-y-auto scrollbar-hide"
      data-ocid="settings.page"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-6">
        <motion.button
          type="button"
          data-ocid="settings.back_button"
          onClick={() => navigate({ to: "/home" })}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-border/40 text-muted-foreground hover:text-foreground hover:border-border/70 transition-smooth"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-4 h-4" />
        </motion.button>
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <h1 className="text-2xl font-display font-bold text-foreground leading-none">
            Settings
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Customize your experience
          </p>
        </motion.div>
      </div>

      <div className="flex-1 px-5 pb-10 space-y-5">
        {/* ── Gameplay Toggles ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl px-4"
          style={{ background: "#ffffff06", border: "1px solid #ffffff10" }}
          data-ocid="settings.toggles_section"
        >
          <SettingRow
            icon={soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            label="Sound Effects"
            description="Tap, fill, error, and victory sounds"
            checked={soundEnabled}
            onToggle={toggleSound}
            accentColor="#4361EE"
            ocid="settings.sound_switch"
            delay={0.15}
          />
          <SettingRow
            icon={<Zap size={16} />}
            label="Animations"
            description="Cell fill, shake, and confetti effects"
            checked={animationsEnabled}
            onToggle={toggleAnimations}
            accentColor="#FF6B9D"
            ocid="settings.animations_switch"
            delay={0.2}
          />
          <SettingRow
            icon={<Target size={16} />}
            label="Auto-Check Errors"
            description="Highlight mistakes immediately on placement"
            checked={autoCheck}
            onToggle={toggleAutoCheck}
            accentColor="#FFD166"
            ocid="settings.autocheck_switch"
            delay={0.25}
          />
          <SettingRow
            icon={<Eye size={16} />}
            label="Colorblind Mode"
            description="Adds symbols to each color"
            checked={colorblindMode}
            onToggle={toggleColorblindMode}
            accentColor="#06D6A0"
            ocid="settings.colorblind_switch"
            delay={0.3}
          />
          {isHapticSupported() && (
            <SettingRow
              icon={<Smartphone size={16} />}
              label="Haptic Feedback"
              description="Vibration on taps and events"
              checked={hapticEnabled}
              onToggle={toggleHaptic}
              accentColor="#FF9F1C"
              ocid="settings.haptic_switch"
              delay={0.35}
            />
          )}
        </motion.div>

        {/* ── Color Theme ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl p-5"
          style={{ background: "#ffffff06", border: "1px solid #ffffff10" }}
          data-ocid="settings.palette_section"
        >
          <div className="flex items-center gap-2 mb-4">
            <Palette size={14} style={{ color: "#FF6B9D" }} />
            <h3 className="text-sm font-semibold text-foreground">
              Color Theme
            </h3>
          </div>
          <div className="space-y-2.5">
            {PALETTES.map((p, i) => {
              const isActive = colorPalette === p.id;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  data-ocid={`settings.palette.${i + 1}`}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setColorPalette(p.id)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-3 transition-smooth text-left"
                  style={
                    isActive
                      ? {
                          background: "rgba(67,97,238,0.15)",
                          border: "1px solid rgba(67,97,238,0.45)",
                        }
                      : {
                          background: "transparent",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }
                  }
                  aria-pressed={isActive}
                >
                  {/* Swatches */}
                  <div className="flex gap-1 shrink-0">
                    {p.swatches.map((hex) => (
                      <div
                        key={hex}
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: hex,
                          boxShadow: isActive ? `0 0 6px ${hex}80` : "none",
                        }}
                      />
                    ))}
                  </div>
                  {/* Label */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold"
                      style={{
                        color: isActive ? "#fff" : "oklch(var(--foreground))",
                      }}
                    >
                      {p.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  {/* Active indicator */}
                  {isActive && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "#4361EE" }}
                    >
                      <svg
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 4L3.5 6.5L9 1"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ── About ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl p-5"
          style={{ background: "#ffffff06", border: "1px solid #ffffff10" }}
        >
          <div className="mb-3">
            <h3 className="font-display font-bold text-foreground text-base leading-none">
              HueDoku
            </h3>
            <p className="text-xs mt-0.5" style={{ color: "#4361EE" }}>
              Think in Color
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-widest">
              Daily Logic &amp; Brain Challenge
            </p>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            HueDoku replaces numbers with colors — a fresh visual twist on
            classic Sudoku. Train your brain with Mini 3×3, Mid 6×6, and Classic
            9×9 puzzles. 90 levels plus Daily Challenges. No numbers. Just
            color. Pure logic.
          </p>
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Version 1.0</span>
            <span className="text-xs text-muted-foreground">
              © 2026 HueDoku Studio
            </span>
          </div>
        </motion.div>

        {/* ── Danger Zone ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl p-5"
          style={{ background: "#FF3B5C08", border: "1px solid #FF3B5C20" }}
          data-ocid="settings.danger_section"
        >
          <h3
            className="font-display font-semibold text-sm mb-1"
            style={{ color: "#FF3B5C" }}
          >
            Danger Zone
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Destructive actions that cannot be undone.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <motion.button
                type="button"
                data-ocid="settings.reset_stats_button"
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-smooth"
                style={{
                  background: "#FF3B5C15",
                  border: "1px solid #FF3B5C30",
                  color: "#FF3B5C",
                }}
              >
                <Trash2 size={14} />
                Reset All Stats
              </motion.button>
            </AlertDialogTrigger>
            <AlertDialogContent
              data-ocid="settings.reset_dialog"
              className="bg-[#12122a] border-border/50 mx-4 rounded-2xl"
            >
              <AlertDialogHeader>
                <AlertDialogTitle className="text-foreground font-display">
                  Reset All Stats?
                </AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  This will permanently delete your win/loss record, streaks,
                  and best times. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel
                  data-ocid="settings.reset_cancel_button"
                  className="rounded-xl border-border/40 bg-transparent text-foreground hover:bg-white/5"
                >
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="settings.reset_confirm_button"
                  onClick={resetStats}
                  className="rounded-xl font-semibold"
                  style={{
                    background: "#FF3B5C",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  Reset Stats
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>
      </div>
    </div>
  );
}
