import { u as useSettingsStore } from "./settingsStore-Bb4_cbWp.js";
const HAPTIC_SELECT = 10;
const HAPTIC_PLACE = 15;
const HAPTIC_ERROR = [30, 20, 30];
const HAPTIC_HINT = 20;
const HAPTIC_UNDO = 10;
const HAPTIC_VICTORY = [50, 30, 50, 30, 100];
const HAPTIC_GAMEOVER = [100, 50, 100];
const HAPTIC_BOX = 25;
function isHapticSupported() {
  return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
}
function haptic(pattern) {
  if (!isHapticSupported()) return;
  const { hapticEnabled } = useSettingsStore.getState();
  if (!hapticEnabled) return;
  navigator.vibrate(pattern);
}
export {
  HAPTIC_SELECT as H,
  HAPTIC_ERROR as a,
  HAPTIC_PLACE as b,
  HAPTIC_UNDO as c,
  HAPTIC_HINT as d,
  HAPTIC_BOX as e,
  HAPTIC_VICTORY as f,
  HAPTIC_GAMEOVER as g,
  haptic as h,
  isHapticSupported as i
};
