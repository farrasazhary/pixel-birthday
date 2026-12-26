/**
 * Cozy Web Audio Synthesizer (Zero external audio files needed!)
 * - Cute duck "Quack!" sound
 * - Soft footstep / water splash
 * - Soft NPC talk blip & reward chime
 * - Gentle exploration BGM while strolling through Stages 1–4
 * - Special Grand Ending celebration music-box melody
 */
let ctx = null;
let muted = false;
let musicTimer = null;
let currentTrack = null; // 'explore' | 'ending' | null

function ensureContext() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      ctx = new AudioCtx();
    }
  }
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function setMuted(val) {
  muted = !!val;
  if (muted) {
    stopMusic();
  }
}

export function isMuted() {
  return muted;
}

export function getCurrentTrack() {
  return currentTrack;
}

export function playQuack() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;

  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.05);
  osc.frequency.exponentialRampToValueAtTime(260, now + 0.16);

  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1150, now);
  filter.Q.setValueAtTime(3.2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);

  osc.start(now);
  osc.stop(now + 0.19);
}

export function playNpcTalk() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;

  const now = ac.currentTime;
  const notes = [440, 587.33];
  notes.forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const t = now + i * 0.065;

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(t);
    osc.stop(t + 0.15);
  });
}

export function playStep(inWater) {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;

  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  osc.type = inWater ? "sine" : "triangle";
  osc.frequency.setValueAtTime(inWater ? 480 : 190, now);
  osc.frequency.exponentialRampToValueAtTime(inWater ? 280 : 120, now + 0.05);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(inWater ? 0.04 : 0.025, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  osc.connect(gain);
  gain.connect(ac.destination);

  osc.start(now);
  osc.stop(now + 0.07);
}

export function playChime() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  const now = ac.currentTime;

  notes.forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const t = now + i * 0.085;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.13, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(t);
    osc.stop(t + 0.36);
  });
}

export function playFireworkPop() {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;

  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  const base = 600 + Math.random() * 500;
  osc.type = "sine";
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * 1.45, now + 0.12);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(gain);
  gain.connect(ac.destination);

  osc.start(now);
  osc.stop(now + 0.22);
}

/**
 * Soft, peaceful cozy garden BGM while exploring Stages 1–4
 */
export function startExploreMusic() {
  if (muted) return;
  if (currentTrack === "explore") return;
  stopMusic();

  const ac = ensureContext();
  if (!ac) return;
  currentTrack = "explore";

  // Calm Studio-Ghibli-like pentatonic stroll melody (F major / D minor cozy vibe)
  const melody = [
    [349.23, 0.55], [440.0, 0.55], [523.25, 0.55], [440.0, 0.55],
    [392.0, 0.55], [440.0, 0.55], [349.23, 1.1],
    [293.66, 0.55], [349.23, 0.55], [440.0, 0.55], [523.25, 0.55],
    [587.33, 0.55], [523.25, 0.55], [440.0, 1.1],
    [523.25, 0.55], [587.33, 0.55], [659.25, 0.55], [523.25, 0.55],
    [440.0, 0.55], [392.0, 0.55], [349.23, 1.1],
    [392.0, 0.55], [440.0, 0.55], [392.0, 0.55], [329.63, 0.55],
    [349.23, 1.35]
  ];

  let step = 0;

  function playNextNote() {
    if (currentTrack !== "explore" || muted) return;
    const [freq, dur] = melody[step % melody.length];
    step++;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const softHarmonic = ac.createOscillator();
    const gain = ac.createGain();
    const harmGain = ac.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    softHarmonic.type = "triangle";
    softHarmonic.frequency.setValueAtTime(freq * 0.5, now); // warm soft bass octave
    harmGain.gain.setValueAtTime(0.018, now);

    // Gentle low volume so it's soothing in the background
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.052, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.15);

    osc.connect(gain);
    softHarmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    softHarmonic.start(now);
    osc.stop(now + dur * 1.2);
    softHarmonic.stop(now + dur * 1.2);

    musicTimer = setTimeout(playNextNote, dur * 1000);
  }

  playNextNote();
}

/**
 * Special Grand Ending celebration music-box melody
 */
export function startEndingMusic() {
  if (muted) return;
  if (currentTrack === "ending") return;
  stopMusic();

  const ac = ensureContext();
  if (!ac) return;
  currentTrack = "ending";

  const melody = [
    [523.25, 0.45], [659.25, 0.45], [783.99, 0.45], [659.25, 0.45],
    [698.46, 0.45], [880.0, 0.45], [783.99, 0.9],
    [659.25, 0.45], [587.33, 0.45], [523.25, 0.45], [587.33, 0.45],
    [659.25, 0.9], [523.25, 0.9],
    [783.99, 0.45], [880.0, 0.45], [1046.5, 0.65], [880.0, 0.25],
    [783.99, 0.45], [659.25, 0.45], [587.33, 0.9],
    [659.25, 0.45], [783.99, 0.45], [659.25, 0.45], [587.33, 0.45],
    [523.25, 1.35]
  ];

  let step = 0;

  function playNextNote() {
    if (currentTrack !== "ending" || muted) return;
    const [freq, dur] = melody[step % melody.length];
    step++;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const overtone = ac.createOscillator();
    const gain = ac.createGain();
    const overtoneGain = ac.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.03, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur * 1.15);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur * 1.2);
    overtone.stop(now + dur * 1.2);

    musicTimer = setTimeout(playNextNote, dur * 1000);
  }

  playNextNote();
}

export function stopMusic() {
  currentTrack = null;
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
}
