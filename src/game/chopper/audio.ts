export type ChopperSound =
  | "flap"
  | "score"
  | "core"
  | "shield"
  | "hit"
  | "crash"
  | "wave"
  | "record"
  | "start";

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let context: AudioContext | null = null;

const getContext = () => {
  if (typeof window === "undefined") return null;
  if (context) return context;

  const AudioCtor =
    window.AudioContext ?? (window as AudioWindow).webkitAudioContext;

  if (!AudioCtor) return null;

  try {
    context = new AudioCtor();
  } catch {
    context = null;
  }

  return context;
};

type Tone = {
  from: number;
  to: number;
  duration: number;
  type: OscillatorType;
  gain: number;
};

const tones: Record<ChopperSound, Tone | Tone[]> = {
  flap: { from: 320, to: 220, duration: 0.08, type: "square", gain: 0.025 },
  score: { from: 640, to: 720, duration: 0.07, type: "sine", gain: 0.035 },
  core: { from: 880, to: 1180, duration: 0.12, type: "triangle", gain: 0.04 },
  shield: [
    { from: 520, to: 780, duration: 0.12, type: "triangle", gain: 0.04 },
    { from: 780, to: 1180, duration: 0.18, type: "triangle", gain: 0.035 },
  ],
  hit: { from: 180, to: 70, duration: 0.28, type: "sawtooth", gain: 0.045 },
  crash: [
    { from: 240, to: 60, duration: 0.36, type: "sawtooth", gain: 0.05 },
    { from: 90, to: 40, duration: 0.5, type: "square", gain: 0.035 },
  ],
  wave: [
    { from: 440, to: 660, duration: 0.1, type: "sine", gain: 0.035 },
    { from: 660, to: 880, duration: 0.14, type: "sine", gain: 0.03 },
  ],
  record: [
    { from: 660, to: 880, duration: 0.1, type: "triangle", gain: 0.04 },
    { from: 880, to: 1180, duration: 0.12, type: "triangle", gain: 0.04 },
    { from: 1180, to: 1480, duration: 0.2, type: "triangle", gain: 0.035 },
  ],
  start: { from: 300, to: 520, duration: 0.16, type: "sine", gain: 0.04 },
};

const playTone = (audio: AudioContext, tone: Tone, delay: number) => {
  const start = audio.currentTime + delay;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = tone.type;
  oscillator.frequency.setValueAtTime(tone.from, start);
  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(30, tone.to),
    start + tone.duration
  );

  gain.gain.setValueAtTime(tone.gain, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + tone.duration);

  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + tone.duration + 0.02);
};

export const playChopperSound = (
  sound: ChopperSound,
  enabled: boolean
) => {
  if (!enabled) return;

  const audio = getContext();
  if (!audio) return;

  if (audio.state === "suspended") {
    void audio.resume();
  }

  const tone = tones[sound];
  const list = Array.isArray(tone) ? tone : [tone];

  list.forEach((entry, index) => {
    playTone(audio, entry, index * 0.1);
  });
};
