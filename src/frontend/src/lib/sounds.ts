type SoundType =
  | "tap"
  | "fill"
  | "error"
  | "hint"
  | "victory"
  | "gameover"
  | "pause";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  type: OscillatorType,
  duration: number,
  volume = 0.3,
  delay = 0,
): void {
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
      0.001,
      ctx.currentTime + delay + duration,
    );

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch {
    // Ignore AudioContext errors
  }
}

function playChord(
  frequencies: number[],
  type: OscillatorType,
  duration: number,
  volume = 0.2,
): void {
  frequencies.forEach((f, i) => playTone(f, type, duration, volume, i * 0.05));
}

const SOUNDS: Record<SoundType, () => void> = {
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
  },
};

let _soundEnabled = true;

export function setSoundEnabled(enabled: boolean): void {
  _soundEnabled = enabled;
}

export function playSound(type: SoundType): void {
  if (!_soundEnabled) return;
  // Resume context if suspended (browser autoplay policy)
  if (audioCtx?.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  SOUNDS[type]?.();
}
