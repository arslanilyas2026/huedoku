import { create } from "zustand";
import { setSoundEnabled } from "../lib/sounds";
import { storage } from "../lib/storage";

export type ColorPalette = "vivid" | "pastel" | "neon";

export interface SettingsStore {
  soundEnabled: boolean;
  animationsEnabled: boolean;
  autoCheck: boolean;
  colorPalette: ColorPalette;
  colorblindMode: boolean;
  hapticEnabled: boolean;

  toggleSound: () => void;
  toggleAnimations: () => void;
  toggleAutoCheck: () => void;
  setColorPalette: (p: ColorPalette) => void;
  toggleColorblindMode: () => void;
  toggleHaptic: () => void;
  load: () => void;
}

function loadSettings() {
  const defaults = {
    soundEnabled: true,
    animationsEnabled: true,
    autoCheck: true,
    colorPalette: "vivid" as ColorPalette,
    colorblindMode: false,
    hapticEnabled: true,
  };
  const saved = storage.getSettings<typeof defaults>(defaults);
  // Merge to ensure new fields have defaults even when loading old saved data
  return { ...defaults, ...saved };
}

function persist(
  state: Omit<
    SettingsStore,
    | "toggleSound"
    | "toggleAnimations"
    | "toggleAutoCheck"
    | "setColorPalette"
    | "toggleColorblindMode"
    | "toggleHaptic"
    | "load"
  >,
) {
  storage.setSettings({
    soundEnabled: state.soundEnabled,
    animationsEnabled: state.animationsEnabled,
    autoCheck: state.autoCheck,
    colorPalette: state.colorPalette,
    colorblindMode: state.colorblindMode,
    hapticEnabled: state.hapticEnabled,
  });
}

export const useSettingsStore = create<SettingsStore>()((set, get) => {
  const saved = loadSettings();
  // Sync sounds module with persisted setting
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

    setColorPalette: (p: ColorPalette) => {
      set({ colorPalette: p });
      persist({ ...get(), colorPalette: p });
    },

    toggleColorblindMode: () => {
      const next = !get().colorblindMode;
      set({ colorblindMode: next });
      persist({ ...get(), colorblindMode: next });
    },

    toggleHaptic: () => {
      const next = !get().hapticEnabled;
      set({ hapticEnabled: next });
      persist({ ...get(), hapticEnabled: next });
    },

    load: () => {
      const s = loadSettings();
      setSoundEnabled(s.soundEnabled);
      set(s);
    },
  };
});
