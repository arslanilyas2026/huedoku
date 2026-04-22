import { s as setSoundEnabled } from "./sounds-XMHH0pp-.js";
import { c as create, s as storage } from "./storage-DyTJJ3TF.js";
function loadSettings() {
  return storage.getSettings({
    soundEnabled: true,
    animationsEnabled: true,
    autoCheck: true,
    colorPalette: "vivid"
  });
}
function persist(state) {
  storage.setSettings({
    soundEnabled: state.soundEnabled,
    animationsEnabled: state.animationsEnabled,
    autoCheck: state.autoCheck,
    colorPalette: state.colorPalette
  });
}
const useSettingsStore = create()((set, get) => {
  const saved = loadSettings();
  setSoundEnabled(saved.soundEnabled);
  return {
    ...saved,
    toggleSound: () => {
      const next = !get().soundEnabled;
      setSoundEnabled(next);
      set({ soundEnabled: next });
      persist({ ...get(), soundEnabled: next });
    },
    toggleAnimations: () => {
      const next = !get().animationsEnabled;
      set({ animationsEnabled: next });
      persist({ ...get(), animationsEnabled: next });
    },
    toggleAutoCheck: () => {
      const next = !get().autoCheck;
      set({ autoCheck: next });
      persist({ ...get(), autoCheck: next });
    },
    setColorPalette: (p) => {
      set({ colorPalette: p });
      persist({ ...get(), colorPalette: p });
    },
    load: () => {
      const s = loadSettings();
      setSoundEnabled(s.soundEnabled);
      set(s);
    }
  };
});
export {
  useSettingsStore as u
};
