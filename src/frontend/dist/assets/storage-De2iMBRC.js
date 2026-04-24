import { d as React } from "./index-DjEu5d0X.js";
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const api = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
const identity = (arg) => arg;
function useStore(api, selector = identity) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
    React.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api = createStore(createState);
  const useBoundStore = (selector) => useStore(api, selector);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const KEYS = {
  GAME: "hue9_game",
  GAME2: "hue9_game2",
  STATS: "hue9_stats",
  SETTINGS: "hue9_settings",
  DAILY: "hue9_daily",
  PROGRESS: "hue9_progress"
};
function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
  }
}
const storage = {
  // ─── Legacy GAME key (backwards compat) ────────────────────────────────────
  getGame: (fallback) => safeGet(KEYS.GAME, fallback),
  setGame: (value) => safeSet(KEYS.GAME, value),
  clearGame: () => safeRemove(KEYS.GAME),
  // ─── GAME2 key (new multi-mode format with mode/level fields) ──────────────
  getGame2: () => safeGet(KEYS.GAME2, null),
  setGame2: (g) => safeSet(KEYS.GAME2, g),
  clearGame2: () => safeRemove(KEYS.GAME2),
  // ─── Stats ─────────────────────────────────────────────────────────────────
  getStats: (fallback) => safeGet(KEYS.STATS, fallback),
  setStats: (value) => safeSet(KEYS.STATS, value),
  // ─── Settings ──────────────────────────────────────────────────────────────
  getSettings: (fallback) => {
    const saved = safeGet(KEYS.SETTINGS, {});
    return { ...fallback, ...saved };
  },
  setSettings: (value) => safeSet(KEYS.SETTINGS, value),
  // ─── Daily ─────────────────────────────────────────────────────────────────
  getDaily: (fallback) => safeGet(KEYS.DAILY, fallback),
  setDaily: (value) => safeSet(KEYS.DAILY, value),
  // ─── Progress (level completion, unlock state) ─────────────────────────────
  getProgress: () => safeGet(KEYS.PROGRESS, null),
  setProgress: (p) => safeSet(KEYS.PROGRESS, p)
};
export {
  create as c,
  storage as s
};
