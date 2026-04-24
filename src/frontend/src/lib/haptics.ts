import { useSettingsStore } from "../stores/settingsStore";

// ─── Pattern constants ────────────────────────────────────────────────────────
export const HAPTIC_SELECT = 10;
export const HAPTIC_PLACE = 15;
export const HAPTIC_ERROR: number[] = [30, 20, 30];
export const HAPTIC_HINT = 20;
export const HAPTIC_UNDO = 10;
export const HAPTIC_VICTORY: number[] = [50, 30, 50, 30, 100];
export const HAPTIC_GAMEOVER: number[] = [100, 50, 100];
export const HAPTIC_BOX = 25;

// ─── Support check ────────────────────────────────────────────────────────────
export function isHapticSupported(): boolean {
  return (
    typeof navigator !== "undefined" && typeof navigator.vibrate === "function"
  );
}

// ─── Main haptic trigger ──────────────────────────────────────────────────────
export function haptic(pattern: number | number[]): void {
  if (!isHapticSupported()) return;
  const { hapticEnabled } = useSettingsStore.getState();
  if (!hapticEnabled) return;
  navigator.vibrate(pattern);
}
