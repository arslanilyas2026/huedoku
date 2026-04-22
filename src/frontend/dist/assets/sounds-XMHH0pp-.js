let audioCtx = null;
function getCtx() {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}
function playTone(frequency, type, duration, volume = 0.3, delay = 0) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(
      1e-3,
      ctx.currentTime + delay + duration
    );
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch {
  }
}
function playChord(frequencies, type, duration, volume = 0.2) {
  frequencies.forEach((f, i) => playTone(f, type, duration, volume, i * 0.05));
}
const SOUNDS = {
  tap: () => playTone(440, "sine", 0.08, 0.15),
  fill: () => playTone(660, "sine", 0.15, 0.25),
  error: () => {
    playTone(220, "sawtooth", 0.1, 0.2);
    playTone(200, "sawtooth", 0.1, 0.15, 0.1);
  },
  hint: () => playChord([523, 659, 784], "sine", 0.3, 0.2),
  pause: () => playTone(330, "triangle", 0.2, 0.2),
  victory: () => {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => playTone(f, "sine", 0.4, 0.25, i * 0.1));
  },
  gameover: () => {
    const notes = [440, 370, 311, 262];
    notes.forEach((f, i) => playTone(f, "triangle", 0.4, 0.25, i * 0.12));
  }
};
let _soundEnabled = true;
function setSoundEnabled(enabled) {
  _soundEnabled = enabled;
}
function playSound(type) {
  var _a;
  if (!_soundEnabled) return;
  if ((audioCtx == null ? void 0 : audioCtx.state) === "suspended") {
    audioCtx.resume().catch(() => {
    });
  }
  (_a = SOUNDS[type]) == null ? void 0 : _a.call(SOUNDS);
}
export {
  playSound as p,
  setSoundEnabled as s
};
