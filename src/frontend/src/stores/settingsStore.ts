import { create } from "zustand";
import { setSoundEnabled } from "../lib/sounds";
import { storage } from "../lib/storage";

export type ColorPalette = "vivid" | "pastel" | "neon";

export interface SettingsStore {
  soundEnabled: boolean;
  animationsEnabled: boolean;
  autoCheck: boolean;
  colorPalette: ColorPalette;

  toggleSound: () => void;
  toggleAnimations: () => void;
  toggleAutoCheck: () => void;
  setColorPalette: (p: ColorPalette) => void;
  load: () => void;
}

function loadSettings() {
  return storage.getSettings<{
    soundEnabled: boolean;
    animationsEnabled: boolean;
    autoCheck: boolean;
    colorPalette: ColorPalette;
  }>({
    soundEnabled: true,
    animationsEnabled: true,
    autoCheck: true,
    colorPalette: "vivid",
  });
}

function persist(
  state: Omit<
    SettingsStore,
    | "toggleSound"
    | "toggleAnimations"
    | "toggleAutoCheck"
    | "setColorPalette"
    | "load"
  >,
) {
  storage.setSettings({
    soundEnabled: state.soundEnabled,
    animationsEnabled: state.animationsEnabled,
    autoCheck: state.autoCheck,
    colorPalette: state.colorPalette,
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

    load: () => {
      const s = loadSettings();
      setSoundEnabled(s.soundEnabled);
      set(s);
    },
  };
});
